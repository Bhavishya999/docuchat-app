import { useRef, useEffect, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Send, Plus, Loader2, Trash2, MessageSquare, FileText } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { useUpload } from '../hooks/useUpload';
import type { Message } from '../types/index';

interface Props {
  messages: Message[];
  isPending: boolean;
  lastWasError: boolean;
  questionCount: number;
  hasDocuments: boolean;
  onAsk: (q: string) => void;
  onClear: () => void;
}

const MAX_CHARS = 1000;

export function ChatInterface({
  messages, isPending, lastWasError, questionCount, hasDocuments, onAsk, onClear,
}: Props) {
  const { inputRef: fileInputRef, isUploading, uploadError, uploadSuccess, onChange: onFileChange, openPicker } = useUpload();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const charsLeft = MAX_CHARS - input.length;
  const canSend = input.trim().length >= 3 && !isPending && hasDocuments && charsLeft >= 0;

  function autoResize(el: HTMLTextAreaElement) {
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isPending]);

  function submit() {
    if (!canSend) return;
    onAsk(input.trim());
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.focus();
    }
  }

  function onSubmit(e: FormEvent) { e.preventDefault(); submit(); }
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
  }

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--bg-base)' }}>

      {/* Header */}
      <div
        className="flex-shrink-0 flex items-center justify-between py-3 px-[max(1.5rem,calc((100%-61rem)/2))]"
        style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(22,143,234,0.12)', border: '1px solid rgba(22,143,234,0.2)' }}>
            <MessageSquare size={13} style={{ color: '#1278c6' }} />
          </div>
          <span className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>Conversation</span>
          {questionCount > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'var(--bg-hover)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
              {questionCount} Q
            </span>
          )}
        </div>
        {messages.length > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg transition-all"
            style={{ color: 'var(--text-3)', border: '1px solid transparent' }}
            onMouseEnter={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.color = 'var(--danger)';
              b.style.background = 'rgba(248,113,113,0.07)';
              b.style.borderColor = 'rgba(248,113,113,0.18)';
            }}
            onMouseLeave={e => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.color = 'var(--text-3)';
              b.style.background = 'transparent';
              b.style.borderColor = 'transparent';
            }}
          >
            <Trash2 size={12} />
            Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6 px-[max(1.5rem,calc((100%-61rem)/2))]">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-5 text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(22,143,234,0.15), rgba(22,143,234,0.15))', border: '1px solid rgba(22,143,234,0.2)' }}
            >
              {hasDocuments
                ? <MessageSquare size={28} style={{ color: '#1278c6' }} />
                : <FileText size={28} style={{ color: 'var(--text-3)' }} />}
            </div>
            <div className="max-w-xs">
              <p className="font-semibold text-base" style={{ color: 'var(--text-1)' }}>
                {hasDocuments ? 'Ask anything about your documents' : 'No documents uploaded yet'}
              </p>
              <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-3)' }}>
                {hasDocuments
                  ? 'Every answer is grounded in your files with source citations'
                  : 'Upload a PDF or text file using the + button below, or visit the Documents page'}
              </p>
            </div>
            {hasDocuments && (
              <div className="flex flex-col gap-2 w-full max-w-xs">
                {[
                  'What is the main topic of this document?',
                  'Summarize the key points',
                  'What conclusions does it draw?',
                ].map(hint => (
                  <button
                    key={hint}
                    onClick={() => { setInput(hint); textareaRef.current?.focus(); }}
                    className="text-xs px-3 py-2 rounded-xl text-left transition-all"
                    style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(22,143,234,0.3)';
                      (e.currentTarget as HTMLButtonElement).style.color = '#1278c6';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
                      (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-2)';
                    }}
                  >
                    {hint}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {messages.map(msg => (
          <div key={msg.id} className="msg-enter">
            <MessageBubble message={msg} />
          </div>
        ))}

        {isPending && (
          <div className="flex gap-3 mb-5 msg-enter">
            <div
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'linear-gradient(135deg, rgba(22,143,234,0.2), rgba(22,143,234,0.2))', color: '#1278c6', border: '1px solid rgba(22,143,234,0.25)' }}
            >
              AI
            </div>
            <div
              className="rounded-2xl rounded-tl-sm px-4 py-3"
              style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}
            >
              <div className="flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.3s]" style={{ background: '#168fea' }} />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:-0.15s]" style={{ background: '#1278c6' }} />
                <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: '#168fea' }} />
              </div>
            </div>
          </div>
        )}

        {lastWasError && !isPending && (
          <p className="text-xs text-center mb-4" style={{ color: 'var(--text-4)' }}>
            Last question failed — try again or rephrase.
          </p>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="flex-shrink-0 px-6 py-4" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        {(uploadError || uploadSuccess) && (
          <div className="mb-2">
            {uploadError && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ color: 'var(--danger)', background: 'rgba(248,113,113,0.07)', border: '1px solid rgba(248,113,113,0.15)' }}>
                {uploadError}
              </p>
            )}
            {uploadSuccess && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ color: 'var(--success)', background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.15)' }}>
                {uploadSuccess}
              </p>
            )}
          </div>
        )}

        <form onSubmit={onSubmit} className="w-full max-w-[61rem] mx-auto">
          <input ref={fileInputRef} type="file" accept=".pdf,.txt" className="hidden" onChange={onFileChange} />

          <div
            className="chat-input-wrapper flex items-end gap-2 rounded-2xl px-3 py-2.5 transition-all"
            style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-mid)' }}
          >
            {/* Upload button */}
            <button
              type="button"
              onClick={openPicker}
              disabled={isUploading}
              aria-label="Upload document"
              title="Upload PDF or text file"
              className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'var(--bg-hover)', color: 'var(--text-3)', border: '1px solid var(--border)' }}
              onMouseEnter={e => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.color = '#1278c6';
                b.style.borderColor = 'rgba(22,143,234,0.4)';
                b.style.background = 'rgba(22,143,234,0.1)';
              }}
              onMouseLeave={e => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.color = 'var(--text-3)';
                b.style.borderColor = 'var(--border)';
                b.style.background = 'var(--bg-hover)';
              }}
            >
              {isUploading
                ? <Loader2 size={14} className="animate-spin" style={{ color: '#1278c6' }} />
                : <Plus size={16} />}
            </button>

            {/* Textarea */}
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={e => { setInput(e.target.value); autoResize(e.target); }}
                onKeyDown={onKeyDown}
                disabled={isPending || !hasDocuments}
                placeholder={
                  !hasDocuments ? 'Upload a document first…'
                  : isPending ? 'Waiting for answer…'
                  : 'Ask a question… (Enter to send)'
                }
                maxLength={MAX_CHARS}
                rows={1}
                className="block w-full resize-none bg-transparent text-sm leading-5 outline-none py-2"
                style={{
                  color: 'var(--text-1)',
                  caretColor: '#168fea',
                  minHeight: '36px',
                  maxHeight: '160px',
                  overflowY: 'auto',
                }}
              />
              {input.length > MAX_CHARS * 0.8 && (
                <span
                  className="absolute right-0 bottom-0 text-xs"
                  style={{ color: charsLeft < 0 ? 'var(--danger)' : 'var(--text-4)' }}
                >
                  {charsLeft}
                </span>
              )}
            </div>

            {/* Send button */}
            <button
              type="submit"
              disabled={!canSend}
              className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90 disabled:cursor-not-allowed"
              style={{ background: canSend ? '#168fea' : 'var(--bg-hover)', color: canSend ? '#fff' : '#94a3b8' }}
            >
              {isPending
                ? <Loader2 size={14} className="animate-spin" />
                : <Send size={14} strokeWidth={2} />}
            </button>
          </div>

          <style>{`form:focus-within .chat-input-wrapper { border-color: rgba(22,143,234,0.5); }`}</style>
        </form>

        <p className="text-xs text-center mt-2.5" style={{ color: 'var(--text-4)' }}>
          Answers grounded in uploaded documents only · Shift+Enter for newline
        </p>
      </div>
    </div>
  );
}
