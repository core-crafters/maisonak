const DEFAULT_BLOCKED_TERMS = [
  'asshole',
  'bastard',
  'bitch',
  'cunt',
  'damn',
  'fuck',
  'idiot',
  'kill you',
  'klootzak',
  'kut',
  'lul',
  'motherfucker',
  'moron',
  'rot op',
  'shit',
  'stomme',
  'sukkel',
  'threaten',
  'vermoorden',
];

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const configuredTerms = (process.env.CONTENT_FILTER_WORDS || '')
  .split(',')
  .map((term) => term.trim())
  .filter(Boolean);

const blockedTerms = Array.from(
  new Set([...DEFAULT_BLOCKED_TERMS, ...configuredTerms]),
).sort((a, b) => b.length - a.length);

const blockedTermsPattern = blockedTerms.length
  ? new RegExp(`\\b(?:${blockedTerms.map(escapeRegExp).join('|')})\\b`, 'gi')
  : null;

export const maskObjectionableContent = (value: string) => {
  if (!blockedTermsPattern) return value;
  return value.replace(blockedTermsPattern, (match) => '*'.repeat(match.length));
};

export const filterUserTextFields = <T extends Record<string, unknown>>(
  payload: T,
  fields: string[],
): T => {
  const filtered: Record<string, unknown> = { ...payload };

  for (const field of fields) {
    if (typeof filtered[field] === 'string') {
      filtered[field] = maskObjectionableContent(filtered[field] as string);
    }
  }

  return filtered as T;
};
