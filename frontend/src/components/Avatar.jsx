import React from 'react';

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function initialsFromName(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const first = parts[0]?.[0] || '';
  const second = parts.length > 1 ? parts[parts.length - 1]?.[0] : '';
  const initials = (first + second).toUpperCase();
  return initials || 'SI';
}

function avatarDataUrl(name, size, classNameSeed) {
  const h = hashString(`${name}::${classNameSeed || ''}`);
  const initials = initialsFromName(name);

  const palette = [
    ['#00e5ff', '#0066ff'],
    ['#00ff88', '#00e5ff'],
    ['#7b2fff', '#00e5ff'],
    ['#ff6b35', '#7b2fff'],
  ];
  const pick = palette[h % palette.length];
  const c1 = pick[0];
  const c2 = pick[1];

  const safeInitials = initials.replace(/[^A-Z0-9]/g, '').slice(0, 3);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
        <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="${c1}" flood-opacity="0.25" />
        </filter>
      </defs>
      <rect width="${size}" height="${size}" rx="${Math.max(8, Math.floor(size * 0.2))}" fill="url(#g)" />
      <circle cx="${size / 2}" cy="${size / 2}" r="${Math.floor(size * 0.46)}" fill="rgba(255,255,255,0.07)" />
      <text
        x="50%"
        y="52%"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial, Helvetica, sans-serif"
        font-size="${Math.floor(size * 0.42)}"
        font-weight="800"
        fill="#ffffff"
        filter="url(#s)"
      >${safeInitials}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function Avatar({
  name,
  size = 240,
  classNameSeed,
  className,
  style,
  ...imgProps
}) {
  const src = avatarDataUrl(name, size, classNameSeed);
  return (
    <img
      {...imgProps}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%', ...style }}
      src={src}
      alt={name}
      loading="lazy"
    />
  );
}

