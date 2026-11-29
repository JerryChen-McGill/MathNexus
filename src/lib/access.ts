// Local developer playtesting access; this does not grant any server permissions.
export function isAdminToken(token: string): boolean {
  return ['JerryChen', 'JennyWang'].includes(token.trim().replace(/\s+/g, ''));
}

export function canPlayLevel(level: number, count: number, highestLevel: number, token: string): boolean {
  return Number.isInteger(level) && level >= 1 && level <= count && (isAdminToken(token) || level <= highestLevel);
}

export function isValidSkipChallenge(level: number, unlockThrough: number, count: number): boolean {
  if (!Number.isInteger(level) || !Number.isInteger(unlockThrough) || level < 1 || unlockThrough > count || unlockThrough <= level) return false;
  const chapterStart = Math.floor((level - 1) / 5) * 5 + 1;
  const chapterEnd = Math.min(chapterStart + 4, count);
  return level === chapterStart && unlockThrough === chapterEnd;
}
