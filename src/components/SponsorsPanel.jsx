const LEFT = [
  {
    name: 'LIAMKING_4000',
    handle: '@liamking_4000',
    avatar: '/avatars/liamking_4000_2.jpeg',
    live: true,
    tiktok: 'https://www.tiktok.com/@liamking_4000',
  },
  {
    name: 'PORUKEWRLD',
    handle: '@bycaclaystore2',
    avatar: '/avatars/porukewrlds.jpeg',
    live: true,
    tiktok: 'https://www.tiktok.com/@bycaclaystore2',
  },
  {
    name: 'RIKKYWRLD',
    handle: '@rikkywrld',
    avatar: '/avatars/rikkywrld.jpeg',
    live: true,
    tiktok: 'https://www.tiktok.com/@rikkywrld',
  },
  {
    name: 'MINO',
    handle: '@minonehi',
    avatar: '/avatars/minonehi.jpeg',
    live: true,
    tiktok: 'https://www.tiktok.com/@minonehi',
  },
  {
    name: 'VINYYWS',
    handle: '@vinyyws',
    avatar: '/avatars/vinyyws2.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@vinyyws',
  },
];

const RIGHT = [
  {
    name: 'NANDOX',
    handle: '@nandox.ff1',
    avatar: '/avatars/nandox_ff1.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@nandox.ff1',
  },
  {
    name: 'CYOQIELWRLD',
    handle: '@cyoqielwrld_',
    avatar: '/avatars/cyoqielwrlds.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@cyoqielwrld_',
  },
  {
    name: 'XNSZN',
    handle: '@twitch.xnszn',
    avatar: '/avatars/twitch.xnszn.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@twitch.xnszn',
  },
  {
    name: 'BRAINWANZEX',
    handle: '@brainwanzex',
    avatar: '/avatars/brainwanzex2.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@brainwanzex',
  },
  {
    name: 'SHAOLIN',
    handle: '@pveesherw',
    avatar: '/avatars/oshaolin07.jpeg',
    live: false,
    tiktok: 'https://www.tiktok.com/@pveesherw',
  },
];

function SponsorList({ list }) {
  return (
    <div className="sponsor-list">
      {list.map((s) => (
        <a
          className="sponsor-item"
          key={s.name}
          href={s.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="avatar-wrap">
            <img
              className="avatar"
              src={s.avatar}
              alt={s.name}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = 'avatar';
                fallback.style.background = 'linear-gradient(135deg,#0d47a1,#42a5f5)';
                fallback.style.display = 'flex';
                fallback.style.alignItems = 'center';
                fallback.style.justifyContent = 'center';
                fallback.style.fontWeight = '900';
                fallback.style.color = '#fff';
                fallback.textContent = s.name[0];
                e.currentTarget.parentElement.prepend(fallback);
              }}
            />
            {s.live && <span className="live-badge">Live</span>}
          </div>
          <div>
            <div className="sponsor-name">
              {s.name} <span className="verified">✓</span>
            </div>
            <div className="sponsor-handle">{s.handle}</div>
          </div>
        </a>
      ))}
    </div>
  );
}

export default function SponsorsPanel({ side }) {
  return (
    <div className="panel">
      <div className="panel-title">TRUSTED SPONSORS</div>
      <SponsorList list={side === 'left' ? LEFT : RIGHT} />
    </div>
  );
}