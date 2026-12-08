/**
 * InfoToast component.
 * Shared floating notification pill consistent with Register/Login/Simulasi styling.
 */

import React, { useEffect } from 'react';

export interface InfoToastProps {
  message: string | null;
  variant?: 'info' | 'success';
  onClose: () => void;
  durationMs?: number;
}

export const InfoToast: React.FC<InfoToastProps> = ({
  message,
  variant = 'info',
  onClose,
  durationMs = 3200,
}) => {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [message, durationMs, onClose]);

  if (!message) return null;

  return (
    <div
      className={`sirs-toast ${variant === 'success' ? 'sirs-toast--success' : ''}`}
      role="status"
      aria-live="polite"
    >
      <span className="sirs-toast__dot" aria-hidden="true" />
      <span>{message}</span>
      <button
        type="button"
        className="sirs-toast__close"
        onClick={onClose}
        aria-label="Tutup notifikasi"
      >
        &times;
      </button>
    </div>
  );
};

export default InfoToast;
