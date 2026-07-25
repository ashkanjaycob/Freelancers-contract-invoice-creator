export interface User {
  id: number;
  telegram_id: number;
  full_name: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  email?: string;
  signature?: string;
  vat_id?: string;
  address?: string;
  created_at?: string;
}

export interface Contract {
  id: string;
  employer_name: string;
  contractor_name: string;
  contractor_email?: string;
  contract_title: string;
  contract_text: string;
  payment_amount: number;
  payment_currency: string;
  status: 'Pending' | 'Signed' | 'Rejected' | 'Cancelled';
  payment_ref_number?: string;
  signature_employer?: string;
  signature_contractor?: string;
  created_at: string;
  updated_at?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
