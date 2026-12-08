/**
 * Unified Manajemen Page (Directory: src/admin/vendor)
 * Menggabungkan 3 sub-fitur Manajemen SIRS dalam satu halaman bergaya Register/Login/Simulasi:
 * 1. Pengguna (daftar operator, filter, toggle status, tambah pengguna — tersimpan lokal)
 * 2. API Key (daftar kredensial, buat key baru, salin token, cabut/aktifkan — sinkron saat approve)
 * 3. Registrasi (sinkron langsung dengan form /register + verifikasi, preview dokumen, & approval)
 */

import React, { useState } from 'react';
import VendorErrorBoundary from './components/VendorErrorBoundary';
import VendorHeader from './components/VendorHeader';
import VendorManagementTabs, { type ManagementTabId } from './components/VendorManagementTabs';
import VendorFilterBar from './components/VendorFilterBar';
import VendorTable from './components/VendorTable';
import VendorApprovalModal from './components/VendorApprovalModal';
import UsersTabSection, { type ManagedUser } from './components/UsersTabSection';
import ApiKeysTabSection, { type ManagedApiKey } from './components/ApiKeysTabSection';
import InfoToast from '../../components/InfoToast/InfoToast';
import { useVendorRegistrations } from './hooks/useVendorRegistrations';
import { safeVendorStorage, generateApiKey } from './utils/vendorUtils';
import { VendorPageProps } from './types/vendor';
import './Vendor.css';

const USERS_STORAGE_KEY = 'sirs_managed_users_v1';
const API_KEYS_STORAGE_KEY = 'sirs_managed_api_keys_v1';

const INITIAL_USERS: ManagedUser[] = [
  { id: 1, username: 'admin', role: 'admin', org: 'SIRS.ID', createdAt: '2026-08-21', status: 'Aktif' },
  { id: 2, username: 'dr.rahma', role: 'coder', org: 'RS Sehat Sentosa', createdAt: '2026-09-03', status: 'Aktif' },
  { id: 3, username: 'integrasi-sirs', role: 'viewer', org: 'Klinik Harapan', createdAt: '2026-09-18', status: 'Nonaktif' },
];

const INITIAL_API_KEYS: ManagedApiKey[] = [
  { id: 1, name: 'Integrasi SIMRS Utama', organization: 'RS Sehat Sentosa', token: 'sk-sirs-81f9a2b4c8e10d29', createdAt: '2026-09-11', status: 'Aktif' },
  { id: 2, name: 'Sandbox Testing', organization: 'RS Sehat Sentosa', token: 'sk-sirs-test-1d82638e', createdAt: '2026-09-20', status: 'Aktif' },
  { id: 3, name: 'Klinik API Bridge', organization: 'Klinik Harapan', token: 'sk-sirs-live-9a4e710c', createdAt: '2026-10-02', status: 'Aktif' },
];

