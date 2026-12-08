/**
 * Navbar component.
 * Unified full-width floating pill navigation bar for Landing, TryOut, and Register pages.
 * Strictly guest-only: contains no admin entry links.
 */

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Navbar.css';

export interface NavbarProps {
  currentView?: 'landing' | 'register' | 'tryout';
  variant?: 'compact' | 'wide';
  onNavigate?: (view: 'landing' | 'register' | 'tryout') => void;
}

export default function Navbar({
  currentView,
  variant = 'wide',
  onNavigate,
}: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const activeView: 'landing' | 'register' | 'tryout' =
    currentView ??
    (location.pathname.startsWith('/register') || location.pathname.startsWith('/auth/register')
      ? 'register'
      : location.pathname.startsWith('/tryout') || location.pathname.startsWith('/uji-coba')
        ? 'tryout'
        : 'landing');

  const goTo = (view: 'landing' | 'register' | 'tryout', e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
      return;
    }
    if (view === 'landing') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (view === 'tryout') {
      navigate('/tryout');
    } else {
      navigate('/register');
    }
  };

  return (
    <header className={`navbar-shell ${variant === 'wide' ? 'navbar-shell--wide' : ''}`}>
      <nav
        className={`navbar ${variant === 'wide' ? 'navbar--wide' : ''}`}
        id="navbar"
        aria-label="Navigasi utama"
      >
        <a
          href="/"
          className="navbar__logo"
          id="navbar-logo"
          onClick={(e) => goTo('landing', e)}
          aria-label="SIRS.ID Beranda"
        >
          <span className="navbar__logo-text">UMM</span>
          <span className="navbar__logo-sub">SIRS.ID</span>
        </a>

        <div className="navbar__links">
          <a
            href="/"
            className={`navbar__link ${activeView === 'landing' ? 'navbar__link--active' : ''}`}
            id="nav-landing"
            onClick={(e) => goTo('landing', e)}
          >
            Landing
          </a>
          <a
            href="/tryout"
            className={`navbar__link ${activeView === 'tryout' ? 'navbar__link--active' : ''}`}
            id="nav-demo"
            onClick={(e) => goTo('tryout', e)}
          >
            Uji Coba
          </a>
          <a
            href="/register"
            className={`navbar__link ${activeView === 'register' ? 'navbar__link--active' : ''}`}
            id="nav-register"
            onClick={(e) => goTo('register', e)}
          >
            Daftar API
          </a>
        </div>
      </nav>
    </header>
  );
}
