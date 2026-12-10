export const parseExperienceRange = (range?: string) => {
  if (!range) return null;
  const [min, max] = range.split('-').map(Number);
  return { min, max };
};