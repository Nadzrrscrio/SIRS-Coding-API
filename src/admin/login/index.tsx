/**
 * AdminLoginPage (Feature Entry Point: src/admin/login)
 * Portal login khusus Administrator SIRS Coding Service.
 * Terintegrasi dengan react-router-dom dan session guard.
 */

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AdminLoginErrorBoundary from './components/AdminLoginErrorBoundary';
import AdminLoginHeader from './components/AdminLoginHeader';
import AdminLoginForm from './components/AdminLoginForm';
import InfoToast from '../../components/InfoToast/InfoToast';
import { isAdminAuthenticated } from '../auth/session';
import { AdminLoginPageProps } from './types/login';
import './AdminLogin.css';

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  onLoginSuccess,
  onNavigateSimulasi,
  onNavigateLanding,
  onNavigateRegister,
  onNavigateDocs,
  onNavigateRedoc,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const redirectTarget =
    (location.state as { from?: string } | null)?.from || '/admin/simulasi';

  const handleLoginSuccess = () => {
    if (onLoginSuccess) {
      onLoginSuccess();
      return;
    }
    navigate(redirectTarget, { replace: true });
  };

  const handleNavigateSimulasi = () => {
    if (onNavigateSimulasi) {
      onNavigateSimulasi();
      return;
    }
    if (isAdminAuthenticated()) {
      navigate('/admin/simulasi');
    } else {
      setToastMsg('Silakan masuk dengan akun Admin terlebih dahulu untuk membuka Pusat Simulasi.');
    }
  };

  const handleNavigateLanding = () => {
    if (onNavigateLanding) {
      onNavigateLanding();
      return;
    }
    navigate('/');
  };

  const handleNavigateRegister = () => {
    if (onNavigateRegister) {
      onNavigateRegister();
      return;
    }
    navigate('/register');
  };

  const handleDocs = () => {
    if (onNavigateDocs) {
      onNavigateDocs();
      return;
    }
    setToastMsg('Dokumentasi API lengkap segera hadir.');
  };

  const handleRedoc = () => {
    if (onNavigateRedoc) {
      onNavigateRedoc();
      return;
    }
    setToastMsg('Spesifikasi Redoc API segera hadir.');
  };

  return (
    <AdminLoginErrorBoundary>
      <div className="admin-login-page" id="admin-login-page">
        {/* Background Circle Ornaments (#FDF6F7) */}
        <div className="bg-ornament bg-ornament--top-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--top-right" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--middle-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--bottom-right" aria-hidden="true" />

        {/* Unified Admin Top Header */}
        <AdminLoginHeader
          onNavigateSimulasi={handleNavigateSimulasi}
          onNavigateDocs={handleDocs}
          onNavigateRedoc={handleRedoc}
          onNavigateLanding={handleNavigateLanding}
        />

        {/* Center Authentication Card */}
        <main className="admin-login-main sirs-animate sirs-delay-1" id="admin-login-main">
          <AdminLoginForm
            onSuccess={handleLoginSuccess}
            onNavigateRegister={handleNavigateRegister}
          />
        </main>

        <InfoToast message={toastMsg} onClose={() => setToastMsg(null)} />
      </div>
    </AdminLoginErrorBoundary>
  );
};

export default AdminLoginPage;
