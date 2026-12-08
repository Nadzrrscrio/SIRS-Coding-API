import React from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAdminSession } from '../../../auth/session';

export interface DetailHeaderProps {
  onBackToSimulasi?: () => void;
  onNavigateLanding?: () => void;
  onInfoToast?: (message: string) => void;
}

export const DetailHeader: React.FC<DetailHeaderProps> = ({
  onBackToSimulasi,
  onNavigateLanding,
  onInfoToast,
}) => {
  const navigate = useNavigate();

  const navItems = [
    { key: 'Simulasi', label: 'Simulasi', active: true },
    { key: 'Dokumentasi', label: 'Dokumentasi', active: false },
    { key: 'Redoc', label: 'Redoc', active: false },
    { key: 'Manajemen', label: 'Manajemen', active: false },
    { key: 'Keluar', label: 'Keluar', active: false },
  ];

  const handleNavClick = (key: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (key === 'Simulasi') {
      if (onBackToSimulasi) onBackToSimulasi();
      else navigate('/admin/simulasi');
      return;
    }
    if (key === 'Keluar') {
      clearAdminSession();
      navigate('/admin/login', { replace: true });
      return;
    }
    if (key === 'Manajemen') {
      navigate('/admin/manajemen');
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
    if (onNavigateLanding) {
      onNavigateLanding();
    } else {
      navigate('/');
    }
  };

  return (
    <header className="detail-simulasi-header sirs-animate" id="detail-simulasi-header">
      <div className="detail-simulasi-header__top-bar">
        <button
          type="button"
          className="detail-simulasi-brand"
          onClick={handleLogoClick}
          title="Kembali ke Landing Page"
        >
          <span className="detail-simulasi-brand__logo">UMM</span>
          <span className="detail-simulasi-brand__sub">SIRS.ID</span>
        </button>

        <nav className="detail-simulasi-nav" aria-label="Menu Utama Simulasi Detail">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`detail-simulasi-nav__item ${item.active ? 'detail-simulasi-nav__item--active' : ''}`}
              onClick={(e) => handleNavClick(item.key, e)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="detail-simulasi-header__hero">
        <div className="detail-simulasi-header__eyebrow">Pusat Simulasi &amp; Data Kodifikasi Klinis</div>
        <h1 className="detail-simulasi-header__title">
          SIRS <span className="detail-simulasi-header__title--accent">Coding Service</span>
        </h1>
        <p className="detail-simulasi-header__subtitle">
          Simulasi nyata: alur pasien end to end, coding ICD-10, klaim IN-CBG, dan rekap rumah sakit.
        </p>
      </div>
    </header>
  );
};

export default DetailHeader;
