export function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num || 0);
}

export function maskNik(nik = '') {
  if (nik.length < 16) return nik;
  return `${nik.slice(0, 4)}********${nik.slice(12)}`;
}

export function calcAge(dob, refDate) {
  const birth = new Date(dob);
  const ref = new Date(refDate);
  let age = ref.getFullYear() - birth.getFullYear();
  const m = ref.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) age--;
  return age;
}

export function generateSecurePassword(length = 6) {
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nums = '0123456789';
  const syms = '!@#$%^&*';
  const all = lower + upper + nums + syms;
  let pwd = [
    lower[Math.floor(Math.random() * lower.length)],
    upper[Math.floor(Math.random() * upper.length)],
    nums[Math.floor(Math.random() * nums.length)],
    syms[Math.floor(Math.random() * syms.length)]
  ];
  for (let i = pwd.length; i < length; i++) {
    pwd.push(all[Math.floor(Math.random() * all.length)]);
  }
  return pwd.sort(() => Math.random() - 0.5).join('');
}

export function filterEligibleClasses(classes, athlete, refDate) {
  const age = calcAge(athlete.dob, refDate);
  return classes.filter(c => {
    if (c.kind === 'Kata Beregu') return false;
    if (c.gender !== athlete.gender) return false;
    if (age < c.minAge || age > c.maxAge) return false;
    if (c.kind === 'Kumite Perorangan' && (athlete.weight < c.minWeight || athlete.weight > c.maxWeight)) return false;
    return true;
  });
}

export function computeStandings(state) {
  const map = {};
  state.kontingen.forEach(k => {
    map[k.id] = { id: k.id, name: k.name, city: k.city, gold: 0, silver: 0, bronze: 0, total: 0 };
  });
  state.results.forEach(r => {
    if (map[r.gold]) map[r.gold].gold++;
    if (map[r.silver]) map[r.silver].silver++;
    if (r.bronze1 && map[r.bronze1]) map[r.bronze1].bronze++;
    if (r.bronze2 && map[r.bronze2]) map[r.bronze2].bronze++;
  });
  return Object.values(map)
    .map(x => ({ ...x, total: x.gold + x.silver + x.bronze }))
    .sort((a, b) => b.gold - a.gold || b.silver - a.silver || b.bronze - a.bronze);
}