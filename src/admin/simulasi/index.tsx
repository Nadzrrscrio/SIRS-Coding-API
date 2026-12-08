import { useState, useMemo, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Patient, RekapRumahSakit } from './types/simulasi';
import { INITIAL_PATIENTS } from './data/mockPatients';
import SimulasiHeader from './components/SimulasiHeader';
import RekapCards from './components/RekapCards';
import PatientTable from './components/PatientTable';
import AddPatientModal from './components/AddPatientModal';
import SimulasiErrorBoundary from './components/SimulasiErrorBoundary';
import PatientDetailPage from './detail';
import InfoToast from '../../components/InfoToast/InfoToast';
import './Simulasi.css';

export interface SimulasiPageProps {
  onNavigateRegister?: () => void;
  onNavigateLanding?: () => void;
}

export default function SimulasiPage({
  onNavigateLanding,
}: SimulasiPageProps = {}) {
  const navigate = useNavigate();
  const { patientId } = useParams<{ patientId?: string }>();

  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('Simulasi');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>(
    new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
  );

  const selectedPatient = useMemo(() => {
    if (!patientId) return null;
    return patients.find((p) => p.id === patientId) ?? patients[0] ?? null;
  }, [patientId, patients]);

  const rekap: RekapRumahSakit = useMemo(() => {
    try {
      const totalPasien = patients.length;
      const rawatInapPatients = patients.filter((p) => p.jalur === 'Rawat inap');
      const rawatJalan = patients.filter((p) => p.jalur === 'Rawat jalan').length;
      const rawatInapCount = rawatInapPatients.length;

      const totalBiaya = patients.reduce((acc, p) => acc + (Number(p.total) || 0), 0);

      const totalLamaRawat = patients.reduce(
        (acc, p) => acc + (Number(p.lamaRawatDays) || 1),
        0
      );
      const rataLamaRawat = totalPasien > 0 ? totalLamaRawat / totalPasien : 0;

      const totalBiayaRawatInap = rawatInapPatients.reduce(
        (acc, p) => acc + (Number(p.total) || 0),
        0
      );
      const rataBiayaRawatInap =
        rawatInapCount > 0 ? Math.round(totalBiayaRawatInap / rawatInapCount) : 0;

      return {
        totalPasien,
        rawatInap: rawatInapCount,
        rawatJalan,
        totalBiaya,
        rataLamaRawat,
        rataBiayaRawatInap,
      };
    } catch (err) {
      console.error('Error calculating Rekap metrics:', err);
      return {
        totalPasien: patients.length,
        rawatInap: 0,
        rawatJalan: 0,
        totalBiaya: 0,
        rataLamaRawat: 0,
        rataBiayaRawatInap: 0,
      };
    }
  }, [patients]);

  const handleRefreshData = useCallback(() => {
    setIsRefreshing(true);
    try {
      setTimeout(() => {
        setIsRefreshing(false);
        setLastUpdated(
          new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        );
      }, 600);
    } catch (err) {
      console.error('Error refreshing simulasi data:', err);
      setIsRefreshing(false);
    }
  }, []);

  const handleAddPatient = useCallback((newPatient: Patient) => {
    setPatients((prev) => [newPatient, ...prev]);
  }, []);

  const handleViewDetail = useCallback(
    (patient: Patient) => {
      navigate(`/admin/simulasi/${encodeURIComponent(patient.id)}`);
    },
    [navigate]
  );

  const handleBackFromDetail = useCallback(() => {
    navigate('/admin/simulasi');
  }, [navigate]);

  const handleUpdatePatient = useCallback((updated: Patient) => {
    setPatients((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }, []);

  const nextMrNumber = useMemo(() => {
    const num = patients.length + 1;
    return `RM-${String(num).padStart(4, '0')}`;
  }, [patients.length]);

  // If URL specifies a patientId, render the dedicated Detail Page
  if (selectedPatient) {
    return (
      <SimulasiErrorBoundary>
        <PatientDetailPage
          patient={selectedPatient}
          onBack={handleBackFromDetail}
          onUpdatePatient={handleUpdatePatient}
          onNavigateLanding={onNavigateLanding ?? (() => navigate('/'))}
          onInfoToast={setToastMsg}
        />
        <InfoToast message={toastMsg} onClose={() => setToastMsg(null)} />
      </SimulasiErrorBoundary>
    );
  }

  return (
    <SimulasiErrorBoundary>
      <div className="simulasi-page" id="simulasi-page">
        {/* Background Circle Ornaments (#FDF6F7) */}
        <div className="bg-ornament bg-ornament--top-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--top-right" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--middle-left" aria-hidden="true" />
        <div className="bg-ornament bg-ornament--bottom-right" aria-hidden="true" />

        <div className="simulasi-container">
          {/* Header */}
          <SimulasiHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onNavigateLanding={onNavigateLanding ?? (() => navigate('/'))}
            onInfoToast={setToastMsg}
          />

          {/* Rekap Rumah Sakit Metrics */}
          <div className="sirs-animate sirs-delay-1">
            <RekapCards
              rekap={rekap}
              onRefresh={handleRefreshData}
              isRefreshing={isRefreshing}
              lastUpdated={lastUpdated}
            />
          </div>

          {/* Patient List Table & Actions */}
          <div className="sirs-animate sirs-delay-2">
            <PatientTable
              patients={patients}
              onAddPatient={() => setIsAddModalOpen(true)}
              onViewDetail={handleViewDetail}
            />
          </div>

          {/* Add Patient Modal */}
          {isAddModalOpen && (
            <AddPatientModal
              onClose={() => setIsAddModalOpen(false)}
              onAdd={handleAddPatient}
              nextMrNumber={nextMrNumber}
            />
          )}
        </div>

        <InfoToast message={toastMsg} onClose={() => setToastMsg(null)} />
      </div>
    </SimulasiErrorBoundary>
  );
}
