'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const defaultTemplate = `
<h3>Article 1: The Parties</h3>
<p>This Agreement is entered into by and between:</p>
<p><strong>Client:</strong> [Employer]</p>
<p><strong>Independent Contractor:</strong> [Contractor]</p>
<br>
<h3>Article 2: Scope of Services</h3>
<p>The Contractor agrees to provide the following services to the Client with the highest professional standards:</p>
<p><em>[Service]</em></p>
<br>
<h3>Article 3: Compensation & Payment Terms</h3>
<p><strong>Total Fee:</strong> For the services rendered, the Client agrees to pay the Contractor a total of <strong>[Amount]</strong>.</p>
<br>
<h3>Article 4: Governing Law</h3>
<p>This Agreement shall be governed by and construed in accordance with the law.</p>
`;

function EditorContent() {
  const searchParams = useSearchParams();
  const telegram_id = searchParams.get('telegram_id');

  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!telegram_id) {
      setLoading(false);
      return;
    }

    const fetchTemplate = async () => {
      try {
        const res = await fetch(`http://localhost:3000/api/get-template?telegram_id=${telegram_id}`);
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

  const requiredPlaceholders = ['[Employer]', '[Contractor]', '[Amount]', '[Service]'];
  const missingPlaceholders = requiredPlaceholders.filter(p => !content.includes(p));
  const isValid = missingPlaceholders.length === 0;

  const handleSave = async () => {
    if (!telegram_id || !isValid) return;
    setSaving(true);
    setMessage('');
    
    try {
      const res = await fetch('http://localhost:3000/api/save-template', {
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
            Edit your contract exactly how you want it to look. <strong>Do not change or delete</strong> the placeholders like <code className="bg-white/50 px-1 rounded text-blue-800">[Employer]</code>, <code className="bg-white/50 px-1 rounded text-blue-800">[Contractor]</code>, <code className="bg-white/50 px-1 rounded text-blue-800">[Amount]</code>, or <code className="bg-white/50 px-1 rounded text-blue-800">[Service]</code>.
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
            onClick={handleSave}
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
