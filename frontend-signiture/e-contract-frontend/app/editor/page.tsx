/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import {
  useEditor,
  EditorContent,
  ReactNodeViewRenderer,
  NodeViewWrapper,
  NodeViewProps,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Node, mergeAttributes } from "@tiptap/core";

// --- Tiptap Variable Chip Extension ---
const VariableChipComponent = (props: NodeViewProps) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const lastClickRef = useRef(0);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    // We don't preventDefault so dragging still works
    const now = Date.now();
    if (now - lastClickRef.current < 350) {
      // Double tap/click
      props.deleteNode();
    } else {
      // Single tap/click
      lastClickRef.current = now;
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
    }
  };

  return (
    <NodeViewWrapper
      as="span"
      style={{ display: "inline-block", position: "relative" }}
      className="group"
    >
      <span
        data-variable={props.node.attrs.label}
        onClick={handleInteraction}
        onTouchEnd={handleInteraction}
        className="inline-flex items-center px-3 py-1 text-sm font-bold text-(--tg-theme-button-text-color,#fff) rounded-md mx-1 shadow-sm cursor-pointer select-none"
        style={{ backgroundColor: props.node.attrs.color }}
      >
        [{props.node.attrs.label}]
      </span>
      {showTooltip && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-50 pointer-events-none transition-opacity">
          Double tap to delete
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
        </span>
      )}
    </NodeViewWrapper>
  );
};

const VariableChip = Node.create({
  name: "variableChip",
  group: "inline",
  inline: true,
  selectable: true,
  draggable: true,
  atom: true,

  addAttributes() {
    return {
      label: { 
        default: "Variable",
        parseHTML: (element) => element.getAttribute("data-variable") || "Variable",
      },
      color: { default: "#007bff" },
    };
  },

  parseHTML() {
    return [{ tag: "span[data-variable]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, {
        "data-variable": HTMLAttributes.label,
        class:
          "inline-block px-3 py-1 text-sm font-bold text-white rounded-md mx-1 shadow-sm",
        style: `background-color: ${HTMLAttributes.color};`,
      }),
      `[${HTMLAttributes.label}]`,
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(VariableChipComponent);
  },
});

// --- Types & Data ---
type Block = {
  id: string;
  content: string;
};

const tgBlue = "var(--tg-theme-button-color, #3b82f6)";
const VARIABLES = [
  { label: "Date", color: tgBlue },
  { label: "Employer Name", color: tgBlue },
  { label: "Employer Address", color: tgBlue },
  { label: "Employer VAT", color: tgBlue },
  { label: "Employer Email", color: tgBlue },
  { label: "Employer Phone", color: tgBlue },
  { label: "Contractor Name", color: tgBlue },
  { label: "Contractor Address", color: tgBlue },
  { label: "Contractor VAT", color: tgBlue },
  { label: "Contractor Email", color: tgBlue },
  { label: "Contractor Phone", color: tgBlue },
  { label: "Service Description", color: tgBlue },
  { label: "Total Amount", color: tgBlue },
  { label: "Deposit Amount", color: tgBlue },
  { label: "Remaining Amount", color: tgBlue },
  { label: "Country", color: tgBlue },
];

