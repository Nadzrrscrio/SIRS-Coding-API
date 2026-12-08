/**
 * ResultCard — Satu kartu hasil koding dengan tombol salin kode.
 */

import { useState } from 'react';
import type { MockResult } from '../constants/mockData';

interface ResultCardProps {
  result: MockResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const confidencePercent = Math.round(result.confidence * 100);

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(result.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <article className="tryout-result-card">
      <div className="tryout-result-card__header">
        <div className="tryout-result-card__system">
          <span className="tryout-result-card__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </span>
          <span className="tryout-result-card__system-name">{result.system}</span>
        </div>
        <span className="tryout-result-card__confidence">
          {confidencePercent}% yakin
        </span>
      </div>

      <div className="tryout-result-card__code-row">
        <code className="tryout-result-card__code">{result.code}</code>
        <button
          type="button"
          className={`tryout-result-card__copy ${copied ? 'tryout-result-card__copy--done' : ''}`}
          onClick={handleCopy}
          title="Salin kode"
        >
          {copied ? 'Tersalin ✓' : 'Salin'}
        </button>
      </div>

      <p className="tryout-result-card__display">{result.display}</p>
    </article>
  );
}
