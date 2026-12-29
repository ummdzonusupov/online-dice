export default function BottomStack({ history, rollStreak, currentRoll }) {
  const counts = {};
  history.forEach((h) =>
    h.dice.forEach((c) => {
      counts[c] = (counts[c] || 0) + 1;
    })
  );

  return (
    <div className="bottom-stack">
      <div className="panel last-rolls-panel">
        <div className="panel-title">YOUR LAST 20 ROLLS</div>
        <div className="stats-inner">
          <div className="stats-label">STATS:</div>
          <div className="stats-badges">
            {Object.entries(counts)
              .sort((a, b) => b[1] - a[1])
              .map(([color, count]) => (
                <div className="stat-badge" key={color}>
                  <span className={`mini-die c-${color}`} /> x{count}
                </div>
              ))}
          </div>

          <div className="stats-label">LONGEST STREAK:</div>
          <div className="stats-badges">
            <div className="stat-badge">
              <span className={`mini-die c-${currentRoll[0]}`} /> x{Math.min(rollStreak, 99)} 🔥
            </div>
          </div>
        </div>

        <div className="stats-label">THIS ROLL:</div>
        <div className="history-list">
          {history.slice(0, 20).map((h, idx) => (
            <div className="history-row" key={idx}>
              <span>{idx + 1}.</span>
              {h.dice.slice(0, 12).map((c, i) => (
                <span className="history-die" key={i}>
                  <span className={`history-die-inner c-${c}`} />
                </span>
              ))}
              {h.dice.length > 12 && <span>+{h.dice.length - 12}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="panel info-panel">
        <div className="panel-title">HOW DO THESE VIRTUAL DICE WORK?</div>
        <p>
          This website uses virtual dice created with an algorithm that assigns equal probabilities
          to every possible outcome. By clicking on the 'Go Again' button you can re-roll all the
          dice on this page.
        </p>
        <p>
          This page allows you to choose any number of dice between 1 and 100, each having 6 sides
          and 6 possible colors:
          <br />
          <span style={{ color: '#ff6b6b' }}>Red</span>,{' '}
          <span style={{ color: '#ffb347' }}>Orange</span>,{' '}
          <span style={{ color: '#fff066' }}>Yellow</span>,{' '}
          <span style={{ color: '#4ade80' }}>Green</span>,{' '}
          <span style={{ color: '#7dd3fc' }}>Blue</span> and{' '}
          <span style={{ color: '#e879f9' }}>Purple</span>.
        </p>
      </div>

      <div className="panel info-panel">
        <div className="panel-title">ABOUT US</div>
        <p>
          Online-Dice.com is an online dice simulator that anyone can use to roll virtual dice
          when no real dice are available. With this free simulator you can roll dice for online
          games, board games, or any other game of chance.
        </p>
      </div>
    </div>
  );
}