export interface NewContractFormData {
  // Step 1: Contracting Party Contact Details
  partyType: "individual" | "company";
  partyName: string;
  partyTaxId: string; // VAT / TIN number
  partyEmail: string;
  phoneCountryCode: string;
  partyPhone: string;
  partyTelegram: string;

  // Address
  country: string;
  city: string;
  streetAddress: string;

  // Step 2: Terms, Financials & Content
  contractType: string;
  currency: string;
  serviceDescription: string;
  totalAmount: string;
  depositAmount: string;
  templateId: string;
  customTerms: string;
  paymentMethod: "monthly_recurring" | "deposit_percentage" | string;
  expirationDate: string;
  governingLawCountry: string;

  // Step 3: Signature Settings
  authMethod: "email_otp" | "sms_otp" | "none";
  requireWitness: boolean;
  signingOrder: "sequential" | "parallel";

  // Step 5: Notification Methods
  notifyViaEmail: boolean;
  notifyViaWhatsApp: boolean;
  notifyViaTelegram: boolean;
  customMessage: string;
}

export type StepNumber = 1 | 2 | 3 | 4 | 5;

export interface StepItem {
  number: StepNumber;
  title: string;
  description: string;
}
