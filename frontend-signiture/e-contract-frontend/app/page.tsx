"use client";
import React, { useRef, useState, useEffect, Suspense } from "react";
import SignatureCanvas from "react-signature-canvas";
import { useSearchParams } from "next/navigation";

function SignatureForm() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sigCanvas = useRef<any>({});
  const searchParams = useSearchParams();
  const contractId = searchParams.get("id");
  const profileId = searchParams.get("profile_id");
  const [ipAddress, setIpAddress] = useState("");

  // Email verification state
  const [verificationEmail, setVerificationEmail] = useState("");
  const [isVerified, setIsVerified] = useState(!!profileId);
  const [expectedSignerName, setExpectedSignerName] = useState("");
  const [creatorEmail, setCreatorEmail] = useState("");
  const [expectedSignerEmail, setExpectedSignerEmail] = useState("");
  const [verificationError, setVerificationError] = useState("");

  // New State for UX
  const [submitStatus, setSubmitStatus] = useState<
    | "fetching"
    | "idle"
    | "loading"
    | "success"
    | "error"
    | "already_signed"
    | "self_sign_blocked"
  >(profileId || !contractId ? "idle" : "fetching");
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch client IP and check contract status on load
  useEffect(() => {
    // 1. Fetch IP
    fetch("https://api.ipify.org?format=json")
      .then((response) => response.json())
      .then((data) => setIpAddress(data.ip))
      .catch((err) => console.error("Error fetching IP:", err));

    // 2. Check Contract Status
    const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(
      /\/+$/,
      "",
    );
    if (profileId) {
      return;
    }

    if (!contractId) {
      return;
    }
    fetch(`${API_URL}/api/contract/${contractId}/status`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "Signed") {
          setSubmitStatus("already_signed");
        } else {
          setSubmitStatus("idle");
          // Store contract info for email verification
          if (data.creator_email)
            setCreatorEmail(data.creator_email.toLowerCase().trim());
          if (data.expected_signer_email)
            setExpectedSignerEmail(
              data.expected_signer_email.toLowerCase().trim(),
            );
          if (data.expected_signer_name)
            setExpectedSignerName(data.expected_signer_name);
        }
      })
      .catch((err) => {
        console.error("Error fetching status:", err);
        setSubmitStatus("idle");
      });
  }, [contractId, profileId]);

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const email = verificationEmail.toLowerCase().trim();
    setVerificationError("");

    if (!email) {
      setVerificationError("Please enter your email address.");
      return;
    }

    // Check if this is the creator's email
    if (creatorEmail && email === creatorEmail) {
      setSubmitStatus("self_sign_blocked");
      return;
    }

    // Check if email matches expected signer
    if (expectedSignerEmail && email !== expectedSignerEmail) {
      setVerificationError(
        "This email does not match the expected signer for this contract. Please use the email that was specified when the contract was created.",
      );
      return;
    }

    // Verified!
    setIsVerified(true);
  };

  const clearSignature = () => {
    sigCanvas.current.clear();
  };

  const saveSignature = async () => {
    if (sigCanvas.current.isEmpty()) {
      alert("Please draw your signature first.");
      return;
    }
    if (!contractId && !profileId) {
      alert("Invalid link (ID is missing).");
      return;
    }

    setSubmitStatus("loading");
    setErrorMessage("");

    // 1. Extract signature to Base64
    const signatureBase64 = sigCanvas.current
      .getTrimmedCanvas()
      .toDataURL("image/png");

    // 2. Gather legal security data
    const securityData: Record<string, string> = {
      ip: ipAddress,
      userAgent:
        typeof window !== "undefined" ? window.navigator.userAgent : "",
      timestamp: new Date().toISOString(),
    };

    const payload = {
      contractId: contractId,
      signature: signatureBase64,
      securityLog: securityData,
      signerEmail: verificationEmail.toLowerCase().trim(),
    };

    try {
      let response;
      const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(
        /\/+$/,
        "",
      );

      if (profileId) {
        response = await fetch(`${API_URL}/api/save-profile-signature`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            telegram_id: profileId,
            signature: signatureBase64,
          }),
        });
      } else {
        response = await fetch(`${API_URL}/api/sign-contract`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        if (errorData?.error === "self_sign_blocked") {
          setSubmitStatus("self_sign_blocked");
          return;
        }
        if (errorData?.error === "email_mismatch") {
          setSubmitStatus("error");
          setErrorMessage(
            errorData.message || "Email does not match the expected signer.",
          );
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      setSubmitStatus("success");

      // Attempt to auto-close the window after a short delay
      setTimeout(() => {
        try {
          window.close();
        } catch (e) {
          console.error("Could not auto-close window", e);
        }
      }, 3000);
    } catch (error) {
      console.error("API Error:", error);
      setSubmitStatus("error");
      setErrorMessage("An error occurred while submitting. Please try again.");
    }
  };

  return (
    <>
      {/* Full screen lock/loading overlay */}
      {submitStatus !== "idle" && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-75 text-white p-4 backdrop-blur-sm transition-all duration-300">
          {submitStatus === "fetching" && (
            <div className="flex flex-col items-center animate-pulse">
              <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-semibold tracking-wide">
                Loading Contract...
              </h2>
            </div>
          )}
          {submitStatus === "already_signed" && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  ></path>
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-blue-400 mb-2">
                Already Signed
              </h2>
              <p className="text-gray-200 text-lg mb-6">
                This contract has already been securely signed and finalized.
              </p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">
                  You can now safely close this page.
                </p>
              </div>
            </div>
          )}
          {submitStatus === "self_sign_blocked" && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                  ></path>
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-amber-400 mb-2">
                Cannot Sign
              </h2>
              <p className="text-gray-200 text-lg mb-4">
                This email belongs to the contract creator. You cannot sign your
                own contract.
              </p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">
                  Please forward the signing link to the other party (your
                  client or contractor) so they can sign it.
                </p>
              </div>
              <button
                onClick={() => window.close()}
                className="px-8 py-3 bg-white text-gray-900 rounded-lg font-bold shadow hover:bg-gray-200 transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
          {submitStatus === "loading" && (
            <div className="flex flex-col items-center animate-pulse">
              <div className="w-16 h-16 border-4 border-t-transparent border-white rounded-full animate-spin mb-6"></div>
              <h2 className="text-2xl font-semibold tracking-wide">
                Submitting Signature...
              </h2>
              <p className="text-sm mt-3 opacity-80">
                Please wait and do not close this page.
              </p>
            </div>
          )}
          {submitStatus === "success" && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-2">
                Signature Saved!
              </h2>
              <p className="text-gray-200 text-lg mb-6">
                Your signature has been successfully registered to the contract.
              </p>
              <div className="bg-white/10 rounded-lg p-4 mb-6 border border-white/20">
                <p className="text-gray-100 font-medium">
                  You can now safely close this page and return to Telegram.
                </p>
              </div>
              <button
                onClick={() => window.close()}
                className="px-8 py-3 bg-white text-gray-900 rounded-lg font-bold shadow hover:bg-gray-200 transition-colors"
              >
                Close Window
              </button>
            </div>
          )}
          {submitStatus === "error" && (
            <div className="flex flex-col items-center text-center max-w-sm">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-500/30">
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-red-400 mb-2">
                Submission Failed
              </h2>
              <p className="text-gray-200 text-lg mb-6">{errorMessage}</p>
              <button
                onClick={() => setSubmitStatus("idle")}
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
            {profileId ? "Your Profile Signature" : "Contract E-Signature"}
          </h1>

          {/* EMAIL VERIFICATION STEP - Only for contract signing, not profile */}
          {!profileId && !isVerified && submitStatus === "idle" && (
            <div className="mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-blue-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                  <div>
                    <h3 className="font-semibold text-blue-800 text-sm">
                      Identity Verification Required
                    </h3>
                    <p className="text-blue-700 text-sm mt-1">
                      {expectedSignerName
                        ? `This contract is waiting for ${expectedSignerName} to sign. Please verify your identity by entering your email address below.`
                        : "Please verify your identity by entering your email address to proceed with signing."}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleVerifyEmail} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={verificationEmail}
                    onChange={(e) => {
                      setVerificationEmail(e.target.value);
                      setVerificationError("");
                    }}
                    placeholder="Enter the email used in this contract"
                    className={`w-full p-3 rounded-xl border bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow ${verificationError ? "border-red-500 ring-1 ring-red-500" : "border-gray-300"}`}
                  />
                </div>

                {verificationError && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {verificationError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full p-3 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Verify & Continue to Sign
                </button>
              </form>
            </div>
          )}

          {/* SIGNATURE SECTION - Only shown after verification */}
          {isVerified && (
            <>
              {/* Contract Text Display */}
              <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-6 text-sm text-gray-700 leading-relaxed text-justify">
                <p>
                  {profileId
                    ? "Please draw your signature below. This signature will be saved to your profile and automatically applied to all future contracts you create. You can edit it at any time."
                    : "Please review the contract details carefully and draw your signature below to finalize and sign this document."}
                </p>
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
                    canvasProps={{
                      className: "w-full h-48 sm:h-64 cursor-crosshair",
                    }}
                  />
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex justify-between items-center gap-4">
                <button
                  onClick={clearSignature}
                  disabled={submitStatus !== "idle"}
                  className="px-4 py-2 text-sm text-red-600 border border-red-600 rounded hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear Signature
                </button>

                <button
                  onClick={saveSignature}
                  disabled={submitStatus !== "idle"}
                  className="px-6 py-2 text-white bg-green-600 rounded shadow hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Submit Signature
                </button>
              </div>
            </>
          )}

          <div className="mt-8 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              Powered by{" "}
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
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
          <div className="text-xl text-gray-600">Loading...</div>
        </div>
      }
    >
      <SignatureForm />
    </Suspense>
  );
}
