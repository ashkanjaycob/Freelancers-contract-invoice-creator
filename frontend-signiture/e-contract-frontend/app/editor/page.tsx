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

  const handleSave = async () => {
    if (!telegram_id) return;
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
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2 text-[#2c3e50]">Custom Contract Template</h1>
        <p className="text-gray-600 mb-4">
          Edit your contract exactly how you want it to look. <strong>Do not change or delete</strong> the placeholders like <code>[Employer]</code>, <code>[Contractor]</code>, <code>[Amount]</code>, or <code>[Service]</code>, as they will be replaced dynamically when you create a contract.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
        <ReactQuill 
          theme="snow" 
          value={content} 
          onChange={setContent} 
          modules={modules}
          className="h-[500px] pb-10"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-colors disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Template'}
        </button>
        
        <button
          onClick={handleReset}
          className="text-gray-500 hover:text-gray-800 font-medium py-3 px-4 transition-colors"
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
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <EditorContent />
    </Suspense>
  );
}
