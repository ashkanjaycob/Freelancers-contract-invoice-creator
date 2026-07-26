"use client";

import * as React from "react";
import { ShieldCheck, FileCheck, UploadCloud, CheckCircle2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VerificationStatus } from "./types";

interface IdentityUploaderProps {
  status: VerificationStatus;
  onUploadSuccess: (fileName: string) => void;
}

export function IdentityUploader({
  status,
  onUploadSuccess,
}: IdentityUploaderProps) {
  const [docType, setDocType] = React.useState<"passport" | "national_id" | "driver_license">("passport");
  const [uploadedFile, setUploadedFile] = React.useState<string | null>(
    status === "confirmed" ? "passport_scan_verified.pdf" : null
  );
  const [isUploading, setIsUploading] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(20);

      const timer1 = setTimeout(() => setUploadProgress(60), 400);
      const timer2 = setTimeout(() => {
        setUploadProgress(100);
        setIsUploading(false);
        setUploadedFile(file.name);
        onUploadSuccess(file.name);
      }, 900);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  };

  const handleRemove = () => {
    setUploadedFile(null);
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card shadow-2xs space-y-5">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-foreground/80" /> Identity Verification & Legal KYC
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Upload government identity documents to confirm contract authenticity and legal validity.
          </p>
        </div>
      </div>

      {/* Select Document Type */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-foreground">
          Select Identity Document Type
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "passport", label: "International Passport" },
            { id: "national_id", label: "National ID Card" },
            { id: "driver_license", label: "Driver's License" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDocType(item.id as "passport" | "national_id" | "driver_license")}
              className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                docType === item.id
                  ? "border-foreground bg-secondary/80 text-foreground font-semibold shadow-2xs"
                  : "border-border/60 bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="text-xs">{item.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Uploader Box */}
      {!uploadedFile && !isUploading && (
        <label className="block p-8 rounded-2xl border-2 border-dashed border-border/80 bg-background/50 hover:bg-muted/40 cursor-pointer text-center space-y-2.5 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mx-auto text-muted-foreground border border-border">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-foreground">
              Click or drag government ID file to upload
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              Supports high-resolution PDF, PNG, or JPG (Max size 15MB)
            </div>
          </div>
          <input
            type="file"
            accept="image/*,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}

      {/* Uploading Progress Bar */}
      {isUploading && (
        <div className="p-6 rounded-2xl border border-border bg-background space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-foreground">
            <span className="flex items-center gap-2">
              <UploadCloud className="w-4 h-4 text-primary animate-bounce" /> Uploading Document...
            </span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Uploaded File Item */}
      {uploadedFile && !isUploading && (
        <div className="p-4 rounded-xl border border-border bg-secondary/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center shrink-0">
              <FileCheck className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-foreground truncate">{uploadedFile}</div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 mt-0.5">
                <span className="capitalize">{docType.replace("_", " ")}</span> •
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> Ready for verification
                </span>
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            size="icon-sm"
            onClick={handleRemove}
            className="rounded-lg text-muted-foreground hover:text-destructive shrink-0 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