const defaultBlocks: Block[] = [
  { id: "1", content: '<h2>Independent Contractor Agreement</h2><p>Effective Date: <span data-variable="Date" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Date]</span></p>' },
  { id: "2", content: '<h3>Article 1: The Parties</h3><p>This Agreement is entered into by and between:</p><br><p><strong>Client:</strong> <span data-variable="Employer Name" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Employer Name]</span></p><p>Address: <span data-variable="Employer Address" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Employer Address]</span></p><p>VAT/Tax ID: <span data-variable="Employer VAT" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Employer VAT]</span></p><p>Email: <span data-variable="Employer Email" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Employer Email]</span> | Phone: <span data-variable="Employer Phone" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Employer Phone]</span></p>' },
  { id: "3", content: '<p><strong>Independent Contractor:</strong> <span data-variable="Contractor Name" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Contractor Name]</span></p><p>Address: <span data-variable="Contractor Address" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Contractor Address]</span></p><p>VAT/Tax ID: <span data-variable="Contractor VAT" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Contractor VAT]</span></p><p>Email: <span data-variable="Contractor Email" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Contractor Email]</span> | Phone: <span data-variable="Contractor Phone" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Contractor Phone]</span></p>' },
  { id: "4", content: '<h3>Article 2: Scope of Services</h3><p>The Contractor agrees to provide the following services to the Client with the highest professional standards:</p><br><p><em><span data-variable="Service Description" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Service Description]</span></em></p><br><p>(Any additional details or specifications will be attached as an addendum to this Agreement).</p>' },
  { id: "5", content: '<h3>Article 3: Compensation & Payment Terms</h3><p><strong>Total Fee:</strong> For the services rendered, the Client agrees to pay the Contractor a total of <strong><span data-variable="Total Amount" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Total Amount]</span></strong>, exclusive of VAT (if applicable).</p><p><strong>Upfront Deposit:</strong> A non-refundable deposit of <strong><span data-variable="Deposit Amount" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Deposit Amount]</span></strong> is required before the commencement of any work.</p><p><strong>Remaining Balance (Net 14):</strong> The remaining balance of <strong><span data-variable="Remaining Amount" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Remaining Amount]</span></strong> shall be paid within 14 days upon delivery of the final invoice. Late payments may be subject to statutory late payment interest.</p>' },
  { id: "6", content: '<h3>Article 4: Independent Contractor Status</h3><p>The Parties expressly agree that the Contractor is an independent entity. This Agreement does not create an employer-employee relationship, partnership, or joint venture. The Contractor is solely responsible for paying their own local taxes, social security, and insurance.</p>' },
  { id: "7", content: '<h3>Article 5: Intellectual Property</h3><p>Upon full and final payment of all fees outlined in Article 3, all intellectual property rights, copyrights, and ownership of the final deliverables shall be fully and permanently transferred to the Client.</p>' },
  { id: "8", content: '<h3>Article 6: Confidentiality & GDPR Compliance</h3><p>The Contractor agrees to keep all proprietary business information of the Client strictly confidential. Both Parties agree to comply fully with the General Data Protection Regulation (GDPR) regarding the processing of any personal data under this Agreement.</p>' },
  { id: "9", content: '<h3>Article 7: Termination</h3><p>Either Party may terminate this Agreement at any time by providing a 14-day written notice. In the event of termination, the Client shall compensate the Contractor for all services satisfactorily performed up to the date of termination.</p>' },
  { id: "10", content: '<h3>Article 8: Governing Law</h3><p>This Agreement shall be governed by and construed in accordance with the laws of <strong><span data-variable="Country" style="background-color: var(--tg-theme-button-color, #3b82f6)">[Country]</span></strong>. Any disputes arising from this Agreement shall be subject to the exclusive jurisdiction of its courts.</p>' }
];

// --- Block Editor Component ---
interface BlockEditorProps {
  block: Block;
  isEditing: boolean;
  onContentChange: (content: string) => void;
  onEditStart: () => void;
  onEditEnd: () => void;
  onDelete: () => void;
}

