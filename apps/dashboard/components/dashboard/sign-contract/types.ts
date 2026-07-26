export type SignatureTab = "draw" | "type" | "upload";

export type FontStyle = "dancing" | "greatVibes" | "sacramento" | "cursive";

export interface SignatureData {
  method: SignatureTab;
  drawDataUrl?: string;
  typedName?: string;
  fontStyle?: FontStyle;
  uploadedImageUrl?: string;
}

export type SignPageState = "review" | "otp" | "success" | "expired";
