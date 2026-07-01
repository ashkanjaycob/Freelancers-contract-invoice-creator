'use client'; 
import React, { useRef, useState, useEffect, Suspense } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useSearchParams } from 'next/navigation';

function SignatureForm() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sigCanvas = useRef<any>({});
  const searchParams = useSearchParams();
  const contractId = searchParams.get('id');
  const profileId = searchParams.get('profile_id');
  const [ipAddress, setIpAddress] = useState('');
  const [currentTelegramId, setCurrentTelegramId] = useState<string | null>(null);
  
  // New State for UX
  const [submitStatus, setSubmitStatus] = useState<'fetching' | 'idle' | 'loading' | 'success' | 'error' | 'already_signed' | 'self_sign_blocked'>('fetching');
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch client IP, detect Telegram user, and check contract status on load
  useEffect(() => {
    // 1. Fetch IP
    fetch('https://api.ipify.org?format=json')
      .then(response => response.json())
      .then(data => setIpAddress(data.ip))
      .catch(err => console.error('Error fetching IP:', err));

    // 2. Detect Telegram user
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tg = (window as any).Telegram?.WebApp;
    let signerTelegramId: string | null = null;
    if (tg) {
      tg.ready();
      if (tg.initDataUnsafe?.user?.id) {
        signerTelegramId = tg.initDataUnsafe.user.id.toString();
        setCurrentTelegramId(signerTelegramId);
      }
    }

    // 3. Check Contract Status
    const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || '').replace(/\/+$/, '');
    if (profileId) {
      setSubmitStatus('idle'); // Skip contract check for profile mode
      return;
    }
    
    if (!contractId) {
      setSubmitStatus('idle');
      return;
    }
    fetch(`${API_URL}/api/contract/${contractId}/status`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'Signed') {
          setSubmitStatus('already_signed');
        } else if (signerTelegramId && data.creator_id && String(signerTelegramId) === String(data.creator_id)) {
          // SAFEGUARD: Block contract creator from signing their own contract
          setSubmitStatus('self_sign_blocked');
        } else {
          setSubmitStatus('idle');
        }
      })
      .catch(err => {
        console.error('Error fetching status:', err);
        setSubmitStatus('idle');
      });
  }, [contractId, profileId]);

  const clearSignature = () => {
    sigCanvas.current.clear();
  };

  const saveSignature = async () => {
    if (sigCanvas.current.isEmpty()) {
      alert('Please draw your signature first.');
      return;
    }
    if (!contractId && !profileId) {
      alert('Invalid link (ID is missing).');
      return;
    }

    setSubmitStatus('loading');
    setErrorMessage('');

    // 1. Extract signature to Base64
    const signatureBase64 = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
    
    // 2. Gather legal security data
    const securityData: Record<string, string> = {
      ip: ipAddress,
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '',
      timestamp: new Date().toISOString(),
    };
    
    // Include the signer's Telegram ID for server-side self-sign validation
    if (currentTelegramId) {
      securityData.signerTelegramId = currentTelegramId;
    }

    const payload = {
      contractId: contractId,
      signature: signatureBase64,
      securityLog: securityData
    };

    try {
      let response;
      const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || '').replace(/\/+$/, '');
      
      if (profileId) {
        response = await fetch(`${API_URL}/api/save-profile-signature`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ telegram_id: profileId, signature: signatureBase64 })
        });
      } else {
        response = await fetch(`${API_URL}/api/sign-contract`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        if (errorData?.error === 'self_sign_blocked') {
          setSubmitStatus('self_sign_blocked');
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setSubmitStatus('success');
      
      // Attempt to auto-close the window after a short delay
      setTimeout(() => {
        try {
          window.close();
        } catch (e) {
          console.error("Could not auto-close window", e);
        }
      }, 3000);

    } catch (error) {
      console.error('API Error:', error);
      setSubmitStatus('error');
      setErrorMessage('An error occurred while submitting. Please try again.');
    }
  };

  return (
    <>
      {/* Full screen lock/loading overlay */}
      {submitStatus !== 'idle' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-75 text-white p-4 backdrop-blur-sm transition-all duration-300">
          {submitStatus === 'fetching' && (
            <div className="flex flex-col items-center animate-pulse">
              <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-semibold tracking-wide">Loading Contract...</h2>
            </div>
          )}
          {submitStatus === 'already_signed' && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
              </div>
              <h2 className="text-3xl font-bold text-blue-400 mb-2">Already Signed</h2>
              <p className="text-gray-200 text-lg mb-6">This contract has already been securely signed and finalized.</p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">You can now safely close this page.</p>
              </div>
            </div>
          )}
          {submitStatus === 'self_sign_blocked' && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
              </div>
              <h2 className="text-3xl font-bold text-amber-400 mb-2">Cannot Sign</h2>
              <p className="text-gray-200 text-lg mb-4">You created this contract. You cannot sign it yourself.</p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">Please forward the signing link to the other party (your client or contractor) so they can sign it.</p>
              </div>
              <button 
                onClick={() => window.close()} 
                className="px-8 py-3 bg-white text-gray-900 rounded-lg font-bold shadow hover:bg-gray-200 transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
          {submitStatus === 'loading' && (
            <div className="flex flex-col items-center animate-pulse">
              <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-semibold tracking-wide">Submitting Signature...</h2>
              <p className="text-sm mt-3 opacity-80">Please wait and do not close this page.</p>
            </div>
          )}
          {submitStatus === 'success' && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-2">Signature Saved!</h2>
              <p className="text-gray-200 text-lg mb-6">Your signature has been successfully registered to the contract.</p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">You can now safely close this page and return to Telegram.</p>
              </div>
              <button 
                onClick={() => window.close()} 
                className="px-8 py-3 bg-white text-gray-900 rounded-lg font-bold shadow hover:bg-gray-200 transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
          {submitStatus === 'error' && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
              </div>
              <h2 className="text-3xl font-bold text-red-400 mb-2">Submission Failed</h2>
              <p className="text-gray-200 text-lg mb-6">{errorMessage}</p>
              <button 
                onClick={() => setSubmitStatus('idle')} 
                className="px-8 py-3 bg-white text-gray-900 rounded-lg font-bold shadow hover:bg-gray-200 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      )}

      <div className="min-h-screen bg-gray-100 p-4 md:p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
          
          {/* Contract Header */}
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
            {profileId ? 'Your Permanent Profile Signature' : 'Contract E-Signature'}
          </h1>

          {/* Contract Text Display */}
          <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-6 text-sm text-gray-700 leading-relaxed text-justify">
            <p>{profileId 
              ? 'Please draw your signature below. This signature will be permanently saved to your profile and automatically applied to all future contracts you create. You can update it at any time.' 
              : 'I hereby confirm that I have fully read the terms and conditions outlined in the contract file, and I verify the accuracy of the information and my financial obligations...'}</p>
          </div>

          {/* Signature Canvas */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Please sign inside the box below using your finger or mouse:
            </label>
            <div className="border-2 border-dashed border-gray-400 rounded bg-gray-50 overflow-hidden relative touch-none">
              <SignatureCanvas 
                ref={sigCanvas}
                penColor="blue"
                canvasProps={{ className: 'w-full h-48 sm:h-64 cursor-crosshair' }} 
              />
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-between items-center gap-4">
            <button 
              onClick={clearSignature}
              disabled={submitStatus !== 'idle'}
              className="px-4 py-2 text-sm text-red-600 border border-red-600 rounded hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear Signature
            </button>
            
            <button 
              onClick={saveSignature}
              disabled={submitStatus !== 'idle'}
              className="px-6 py-2 text-white bg-green-600 rounded shadow hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Submit Signature
            </button>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              Powered by{' '}
              <a
                href="https://t.me/FastEContractBot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 font-semibold hover:underline"
              >
                Fast-E-Contract Bot
              </a>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}

// Next.js requires the component to be in Suspense when using searchParams
export default function SignaturePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans"><div className="text-xl text-gray-600">Loading...</div></div>}>
      <SignatureForm />
    </Suspense>
  );
}