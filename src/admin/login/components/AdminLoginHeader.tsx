/**
 * AdminLoginHeader component
 * Unified floating pill top bar + hero header aligned with Simulasi & Manajemen pages.
 */

import React from 'react';

export interface AdminLoginHeaderProps {
  onNavigateSimulasi?: () => void;
  onNavigateDocs?: () => void;
  onNavigateRedoc?: () => void;
  onNavigateLanding?: () => void;
}

export const AdminLoginHeader: React.FC<AdminLoginHeaderProps> = ({
  onNavigateSimulasi,
  onNavigateDocs,
  onNavigateRedoc,
  onNavigateLanding,
}) => {
  const handleNavClick = (
    target: 'simulasi' | 'docs' | 'redoc' | 'landing',
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    if (target === 'simulasi' && onNavigateSimulasi) {
      onNavigateSimulasi();
    } else if (target === 'docs' && onNavigateDocs) {
      onNavigateDocs();
    } else if (target === 'redoc' && onNavigateRedoc) {
      onNavigateRedoc();
    } else if (target === 'landing' && onNavigateLanding) {
      onNavigateLanding();
    }
  };

  return (
    <header className="admin-login-header sirs-animate" id="admin-login-header">
      <div className="admin-login-header__wrapper">
        {/* Floating Pill Top Bar matching Simulasi & Manajemen */}
        <div className="admin-login-header__top-bar">
          <button
            type="button"
            className="admin-login-header__brand-btn"
            onClick={(e) => handleNavClick('landing', e)}
            title="Kembali ke Landing Page"
          >
            <span className="admin-login-header__umm-text">UMM</span>
            <span className="admin-login-header__brand-sub">SIRS.ID</span>
          </button>

          <nav className="admin-login-header__nav" aria-label="Menu Layanan SIRS">
            <button
              type="button"
              className="admin-login-nav-pill"
              id="nav-simulasi-btn"
              onClick={(e) => handleNavClick('simulasi', e)}
            >
              Simulasi
            </button>
            <button
              type="button"
              className="admin-login-nav-pill"
              id="nav-docs-btn"
              onClick={(e) => handleNavClick('docs', e)}
            >
              Dokumentasi
            </button>
            <button
              type="button"
              className="admin-login-nav-pill"
              id="nav-redoc-btn"
              onClick={(e) => handleNavClick('redoc', e)}
            >
              Redoc
            </button>
          </nav>
        </div>

        {/* Centered Hero Header matching Register/Simulasi/Manajemen */}
        <div className="admin-login-header__hero">
          <span className="admin-login-header__eyebrow">PORTAL ADMINISTRATOR &amp; VERIFIKASI</span>
          <h1 className="admin-login-header__title">
            SIRS <span className="admin-login-header__title--accent">Coding Service</span>
          </h1>
          <p className="admin-login-header__subtitle">
            Simulasi nyata: alur pasien end to end, coding ICD-10, klaim IN-CBG, dan rekap rumah sakit.
          </p>
        </div>
      </div>
    </header>
  );
};

export default AdminLoginHeader;
