import { useRef } from 'react';

export default function Logo({ onTripleClick }) {
  const clicksRef = useRef([]);

  function handleClick() {
    const now = Date.now();
    clicksRef.current = clicksRef.current.filter((t) => now - t < 1200);
    clicksRef.current.push(now);

    if (clicksRef.current.length >= 3) {
      clicksRef.current = [];
      onTripleClick();
    }
  }

  return (
    <div className="header-logo-wrap">
      <div className="logo-trigger" title="ONLINE DICE" onClick={handleClick}>
        <img
          src="https://images.weserv.nl/?url=www.online-dice.com/images/logo-new.png"
          alt="ONLINE DICE"
          className="logo-img"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const fb = document.getElementById('logoFallback');
            if (fb) fb.style.display = 'inline-block';
          }}
        />
        <span className="logo-fallback" id="logoFallback">
          ONLINE DICE
        </span>
      </div>
    </div>
  );
}