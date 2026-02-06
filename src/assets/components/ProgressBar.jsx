export default function ProgressBar({ label, value, status }) {
  return (
    <div className="progress-row">
      <span>{label}</span>
      <div className="progress">
        <div style={{ width: `${value}%` }}></div>
      </div>
      {status && <span className="status">{status}</span>}
    </div>
  );
}
