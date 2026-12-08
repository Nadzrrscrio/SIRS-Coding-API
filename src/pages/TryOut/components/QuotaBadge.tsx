/**
 * QuotaBadge — Menampilkan sisa kuota harian dalam pill bergaya Simulasi/Vendor.
 */

interface QuotaBadgeProps {
  remaining: number;
  total: number;
}

export default function QuotaBadge({ remaining, total }: QuotaBadgeProps) {
  return (
    <div className="tryout-quota">
      <span
        className="tryout-quota__badge"
        aria-label={`Kuota tersisa: ${remaining} dari ${total}`}
      >
        <span className="tryout-quota__dot" aria-hidden="true" />
        <span>
          Kuota Uji Coba: <strong>{remaining}/{total}</strong> tersisa hari ini
        </span>
      </span>
    </div>
  );
}
