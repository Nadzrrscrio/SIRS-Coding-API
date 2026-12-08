/**
 * ApiKeysTabSection — Tab "API Key" pada halaman Manajemen terpadu.
 * Menggabungkan fitur pembuatan cepat, salin token, filter, dan pencabutan key
 * dengan tampilan selaras Register, Login, dan Simulasi.
 */

import React, { useMemo, useState } from 'react';

export interface ManagedApiKey {
  id: number;
  name: string;
  organization: string;
  token: string;
  createdAt: string;
  status: 'Aktif' | 'Dicabut';
}

export interface ApiKeysTabSectionProps {
  apiKeys: ManagedApiKey[];
  onCreateKey: (name: string, organization: string) => void;
  onToggleKey: (id: number) => void;
  onCopyToken: (token: string, id: number) => void;
  copiedKeyId: number | null;
}

export const ApiKeysTabSection: React.FC<ApiKeysTabSectionProps> = ({
  apiKeys,
  onCreateKey,
  onToggleKey,
  onCopyToken,
  copiedKeyId,
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Aktif' | 'Dicabut'>('all');

  const filteredKeys = useMemo(() => {
    const q = search.trim().toLowerCase();
    return apiKeys.filter((k) => {
      const matchesSearch =
        !q || `${k.name} ${k.organization} ${k.token}`.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'all' || k.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [apiKeys, search, statusFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreateKey(name.trim(), organization.trim() || 'SIRS.ID');
    setName('');
    setOrganization('');
  };

  return (
    <div className="mgmt-tab-content sirs-animate">
      {/* Inline Quick-Create Panel */}
      <form className="mgmt-create-panel" onSubmit={handleSubmit}>
        <div className="mgmt-create-panel__head">
          <span className="mgmt-create-panel__label">TERBITKAN API KEY BARU</span>
          <span className="mgmt-create-panel__note">Simulasi penerbitan token kredensial integrasi SIMRS</span>
        </div>

        <div className="mgmt-create-panel__row">
          <input
            type="text"
            className="mgmt-form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama API Key (misal: Integrasi SIMRS Utama)"
            required
          />
          <input
            type="text"
            className="mgmt-form-input"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Organisasi / Pemilik (misal: RS Sehat Sentosa)"
          />
          <button type="submit" className="mgmt-btn-primary">
            + Buat API Key
          </button>
        </div>
      </form>

      {/* Search & Status Filter Toolbar */}
      <div className="mgmt-toolbar">
        <div className="mgmt-toolbar__left">
          <div className="mgmt-search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="mgmt-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama key, organisasi, atau token..."
              aria-label="Cari API key"
            />
          </div>

          <select
            className="mgmt-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'Aktif' | 'Dicabut')}
            aria-label="Filter status API key"
          >
            <option value="all">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Dicabut">Dicabut</option>
          </select>
        </div>
      </div>

      {/* API Keys Table */}
      <div className="vendor-table-container">
        <table className="vendor-table mgmt-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Key</th>
              <th>Token / Prefix</th>
              <th>Organisasi</th>
              <th>Dibuat</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredKeys.map((k) => (
              <tr key={k.id}>
                <td className="mgmt-cell-id">{String(k.id).padStart(2, '0')}</td>
                <td>
                  <strong className="mgmt-cell-strong">{k.name}</strong>
                </td>
                <td>
                  <div className="mgmt-token-cell">
                    <code className="mgmt-token-code">{k.token}</code>
                    <button
                      type="button"
                      className={`mgmt-copy-btn ${copiedKeyId === k.id ? 'mgmt-copy-btn--done' : ''}`}
                      onClick={() => onCopyToken(k.token, k.id)}
                      title="Salin token"
                    >
                      {copiedKeyId === k.id ? 'Tersalin ✓' : 'Salin'}
                    </button>
                  </div>
                </td>
                <td>{k.organization}</td>
                <td>{k.createdAt}</td>
                <td>
                  <span
                    className={`mgmt-status-pill ${
                      k.status === 'Aktif' ? 'mgmt-status-pill--ok' : 'mgmt-status-pill--muted'
                    }`}
                  >
                    {k.status}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`mgmt-action-btn ${
                      k.status === 'Aktif' ? 'mgmt-action-btn--danger' : 'mgmt-action-btn--ok'
                    }`}
                    onClick={() => onToggleKey(k.id)}
                  >
                    {k.status === 'Aktif' ? 'Cabut Key' : 'Aktifkan'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredKeys.length === 0 && (
              <tr>
                <td colSpan={7} className="mgmt-empty-cell">
                  Tidak ada API Key yang cocok dengan pencarian Anda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mgmt-table-footer">
        <span>
          Menampilkan <strong>{filteredKeys.length}</strong> dari{' '}
          <strong>{apiKeys.length}</strong> kredensial API Key
        </span>
        <span>SIRS.ID &middot; Manajemen API Key</span>
      </div>
    </div>
  );
};

export default ApiKeysTabSection;
