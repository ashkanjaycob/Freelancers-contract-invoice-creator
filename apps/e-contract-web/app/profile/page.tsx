"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Select from "react-select";
import countryList from "react-select-country-list";
import { useMemo } from "react";

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  initDataUnsafe?: {
    user?: {
      id?: number | string;
    };
  };
  isVersionAtLeast?: (version: string) => boolean;
  showAlert?: (message: string) => void;
}

interface WindowWithTelegram extends Window {
  Telegram?: {
    WebApp: TelegramWebApp;
  };
}

function ProfileForm() {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    role: "contractor",
    full_name: "",
    address: "",
    vat_id: "",
    email: "",
    phone: "",
    country_name: "",
    default_currency: "USD",
    default_service: "",
    tax_rate: "",
    fixed_tax_amount: "",
    income_tax_rate: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const countryOptions = useMemo(() => countryList().getData(), []);

  useEffect(() => {
    // Try to get the user ID from Telegram Web App context if available
    const tg = (window as WindowWithTelegram).Telegram?.WebApp;
    let tid = searchParams.get("id");
    if (tg) {
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user?.id) {
        tid = tg.initDataUnsafe.user.id.toString();
      }
    }

    const API_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(
      /\/+$/,
      "",
    );
    if (tid) {
      fetch(`${API_URL}/api/profile/${tid}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.profile) {
            setFormData({
              role: data.profile.role || "contractor",
              full_name: data.profile.full_name || "",
              address: data.profile.address || "",
              vat_id: data.profile.vat_id || "",
              email: data.profile.email || "",
              phone: data.profile.phone || "",
              country_name: data.profile.country_name || "",
              default_currency: data.profile.default_currency || "USD",
              default_service: data.profile.default_service || "",
              tax_rate: data.profile.tax_rate?.toString() || "",
              fixed_tax_amount: data.profile.fixed_tax_amount?.toString() || "",
              income_tax_rate: data.profile.income_tax_rate?.toString() || "",
            });
          }
        })
        .catch(console.error);
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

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

    let currentTelegramId = searchParams.get("id");
    const tgApp = (window as WindowWithTelegram).Telegram?.WebApp;
    if (tgApp?.initDataUnsafe?.user?.id) {
      currentTelegramId = tgApp.initDataUnsafe.user.id.toString();
    }

    if (!currentTelegramId) {
      setErrorMessage(
        "Missing Telegram ID. Please open this form inside the Telegram bot.",
      );
      setStatus("error");
      return;
    }

    // Validation
    const errors: Record<string, string> = {};
    const requiredFields = [
      "full_name",
      "address",
      "vat_id",
      "email",
      "phone",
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

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setErrorMessage("Please fill in all required fields highlighted in red.");
      setStatus("error");
      const tg = (window as WindowWithTelegram).Telegram?.WebApp;
      try {
        if (
          tg?.isVersionAtLeast &&
          tg.isVersionAtLeast("6.2") &&
          tg.showAlert
        ) {
          tg.showAlert("Please fill in all required fields.");
        } else {
          alert("Please fill in all required fields.");
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        alert("Please fill in all required fields.");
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
      const response = await fetch(`${API_URL}/api/save-profile-webapp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ telegram_id: currentTelegramId, ...formData }),
      });

      if (!response.ok) {
        throw new Error("Failed to save profile");
      }

      setStatus("success");

      // Close the web app after a brief delay
      setTimeout(() => {
        const tg = (window as WindowWithTelegram).Telegram?.WebApp;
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
        <h2 className="text-2xl font-bold mb-2">Profile Saved!</h2>
        <p className="text-center opacity-80">
          You can close this window and return to the bot.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-(--tg-theme-secondary-bg-color,#f3f4f6) text-(--tg-theme-text-color,#000)">
      <div className="max-w-md mx-auto bg-(--tg-theme-bg-color,#fff) rounded-2xl shadow-sm p-6 border border-(--tg-theme-hint-color,#eee)">
        <h1 className="text-2xl font-bold mb-6 text-center">Setup Profile</h1>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <fieldset disabled={status === "loading"} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className={labelClass}>I am primarily a:</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="employer"
                    checked={formData.role === "employer"}
                    onChange={handleChange}
                    className="w-5 h-5 accent-(--tg-theme-button-color,#007bff)"
                  />
                  <span>Client / Employer</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="contractor"
                    checked={formData.role === "contractor"}
                    onChange={handleChange}
                    className="w-5 h-5 accent-(--tg-theme-button-color,#007bff)"
                  />
                  <span>Freelancer</span>
                </label>
              </div>
            </div>

            <div>
              <label className={labelClass}>Full Name / Company Name *</label>
              <input
                required
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className={getInputClass("full_name")}
                placeholder="John Doe or Acme Corp"
              />
            </div>

            <div>
              <label className={labelClass}>Full Physical Address *</label>
              <input
                required
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={getInputClass("address")}
                placeholder="123 Main St, City, Country"
              />
            </div>

            <div>
              <label className={labelClass}>VAT / Tax ID (or N/A) *</label>
              <input
                required
                type="text"
                name="vat_id"
                value={formData.vat_id}
                onChange={handleChange}
                className={getInputClass("vat_id")}
                placeholder="VAT EU123456789"
              />
            </div>

            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={getInputClass("email")}
                placeholder="name@company.com"
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number *</label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={getInputClass("phone")}
                placeholder="+1 234 567 8900"
              />
            </div>

            <div>
              <label className={labelClass}>Country (Governing Law) *</label>
              <Select
                instanceId="country-select-profile"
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

            <div>
              <label className={labelClass}>Default Currency *</label>
              <select
                name="default_currency"
                value={formData.default_currency}
                onChange={handleChange}
                className={getInputClass("default_currency")}
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Default Service Description</label>
              <input
                type="text"
                name="default_service"
                value={formData.default_service}
                onChange={handleChange}
                className={getInputClass("default_service")}
                placeholder="e.g. Web Development"
              />
            </div>

            {/* Invoice Tax Settings */}
            <div className="pt-4 mt-6 border-t border-(--tg-theme-hint-color,#eee)">
              <h2 className="text-xl font-bold mb-4">
                Invoice Settings & Taxes
              </h2>

              <div className="space-y-4">
                <div>
                  <label className={labelClass}>
                    Standard Tax Rate (%){" "}
                    <span className="font-normal text-xs opacity-70">
                      (Added to total)
                    </span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="tax_rate"
                    value={formData.tax_rate}
                    onChange={handleChange}
                    className={getInputClass("tax_rate")}
                    placeholder="e.g. 5"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Fixed Tax / Fee Amount{" "}
                    <span className="font-normal text-xs opacity-70">
                      (Added to total)
                    </span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="fixed_tax_amount"
                    value={formData.fixed_tax_amount}
                    onChange={handleChange}
                    className={getInputClass("fixed_tax_amount")}
                    placeholder="e.g. 50"
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Income / Withholding Tax (%){" "}
                    <span className="font-normal text-xs opacity-70">
                      (Deducted from total)
                    </span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="income_tax_rate"
                    value={formData.income_tax_rate}
                    onChange={handleChange}
                    className={getInputClass("income_tax_rate")}
                    placeholder="e.g. 10"
                  />
                </div>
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
              {status === "loading" ? "Saving..." : "Save Profile"}
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <ProfileForm />
    </Suspense>
  );
}
