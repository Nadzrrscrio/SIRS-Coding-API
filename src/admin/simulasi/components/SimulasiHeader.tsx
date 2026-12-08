import React from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAdminSession } from '../../auth/session';

export interface SimulasiHeaderProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onNavigateLanding?: () => void;
  onNavigateManajemen?: () => void;
  onNavigateLogin?: () => void;
  onInfoToast?: (message: string) => void;
}

export const SimulasiHeader: React.FC<SimulasiHeaderProps> = ({
  activeTab = 'Simulasi',
  onTabChange,
  onNavigateLanding,
  onNavigateManajemen,
  onNavigateLogin,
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
    if (key === 'Keluar') {
      clearAdminSession();
      if (onNavigateLogin) {
        onNavigateLogin();
      } else {
        navigate('/admin/login', { replace: true });
      }
      return;
    }
    if (key === 'Manajemen') {
      if (onNavigateManajemen) {
        onNavigateManajemen();
      } else {
        navigate('/admin/manajemen');
      }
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
    if (onTabChange) {
      onTabChange(key);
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
    <header className="simulasi-header sirs-animate" id="simulasi-header">
      <div className="simulasi-header__top-bar">
        <button
          type="button"
          className="simulasi-brand"
          onClick={handleLogoClick}
          title="Kembali ke Landing Page"
        >
          <span className="simulasi-brand__logo">UMM</span>
          <span className="simulasi-brand__sub">SIRS.ID</span>
        </button>

        <nav className="simulasi-nav" aria-label="Menu Utama Simulasi">
          {navItems.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                className={`simulasi-nav__item ${isActive ? 'simulasi-nav__item--active' : ''}`}
                onClick={(e) => handleNavClick(item.key, e)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="simulasi-header__hero">
        <div className="simulasi-header__eyebrow">Pusat Simulasi &amp; Data Kodifikasi Klinis</div>
        <h1 className="simulasi-header__title">
          SIRS <span className="simulasi-header__title--accent">Coding Service</span>
        </h1>
        <p className="simulasi-header__subtitle">
          Simulasi nyata: alur pasien end to end, coding ICD-10, klaim IN-CBG, dan rekap rumah sakit.
        </p>
      </div>
    </header>
  );
};

export default SimulasiHeader;