function BlockEditor({
  block,
  isEditing,
  onContentChange,
  onEditStart,
  onEditEnd,
  onDelete,
}: BlockEditorProps) {
  const editor = useEditor(
    {
      extensions: [StarterKit, VariableChip],
      content: block.content,
      editable: isEditing,
      onUpdate: ({ editor }) => {
        onContentChange(editor.getHTML());
      },
    },
    [isEditing],
  );

  useEffect(() => {
    if (editor && !editor.isDestroyed) {
      try {
        if (!isEditing && editor.getHTML() !== block.content) {
          editor.commands.setContent(block.content);
        }
      } catch (e) {
        console.warn("Tiptap editor state transitional error ignored", e);
      }
    }
  }, [block.content, isEditing, editor]);

  const insertVariable = (label: string, color: string) => {
    if (!editor) return;
    editor
      .chain()
      .focus()
      .insertContent({
        type: "variableChip",
        attrs: { label, color },
      })
      .run();
  };

  return (
    <div
      className={`p-4 bg-(--tg-theme-bg-color,#fff) border rounded-xl transition-all ${isEditing ? "border-(--tg-theme-button-color,#3b82f6) shadow-md ring-1 ring-(--tg-theme-button-color,#3b82f6)" : "border-(--tg-theme-hint-color,#eee)"}`}
    >
      {isEditing ? (
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-(--tg-theme-hint-color,#aaa) uppercase tracking-wider">
              Editing Block
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => onEditEnd()}
                className="text-(--tg-theme-button-text-color,#fff) text-xs font-bold bg-(--tg-theme-button-color,#007bff) px-3 py-1.5 rounded-md hover:opacity-90"
              >
                Done
              </button>
              <button
                onClick={() => onDelete()}
                className="text-red-500 hover:bg-red-50 text-xs font-bold px-3 py-1.5 rounded-md border border-red-200"
              >
                Delete
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-xs text-gray-500 w-full mb-1">
              Click a chip to insert at cursor:
            </span>
            {VARIABLES.map((v) => (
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
          <button
            onClick={onEditStart}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-md font-medium"
          >
            Edit Content
          </button>
        </div>
      )}

      <div
        onClick={() => !isEditing && onEditStart()}
        className={`prose max-w-none transition-all duration-200 ${
          isEditing 
            ? "min-h-[100px] outline-none border-2 border-[var(--tg-theme-button-color,#3b82f6)] bg-[var(--tg-theme-bg-color,#f9f9f9)] rounded-lg p-3 shadow-inner" 
            : "cursor-text border-2 border-transparent p-3"
        }`}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

// --- Preview Modal Component ---
function PreviewModal({
  blocks,
  onClose,
}: {
  blocks: Block[];
  onClose: () => void;
}) {
  const combinedHtml = blocks.map((b) => b.content).join("<br/>");
  // Strip the variable spans just like the PDF generator does
  const cleanHtml = combinedHtml.replace(
    /<span[^>]*data-variable="[^"]*"[^>]*>([^<]*)<\/span>/gi,
    "$1",
  );

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-(--tg-theme-bg-color,#fff) w-full max-w-2xl max-h-[80vh] rounded-xl shadow-xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-(--tg-theme-hint-color,#eee) flex justify-between items-center">
          <h2 className="text-lg font-bold">Contract Preview</h2>
          <button
            onClick={onClose}
            className="text-xl font-bold text-gray-500 hover:text-gray-800"
          >
            &times;
          </button>
        </div>
        <div
          className="p-6 overflow-y-auto prose max-w-none"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />
        <div className="p-4 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-(--tg-theme-button-color,#3b82f6) text-white rounded-lg font-bold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main Page Component ---
function EditorComponent() {
  const searchParams = useSearchParams();
  const telegram_id = searchParams.get("telegram_id");

  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [editingBlockId, setEditingBlockId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchTemplate = async () => {
      if (!telegram_id) {
        await Promise.resolve(); // Defer state update to avoid synchronous effect warning
        setLoading(false);
        return;
      }

      try {
        const API_BASE =
          process.env.NEXT_PUBLIC_BACKEND_URL ||
          process.env.NEXT_PUBLIC_API_URL ||
          "http://localhost:3000";
        const res = await fetch(
          `${API_BASE}/api/get-template?telegram_id=${telegram_id}`,
        );
        const data = await res.json();

        if (data.template) {
          try {
            const parsed = JSON.parse(data.template);
            if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].id) {
              setBlocks(parsed);
            } else {
              throw new Error("Not block format");
            }
          } catch (e) {
            setBlocks([{ id: "legacy-1", content: data.template }]);
          }
        } else {
          setBlocks(defaultBlocks.map((b) => ({ ...b })));
        }
      } catch (err) {
        setBlocks(defaultBlocks.map((b) => ({ ...b })));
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
    setBlocks(
      blocks.map((b) => (b.id === id ? { ...b, content: newContent } : b)),
    );
  };

  const deleteBlock = (id: string) => {
    setBlocks(blocks.filter((b) => b.id !== id));
    if (editingBlockId === id) setEditingBlockId(null);
  };

  const addBlock = () => {
    const newId = Date.now().toString();
    setBlocks([...blocks, { id: newId, content: "<p>New section...</p>" }]);
    setEditingBlockId(newId);
  };

  const handleSave = async () => {
    if (!telegram_id) return;
    setSaving(true);
    setMessage("");
    try {
      const API_BASE =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        process.env.NEXT_PUBLIC_API_URL ||
        "http://localhost:3000";
      const payload = {
        telegram_id,
        html_content: JSON.stringify(blocks),
      };

      const res = await fetch(`${API_BASE}/api/save-template`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("Template saved successfully!");
        setEditingBlockId(null);
      } else {
        setMessage("Failed to save template.");
      }
    } catch (err) {
      setMessage("Error saving template.");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const resetToDefault = () => {
    if (
      window.confirm(
        "Are you sure you want to reset to the default template? This cannot be undone.",
      )
    ) {
      setBlocks(defaultBlocks.map((b) => ({ ...b })));
      setEditingBlockId(null);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">Loading editor...</div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 text-(--tg-theme-text-color,#000)">
      <div className="sticky top-0 z-50 bg-(--tg-theme-bg-color,#fff) border-b shadow-sm px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold">Customize Template</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPreview(true)}
            className="text-sm font-medium text-(--tg-theme-link-color,#3b82f6) hover:underline transition-colors"
          >
            Preview
          </button>
          <button
            onClick={resetToDefault}
            className="text-sm font-medium text-(--tg-theme-hint-color,#999) hover:text-red-500 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2 bg-(--tg-theme-button-color,#007bff) hover:opacity-90 text-(--tg-theme-button-text-color,#fff) font-bold rounded-lg shadow disabled:opacity-50 transition-all"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`text-center p-3 text-sm font-medium ${message.includes("Error") || message.includes("Failed") ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
        >
          {message}
        </div>
      )}

      <div className="max-w-4xl mx-auto mt-8 px-4">
        <div className="bg-(--tg-theme-secondary-bg-color,#f3f4f6) border border-(--tg-theme-hint-color,#ddd) p-4 rounded-xl mb-8">
          <h3 className="font-bold mb-1 text-sm uppercase text-(--tg-theme-hint-color,#888)">
            How to use:
          </h3>
          <ul className="text-sm space-y-1 ml-4 list-disc text-(--tg-theme-text-color,#000) opacity-90">
            <li>
              Drag blocks up and down using the <code>⋮⋮</code> handle.
            </li>
            <li>Click anywhere inside a block to edit its text.</li>
            <li>
              Click colored chips to insert variables, then drag them around!
            </li>
          </ul>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="template-blocks">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-4"
              >
                {blocks.map((block, index) => (
                  <Draggable
                    key={block.id}
                    draggableId={block.id}
                    index={index}
                    isDragDisabled={editingBlockId === block.id}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`flex gap-3 group ${snapshot.isDragging ? "z-50" : ""}`}
                      >
                        <div
                          {...provided.dragHandleProps}
                          className={`mt-4 text-gray-300 hover:text-gray-600 transition-colors ${editingBlockId === block.id ? "opacity-0 cursor-default" : "cursor-grab active:cursor-grabbing"}`}
                        >
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm8-12a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
                          </svg>
                        </div>

                        <div className="flex-1">
                          <BlockEditor
                            block={block}
                            isEditing={editingBlockId === block.id}
                            onEditStart={() => setEditingBlockId(block.id)}
                            onEditEnd={() => setEditingBlockId(null)}
                            onContentChange={(content: string) =>
                              updateBlockContent(block.id, content)
                            }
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
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add New Section Block
        </button>
      </div>

      {showPreview && (
        <PreviewModal blocks={blocks} onClose={() => setShowPreview(false)} />
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .ProseMirror { min-height: 24px; outline: none; color: var(--tg-theme-text-color, #000); }
        .ProseMirror p { margin-bottom: 0.5em; font-size: 15px; }
        .ProseMirror h2 { font-size: 18px; font-weight: bold; margin-bottom: 0.5em; }
        .ProseMirror h3 { font-size: 16px; font-weight: bold; margin-bottom: 0.5em; text-transform: uppercase; border-bottom: 1px solid var(--tg-theme-hint-color, #eee); padding-bottom: 4px; }
        .ProseMirror strong { font-weight: bold; }
        .ProseMirror em { font-style: italic; }
      `,
        }}
      />
    </div>
  );
}

export default function EditorContentPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-gray-500">Loading editor...</div>
      }
    >
      <EditorComponent />
    </Suspense>
  );
}
