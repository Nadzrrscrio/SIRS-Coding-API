/**
 * Custom hook for register form state management.
 * Persists submitted registrations directly into the shared Manajemen Registrasi storage
 * so they appear immediately in /admin/manajemen -> Registrasi.
 */

import { FormEvent, useCallback, useState } from 'react';
import { FORM_INITIAL_VALUES, RegisterFormData } from '../constants/formConfig';
import { FormErrors, validateForm } from '../utils/validators';
import { VENDOR_REGISTRATIONS_STORAGE_KEY } from '../../../admin/vendor/hooks/useVendorRegistrations';
import { INITIAL_VENDOR_REGISTRATIONS } from '../../../admin/vendor/data/initialVendors';
import { safeVendorStorage } from '../../../admin/vendor/utils/vendorUtils';
import type { VendorRegistration } from '../../../admin/vendor/types/vendor';

export type SubmitStatus = 'success' | 'error' | null;

export interface UseRegisterFormReturn {
  formData: RegisterFormData;
  errors: FormErrors;
  isSubmitting: boolean;
  submitStatus: SubmitStatus;
  handleChange: (fieldName: keyof RegisterFormData, value: string) => void;
  handleFileChange: (file: File | null) => void;
  handleFileRemove: () => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  resetForm: () => void;
}

const ORG_TYPE_MAP: Record<string, string> = {
  rumah_sakit: 'rumah sakit',
  klinik: 'klinik',
  developer: 'developer',
  vendor: 'vendor',
  lainnya: 'lainnya',
};

function formatNowTimestamp(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

export function useRegisterForm(): UseRegisterFormReturn {
  const [formData, setFormData] = useState<RegisterFormData>({ ...FORM_INITIAL_VALUES });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>(null);

  const handleChange = useCallback((fieldName: keyof RegisterFormData, value: string) => {
    try {
      setFormData((prev) => ({
        ...prev,
        [fieldName]: value,
      }));

      setErrors((prev) => ({
        ...prev,
        [fieldName]: '',
      }));

      setSubmitStatus(null);
    } catch (error) {
      console.error(`Error updating field "${String(fieldName)}":`, error);
    }
  }, []);

  const handleFileChange = useCallback((file: File | null) => {
    try {
      setFormData((prev) => ({
        ...prev,
        dokumen: file,
      }));

      setErrors((prev) => ({
        ...prev,
        dokumen: '',
      }));

      setSubmitStatus(null);
    } catch (error) {
      console.error('Error updating file:', error);
    }
  }, []);

  const handleFileRemove = useCallback(() => {
    try {
      setFormData((prev) => ({
        ...prev,
        dokumen: null,
      }));
    } catch (error) {
      console.error('Error removing file:', error);
    }
  }, []);

  const resetForm = useCallback(() => {
    try {
      setFormData({ ...FORM_INITIAL_VALUES });
      setErrors({});
      setSubmitStatus(null);
    } catch (error) {
      console.error('Error resetting form:', error);
    }
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      try {
        event.preventDefault();
      } catch (error) {
        console.warn('Could not prevent default:', error);
      }

      try {
        const { isValid, errors: validationErrors } = validateForm(formData);

        if (!isValid) {
          setErrors(validationErrors);
          setSubmitStatus(null);
          return;
        }

        setIsSubmitting(true);
        setErrors({});

        // Brief realistic feedback delay
        await new Promise((resolve) => setTimeout(resolve, 700));

        // Persist submitted registration into shared Admin Manajemen storage
        const existing = safeVendorStorage.get<VendorRegistration[]>(
          VENDOR_REGISTRATIONS_STORAGE_KEY,
          INITIAL_VENDOR_REGISTRATIONS
        );
        const nextId = Math.max(0, ...existing.map((item) => item.id)) + 1;
        const normalizedJenis =
          ORG_TYPE_MAP[formData.jenisOrganisasi] ||
          formData.jenisOrganisasi.replace(/_/g, ' ').trim() ||
          'lainnya';

        const newRegistration: VendorRegistration = {
          id: nextId,
          nama: formData.nama.trim(),
          email: formData.email.trim(),
          jenis: normalizedJenis,
          org: formData.namaOrganisasi.trim(),
          situs: formData.situsWeb.trim() || '-',
          status: 'pending',
          dok: formData.dokumen ? formData.dokumen.name : null,
          alasan: formData.alasan.trim() || undefined,
          tanggalDaftar: formatNowTimestamp(),
        };

        safeVendorStorage.set(VENDOR_REGISTRATIONS_STORAGE_KEY, [
          newRegistration,
          ...existing,
        ]);

        // Clear fields while keeping success status visible
        setFormData({ ...FORM_INITIAL_VALUES });
        setErrors({});
        setSubmitStatus('success');
      } catch (error: unknown) {
        console.error('Form submission error:', error);
        setSubmitStatus('error');

        const message =
          error instanceof Error
            ? error.message
            : 'Terjadi kesalahan saat mengirim pendaftaran. Silakan coba lagi.';

        setErrors((prev) => ({
          ...prev,
          submit: message,
        }));
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  return {
    formData,
    errors,
    isSubmitting,
    submitStatus,
    handleChange,
    handleFileChange,
    handleFileRemove,
    handleSubmit,
    resetForm,
  };
}
