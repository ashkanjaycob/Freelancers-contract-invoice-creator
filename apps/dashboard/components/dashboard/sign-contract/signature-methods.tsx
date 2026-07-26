"use client";

import * as React from "react";
import { PenTool, Keyboard, Upload, Image as ImageIcon, Check } from "lucide-react";
import { SignatureCanvas } from "./signature-canvas";
import { SignatureTab, SignatureData } from "./types";

interface SignatureMethodsProps {
  signatureData: SignatureData;
  setSignatureData: React.Dispatch<React.SetStateAction<SignatureData>>;
}

export function SignatureMethods({
  signatureData,
  setSignatureData,
}: SignatureMethodsProps) {
  const [activeTab, setActiveTab] = React.useState<SignatureTab>("draw");
  const [typedInput, setTypedInput] = React.useState(signatureData.typedName || "");
  const [fontChoice, setFontChoice] = React.useState<"dancing" | "greatVibes" | "sacramento">("dancing");

  const handleTabChange = (tab: SignatureTab) => {
    setActiveTab(tab);
    setSignatureData((prev) => ({ ...prev, method: tab }));
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTypedInput(val);
    setSignatureData((prev) => ({
      ...prev,
      method: "type",
      typedName: val,
      fontStyle: fontChoice,
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setSignatureData((prev) => ({
          ...prev,
          method: "upload",
          uploadedImageUrl: url,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      {/* Signature Method Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-muted/60 border border-border/60">
        <button
          type="button"
          onClick={() => handleTabChange("draw")}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "draw"
              ? "bg-card text-foreground shadow-2xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <PenTool className="w-3.5 h-3.5" /> Draw
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("type")}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "type"
              ? "bg-card text-foreground shadow-2xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Keyboard className="w-3.5 h-3.5" /> Type Name
        </button>

        <button
          type="button"
          onClick={() => handleTabChange("upload")}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            activeTab === "upload"
              ? "bg-card text-foreground shadow-2xs"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Upload className="w-3.5 h-3.5" /> Upload Image
        </button>
      </div>

      {/* Method 1: Draw Signature Canvas */}
      {activeTab === "draw" && (
        <SignatureCanvas
          onSignatureChange={(url) =>
            setSignatureData((prev) => ({
              ...prev,
              method: "draw",
              drawDataUrl: url || undefined,
            }))
          }
        />
      )}

      {/* Method 2: Type Signature Input */}
      {activeTab === "type" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Type Your Full Name
            </label>
            <input
              type="text"
              value={typedInput}
              onChange={handleTypeChange}
              placeholder="e.g. John Doe"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-background border border-border/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Cursive Font Style Choices */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Select Signature Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: "dancing", label: "Classic Cursive", fontClass: "font-serif italic tracking-wide" },
                { id: "greatVibes", label: "Formal Script", fontClass: "font-serif italic tracking-wider font-bold" },
                { id: "sacramento", label: "Modern Signature", fontClass: "font-mono italic tracking-tight" },
              ].map((style) => (
                <div
                  key={style.id}
                  onClick={() => {
                    setFontChoice(style.id as "dancing" | "greatVibes" | "sacramento");
                    setSignatureData((prev) => ({
                      ...prev,
                      method: "type",
                      typedName: typedInput,
                      fontStyle: style.id as "dancing" | "greatVibes" | "sacramento",
                    }));
                  }}
                  className={`p-3 rounded-xl border cursor-pointer text-center space-y-1 transition-all ${
                    fontChoice === style.id
                      ? "border-foreground bg-secondary/80 shadow-2xs"
                      : "border-border/60 bg-background/60 hover:border-border"
                  }`}
                >
                  <div className="text-[10px] text-muted-foreground">{style.label}</div>
                  <div className={`text-base text-foreground ${style.fontClass} truncate`}>
                    {typedInput || "John Doe"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Method 3: Upload Signature File */}
      {activeTab === "upload" && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <label className="block p-6 rounded-2xl border-2 border-dashed border-border/80 bg-background/50 hover:bg-muted/40 cursor-pointer text-center space-y-2 transition-all">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto text-muted-foreground">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-foreground">
              Click to Upload Signature Image
            </div>
            <div className="text-[11px] text-muted-foreground">
              Supports PNG, JPG, or SVG (transparent background recommended)
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {signatureData.uploadedImageUrl && (
            <div className="p-3 rounded-xl border border-border bg-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={signatureData.uploadedImageUrl}
                  alt="Uploaded signature preview"
                  className="w-16 h-10 object-contain rounded bg-background border p-1"
                />
                <span className="text-xs font-medium text-foreground truncate">
                  Signature Image Uploaded
                </span>
              </div>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-xs flex items-center gap-1 shrink-0">
                <Check className="w-3.5 h-3.5" /> Ready
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
