import { useEffect, useState } from 'react';
import { COLORS } from '../data/colors.js';

export default function RigModal({ open, onClose, rigConfig, setRigConfig, applyPreset }) {
  const [local, setLocal] = useState(rigConfig);

  useEffect(() => {
    if (open) setLocal(rigConfig);
  }, [open, rigConfig]);

  if (!open) return null;

  const total =
    COLORS.reduce((s, c) => s + Math.max(0, Number(local.weights[c.key] || 0)), 0) || 1;

  function updateWeight(key, value) {
    setLocal((prev) => ({
      ...prev,
      weights: { ...prev.weights, [key]: Number(value) },
    }));
  }

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Настройка шансов</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, fontWeight: 800, cursor: 'pointer' }}>
          <input
            type="checkbox"
            style={{ width: 18, height: 18 }}
            checked={local.enabled}
            onChange={(e) => setLocal((p) => ({ ...p, enabled: e.target.checked }))}
          />
          Включить подкрутку шансов
        </label>

        <div>
          {COLORS.map((c) => {
            const w = Number(local.weights[c.key] || 0);
            const pct = ((w / total) * 100).toFixed(1);
            return (
              <div className="rig-row" key={c.key}>
                <span className="rig-swatch" style={{ background: c.hex }} />
                <span>{c.label}</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={Math.round(w)}
                  onChange={(e) => updateWeight(c.key, e.target.value)}
                />
                <span className="rig-pct">{pct}%</span>
              </div>
            );
          })}
        </div>

        <div className="rig-presets">
          <button type="button" onClick={() => { applyPreset('fair'); onClose(); }}>Честно (по 16.7%)</button>
          <button type="button" onClick={() => { applyPreset('red'); onClose(); }}>Без Красного</button>
          <button type="button" onClick={() => { applyPreset('green'); onClose(); }}>Макс. Зелёный</button>
        </div>

        <button
          className="btn-save-rig"
          onClick={() => {
            setRigConfig(local);
            onClose();
          }}
        >
          Сохранить и закрыть
        </button>
      </div>
    </div>
  );
}