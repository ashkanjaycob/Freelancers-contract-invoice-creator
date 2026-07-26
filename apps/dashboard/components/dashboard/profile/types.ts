export type VerificationStatus = "confirmed" | "under_review" | "rejected" | "unverified";

export interface UserProfileData {
  fullName: string;
  email: string;
  phoneCountryCode: string;
  phone: string;
  taxId: string; // VAT / TIN
  streetAddress: string;
  city: string;
  country: string;
  verificationStatus: VerificationStatus;
  idDocumentName?: string;
  idDocumentType?: "passport" | "national_id" | "driver_license";
  uploadedAt?: string;
}
