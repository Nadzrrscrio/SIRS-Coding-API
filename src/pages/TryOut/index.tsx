/**
 * TryOut Page — Halaman "Uji Coba" API koding klinis.
 * Diselaraskan 100% dengan design pattern Register, Login, dan Simulasi.
 */

import { useState } from 'react';
import './styles/TryOut.css';

import TryOutHeader from './components/TryOutHeader';
import QuotaBadge from './components/QuotaBadge';
import SingleCodeCard from './components/SingleCodeCard';
import MultiCodeCard from './components/MultiCodeCard';
import ResultsSection from './components/ResultsSection';
import TryOutFooter from './components/TryOutFooter';
import WhatsAppFab from '../../components/WhatsAppFab/WhatsAppFab';
import InfoToast from '../../components/InfoToast/InfoToast';
import {
  INITIAL_QUOTA,
  MOCK_SINGLE_RESULTS,
  MOCK_MULTI_RESULTS,
  type MockResult,
} from './constants/mockData';

export default function TryOutPage() {
  /* ---------- Left card state ---------- */
  const [singleInput, setSingleInput] = useState('');
  const [selectedModule, setSelectedModule] = useState('snomed-ct-finding');
  const [singleLoading, setSingleLoading] = useState(false);
  const [singleError, setSingleError] = useState('');

  /* ---------- Right card state ---------- */
  const [multiKeluhan, setMultiKeluhan] = useState('');
  const [multiDiagnosa, setMultiDiagnosa] = useState('');
  const [maxResults, setMaxResults] = useState(5);
  const [mode, setMode] = useState('fast');
  const [multiLoading, setMultiLoading] = useState(false);
  const [multiError, setMultiError] = useState('');

  /* ---------- Shared state ---------- */
  const [results, setResults] = useState<MockResult[]>([]);
  const [quota, setQuota] = useState(INITIAL_QUOTA);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  /* ---------- Handlers ---------- */

  const handleChipClick = (text: string) => {
    setSingleInput(text);
    setSingleError('');
  };

  const handleSingleSubmit = () => {
    const trimmed = singleInput.trim();
    if (!trimmed) {
      setSingleError('Masukkan teks keluhan terlebih dahulu.');
      return;
    }
    if (trimmed.length > 1000) {
      setSingleError('Teks terlalu panjang (maks. 1000 karakter).');
      return;
    }
    if (quota <= 0) {
      setSingleError('Kuota uji coba harian telah habis. Daftar API untuk kuota lebih besar.');
      return;
    }

    setSingleError('');
    setSingleLoading(true);

    setTimeout(() => {
      setResults(MOCK_SINGLE_RESULTS);
      setQuota((prev) => Math.max(0, prev - 1));
      setSingleLoading(false);
    }, 600);
  };

  const handleMultiSubmit = () => {
    const trimmed = multiKeluhan.trim();
    if (!trimmed) {
      setMultiError('Masukkan teks keluhan terlebih dahulu.');
      return;
    }
    if (trimmed.length > 1000) {
      setMultiError('Teks keluhan terlalu panjang (maks. 1000 karakter).');
      return;
    }
    if (quota <= 0) {
      setMultiError('Kuota uji coba harian telah habis. Daftar API untuk kuota lebih besar.');
      return;
    }

    setMultiError('');
    setMultiLoading(true);

    setTimeout(() => {
      setResults(MOCK_MULTI_RESULTS);
      setQuota((prev) => Math.max(0, prev - 1));
      setMultiLoading(false);
    }, 600);
  };

  const handleDocsInfo = () => {
    setToastMsg('Dokumentasi API lengkap segera hadir. Anda dapat meninjau modul standar pada halaman Landing.');
  };

  return (
    <div className="tryout-page" id="tryout-page">
      {/* Background Circle Ornaments (#FDF6F7) */}
      <div className="bg-ornament bg-ornament--top-left" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--top-right" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--middle-left" aria-hidden="true" />
      <div className="bg-ornament bg-ornament--bottom-right" aria-hidden="true" />

      {/* Unified Floating Pill Public Navbar */}
      <TryOutHeader />

      <main className="tryout-container">
        {/* Hero Header Matching Register/Simulasi Pattern */}
        <section className="tryout-hero sirs-animate">
          <span className="tryout-hero__eyebrow">DEMO INTERAKTIF &middot; TANPA REGISTRASI</span>
          <h1 className="tryout-hero__title">
            Uji Coba <span className="tryout-hero__accent">Coding API</span>
          </h1>
          <p className="tryout-hero__subtitle">
            Coba langsung tanpa daftar. Kuota terbatas per hari per perangkat.
          </p>
          <QuotaBadge remaining={quota} total={INITIAL_QUOTA} />
        </section>

        {/* Form Cards Grid */}
        <section className="tryout-cards sirs-animate sirs-delay-1" aria-label="Form koding">
          <SingleCodeCard
            input={singleInput}
            onInputChange={(v) => {
              setSingleInput(v);
              setSingleError('');
            }}
            module={selectedModule}
            onModuleChange={setSelectedModule}
            onSubmit={handleSingleSubmit}
            loading={singleLoading}
            error={singleError}
            onChipClick={handleChipClick}
          />
          <MultiCodeCard
            keluhan={multiKeluhan}
            onKeluhanChange={(v) => {
              setMultiKeluhan(v);
              setMultiError('');
            }}
            diagnosa={multiDiagnosa}
            onDiagnosaChange={setMultiDiagnosa}
            maxResults={maxResults}
            onMaxResultsChange={setMaxResults}
            mode={mode}
            onModeChange={setMode}
            onSubmit={handleMultiSubmit}
            loading={multiLoading}
            error={multiError}
          />
        </section>

        {/* Results Panel */}
        <div className="sirs-animate sirs-delay-2">
          <ResultsSection results={results} />
        </div>
      </main>

      <TryOutFooter onDocsClick={handleDocsInfo} />

      <WhatsAppFab />

      <InfoToast message={toastMsg} onClose={() => setToastMsg(null)} />
    </div>
  );
}
