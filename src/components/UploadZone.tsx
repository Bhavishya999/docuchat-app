import { useState, type DragEvent } from 'react';
import { Upload, Loader2, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUpload } from '../hooks/useUpload';

export function UploadZone() {
  const { inputRef, isUploading, uploadError, uploadSuccess, onDrop, onChange, openPicker } = useUpload();
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    setIsDragging(false);
    onDrop(e);
  }

  return (
    <div>
      <input ref={inputRef} type="file" accept=".pdf,.txt" className="hidden" onChange={onChange} />

      <div
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={isUploading ? undefined : openPicker}
        role={isUploading ? undefined : 'button'}
        tabIndex={isUploading ? undefined : 0}
        aria-label="Upload document — drag and drop or click to browse"
        onKeyDown={e => !isUploading && e.key === 'Enter' && openPicker()}
        className="rounded-2xl p-8 text-center transition-all"
        style={{
          border: `2px dashed ${isDragging ? '#168fea' : isUploading ? '#94a3b8' : '#e2e8f0'}`,
          background: isDragging ? 'rgba(22,143,234,0.06)' : '#f1f5f9',
          cursor: isUploading ? 'default' : 'pointer',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          {/* Icon area */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all"
            style={{
              background: isDragging
                ? 'rgba(22,143,234,0.2)'
                : isUploading
                ? 'rgba(22,143,234,0.08)'
                : 'linear-gradient(135deg, #eef6fe, #eef6fe)',
            }}
          >
            {isUploading ? (
              <Loader2 size={24} style={{ color: '#168fea' }} className="animate-spin" />
            ) : isDragging ? (
              <Upload size={24} style={{ color: '#168fea' }} />
            ) : (
              <FileText size={24} style={{ color: '#168fea' }} />
            )}
          </div>

          {/* Text */}
          <div>
            <p className="font-semibold text-slate-900">
              {isUploading ? 'Uploading…' : isDragging ? 'Drop to upload' : 'Drop your file here'}
            </p>
            <p className="text-sm mt-1" style={{ color: '#64748b' }}>
              {isUploading
                ? 'Processing and indexing your document'
                : 'or click to browse · PDF or TXT · max 10 MB'}
            </p>
          </div>

          {/* Supported formats */}
          {!isUploading && !isDragging && (
            <div className="flex items-center gap-2 mt-1">
              {[
                { label: 'PDF', color: '#e11d48', bg: 'rgba(248,113,113,0.1)' },
                { label: 'TXT', color: '#1278c6', bg: 'rgba(22,143,234,0.1)' },
              ].map(({ label, color, bg }) => (
                <span
                  key={label}
                  className="text-xs px-2 py-0.5 rounded-md font-mono font-medium"
                  style={{ background: bg, color }}
                >
                  .{label.toLowerCase()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status messages */}
      {uploadError && (
        <div className="mt-3 flex items-center gap-2 text-sm px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', color: '#e11d48' }}>
          <AlertCircle size={14} className="flex-shrink-0" />
          {uploadError}
        </div>
      )}
      {uploadSuccess && (
        <div className="mt-3 flex items-center gap-2 text-sm px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', color: '#059669' }}>
          <CheckCircle2 size={14} className="flex-shrink-0" />
          {uploadSuccess}
        </div>
      )}
    </div>
  );
}
