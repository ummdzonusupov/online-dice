import { useCallback, useEffect, useRef, useState } from 'react';
import Logo from './components/Logo.jsx';
import SponsorsPanel from './components/SponsorsPanel.jsx';
import DicePanel from './components/DicePanel.jsx';
import BottomStack from './components/BottomStack.jsx';
import Footer from './components/Footer.jsx';
import RigModal from './components/RigModal.jsx';
import VerifyModal from './components/VerifyModal.jsx';
import OddsModal from './components/OddsModal.jsx';
import { useRig } from './hooks/useRig.js';
import { KEY_TO_COLOR } from './data/colors.js';

const ROLL_PHRASES = [
  "LET'S GO!",
  'COLOR ME SURPRISED!',
  'FEELING LUCKY?',
  'GOOD LUCK!',
  'WHAT COLOR IT WILL BE?',
];

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function randomId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let out = '';
  for (let i = 0; i < 10; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export default function App() {
  const { rigConfig, setRigConfig, pickColor, applyPreset } = useRig();

  const [diceCount, setDiceCount] = useState(4);
  const [currentRoll, setCurrentRoll] = useState(['orange', 'blue', 'purple', 'orange']);
  const [currentId, setCurrentId] = useState(() => randomId());
  const [rollStreak, setRollStreak] = useState(1);
  const [counterVal, setCounterVal] = useState(0);
  const [history, setHistory] = useState([]);

  const [isRolling, setIsRolling] = useState(false);
  const [rollText, setRollText] = useState("LET'S GO!");

  const [rigOpen, setRigOpen] = useState(false);
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [oddsOpen, setOddsOpen] = useState(false);

  const bannedColorRef = useRef(null);
  const keyPressRef = useRef({});
  const rollAudioRef = useRef(null);
  const successAudioRef = useRef(null);

  const playRollSound = useCallback(() => {
    try {
      if (!rollAudioRef.current) {
        rollAudioRef.current = new Audio(`${BASE}sounds/roll.ogg`);
        rollAudioRef.current.volume = 0.7;
      }
      rollAudioRef.current.currentTime = 0;
      rollAudioRef.current.play().catch(() => {});
    } catch (e) {}
  }, []);

  const playSuccessSound = useCallback(() => {
    try {
      if (!successAudioRef.current) {
        successAudioRef.current = new Audio(`${BASE}sounds/success.ogg`);
        successAudioRef.current.volume = 0.7;
      }
      successAudioRef.current.currentTime = 0;
      successAudioRef.current.play().catch(() => {});
    } catch (e) {}
  }, []);

  const rollDice = useCallback(() => {
    if (isRolling) return;

    const phrase = ROLL_PHRASES[Math.floor(Math.random() * ROLL_PHRASES.length)];
    setRollText(phrase);
    setIsRolling(true);
    setCurrentId(randomId());
    playRollSound();

    setTimeout(() => {
      setIsRolling(false);

      const next = [];
      for (let i = 0; i < diceCount; i++) next.push(pickColor(bannedColorRef.current));
      bannedColorRef.current = null;

      const id = randomId();
      setCurrentRoll(next);
      setCurrentId(id);
      setRollStreak((s) => s + 1);

      setHistory((h) => [
        { id, dice: [...next], time: new Date().toLocaleTimeString() },
        ...h,
      ].slice(0, 20));

      playSuccessSound();
    }, 1000);
  }, [diceCount, pickColor, isRolling, playRollSound, playSuccessSound]);

  useEffect(() => {
    if (diceCount) {
      const next = [];
      for (let i = 0; i < diceCount; i++) next.push(pickColor(null));
      setCurrentRoll(next);
      setCurrentId(randomId());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diceCount]);

  useEffect(() => {
    function onKey(e) {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'SELECT') return;

      if (e.shiftKey && (e.key === 'S' || e.key === 's' || e.key === 'Ы' || e.key === 'ы')) {
        setRigOpen(true);
        return;
      }

      const colorKey = KEY_TO_COLOR[e.key];
      if (!colorKey) return;

      const now = Date.now();
      const arr = (keyPressRef.current[e.key] || []).filter((t) => now - t < 1500);
      arr.push(now);
      keyPressRef.current[e.key] = arr;

      if (arr.length >= 3) {
        bannedColorRef.current = colorKey;
        keyPressRef.current[e.key] = [];
      }
    }

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const updateCounter = (delta) => setCounterVal((v) => v + delta);

  return (
    <>
      <div
        className="bg-pattern"
        style={{ backgroundImage: `url(${BASE}bg-lg.png)` }}
      />
      <div
        className="light"
        style={{ backgroundImage: `url(${BASE}light.png)` }}
      />

      {isRolling && (
        <div className="roll-overlay is-rolling">
          <div className="lets-go-text">{rollText}</div>
          <div className="rolling-dice">
            {Array.from({ length: diceCount }).map((_, i) => (
              <div key={i} className="die-frame rolling">
                <div className="die-inner white">
                  <div className="die-pip" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`page-wrap${isRolling ? ' hidden' : ''}`}>
        <Logo onTripleClick={() => setRigOpen(true)} />

        <div className="main-grid">
          <SponsorsPanel side="left" />

          <DicePanel
            diceCount={diceCount}
            setDiceCount={setDiceCount}
            currentRoll={currentRoll}
            currentId={currentId}
            rollStreak={rollStreak}
            counterVal={counterVal}
            updateCounter={updateCounter}
            onRoll={rollDice}
            onVerify={() => setVerifyOpen(true)}
            onOdds={() => setOddsOpen(true)}
          />

          <SponsorsPanel side="right" />
        </div>

        <BottomStack history={history} rollStreak={rollStreak} currentRoll={currentRoll} />
      </div>

      <div className={isRolling ? 'hidden' : ''}>
        <Footer />
      </div>

      <RigModal
        open={rigOpen}
        onClose={() => setRigOpen(false)}
        rigConfig={rigConfig}
        setRigConfig={setRigConfig}
        applyPreset={applyPreset}
      />
      <VerifyModal open={verifyOpen} onClose={() => setVerifyOpen(false)} history={history} />
      <OddsModal open={oddsOpen} onClose={() => setOddsOpen(false)} />
    </>
  );
}