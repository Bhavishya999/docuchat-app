import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Check, FileText } from 'lucide-react';
import type { Message } from '../types/index';

interface Props {
  message: Message;
}

export function MessageBubble({ message }: Props) {
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';
  const hasSources = (message.sources?.length ?? 0) > 0;

  async function handleCopy() {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-5`}>
      {/* Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
        style={
          isUser
            ? { background: '#168fea', color: '#fff' }
            : message.isError
            ? { background: '#ffe4e6', color: '#e11d48' }
            : { background: 'linear-gradient(135deg, #eef6fe, #eef6fe)', color: '#1278c6', border: '1px solid rgba(22,143,234,0.3)' }
        }
      >
        {isUser ? 'You' : message.isError ? '!' : 'AI'}
      </div>

      <div className={`flex flex-col gap-1 max-w-[76%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Bubble */}
        <div
          className="px-4 py-3 rounded-2xl text-sm leading-relaxed"
          style={
            isUser
              ? {
                  background: '#168fea',
                  color: '#fff',
                  borderRadius: '1rem 0.25rem 1rem 1rem',
                }
              : message.isError
              ? {
                  background: '#fff1f2',
                  color: '#e11d48',
                  border: '1px solid #ffe4e6',
                  borderRadius: '0.25rem 1rem 1rem 1rem',
                }
              : {
                  background: 'var(--bg-raised)',
                  color: 'var(--text-1)',
                  border: '1px solid var(--border-mid)',
                  borderRadius: '0.25rem 1rem 1rem 1rem',
                }
          }
        >
          {isUser ? (
            message.content
          ) : (
            <div className="prose prose-sm max-w-none
              [&_p]:mb-2 [&_p:last-child]:mb-0
              [&_ul]:mb-2 [&_ul]:pl-4 [&_ul>li]:mb-1 [&_ul>li]:list-disc
              [&_ol]:mb-2 [&_ol]:pl-4 [&_ol>li]:mb-1 [&_ol>li]:list-decimal
              [&_code]:bg-[#f1f5f9] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_code]:text-[#1278c6] [&_code]:border [&_code]:border-[#e2e8f0]
              [&_pre]:bg-[#f1f5f9] [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-[#e2e8f0] [&_pre]:mb-2
              [&_pre_code]:bg-transparent [&_pre_code]:border-0 [&_pre_code]:p-0
              [&_strong]:text-slate-900 [&_strong]:font-semibold
              [&_em]:text-[#334155]
              [&_h1]:text-slate-900 [&_h1]:font-bold [&_h1]:text-base [&_h1]:mb-2
              [&_h2]:text-slate-900 [&_h2]:font-semibold [&_h2]:text-sm [&_h2]:mb-1.5
              [&_h3]:text-slate-900 [&_h3]:font-semibold [&_h3]:text-xs [&_h3]:mb-1
              [&_blockquote]:border-l-2 [&_blockquote]:border-[#168fea] [&_blockquote]:pl-3 [&_blockquote]:text-[#475569] [&_blockquote]:italic
              [&_hr]:border-[#e2e8f0] [&_hr]:my-3">
              <ReactMarkdown>{message.content.replace(/<br\s*\/?>/gi, ' ')}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Copy button — AI messages only */}
        {!isUser && !message.isError && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-all"
            style={{ color: copied ? '#059669' : '#64748b' }}
            onMouseEnter={e => { if (!copied) (e.currentTarget as HTMLButtonElement).style.color = '#64748b'; }}
            onMouseLeave={e => { if (!copied) (e.currentTarget as HTMLButtonElement).style.color = '#64748b'; }}
            aria-label="Copy message"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}

        {/* Sources toggle */}
        {hasSources && (
          <div className="w-full">
            <button
              onClick={() => setSourcesOpen(o => !o)}
              className="text-xs font-medium flex items-center gap-1.5 mt-0.5 px-2 py-1 rounded-lg transition-all"
              style={{ color: '#168fea', background: sourcesOpen ? 'rgba(22,143,234,0.08)' : 'transparent' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(22,143,234,0.08)'; }}
              onMouseLeave={e => { if (!sourcesOpen) (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
            >
              <FileText size={11} />
              {message.sources!.length} source{message.sources!.length > 1 ? 's' : ''}
              <span className="ml-0.5">{sourcesOpen ? '▾' : '▸'}</span>
            </button>

            {sourcesOpen && (
              <div className="mt-1.5 space-y-1.5 max-w-sm">
                {message.sources!.map((src, i) => (
                  <div
                    key={i}
                    className="rounded-xl px-3 py-2.5 text-xs"
                    style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)' }}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <FileText size={10} style={{ color: '#168fea', flexShrink: 0 }} />
                      <p className="font-semibold truncate" style={{ color: '#1278c6' }}>
                        {src.documentName}
                      </p>
                    </div>
                    <p className="leading-relaxed line-clamp-3" style={{ color: '#64748b', fontStyle: 'italic' }}>
                      "{src.excerpt}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
