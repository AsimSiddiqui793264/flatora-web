import { AM } from "../constants.js";

export const distanceKm = (p, here) => {
  if (!here || p.lat == null) return null;
  const rad = (x) => (x * Math.PI) / 180;
  const a = Math.sin(rad(p.lat - here[0]) / 2) ** 2 + Math.cos(rad(here[0])) * Math.cos(rad(p.lat)) * Math.sin(rad(p.lng - here[1]) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
};

const eligible = (p, c) => {
  if (!c) return true;
  if (c === "family_flat") return p.cat === c && ["family", "both"].includes(p.tt);
  if (c === "bachelor_flat") return p.cat.includes("flat") && ["bachelors", "both"].includes(p.tt);
  if (c.includes("room")) return p.cat.includes("room");
  return p.cat === c;
};

// Weighted score: category 35, area 25, budget 22, rooms 10, amenities 8.
export function matchProperties(properties, q, here) {
  return properties
    .filter((p) => p.active && eligible(p, q.cat))
    .map((p) => {
      let score = !q.cat || p.cat === q.cat ? 35 : 20;
      let inBudget = true, areaOk = true;
      const d = distanceKm(p, here), area = (q.area || "").trim().toLowerCase();
      if (area) {
        areaOk = `${p.area} ${p.address || ""} ${p.city}`.toLowerCase().includes(area);
        score += areaOk ? 25 : d != null && d <= 4 ? 18 : d != null && d <= 10 ? 10 : 3;
      } else score += d != null && d <= 5 ? 22 : 18;
      const max = +q.max, min = +q.min;
      if (max) {
        if (p.rent <= max && p.rent >= min) score += 22;
        else {
          inBudget = false;
          if (p.rent <= max * 1.15) score += 12;
          else if (p.rent <= max * 1.35) score += 4;
          else return null;
        }
      } else score += min ? (p.rent >= min ? 22 : 14) : 20;
      const wanted = +q.beds, have = q.cat?.includes("flat") ? p.bed : p.rooms;
      score += !wanted ? 8 : have == wanted ? 10 : have > wanted ? 7 : wanted - have == 1 ? 3 : 0;
      const checks = [];
      if (q.fur) checks.push(p.fur == q.fur);
      if (q.el) checks.push(p.el == 0);
      if (q.water) checks.push(p.water == 0);
      if (q.gas) checks.push(p.gas < 2);
      for (const key in AM) if (q[key]) checks.push(p.am.includes(key));
      score = Math.min(100, score + (checks.length ? (checks.filter(Boolean).length / checks.length) * 8 : 8));
      const tier = score >= 78 && (!q.cat || p.cat === q.cat) && inBudget && areaOk ? 0 : score >= 58 ? 1 : 2;
      return { p, score: Math.round(score), d, tier };
    })
    .filter(Boolean)
    .sort((a, b) => a.tier - b.tier || b.score - a.score);
}
