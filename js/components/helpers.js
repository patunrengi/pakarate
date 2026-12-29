export function formatRp(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

export function maskNIK(nik = '') {
  if (!nik || nik.length < 16) return nik;
  return nik.slice(0, 6) + '******' + nik.slice(12);
}

export function calcAge(dob, refDate = '2026-12-30') {
  if (!dob) return 0;
  const birth = new Date(dob);
  const ref = new Date(refDate);
  let age = ref.getFullYear() - birth.getFullYear();
  const m = ref.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) age--;
  return age;
}

export function filterEligibleClasses(classes, { dob, gender, weight }, refDate) {
  const age = calcAge(dob, refDate);
  const w = Number(weight || 0);
  return classes.filter(c => {
    if (c.category === 'Kata Beregu') return false;
    if (c.gender !== gender) return false;
    if (age < c.minAge || age > c.maxAge) return false;
    if (c.category === 'Kumite Perorangan') {
      if (w < (c.minWeight ?? 0) || w > (c.maxWeight ?? 999)) return false;
    }
    return true;
  });
}

export function generateSecurePassword(length = 6) {
  const lowers = 'abcdefghjkmnpqrstuvwxyz';
  const uppers = 'ABCDEFGHJKMNPQRSTUVWXYZ';
  const digits = '23456789';
  const symbols = '!@#$%&*?';
  const all = lowers + uppers + digits + symbols;
  const chars = [
    lowers[Math.floor(Math.random() * lowers.length)],
    uppers[Math.floor(Math.random() * uppers.length)],
    digits[Math.floor(Math.random() * digits.length)],
    symbols[Math.floor(Math.random() * symbols.length)]
  ];
  for (let i = chars.length; i < Math.max(6, length); i++) {
    chars.push(all[Math.floor(Math.random() * all.length)]);
  }
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export function copyText(text, toastFn) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => toastFn && toastFn('Berhasil disalin ke clipboard!', 'success'))
      .catch(() => fallbackCopy(text, toastFn));
  } else {
    fallbackCopy(text, toastFn);
  }
}

function fallbackCopy(text, toastFn) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    toastFn && toastFn('Berhasil disalin ke clipboard!', 'success');
  } catch {
    toastFn && toastFn('Gagal menyalin teks.', 'error');
  }
  document.body.removeChild(ta);
}
