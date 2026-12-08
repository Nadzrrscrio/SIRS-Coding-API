/**
 * VendorHeader component
 * Unified Admin top bar & hero matching SimulasiHeader, DetailHeader, & AdminLoginHeader.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAdminSession } from '../../auth/session';

export interface VendorHeaderProps {
  onNavigateSimulasi?: () => void;
  onNavigateLogin?: () => void;
  onNavigateLanding?: () => void;
  onInfoToast?: (message: string) => void;
}

export const VendorHeader: React.FC<VendorHeaderProps> = ({
  onNavigateSimulasi,
  onNavigateLogin,
  onNavigateLanding,
  onInfoToast,
}) => {
  const navigate = useNavigate();

  const navItems = [
    { key: 'Simulasi', label: 'Simulasi' },
    { key: 'Dokumentasi', label: 'Dokumentasi' },
    { key: 'Redoc', label: 'Redoc' },
    { key: 'Manajemen', label: 'Manajemen' },
    { key: 'Keluar', label: 'Keluar' },
  ];

  const handleNavClick = (key: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (key === 'Simulasi') {
      if (onNavigateSimulasi) onNavigateSimulasi();
      else navigate('/admin/simulasi');
      return;
    }
    if (key === 'Keluar') {
      clearAdminSession();
      if (onNavigateLogin) onNavigateLogin();
      else navigate('/admin/login', { replace: true });
      return;
    }
    if (key === 'Dokumentasi') {
      onInfoToast?.('Dokumentasi API lengkap segera hadir.');
      return;
    }
    if (key === 'Redoc') {
      onInfoToast?.('Spesifikasi Redoc API segera hadir.');
      return;
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateLanding) onNavigateLanding();
    else navigate('/');
  };

  return (
    <header className="vendor-header sirs-animate" id="vendor-header">
      {/* Unified Floating Pill Top Bar */}
      <div className="vendor-header__top-bar">
        <button
          type="button"
          className="vendor-brand"
          onClick={handleLogoClick}
          title="Kembali ke Landing Page"
        >
          <span className="vendor-brand__logo">UMM</span>
          <span className="vendor-brand__sub">SIRS.ID</span>
        </button>

        <nav className="vendor-nav" aria-label="Menu Utama Layanan">
          {navItems.map((item) => {
            const isActive = item.key === 'Manajemen';
            return (
              <button
                key={item.key}
                type="button"
                className={`vendor-nav__item ${isActive ? 'vendor-nav__item--active' : ''}`}
                onClick={(e) => handleNavClick(item.key, e)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Hero Header */}
      <div className="vendor-header__hero">
        <div className="vendor-header__eyebrow">Pusat Verifikasi &amp; Manajemen Akses</div>
        <h1 className="vendor-header__title">
          SIRS <span className="vendor-header__title--accent">Coding Service</span>
        </h1>
        <p className="vendor-header__subtitle">
          Kelola akun pengguna, kredensial API Key, dan persetujuan registrasi akses dalam satu dashboard terpadu.
        </p>
      </div>
    </header>
  );
};

export default VendorHeader;
