export default function OddsModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Chances of Winning</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
          Each 6-sided color die has 6 equally likely outcomes: Red, Orange, Yellow, Green, Blue, and Purple.
          <br /><br />
          • Chance of a specific color on 1 die: <strong>1 / 6 (16.67%)</strong><br />
          • Chance of all 4 dice matching: <strong>1 / 1296 (0.077%)</strong>
        </p>
      </div>
    </div>
  );
}
