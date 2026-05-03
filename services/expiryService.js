const getFoodStatus = (expiryDate) => {
  const today = new Date();

  const diff = (new Date(expiryDate) - today) / (1000 * 60 * 60 * 24);

  if (diff <= 0) return "ROTTEN ❌";
  if (diff <= 1) return "HIGH ⚠️";
  if (diff <= 3) return "MEDIUM ⚡";
  return "SAFE ✅";
};

module.exports = { getFoodStatus };