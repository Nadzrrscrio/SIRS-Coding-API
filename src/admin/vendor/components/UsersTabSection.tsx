/**
 * UsersTabSection — Tab "Pengguna" pada halaman Manajemen terpadu.
 * Menggabungkan fungsionalitas manajemen pengguna dengan gaya Register/Login/Simulasi.
 */

import React, { useMemo, useState } from 'react';

export type ManagedRole = 'admin' | 'coder' | 'viewer';

export interface ManagedUser {
  id: number;
  username: string;
  role: ManagedRole;
  org: string;
  createdAt: string;
  status: 'Aktif' | 'Nonaktif';
}

export interface UsersTabSectionProps {
  users: ManagedUser[];
  onAddUser: (user: Omit<ManagedUser, 'id' | 'createdAt' | 'status'>) => void;
  onToggleUser: (id: number) => void;
}

export const UsersTabSection: React.FC<UsersTabSectionProps> = ({
  users,
  onAddUser,
  onToggleUser,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<ManagedRole>('coder');
  const [org, setOrg] = useState('SIRS');

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesSearch =
        !q || `${u.username} ${u.role} ${u.org}`.toLowerCase().includes(q);
      const matchesFilter =
        filter === 'all' || u.status === filter || u.role === filter;
      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    onAddUser({
      username: username.trim(),
      role,
      org: org.trim() || 'SIRS',
    });
    setUsername('');
    setPassword('');
    setRole('coder');
    setOrg('SIRS');
    setModalOpen(false);
  };

  return (
    <div className="mgmt-tab-content sirs-animate">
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
              placeholder="Cari username, role, atau organisasi..."
              aria-label="Cari pengguna"
            />
          </div>

          <select
            className="mgmt-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter pengguna"
          >
            <option value="all">Semua Status &amp; Role</option>
            <option value="Aktif">Status: Aktif</option>
            <option value="Nonaktif">Status: Nonaktif</option>
            <option value="admin">Role: Admin</option>
            <option value="coder">Role: Coder</option>
            <option value="viewer">Role: Viewer</option>
          </select>
        </div>

        <button
          type="button"
          className="mgmt-btn-primary"
          onClick={() => setModalOpen(true)}
        >
          + Buat Pengguna
        </button>
      </div>

      <div className="vendor-table-container">
        <table className="vendor-table mgmt-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Role</th>
              <th>Organisasi</th>
              <th>Dibuat</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id}>
                <td className="mgmt-cell-id">{String(u.id).padStart(2, '0')}</td>
                <td>
                  <strong className="mgmt-cell-strong">{u.username}</strong>
                </td>
                <td>
                  <span className="mgmt-role-pill">{u.role}</span>
                </td>
                <td>{u.org}</td>
                <td>{u.createdAt}</td>
                <td>
                  <span
                    className={`mgmt-status-pill ${
                      u.status === 'Aktif' ? 'mgmt-status-pill--ok' : 'mgmt-status-pill--muted'
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`mgmt-action-btn ${
                      u.status === 'Aktif' ? 'mgmt-action-btn--warn' : 'mgmt-action-btn--ok'
                    }`}
                    onClick={() => onToggleUser(u.id)}
                  >
                    {u.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={7} className="mgmt-empty-cell">
                  Tidak ada pengguna yang cocok dengan pencarian Anda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mgmt-table-footer">
        <span>
          Menampilkan <strong>{filteredUsers.length}</strong> dari{' '}
          <strong>{users.length}</strong> pengguna
        </span>
        <span>SIRS.ID &middot; Manajemen Akses</span>
      </div>

      {/* Create User Modal */}
      {modalOpen && (
        <div
          className="mgmt-modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <section
            className="mgmt-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-user-modal-title"
          >
            <div className="mgmt-modal-head">
              <div>
                <span className="mgmt-modal-badge">AKUN BARU</span>
                <h3 id="create-user-modal-title">Buat Pengguna Baru</h3>
                <p>Tambahkan akun operator dan tentukan hak aksesnya.</p>
              </div>
              <button
                type="button"
                className="mgmt-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup modal"
              >
                &times;
              </button>
            </div>

            <form className="mgmt-modal-form" onSubmit={handleCreate}>
              <div className="mgmt-form-field">
                <label htmlFor="mgmt-new-username">USERNAME</label>
                <input
                  id="mgmt-new-username"
                  type="text"
                  className="mgmt-form-input"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="contoh: dr.nadia atau coder-rs"
                  required
                />
              </div>

              <div className="mgmt-form-field">
                <label htmlFor="mgmt-new-password">PASSWORD</label>
                <input
                  id="mgmt-new-password"
                  type="password"
                  className="mgmt-form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  minLength={4}
                  required
                />
              </div>

              <div className="mgmt-form-row">
                <div className="mgmt-form-field">
                  <label htmlFor="mgmt-new-role">ROLE AKSES</label>
                  <select
                    id="mgmt-new-role"
                    className="mgmt-form-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value as ManagedRole)}
                  >
                    <option value="coder">Coder</option>
                    <option value="viewer">Viewer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div className="mgmt-form-field">
                  <label htmlFor="mgmt-new-org">ORGANISASI</label>
                  <input
                    id="mgmt-new-org"
                    type="text"
                    className="mgmt-form-input"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Nama RS / Klinik"
                  />
                </div>
              </div>

              <div className="mgmt-modal-actions">
                <button
                  type="button"
                  className="mgmt-btn-secondary"
                  onClick={() => setModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="mgmt-btn-primary">
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};

export default UsersTabSection;
