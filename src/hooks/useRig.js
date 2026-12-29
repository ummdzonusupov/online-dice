import { useEffect, useState } from 'react';
import { COLORS } from '../data/colors.js';

const STORAGE_KEY = 'color_dice_rig_v5';

const defaultConfig = {
  enabled: false,
  weights: {
    red: 16.67,
    orange: 16.67,
    yellow: 16.67,
    green: 16.67,
    blue: 16.67,
    purple: 16.67,
  },
};

export function useRig() {
  const [rigConfig, setRigConfig] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultConfig;
    } catch {
      return defaultConfig;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rigConfig));
  }, [rigConfig]);

  function pickColor(bannedColor) {
    if (bannedColor) {
      const pool = COLORS.filter((c) => c.key !== bannedColor);
      return pool[Math.floor(Math.random() * pool.length)].key;
    }

    if (!rigConfig.enabled) {
      return COLORS[Math.floor(Math.random() * COLORS.length)].key;
    }

    const total = COLORS.reduce(
      (s, c) => s + Math.max(0, Number(rigConfig.weights[c.key] || 0)),
      0
    );

    if (total <= 0) {
      return COLORS[Math.floor(Math.random() * COLORS.length)].key;
    }

    let r = Math.random() * total;
    for (const c of COLORS) {
      const w = Math.max(0, Number(rigConfig.weights[c.key] || 0));
      if (r < w) return c.key;
      r -= w;
    }
    return COLORS[0].key;
  }

  function applyPreset(name) {
    setRigConfig((prev) => {
      const weights = { ...prev.weights };
      if (name === 'fair') {
        COLORS.forEach((c) => (weights[c.key] = 17));
      } else if (name === 'red') {
        COLORS.forEach((c) => (weights[c.key] = c.key === 'red' ? 0 : 20));
      } else if (name === 'green') {
        COLORS.forEach((c) => (weights[c.key] = c.key === 'green' ? 80 : 4));
      }
      return { enabled: true, weights };
    });
  }

  return { rigConfig, setRigConfig, pickColor, applyPreset };
}