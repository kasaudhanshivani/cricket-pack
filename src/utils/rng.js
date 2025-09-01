export function pickTier(odds) {
  // odds = [70,25,4.5,0.5] for Common, Rare, Epic, Legend
  const rand = Math.random() * 100;
  let cumulative = 0;
  const tiers = ["Common", "Rare", "Epic", "Legend"];
  for (let i = 0; i < odds.length; i++) {
    cumulative += odds[i];
    if (rand <= cumulative) return tiers[i];
  }
  return "Common";
}
