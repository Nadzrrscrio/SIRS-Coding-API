/**
 * VendorManagementTabs component
 * Renders the unified Manajemen header, KPI summary strip, and 3 active tabs:
 * [Pengguna] [API Key] [Registrasi]
 */

import React from 'react';
import { getAdminUsername } from '../../auth/session';

export type ManagementTabId = 'Pengguna' | 'API Key' | 'Registrasi';

export interface VendorManagementTabsProps {
  activeTab: ManagementTabId;
  onTabChange: (tab: ManagementTabId) => void;
  totalUsers: number;
  activeKeysCount: number;
  pendingCount: number;
}

export const VendorManagementTabs: React.FC<VendorManagementTabsProps> = ({
  activeTab,
  onTabChange,
  totalUsers,
  activeKeysCount,
  pendingCount,
}) => {
  const adminName = getAdminUsername();

  const tabs: { id: ManagementTabId; label: string; count?: number; isAlert?: boolean }[] = [
    { id: 'Pengguna', label: 'Pengguna', count: totalUsers },
    { id: 'API Key', label: 'API Key', count: activeKeysCount },
    { id: 'Registrasi', label: 'Registrasi', count: pendingCount, isAlert: pendingCount > 0 },
  ];

  return (
    <div className="vendor-mgmt-header" id="vendor-mgmt-header">
      <div className="vendor-mgmt-header__title-row">
        <div className="vendor-mgmt-header__title-group">
          <h2 className="vendor-mgmt-header__title">Manajemen</h2>
          <div className="vendor-mgmt-header__user-badge">
            <span className="vendor-mgmt-header__user-dot" aria-hidden="true" />
            <span className="vendor-mgmt-header__subtitle">{adminName} &middot; Administrator</span>
          </div>
        </div>

        {pendingCount > 0 && (
          <button
            type="button"
            className="vendor-mgmt-header__alert-pill"
            onClick={() => onTabChange('Registrasi')}
            style={{ cursor: 'pointer' }}
          >
            <span className="vendor-mgmt-header__alert-count">{pendingCount}</span>
            <span>Menunggu Persetujuan</span>
          </button>
        )}
      </div>

      {/* Unified KPI Metric Strip */}
      <div className="mgmt-kpi-grid" aria-label="Ringkasan Manajemen">
        <button
          type="button"
          className={`mgmt-kpi-card ${activeTab === 'Pengguna' ? 'mgmt-kpi-card--active' : ''}`}
          onClick={() => onTabChange('Pengguna')}
        >
          <span className="mgmt-kpi-card__label">TOTAL PENGGUNA</span>
          <strong className="mgmt-kpi-card__value">{String(totalUsers).padStart(2, '0')}</strong>
          <span className="mgmt-kpi-card__hint">Akun terdaftar di sistem</span>
        </button>

        <button
          type="button"
          className={`mgmt-kpi-card ${activeTab === 'API Key' ? 'mgmt-kpi-card--active' : ''}`}
          onClick={() => onTabChange('API Key')}
        >
          <span className="mgmt-kpi-card__label">API KEY AKTIF</span>
          <strong className="mgmt-kpi-card__value">{String(activeKeysCount).padStart(2, '0')}</strong>
          <span className="mgmt-kpi-card__hint">Kredensial siap pakai</span>
        </button>

        <button
          type="button"
          className={`mgmt-kpi-card ${activeTab === 'Registrasi' ? 'mgmt-kpi-card--active' : ''}`}
          onClick={() => onTabChange('Registrasi')}
        >
          <span className="mgmt-kpi-card__label">REGISTRASI MENUNGGU</span>
          <strong className="mgmt-kpi-card__value">{String(pendingCount).padStart(2, '0')}</strong>
          <span className="mgmt-kpi-card__hint">Perlu peninjauan admin</span>
        </button>
      </div>

      {/* Tabs Row: [Pengguna] [API Key] [Registrasi] */}
      <div className="vendor-tabs" role="tablist" aria-label="Sub-fitur Manajemen">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`vendor-tab-btn ${isActive ? 'vendor-tab-btn--active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span
                  className={`vendor-tab-badge ${
                    tab.isAlert ? 'vendor-tab-badge--alert' : ''
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default VendorManagementTabs;