export const VendorAccRegisterPage: React.FC<VendorPageProps> = ({
  onNavigateSimulasi,
  onNavigateLogin,
  onNavigateLanding,
}) => {
  const [activeTab, setActiveTab] = useState<ManagementTabId>('Pengguna');
  const [users, setUsers] = useState<ManagedUser[]>(() =>
    safeVendorStorage.get<ManagedUser[]>(USERS_STORAGE_KEY, INITIAL_USERS)
  );
  const [apiKeys, setApiKeys] = useState<ManagedApiKey[]>(() =>
    safeVendorStorage.get<ManagedApiKey[]>(API_KEYS_STORAGE_KEY, INITIAL_API_KEYS)
  );
  const [copiedKeyId, setCopiedKeyId] = useState<number | null>(null);
  const [infoToast, setInfoToast] = useState<string | null>(null);

  const {
    filteredRegistrations,
    filter,
    setFilter,
    stats,
    activeModal,
    notification,
    copiedId,
    handleApprove,
    handleReject,
    handleCopyKey,
    handleResetFilters,
    openModal,
    closeModal,
    dismissNotification,
  } = useVendorRegistrations();

  const updateUsers = (updater: (prev: ManagedUser[]) => ManagedUser[]) => {
    setUsers((prev) => {
      const next = updater(prev);
      safeVendorStorage.set(USERS_STORAGE_KEY, next);
      return next;
    });
  };

  const updateApiKeys = (updater: (prev: ManagedApiKey[]) => ManagedApiKey[]) => {
    setApiKeys((prev) => {
      const next = updater(prev);
      safeVendorStorage.set(API_KEYS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleAddUser = (payload: Omit<ManagedUser, 'id' | 'createdAt' | 'status'>) => {
    updateUsers((prev) => {
      const nextId = Math.max(0, ...prev.map((u) => u.id)) + 1;
      const newUser: ManagedUser = {
        id: nextId,
        username: payload.username,
        role: payload.role,
        org: payload.org,
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'Aktif',
      };
      return [newUser, ...prev];
    });
    setInfoToast(`Pengguna "${payload.username}" berhasil ditambahkan.`);
  };

  const handleToggleUser = (id: number) => {
    updateUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const nextStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
        setInfoToast(`Akun "${u.username}" diubah menjadi ${nextStatus}.`);
        return { ...u, status: nextStatus };
      })
    );
  };

  const handleCreateApiKey = (name: string, organization: string) => {
    updateApiKeys((prev) => {
      const nextId = Math.max(0, ...prev.map((k) => k.id)) + 1;
      const newKey: ManagedApiKey = {
        id: nextId,
        name,
        organization,
        token: generateApiKey(),
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'Aktif',
      };
      return [newKey, ...prev];
    });
    setInfoToast(`API Key "${name}" berhasil diterbitkan.`);
  };

  const handleToggleApiKey = (id: number) => {
    updateApiKeys((prev) =>
      prev.map((k) => {
        if (k.id !== id) return k;
        const nextStatus = k.status === 'Aktif' ? 'Dicabut' : 'Aktif';
        setInfoToast(
          `API Key "${k.name}" ${nextStatus === 'Dicabut' ? 'telah dicabut' : 'diaktifkan kembali'}.`
        );
        return { ...k, status: nextStatus };
      })
    );
  };

  const handleCopyApiKeyToken = (token: string, id: number) => {
    try {
      navigator.clipboard?.writeText(token);
      setCopiedKeyId(id);
      setTimeout(() => setCopiedKeyId(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleApproveWithKeySync = (id: number) => {
    const approved = handleApprove(id);
    if (approved) {
      updateApiKeys((prev) => {
        if (prev.some((k) => k.token === approved.apiKey)) {
          return prev;
        }
        const nextKeyId = Math.max(0, ...prev.map((k) => k.id)) + 1;
        return [
          {
            id: nextKeyId,
            name: `${approved.vendor.org} — Akses API`,
            organization: approved.vendor.org,
            token: approved.apiKey,
            createdAt: new Date().toISOString().slice(0, 10),
            status: 'Aktif',
          },
          ...prev,
        ];
      });
    }
  };

  const activeKeysCount = apiKeys.filter((k) => k.status === 'Aktif').length;

  return (
    <VendorErrorBoundary>
      <div className="vendor-page" id="vendor-acc-register-page">
        {/* Background Circle Ornaments (#FDF6F7) */}
        <div className="bg-ornament bg-ornament--top-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--top-right" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--middle-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--bottom-right" aria-hidden="true" />

        <div className="vendor-container">
          {/* Unified Admin Header */}
          <VendorHeader
            onNavigateSimulasi={onNavigateSimulasi}
            onNavigateLogin={onNavigateLogin}
            onNavigateLanding={onNavigateLanding}
            onInfoToast={setInfoToast}
          />

          {/* Main Manajemen Card */}
          <main className="vendor-card sirs-animate sirs-delay-1" id="vendor-card-main">
            {/* Header + KPI Strip + 3 Active Tabs */}
            <VendorManagementTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              totalUsers={users.length}
              activeKeysCount={activeKeysCount}
              pendingCount={stats.pending}
            />

            {/* Tab 1: Pengguna */}
            {activeTab === 'Pengguna' && (
              <UsersTabSection
                users={users}
                onAddUser={handleAddUser}
                onToggleUser={handleToggleUser}
              />
            )}

            {/* Tab 2: API Key */}
            {activeTab === 'API Key' && (
              <ApiKeysTabSection
                apiKeys={apiKeys}
                onCreateKey={handleCreateApiKey}
                onToggleKey={handleToggleApiKey}
                onCopyToken={handleCopyApiKeyToken}
                copiedKeyId={copiedKeyId}
              />
            )}

            {/* Tab 3: Registrasi */}
            {activeTab === 'Registrasi' && (
              <div className="mgmt-tab-content sirs-animate">
                <VendorFilterBar
                  filter={filter}
                  onFilterChange={(updated) => setFilter((prev) => ({ ...prev, ...updated }))}
                  onReset={handleResetFilters}
                  totalFiltered={filteredRegistrations.length}
                />

                <VendorTable
                  items={filteredRegistrations}
                  copiedId={copiedId}
                  onApprove={handleApproveWithKeySync}
                  onReject={handleReject}
                  onCopyKey={handleCopyKey}
                  onOpenDoc={(item) => openModal('preview_doc', item)}
                  onOpenApproveModal={(item) => openModal('approve', item)}
                  onOpenRejectModal={(item) => openModal('reject', item)}
                  onResetFilters={handleResetFilters}
                />
              </div>
            )}
          </main>
        </div>

        {/* Registration Modal Dialogs (Approve / Reject / Document Preview) */}
        {activeModal.type && (
          <VendorApprovalModal
            type={activeModal.type}
            vendor={activeModal.vendor}
            onClose={closeModal}
            onConfirmApprove={handleApproveWithKeySync}
            onConfirmReject={handleReject}
          />
        )}

        {/* Vendor Action Notifications */}
        {notification && (
          <aside
            className={`vendor-toast vendor-toast--${notification.type}`}
            role="status"
            aria-live="polite"
          >
            <div className="vendor-toast__content">{notification.message}</div>
            <button
              type="button"
              className="vendor-toast__close"
              onClick={dismissNotification}
              aria-label="Tutup notifikasi"
            >
              &times;
            </button>
          </aside>
        )}

        {/* Shared Info Toast for Users/Keys/Docs */}
        <InfoToast
          message={infoToast}
          variant="success"
          onClose={() => setInfoToast(null)}
        />
      </div>
    </VendorErrorBoundary>
  );
};

export default VendorAccRegisterPage;
