"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Select from "react-select";
import countryList from "react-select-country-list";
import { useMemo } from "react";

function ContractForm() {
  const searchParams = useSearchParams();
  const [telegramId, setTelegramId] = useState<string | null>(
    searchParams.get("id"),
  );

  const [formData, setFormData] = useState({
    other_name: "",
    other_address: "",
    other_vat: "",
    other_email: "",
    other_phone: "",
    total_amount: "",
    deposit_amount: "",
    service_description: "",
    currency: "USD",
    country_name: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const countryOptions = useMemo(() => countryList().getData(), []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tg = (window as any).Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user?.id) {
        const userId = tg.initDataUnsafe.user.id.toString();
        // Avoid calling setState synchronously during render/effect initialization
        setTimeout(() => {
          setTelegramId(userId);
        }, 0);
      }
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear validation error when user types
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCountryChange = (
    selectedOption: { label: string; value: string } | null,
  ) => {
    setFormData((prev) => ({
      ...prev,
      country_name: selectedOption ? selectedOption.label : "",
    }));
    if (formErrors["country_name"]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors["country_name"];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!telegramId) {
      setErrorMessage(
        "Missing Telegram ID. Please open this form inside the Telegram bot.",
      );
      setStatus("error");
      return;
    }

    // Validation
    const errors: Record<string, string> = {};
    const requiredFields = [
      "other_name",
      "other_address",
      "other_vat",
      "other_email",
      "other_phone",
      "service_description",
      "total_amount",
      "currency",
      "deposit_amount",
      "country_name",
    ];
    requiredFields.forEach((field) => {
      if (
        !formData[field as keyof typeof formData] ||
        String(formData[field as keyof typeof formData]).trim() === ""
      ) {
        errors[field] = "This field is required";
      }
    });

    let currentError = "";

    if (!errors['total_amount']) {
      const amt = Number(formData.total_amount);
      if (isNaN(amt) || amt < 10 || amt > 100000) {
        errors['total_amount'] = 'Amount must be between 10 and 100,000';
      }
    }
    if (!errors["deposit_amount"] && isNaN(Number(formData.deposit_amount))) {
      errors["deposit_amount"] = "Valid number required";
    }

    if (
      !errors["total_amount"] &&
      !errors["deposit_amount"] &&
      Number(formData.deposit_amount) > Number(formData.total_amount)
    ) {
      errors["deposit_amount"] = "Deposit cannot exceed total amount";
      currentError = "Deposit amount cannot exceed total amount.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      if (!currentError) {
        currentError = "Please fill in all required fields highlighted in red.";
      }
      setErrorMessage(currentError);
      setStatus("error");
      // Show native alert in miniapp
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const tg = (window as any).Telegram?.WebApp;
      try {
        if (
          tg?.isVersionAtLeast &&
          tg.isVersionAtLeast("6.2") &&
          tg.showAlert
        ) {
          tg.showAlert(currentError);
        } else {
          alert(currentError);
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        alert(currentError);
      }
      return;
    }

    setFormErrors({});
    setStatus("loading");
    setErrorMessage("");

    try {
      const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(
        /\/+$/,
        "",
      );
      const response = await fetch(`${API_URL}/api/create-contract-webapp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telegram_id: telegramId, ...formData }),
      });

      if (!response.ok) {
        throw new Error("Failed to create contract");
      }

      setStatus("success");

      setTimeout(() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const tg = (window as any).Telegram?.WebApp;
        if (tg) {
          tg.close();
        } else {
          window.close();
        }
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  const labelClass =
    "block text-sm font-medium mb-1 text-[var(--tg-theme-text-color,#333)]";
  const getInputClass = (fieldName: string) => {
    const base =
      "w-full p-3 rounded-xl border bg-[var(--tg-theme-bg-color,#fff)] text-[var(--tg-theme-text-color,#000)] focus:outline-none focus:ring-2 focus:ring-[var(--tg-theme-button-color,#007bff)] transition-shadow ";
    return (
      base +
      (formErrors[fieldName]
        ? "border-red-500 ring-1 ring-red-500"
        : "border-[var(--tg-theme-hint-color,#ccc)]")
    );
  };

  if (status === "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-(--tg-theme-secondary-bg-color,#f3f4f6) text-(--tg-theme-text-color,#000)">
        <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mb-4 text-3xl">
          ✓
        </div>
        <h2 className="text-2xl font-bold mb-2">Contract Created!</h2>
        <p className="text-center opacity-80">
          Generating PDF... You can close this window.
        </p>
      </div>
    );
  }

  const remainingAmount =
    Number(formData.total_amount || 0) - Number(formData.deposit_amount || 0);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-(--tg-theme-secondary-bg-color,#f3f4f6) text-(--tg-theme-text-color,#000)">
      <div className="max-w-md mx-auto bg-(--tg-theme-bg-color,#fff) rounded-2xl shadow-sm p-6 border border-(--tg-theme-hint-color,#eee)">
        <h1 className="text-2xl font-bold mb-1 text-center">Fast E Bot</h1>
        <h1 className="text-2xl font-bold mb-6 text-center">New Contract</h1>
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <fieldset disabled={status === "loading"} className="space-y-6">
            {/* Client Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-(--tg-theme-button-color,#007bff) border-b border-(--tg-theme-hint-color,#eee) pb-2">
                Client Details
              </h2>

              <div>
                <label className={labelClass}>Client Name / Company *</label>
                <input
                  required
                  type="text"
                  name="other_name"
                  value={formData.other_name}
                  onChange={handleChange}
                  className={getInputClass("other_name")}
                  placeholder="Jane Smith or Globex Corp"
                />
                {formErrors.other_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.other_name}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Client Address *</label>
                <input
                  required
                  type="text"
                  name="other_address"
                  value={formData.other_address}
                  onChange={handleChange}
                  className={getInputClass("other_address")}
                  placeholder="456 Oak Ave, City, Country"
                />
                {formErrors.other_address && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.other_address}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  Client VAT / Tax ID (or N/A) *
                </label>
                <input
                  required
                  type="text"
                  name="other_vat"
                  value={formData.other_vat}
                  onChange={handleChange}
                  className={getInputClass("other_vat")}
                  placeholder="N/A"
                />
                {formErrors.other_vat && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.other_vat}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Client Email Address *</label>
                <input
                  required
                  type="email"
                  name="other_email"
                  value={formData.other_email}
                  onChange={handleChange}
                  className={getInputClass("other_email")}
                  placeholder="client@example.com"
                />
                {formErrors.other_email && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.other_email}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Client Phone Number *</label>
                <input
                  required
                  type="tel"
                  name="other_phone"
                  value={formData.other_phone}
                  onChange={handleChange}
                  className={getInputClass("other_phone")}
                  placeholder="+44 7123 456789"
                />
                {formErrors.other_phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.other_phone}
                  </p>
                )}
              </div>
            </div>

            {/* Contract Details */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-(--tg-theme-button-color,#007bff) border-b border-(--tg-theme-hint-color,#eee) pb-2">
                Contract Terms
              </h2>

              <div>
                <label className={labelClass}>Services Description *</label>
                <textarea
                  required
                  name="service_description"
                  value={formData.service_description}
                  onChange={handleChange}
                  rows={3}
                  className={getInputClass("service_description")}
                  placeholder="Describe the specific services for this contract..."
                />
                {formErrors.service_description && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.service_description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Total Amount *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0"
                    name="total_amount"
                    value={formData.total_amount}
                    onChange={handleChange}
                    className={getInputClass("total_amount")}
                    placeholder="1500"
                  />
                  {formErrors.total_amount && (
                    <p className="text-red-500 text-xs mt-1">
                      {formErrors.total_amount}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Currency *</label>
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className={getInputClass("currency")}
                  >
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                  {formErrors.currency && (
                    <p className="text-red-500 text-xs mt-1">
                      {formErrors.currency}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Deposit Amount Paid Upfront *
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  name="deposit_amount"
                  value={formData.deposit_amount}
                  onChange={handleChange}
                  className={getInputClass("deposit_amount")}
                  placeholder="500"
                />
                {formErrors.deposit_amount && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.deposit_amount}
                  </p>
                )}
              </div>

              {formData.total_amount && (
                <div className="p-3 bg-(--tg-theme-secondary-bg-color,#f8f9fa) rounded-lg text-sm border border-(--tg-theme-hint-color,#eee) flex justify-between">
                  <span className="font-medium">Remaining Balance:</span>
                  <span className="font-bold text-(--tg-theme-button-color,#007bff)">
                    {remainingAmount > 0 ? remainingAmount.toFixed(2) : "0.00"}{" "}
                    {formData.currency}
                  </span>
                </div>
              )}

              <div>
                <label className={labelClass}>Governing Law (Country) *</label>
                <Select
                  instanceId="country-select"
                  options={countryOptions}
                  value={
                    countryOptions.find(
                      (o) => o.label === formData.country_name,
                    ) || null
                  }
                  onChange={handleCountryChange}
                  menuPortalTarget={
                    typeof document !== "undefined" ? document.body : null
                  }
                  menuPosition="fixed"
                  styles={{
                    control: (base) => ({
                      ...base,
                      padding: "2px",
                      borderRadius: "0.75rem",
                      borderColor: formErrors.country_name
                        ? "rgb(239, 68, 68)"
                        : "var(--tg-theme-hint-color,#ccc)",
                      backgroundColor: "var(--tg-theme-bg-color,#fff)",
                      color: "var(--tg-theme-text-color,#000)",
                    }),
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    menu: (base) => ({
                      ...base,
                      backgroundColor: "var(--tg-theme-bg-color,#fff)",
                      zIndex: 9999,
                    }),
                    option: (base, state) => ({
                      ...base,
                      backgroundColor: state.isFocused
                        ? "var(--tg-theme-secondary-bg-color,#f3f4f6)"
                        : "var(--tg-theme-bg-color,#fff)",
                      color: "var(--tg-theme-text-color,#000)",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "var(--tg-theme-text-color,#000)",
                    }),
                    input: (base) => ({
                      ...base,
                      color: "var(--tg-theme-text-color,#000)",
                    }),
                  }}
                  placeholder="Search and select..."
                />
                {formErrors.country_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {formErrors.country_name}
                  </p>
                )}
              </div>
            </div>

            {status === "error" && (
              <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full p-4 rounded-xl font-bold text-(--tg-theme-button-text-color,#fff) bg-(--tg-theme-button-color,#007bff) hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {status === "loading" ? "Creating..." : "Create Contract"}
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

export default function ContractPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <ContractForm />
    </Suspense>
  );
}
