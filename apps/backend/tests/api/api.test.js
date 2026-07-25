const request = require('supertest');

// Mock external services before requiring server
jest.mock('@supabase/supabase-js', () => {
  const mSupabase = {
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    single: jest.fn(),
    update: jest.fn().mockReturnThis(),
  };
  return { createClient: jest.fn(() => mSupabase) };
});

jest.mock('../../bots/telegram.bot', () => ({
  launch: jest.fn().mockResolvedValue(true),
  stop: jest.fn(),
  telegram: {
    sendDocument: jest.fn().mockResolvedValue(true),
  }
}), { virtual: true });

jest.mock('puppeteer', () => ({}), { virtual: true });

// Require app after mocks
const app = require('../../server'); 
const { createClient } = require('@supabase/supabase-js');
const supabase = createClient();

describe('API Routes', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/get-template', () => {
    it('should return 400 if telegram_id is missing', async () => {
      const res = await request(app).get('/api/get-template');
      expect(res.statusCode).toBe(400);
      expect(res.body.error).toBe('Missing telegram_id');
    });

    it('should return the template if it exists', async () => {
      supabase.single.mockResolvedValueOnce({ data: { custom_template: '<p>Hi</p>' }, error: null });
      
      const res = await request(app).get('/api/get-template?telegram_id=123');
      expect(res.statusCode).toBe(200);
      expect(res.body.template).toBe('<p>Hi</p>');
    });
  });

  describe('POST /api/save-template', () => {
    it('should return 400 if telegram_id or html_content is missing', async () => {
      const res = await request(app).post('/api/save-template').send({ telegram_id: '123' });
      expect(res.statusCode).toBe(400);
    });

    it('should save the template and return success', async () => {
      supabase.eq.mockResolvedValueOnce({ error: null }); // Mock update success
      
      const res = await request(app).post('/api/save-template').send({ 
        telegram_id: '123', 
        html_content: '<p>Saved</p>' 
      });
      
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(supabase.update).toHaveBeenCalledWith({ custom_template: '<p>Saved</p>' });
    });
  });
});
