export const HINDI_BHASHI_BANNER_SLOGAN =
  "Aapka saman or budget dono ko khyal rakhta hai Packyatra";

const HINDI_BHASHI_STATES = new Set([
  "bihar",
  "uttar pradesh",
  "up",
  "jharkhand",
  "madhya pradesh",
  "mp",
  "chhattisgarh",
  "rajasthan",
  "haryana",
  "delhi",
  "delhi ncr",
  "uttarakhand",
  "himachal pradesh",
  "chandigarh",
]);

export const getHindiBeltBannerSlogan = (stateName) => {
  if (!stateName) return null;
  const normalized = String(stateName).trim().toLowerCase();
  return HINDI_BHASHI_STATES.has(normalized) ? HINDI_BHASHI_BANNER_SLOGAN : null;
};
