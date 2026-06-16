'use client'; 
import React, { useRef, useState, useEffect, Suspense } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useSearchParams } from 'next/navigation';

function SignatureForm() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sigCanvas = useRef<any>({});
  const searchParams = useSearchParams();
  const contractId = searchParams.get('id'); // خواندن آیدی از لینک
  const [ipAddress, setIpAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // دریافت آدرس IP مشتری به محض باز شدن صفحه
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(response => response.json())
      .then(data => setIpAddress(data.ip))
      .catch(err => console.error('خطا در دریافت IP:', err));
  }, []);

  const clearSignature = () => {
    sigCanvas.current.clear();
  };

  const saveSignature = async () => {
    if (sigCanvas.current.isEmpty()) {
      alert('لطفاً ابتدا قرارداد را امضا کنید.');
      return;
    }
    if (!contractId) {
      alert('لینک قرارداد نامعتبر است (ID وجود ندارد).');
      return;
    }

    setIsSubmitting(true);

    // ۱. استخراج تصویر امضا به فرمت متن (Base64)
    const signatureBase64 = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
    
    // ۲. جمع‌آوری داده‌های امنیتی حقوقی
    const securityData = {
      ip: ipAddress,
      userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : '', // مدل گوشی و مرورگر مشتری
      timestamp: new Date().toISOString(),   // زمان دقیق
    };

    const payload = {
      contractId: contractId,
      signature: signatureBase64,
      securityLog: securityData
    };

    try {
      // ارسال اطلاعات به بک‌اند Node.js شما
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3000'}/api/sign-contract`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      alert('✅ قرارداد شما با موفقیت امضا و ثبت شد!');
    } catch (error) {
      console.error('API Error:', error);
      alert('❌ خطایی در ثبت امضا رخ داد. لطفاً مجدداً تلاش کنید.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8" dir="rtl">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6">
        
        {/* هدر قرارداد */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          تایید و امضای قرارداد
        </h1>

        {/* بخش نمایش متن قرارداد (در نسخه نهایی از دیتابیس خوانده می‌شود) */}
        <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-6 text-sm text-gray-700 leading-relaxed text-justify">
          <p>اینجانب با مطالعه کامل شرایط مندرج در فایل قرارداد، صحت اطلاعات و تعهدات مالی خود را تایید می‌نمایم...</p>
        </div>

        {/* بوم امضا (Canvas) */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            لطفاً در کادر زیر با انگشت (یا موس) امضا کنید:
          </label>
          <div className="border-2 border-dashed border-gray-400 rounded bg-gray-50">
            {/* @ts-expect-error: React 19 typing compatibility issue */}
            <SignatureCanvas 
              ref={sigCanvas}
              penColor="blue"
              canvasProps={{ className: 'w-full h-48 sm:h-64 cursor-crosshair' }} 
            />
          </div>
        </div>

        {/* دکمه‌های کنترل */}
        <div className="flex justify-between items-center gap-4">
          <button 
            onClick={clearSignature}
            className="px-4 py-2 text-sm text-red-600 border border-red-600 rounded hover:bg-red-50 transition"
          >
            پاک کردن امضا
          </button>
          
          <button 
            onClick={saveSignature}
            disabled={isSubmitting}
            className="px-6 py-2 text-white bg-green-600 rounded shadow hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {isSubmitting ? 'در حال ثبت...' : 'تایید نهایی و ثبت'}
          </button>
        </div>

      </div>
    </div>
  );
}

// برای رفع خطای Next.js باید کامپوننت را در Suspense قرار دهیم
export default function SignaturePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans" dir="rtl"><div className="text-xl text-gray-600">در حال بارگذاری...</div></div>}>
      <SignatureForm />
    </Suspense>
  );
}