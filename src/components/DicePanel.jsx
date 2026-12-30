export default function DicePanel({
    diceCount,
    setDiceCount,
    currentRoll,
    currentId,
    rollStreak,
    counterVal,
    updateCounter,
    onRoll,
    onVerify,
    onOdds,
}) {
    return (
        <div className="panel">
            <div className="center-title">ROLL COLOR DICE</div>

            <div className="controls-row">
                <select
                    className="ctrl-select"
                    value={diceCount}
                    onChange={(e) => setDiceCount(Number(e.target.value))}
                >
                    {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                            {n} DICE
                        </option>
                    ))}
                </select>

                <select className="ctrl-select" defaultValue="color">
                    <option value="color">COLOR D</option>
                    <option value="number">NUMBER D</option>
                </select>

                <select className="ctrl-select" defaultValue="default">
                    <option value="default">SELECT T</option>
                    <option value="classic">CLASSIC</option>
                    <option value="neon">NEON</option>
                </select>
            </div>

            <div className="dice-area">
                {currentRoll.map((colorKey, i) => (
                    <div key={i} className={`die-frame${currentRoll.length > 6 ? ' small' : ''}`}>
                        <div className={`die-inner c-${colorKey}`}>
                            <div className="die-pip" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="roll-id">
                <span className="maks">ID:</span>
                <strong>IIdiWceISc</strong>
            </div>

            <button className="verify-btn" onClick={onVerify}>
                <span>⏱</span> <u>Verify History</u>
            </button>

            <button className="go-btn" onClick={onRoll}>
                GO AGAIN !
            </button>
            <div className="counter-bar">
                <div className="counter-group counter-left">
                    <button className="count-btn" onClick={() => updateCounter(-1)}>-1</button>
                    <button className="count-btn" onClick={() => updateCounter(-10)}>-10</button>
                </div>
                <div className="counter-val">{counterVal}</div>
                <div className="counter-group counter-right">
                    <button className="count-btn" onClick={() => updateCounter(1)}>+1</button>
                    <button className="count-btn" onClick={() => updateCounter(10)}>+10</button>
                </div>
            </div>
            <div className="pill-stat">Roll Streak: {rollStreak} 🔥</div>
            <div className="pill-stat">
                <span className="online-dot" /> Users online: 962
            </div>

            <div className="install-box">
                <h4>INSTALL APP</h4>
                <p>Fewer ads, instant access.</p>
            </div>

            <div className="possible-colors">
                Possible colors are:
                <span style={{ color: '#ff6b6b' }}> Red</span>,
                <span style={{ color: '#ffb347' }}> Orange</span>,
                <span style={{ color: '#fff066' }}> Yellow</span>,
                <span style={{ color: '#4ade80' }}> Green</span>,
                <span style={{ color: '#7dd3fc' }}> Blue</span> and
                <span style={{ color: '#e879f9' }}> Purple</span>.
            </div>

            <button className="odds-link" onClick={onOdds}>
                See your chances of winning →
            </button>

            <div className="antiban-row">
                <span>Anti-Ban Mode</span>
                <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider-pill" />
                </label>
            </div>
        </div>
    );
}