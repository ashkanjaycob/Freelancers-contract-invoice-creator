/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Node, mergeAttributes } from '@tiptap/core';

// --- Tiptap Variable Chip Extension ---
const VariableChip = Node.create({
  name: 'variableChip',
  group: 'inline',
  inline: true,
  selectable: true,
  draggable: true,
  atom: true,
  
  addAttributes() {
    return {
      label: { default: 'Variable' },
      color: { default: '#007bff' }
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-variable]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes, { 
      'data-variable': HTMLAttributes.label,
      class: 'inline-block px-2 py-1 text-xs font-bold text-white rounded-md mx-1 shadow-sm cursor-grab active:cursor-grabbing select-none',
      style: `background-color: ${HTMLAttributes.color};`
    }), `[${HTMLAttributes.label}]`]
  },
});

// --- Types & Data ---
type Block = {
  id: string;
  content: string;
};

const VARIABLES = [
  { label: 'Date', color: '#8b5cf6' }, // Purple
  { label: 'Employer Name', color: '#3b82f6' }, // Blue
  { label: 'Employer Address', color: '#3b82f6' },
  { label: 'Employer VAT', color: '#3b82f6' },
  { label: 'Employer Email', color: '#3b82f6' },
  { label: 'Employer Phone', color: '#3b82f6' },
  { label: 'Contractor Name', color: '#10b981' }, // Green
  { label: 'Contractor Address', color: '#10b981' },
  { label: 'Contractor VAT', color: '#10b981' },
  { label: 'Contractor Email', color: '#10b981' },
  { label: 'Contractor Phone', color: '#10b981' },
  { label: 'Service Description', color: '#f59e0b' }, // Yellow
  { label: 'Total Amount', color: '#ef4444' }, // Red
  { label: 'Deposit Amount', color: '#ef4444' },
  { label: 'Remaining Amount', color: '#ef4444' },
  { label: 'Country', color: '#6366f1' } // Indigo
];

const defaultBlocks: Block[] = [
  { id: '1', content: '<h2>Independent Contractor Agreement</h2><p>Effective Date: <span data-variable="Date" color="#8b5cf6">[Date]</span></p>' },
  { id: '2', content: '<h3>Article 1: The Parties</h3><p>This Agreement is entered into by and between:</p><p><strong>Client:</strong> <span data-variable="Employer Name" color="#3b82f6">[Employer Name]</span></p><p>Address: <span data-variable="Employer Address" color="#3b82f6">[Employer Address]</span></p><p>VAT/Tax ID: <span data-variable="Employer VAT" color="#3b82f6">[Employer VAT]</span></p><p>Email: <span data-variable="Employer Email" color="#3b82f6">[Employer Email]</span></p>' },
  { id: '3', content: '<p><strong>Independent Contractor:</strong> <span data-variable="Contractor Name" color="#10b981">[Contractor Name]</span></p><p>Address: <span data-variable="Contractor Address" color="#10b981">[Contractor Address]</span></p><p>VAT/Tax ID: <span data-variable="Contractor VAT" color="#10b981">[Contractor VAT]</span></p><p>Email: <span data-variable="Contractor Email" color="#10b981">[Contractor Email]</span></p>' },
  { id: '4', content: '<h3>Article 2: Scope of Services</h3><p>The Contractor agrees to provide the following services: <span data-variable="Service Description" color="#f59e0b">[Service Description]</span></p>' },
  { id: '5', content: '<h3>Article 3: Compensation</h3><p><strong>Total Fee:</strong> <span data-variable="Total Amount" color="#ef4444">[Total Amount]</span></p><p><strong>Deposit:</strong> <span data-variable="Deposit Amount" color="#ef4444">[Deposit Amount]</span></p><p><strong>Remaining:</strong> <span data-variable="Remaining Amount" color="#ef4444">[Remaining Amount]</span></p>' },
  { id: '6', content: '<h3>Article 4: Governing Law</h3><p>Governed by the laws of <span data-variable="Country" color="#6366f1">[Country]</span>.</p>' }
];

