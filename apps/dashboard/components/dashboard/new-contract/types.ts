export interface NewContractFormData {
  // Step 1: Party & Contract Info
  title: string;
  contractType: string;
  amount: string;
  partyName: string;
  partyEmail: string;
  partyPhone: string;
  partyTelegram: string;
  partyCompany: string;

  // Step 2: Terms & Content
  templateId: string;
  customTerms: string;
  paymentMethod: string;
  expirationDate: string;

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
