/**
 * TryOutFooter — Footer halaman Uji Coba dengan navigasi SPA ke Register & info Docs.
 */

import React from 'react';
import { Link } from 'react-router-dom';

export interface TryOutFooterProps {
  onDocsClick?: () => void;
}

export default function TryOutFooter({ onDocsClick }: TryOutFooterProps) {
  const handleDocs = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onDocsClick) {
      onDocsClick();
    }
  };

  return (
    <footer className="tryout-footer">
      <div className="tryout-footer__inner">
        <p className="tryout-footer__text">
          Hasil dikodekan menggunakan kombinasi aturan klinis, model Machine
          Learning, dan AI generatif untuk akurasi terbaik.
        </p>
        <nav className="tryout-footer__links" aria-label="Tautan footer">
          <Link className="tryout-footer__link" to="/register">
            Daftar akun →
          </Link>
          <a className="tryout-footer__link" href="#docs" onClick={handleDocs}>
            Dokumentasi API →
          </a>
        </nav>
      </div>
    </footer>
  );
}
