export default function VerifyModal({ open, onClose, history }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Verify History</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <table className="verify-table">
          <thead>
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Colors</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td style={{ fontFamily: 'monospace' }}>{h.id}</td>
                <td>
                  {h.dice.map((c, j) => (
                    <span key={j} className={`mini-die c-${c}`} style={{ marginRight: 3 }} />
                  ))}
                </td>
                <td>{h.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}