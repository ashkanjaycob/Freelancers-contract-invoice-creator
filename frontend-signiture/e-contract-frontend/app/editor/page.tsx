'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const defaultTemplate = `
<h2 class="ql-align-center">Independent Contractor Agreement</h2>
<p class="ql-align-center">Effective Date: [Date]</p>
<hr>
<h3>Article 1: The Parties</h3>
<p>This Agreement is entered into by and between:</p>
<p><br></p>
<p><strong>Client:</strong> [Employer Name]</p>
<p>Address: [Employer Address]</p>
<p>VAT/Tax ID: [Employer VAT]</p>
<p>Email: [Employer Email] | Phone: [Employer Phone]</p>
<p><br></p>
<p><strong>Independent Contractor:</strong> [Contractor Name]</p>
<p>Address: [Contractor Address]</p>
<p>VAT/Tax ID: [Contractor VAT]</p>
<p>Email: [Contractor Email] | Phone: [Contractor Phone]</p>
<p><br></p>
<h3>Article 2: Scope of Services</h3>
<p>The Contractor agrees to provide the following services to the Client with the highest professional standards:</p>
<p><br></p>
<p><em>[Service Description]</em></p>
<p><br></p>
<p>(Any additional details or specifications will be attached as an addendum to this Agreement).</p>
<p><br></p>
<h3>Article 3: Compensation &amp; Payment Terms</h3>
<p><strong>Total Fee:</strong> For the services rendered, the Client agrees to pay the Contractor a total of <strong>[Total Amount]</strong>, exclusive of VAT (if applicable).</p>
<p><strong>Upfront Deposit:</strong> A non-refundable deposit of <strong>[Deposit Amount]</strong> is required before the commencement of any work.</p>
<p><strong>Remaining Balance (Net 14):</strong> The remaining balance of <strong>[Remaining Amount]</strong> shall be paid within 14 days upon delivery of the final invoice. Late payments may be subject to statutory late payment interest.</p>
<p><br></p>
<h3>Article 4: Independent Contractor Status</h3>
<p>The Parties expressly agree that the Contractor is an independent entity. This Agreement does not create an employer-employee relationship, partnership, or joint venture. The Contractor is solely responsible for paying their own local taxes, social security, and insurance.</p>
<p><br></p>
<h3>Article 5: Intellectual Property</h3>
<p>Upon full and final payment of all fees outlined in Article 3, all intellectual property rights, copyrights, and ownership of the final deliverables shall be fully and permanently transferred to the Client.</p>
<p><br></p>
<h3>Article 6: Confidentiality &amp; GDPR Compliance</h3>
<p>The Contractor agrees to keep all proprietary business information of the Client strictly confidential. Both Parties agree to comply fully with the General Data Protection Regulation (GDPR) regarding the processing of any personal data under this Agreement.</p>
<p><br></p>
<h3>Article 7: Termination</h3>
<p>Either Party may terminate this Agreement at any time by providing a 14-day written notice. In the event of termination, the Client shall compensate the Contractor for all services satisfactorily performed up to the date of termination.</p>
<p><br></p>
<h3>Article 8: Governing Law</h3>
<p>This Agreement shall be governed by and construed in accordance with the laws of <strong>[Country]</strong>. Any disputes arising from this Agreement shall be subject to the exclusive jurisdiction of its courts.</p>
`;

function EditorContent() {
  const searchParams = useSearchParams();
  const telegram_id = searchParams.get('telegram_id');

  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!telegram_id) {
      setLoading(false);
      return;
    }

    const fetchTemplate = async () => {
      try {
        const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        const res = await fetch(`${API_BASE}/api/get-template?telegram_id=${telegram_id}`);
        const data = await res.json();
        
        if (data.template) {
          setContent(data.template);
        } else {
          setContent(defaultTemplate);
        }
      } catch (err) {
        console.error('Failed to load template:', err);
        setContent(defaultTemplate);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();
  }, [telegram_id]);

  const requiredPlaceholders = [
    '[Date]', 
    '[Employer Name]', '[Employer Address]', '[Employer VAT]', '[Employer Email]', '[Employer Phone]',
    '[Contractor Name]', '[Contractor Address]', '[Contractor VAT]', '[Contractor Email]', '[Contractor Phone]',
    '[Service Description]', '[Total Amount]', '[Deposit Amount]', '[Remaining Amount]', '[Country]'
  ];
  const strippedContent = content.replace(/<[^>]*>/g, '').replace(/&nbsp;/gi, ' ');
  const missingPlaceholders = requiredPlaceholders.filter(p => !strippedContent.includes(p));
  const isValid = missingPlaceholders.length === 0;

  const handleSaveClick = () => {
    if (!telegram_id || !isValid) return;
    setShowModal(true);
  };

  const confirmSave = async () => {
    setShowModal(false);
    setSaving(true);
    setMessage('');
    
    try {
      const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
      const res = await fetch(`${API_BASE}/api/save-template`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telegram_id, html_content: content })
      });
      
      if (res.ok) {
        setMessage('✅ Template saved successfully! You can close this window.');
        
        // Notify Telegram WebApp if possible
        if (typeof window !== 'undefined' && (window as any).Telegram && (window as any).Telegram.WebApp) {
           setTimeout(() => {
             (window as any).Telegram.WebApp.close();
           }, 2000);
        }
      } else {
        setMessage('❌ Failed to save template.');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to save template.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset to the default template? This will erase your current changes.')) {
      setContent(defaultTemplate);
    }
  };

  if (!telegram_id) {
    return <div className="p-8 text-center text-red-500">Error: Invalid Telegram Session</div>;
  }

  if (loading) {
    return <div className="p-8 text-center">Loading editor...</div>;
  }

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link'],
      ['clean']
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto bg-white/60 backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl border border-white/40">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
            Customize Contract
          </h1>
          <p className="text-gray-700 text-lg mb-4">
            Edit your contract exactly how you want it to look. <strong>Do not change or delete</strong> the placeholders like <code className="bg-white/50 px-1 rounded text-blue-800">[Employer Name]</code>, <code className="bg-white/50 px-1 rounded text-blue-800">[Total Amount]</code>, or <code className="bg-white/50 px-1 rounded text-blue-800">[Country]</code>.
          </p>
        </div>

        {!isValid && (
          <div className="mb-4 p-4 rounded-xl bg-red-50/90 border border-red-200 text-red-800 font-medium flex items-center gap-3 animate-pulse">
            <span className="text-xl">⚠️</span>
            <p>You accidentally deleted required placeholders: <strong>{missingPlaceholders.join(', ')}</strong>. Please add them back to save.</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-inner border border-gray-100 mb-6 overflow-hidden text-gray-900">
          <ReactQuill 
            theme="snow" 
            value={content} 
            onChange={setContent} 
            modules={modules}
            className="h-[450px] pb-10 text-lg"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleSaveClick}
            disabled={saving || !isValid}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {saving ? 'Saving...' : 'Save Contract Format'}
          </button>
          
          <button
            onClick={handleReset}
            className="text-gray-600 hover:text-gray-900 bg-white/50 hover:bg-white/80 font-medium py-3 px-6 rounded-xl transition-all border border-transparent hover:border-gray-200"
          >
            Reset to Default
          </button>
        </div>

      {message && (
        <div className="mt-4 p-4 rounded-lg bg-gray-50 border border-gray-200 text-gray-800 font-medium">
          {message}
        </div>
      )}
      
      {/* Liability Warning Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 border border-gray-100 transform transition-all">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="text-3xl">⚖️</span>
            </div>
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-4">Legal Disclaimer</h2>
            <p className="text-gray-600 mb-6 text-center leading-relaxed">
              By modifying the standard contract template, you acknowledge that all legal consequences, liabilities, and discrepancies arising from these changes are your sole responsibility.
            </p>
            <p className="text-gray-800 font-bold mb-8 text-center">
              Do you accept these terms and wish to save?
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmSave}
                className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors shadow-md hover:shadow-lg"
              >
                I Accept, Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Telegram WebApp script injection */}
      <script src="https://telegram.org/js/telegram-web-app.js" async></script>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <EditorContent />
    </Suspense>
  );
}
