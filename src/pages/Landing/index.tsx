/**
 * LandingPage — Halaman utama SIRS.ID.
 * Mengikuti design pattern acuan: Register, Admin Login, dan Simulasi.
 * Akses guest hanya menavigasi ke Landing, Uji Coba (/tryout), dan Daftar API (/register).
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import WhatsAppFab from '../../components/WhatsAppFab/WhatsAppFab';
import './Landing.css';

interface ModuleItem {
  number: string;
  title: string;
  standard: string;
  description: string;
  icon: React.ReactNode;
}

const MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'Keluhan',
    standard: 'SNOMED CT',
    description:
      'Dari teks bebas Bahasa Indonesia menjadi keluhan SNOMED CT resmi dengan resolusi penuh terhadap adaptasi produksi.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Diagnosis',
    standard: 'ICD-10',
    description:
      'Diagnosis dokter dipetakan otomatis ke kode ICD-10 diagnosis resmi secara konsisten dan cepat.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="12" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Tindakan',
    standard: 'ICD-9',
    description:
      'Coding tindakan medis berdasarkan katalog tindakan SIRS untuk pelaporan klinis yang terstandar.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Klaim',
    standard: 'IN-CBG',
    description:
      'Arahkan kasus ke kelompok IN-CBG untuk estimasi klaim, verifikasi, dan pengelolaan biaya rumah sakit.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Mode Cerdas',
    standard: 'Hybrid AI',
    description:
      'Auto menggabungkan rule, machine learning, dan AI. Setiap hasil dilengkapi metode dan tingkat keyakinan.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Standar FHIR',
    standard: 'HL7 FHIR',
    description:
      'Output mendukung format FHIR Condition siap integrasi dan interoperabilitas dengan SIMRS serta SATUSEHAT.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
  },
];

const TRIAL_FEATURES = ['25 koding / hari', 'Semua modul', 'Via halaman demo'];
const STARTER_FEATURES = ['API key resmi', 'Kuota sesuai kebutuhan', 'Dokumentasi & dukungan'];

export default function LandingPage() {
  const navigate = useNavigate();

  const handleScrollToModules = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('modules');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="landing-page" id="top">
      {/* Background Circle Ornaments (#FDF6F7) matching Register/Login/Simulasi */}
      <div className="bg-ornament bg-ornament--top-left" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--top-right" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--middle-left" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--middle-right" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--bottom-left" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--bottom-right" aria-hidden="true" />

      {/* Shared Public Floating Pill Navbar */}
      <Navbar currentView="landing" variant="wide" />

      <main className="landing-main">
        {/* Hero Section */}
        <section className="landing-hero">
          <div className="landing-eyebrow sirs-animate">
            Standar FHIR &middot; SNOMED CT &middot; ICD-10 &middot; ICD-9 &middot; IN-CBG
          </div>

          <h1 className="landing-hero__title sirs-animate sirs-delay-1">
            API koding klinis untuk{' '}
            <span className="landing-accent">rumah sakit, klinik &amp; developer</span>
          </h1>

          <p className="landing-hero__copy sirs-animate sirs-delay-2">
            Ubah keluhan pasien menjadi kode medis standar secara otomatis. Memakai pipeline
            gabungan aturan, machine learning, dan AI langsung siap integrasi ke SIMRS Anda.
          </p>

          <div className="landing-hero__actions sirs-animate sirs-delay-3">
            <button
              type="button"
              className="landing-btn landing-btn--primary"
              onClick={() => navigate('/register')}
            >
              <span>Daftar API</span>
              <span className="landing-btn__arrow" aria-hidden="true">→</span>
            </button>

            <a
              href="#modules"
              className="landing-btn landing-btn--secondary"
              onClick={handleScrollToModules}
            >
              <span>Dokumentasi API</span>
            </a>
          </div>

          <div className="landing-hero__highlights sirs-animate sirs-delay-4" aria-label="Ringkasan keunggulan">
            <div className="landing-highlight-pill">
              <span className="landing-highlight-pill__dot" aria-hidden="true" />
              <span>25 koding gratis / hari</span>
            </div>
            <div className="landing-highlight-pill">
              <span className="landing-highlight-pill__dot" aria-hidden="true" />
              <span>Output siap FHIR &amp; SIMRS</span>
            </div>
            <div className="landing-highlight-pill">
              <span className="landing-highlight-pill__dot" aria-hidden="true" />
              <span>Verifikasi 1–2 hari kerja</span>
            </div>
          </div>
        </section>

        {/* Modules / Features Section */}
        <section className="landing-section" id="modules">
          <div className="landing-section__head">
            <span className="landing-eyebrow">FITUR</span>
            <h2 className="landing-section__title">
              <span className="landing-accent">Satu API</span> untuk semua kebutuhan pengkodean klinis
            </h2>
          </div>

          <div className="landing-modules-grid">
            {MODULES.map((mod) => (
              <article className="landing-module-card" key={mod.number}>
                <div className="landing-module-card__top">
                  <div className="landing-module-card__icon" aria-hidden="true">
                    {mod.icon}
                  </div>
                  <div className="landing-module-card__meta">
                    <span className="landing-module-card__num">{mod.number}</span>
                    {mod.standard && (
                      <span className="landing-module-card__badge">{mod.standard}</span>
                    )}
                  </div>
                </div>
                <h3 className="landing-module-card__title">
                  {mod.title}
                </h3>
                <p className="landing-module-card__desc">{mod.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Pricing / Package Section */}
        <section className="landing-section landing-section--pricing" id="pricing">
          <div className="landing-section__head">
            <span className="landing-eyebrow">INVESTASI TERBAIK</span>
            <h2 className="landing-section__title">
              Pilihan Paket <span className="landing-accent">SIRS.ID</span>
            </h2>
            <p className="landing-section__copy">
              Pilih paket yang paling sesuai dengan skala dan kebutuhan fasilitas kesehatan Anda.
            </p>
          </div>

          <div className="landing-plans-grid">
            {/* Trial Plan */}
            <article className="landing-plan-card">
              <div className="landing-plan-card__header">
                <h3 className="landing-plan-card__name">Ujicoba</h3>
                <strong className="landing-plan-card__price">Gratis</strong>
              </div>

              <ul className="landing-plan-card__list">
                {TRIAL_FEATURES.map((feature) => (
                  <li key={feature}>
                    <span className="landing-check" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="landing-btn landing-btn--primary landing-btn--full"
                onClick={() => navigate('/tryout')}
              >
                <span>Ujicoba Gratis</span>
                <span className="landing-btn__arrow" aria-hidden="true">→</span>
              </button>
            </article>

            {/* Starter Plan */}
            <article className="landing-plan-card landing-plan-card--featured">
              <div className="landing-plan-card__tag">★ Paling Ideal</div>

              <div className="landing-plan-card__header">
                <h3 className="landing-plan-card__name">Starter</h3>
                <strong className="landing-plan-card__price">Minta penawaran</strong>
              </div>

              <ul className="landing-plan-card__list">
                {STARTER_FEATURES.map((feature) => (
                  <li key={feature}>
                    <span className="landing-check" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="landing-btn landing-btn--secondary landing-btn--full"
                onClick={() => navigate('/register')}
              >
                <span>Daftar Sekarang</span>
                <span className="landing-btn__arrow" aria-hidden="true">→</span>
              </button>
            </article>
          </div>
        </section>
      </main>

      {/* Unified Footer */}
      <footer className="landing-footer">
        <p className="landing-footer__text">
          SIRS.ID &middot; API Koding Klinis — Standar FHIR, SNOMED CT, ICD-10, ICD-9, &amp; IN-CBG.
        </p>
      </footer>

      {/* Shared Floating WhatsApp Action Button */}
      <WhatsAppFab />
    </div>
  );
}
