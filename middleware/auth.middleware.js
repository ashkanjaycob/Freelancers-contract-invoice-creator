const { createClient } = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const verifyJWT = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify the JWT token using Supabase Auth
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    // Attempt to map to the `users` table
    let dbUser = null;
    
    // 1. Try mapping by supabase_uid
    const { data: userByUid } = await supabase
      .from('users')
      .select('*')
      .eq('supabase_uid', user.id)
      .single();
      
    if (userByUid) {
      dbUser = userByUid;
    } else {
      // 2. Try mapping by email if not found by uid
      if (user.email) {
        const { data: userByEmail } = await supabase
          .from('users')
          .select('*')
          .eq('email', user.email)
          .limit(1);
          
        if (userByEmail && userByEmail.length > 0) {
          dbUser = userByEmail[0];
          // Update the user with their new supabase_uid
          await supabase.from('users').update({ supabase_uid: user.id }).eq('telegram_id', dbUser.telegram_id);
        }
      }
    }

    // 3. Create a web-only user if completely new
    if (!dbUser) {
      // Generate a dummy negative telegram_id for web-only users to satisfy PK constraint
      const dummyTelegramId = -1 * Math.floor(Math.random() * 1000000000);
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert([{
          telegram_id: dummyTelegramId,
          supabase_uid: user.id,
          email: user.email,
          role: 'employer',
          full_name: 'Web User'
        }])
        .select()
        .single();
        
      if (insertError) {
        console.error('Error creating web-only user:', insertError);
        return res.status(500).json({ error: 'Failed to map user profile' });
      }
      dbUser = newUser;
    }

    // Attach user to request
    req.user = dbUser;
    next();
  } catch (err) {
    console.error('JWT Verification Error:', err);
    res.status(500).json({ error: 'Internal Server Error during authentication' });
  }
};

const requireContractOwner = async (req, res, next) => {
  const contractId = req.params.id;
  const user = req.user;

  if (!contractId || !user) {
    return res.status(400).json({ error: 'Missing contract ID or user data' });
  }

  try {
    const { data: contract, error } = await supabase
      .from('contracts')
      .select('*')
      .eq('id', contractId)
      .single();

    if (error || !contract) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    // Check if the authenticated user is the creator
    // The creator's telegram_id is stored in payment_ref_number (or seller_chat_id)
    const creatorId = contract.payment_ref_number || contract.seller_chat_id;
    if (creatorId && creatorId.toString() !== user.telegram_id.toString()) {
      return res.status(403).json({ error: 'Forbidden: You do not have permission to access this contract' });
    }

    // Attach contract to request to avoid re-fetching downstream
    req.contract = contract;
    next();
  } catch (err) {
    console.error('Contract Ownership Check Error:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = { verifyJWT, requireContractOwner };