// --- Block Editor Component ---
interface BlockEditorProps {
  block: Block;
  isEditing: boolean;
  onContentChange: (content: string) => void;
  onEditStart: () => void;
  onDelete: () => void;
}

function BlockEditor({ block, isEditing, onContentChange, onEditStart, onDelete }: BlockEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit, VariableChip],
    content: block.content,
    editable: isEditing,
    onUpdate: ({ editor }) => {
      onContentChange(editor.getHTML());
    },
  }, [isEditing]);

  useEffect(() => {
    if (editor && !isEditing && editor.getHTML() !== block.content) {
      editor.commands.setContent(block.content);
    }
  }, [block.content, isEditing, editor]);

  const insertVariable = (label: string, color: string) => {
    if (!editor) return;
    editor.chain().focus().insertContent({
      type: 'variableChip',
      attrs: { label, color }
    }).run();
  };

  return (
    <div className={`p-4 bg-white border rounded-xl transition-all ${isEditing ? 'border-blue-500 shadow-md ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'}`}>
      {isEditing ? (
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Editing Block</span>
            <button onClick={() => onDelete()} className="text-red-500 hover:text-red-700 text-sm font-bold bg-red-50 px-3 py-1 rounded-md">Delete Block</button>
          </div>
          <div className="flex flex-wrap gap-2 mb-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-xs text-gray-500 w-full mb-1">Click a chip to insert at cursor:</span>
            {VARIABLES.map(v => (
              <button
                key={v.label}
                onClick={() => insertVariable(v.label, v.color)}
                style={{ backgroundColor: v.color }}
                className="text-[10px] text-white px-2 py-1 rounded shadow-sm hover:opacity-80 active:scale-95 transition-all"
              >
                + {v.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex justify-end mb-2 opacity-0 hover:opacity-100 transition-opacity">
          <button onClick={onEditStart} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-md font-medium">Edit Content</button>
        </div>
      )}
      
      <div onClick={() => !isEditing && onEditStart()} className={`prose max-w-none ${isEditing ? 'min-h-25 outline-none' : 'cursor-text'}`}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}


// --- Main Page Component ---
function EditorComponent() {
  const searchParams = useSearchParams();
  const telegram_id = searchParams.get('telegram_id');

  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);

  useEffect(() => {
    const fetchTemplate = async () => {
      if (!telegram_id) {
        await Promise.resolve(); // Defer state update to avoid synchronous effect warning
        setLoading(false);
        return;
      }

      try {
        const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        const res = await fetch(`${API_BASE}/api/get-template?telegram_id=${telegram_id}`);
        const data = await res.json();
        
        if (data.template) {
          try {
            const parsed = JSON.parse(data.template);
            if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].id) {
              setBlocks(parsed);
            } else {
              throw new Error("Not block format");
            }
          } catch(e) {
            setBlocks([{ id: 'legacy-1', content: data.template }]);
          }
        } else {
          setBlocks(defaultBlocks);
        }
      } catch (err) {
        setBlocks(defaultBlocks);
      } finally {
        setLoading(false);
      }
    };

    fetchTemplate();
  }, [telegram_id]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(blocks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setBlocks(items);
  };

  const updateBlockContent = (id: string, newContent: string) => {
    setBlocks(blocks.map(b => b.id === id ? { ...b, content: newContent } : b));
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter(b => b.id !== id));
    if (editingBlockId === id) setEditingBlockId(null);
  };

  const addBlock = () => {
    const newId = Date.now().toString();
    setBlocks([...blocks, { id: newId, content: '<p>New section...</p>' }]);
    setEditingBlockId(newId);
  };

  const handleSave = async () => {
    if (!telegram_id) return;
    setSaving(true);
    setMessage('');
    try {
      const API_BASE = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
      const payload = {
        telegram_id,
        html_content: JSON.stringify(blocks)
      };

      const res = await fetch(`${API_BASE}/api/save-template`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setMessage('Template saved successfully!');
        setEditingBlockId(null);
      } else {
        setMessage('Failed to save template.');
      }
    } catch (err) {
      setMessage('Error saving template.');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const resetToDefault = () => {
    if (window.confirm("Are you sure you want to reset to the default template? This cannot be undone.")) {
      setBlocks(defaultBlocks);
      setEditingBlockId(null);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading editor...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 text-(--tg-theme-text-color,#000)">
      <div className="sticky top-0 z-50 bg-white border-b shadow-sm px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Customize Template</h1>
        <div className="flex items-center gap-3">
          <button onClick={resetToDefault} className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors">
            Reset Default
          </button>
          <button 
            onClick={handleSave} 
            disabled={saving}
            className="px-5 py-2 bg-(--tg-theme-button-color,#007bff) hover:opacity-90 text-(--tg-theme-button-text-color,#fff) font-bold rounded-lg shadow disabled:opacity-50 transition-all"
          >
            {saving ? 'Saving...' : 'Save Template'}
          </button>
        </div>
      </div>

      {message && (
        <div className={`text-center p-3 text-sm font-medium ${message.includes('Error') || message.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message}
        </div>
      )}

      <div className="max-w-4xl mx-auto mt-8 px-4">
        <div className="bg-blue-50 border border-blue-100 text-blue-800 p-4 rounded-xl mb-8">
          <h3 className="font-bold mb-1">How to use:</h3>
          <ul className="text-sm space-y-1 ml-4 list-disc">
            <li>Drag blocks up and down using the <code>⋮⋮</code> handle on the left.</li>
            <li>Click anywhere inside a block to edit its text.</li>
            <li>When editing, click the colored variable chips to insert them. Once inserted, you can drag the chips around inside the text!</li>
          </ul>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="template-blocks">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {blocks.map((block, index) => (
                  <Draggable key={block.id} draggableId={block.id} index={index} isDragDisabled={editingBlockId === block.id}>
                    {(provided, snapshot) => (
                      <div 
                        ref={provided.innerRef} 
                        {...provided.draggableProps} 
                        className={`flex gap-3 group ${snapshot.isDragging ? 'z-50' : ''}`}
                      >
                        <div 
                          {...provided.dragHandleProps} 
                          className={`mt-4 text-gray-300 hover:text-gray-600 transition-colors ${editingBlockId === block.id ? 'opacity-0 cursor-default' : 'cursor-grab active:cursor-grabbing'}`}
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm8-12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
                          </svg>
                        </div>

                        <div className="flex-1">
                          <BlockEditor 
                            block={block} 
                            isEditing={editingBlockId === block.id}
                            onEditStart={() => setEditingBlockId(block.id)}
                            onContentChange={(content: string) => updateBlockContent(block.id, content)}
                            onDelete={() => deleteBlock(block.id)}
                          />
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <button 
          onClick={addBlock}
          className="mt-8 w-full py-4 border-2 border-dashed border-gray-300 text-gray-500 font-bold rounded-xl hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Add New Section Block
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .ProseMirror { min-height: 24px; outline: none; }
        .ProseMirror p { margin-bottom: 0.5em; }
        .ProseMirror h2 { font-size: 1.5em; font-weight: bold; margin-bottom: 0.5em; color: black; }
        .ProseMirror h3 { font-size: 1.17em; font-weight: bold; margin-bottom: 0.5em; text-transform: uppercase; color: #444; border-bottom: 1px solid #eee; padding-bottom: 4px; }
        .ProseMirror strong { font-weight: bold; }
        .ProseMirror em { font-style: italic; }
      `}} />
    </div>
  );
}

export default function EditorContentPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading editor...</div>}>
      <EditorComponent />
    </Suspense>
  );
}
