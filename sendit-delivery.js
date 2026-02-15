/**
 * Sendit delivery pricing – https://www.sendit.ma/tarifs/
 * City name (normalized) → { price, delais }
 * Source: https://www.sendit.ma/tarifs/
 */
window.SENDIT_DELIVERY = {
  casa: { price: 19, delais: "24h" },
  casablanca: { price: 19, delais: "24h" },
  casablanca: { price: 19, delais: "24h" },
  bouskoura: { price: 29, delais: "24h" },
  mohammedia: { price: 29, delais: "24h - 48h" },
  beni_mellal: { price: 35, delais: "24h - 48h" },
  khouribga: { price: 35, delais: "24h - 48h" },
  berrechid: { price: 35, delais: "24h - 48h" },
  settat: { price: 35, delais: "24h - 72h" },
  el_jadida: { price: 35, delais: "24h - 48h" },
  fes: { price: 35, delais: "24h - 48h" },
  meknes: { price: 35, delais: "24h - 48h" },
  nador: { price: 35, delais: "24h - 48h" },
  oujda: { price: 35, delais: "24h - 48h" },
  marrakech: { price: 35, delais: "24h - 48h" },
  essaouira: { price: 35, delais: "24h - 72h" },
  safi: { price: 35, delais: "24h - 48h" },
  rabat: { price: 35, delais: "24h - 48h" },
  kenitra: { price: 35, delais: "24h - 48h" },
  sale: { price: 35, delais: "24h - 48h" },
  temara: { price: 35, delais: "24h - 48h" },
  agadir: { price: 35, delais: "24h - 48h" },
  tanger: { price: 35, delais: "24h - 48h" },
  tetouan: { price: 39, delais: "24h - 48h" },
  chefchaouen: { price: 39, delais: "24h - 48h" },
  ouarzazate: { price: 39, delais: "24h - 72h" },
  taza: { price: 39, delais: "24h - 72h" },
  guelmim: { price: 39, delais: "24h - 72h" },
  laayoune: { price: 39, delais: "48h - 96h" },
  dakhla: { price: 39, delais: "48h - 96h" },
  al_hoceima: { price: 39, delais: "24h - 72h" },
  berkane: { price: 39, delais: "24h - 48h" },
  errachidia: { price: 45, delais: "24h - 72h" },
  midelt: { price: 45, delais: "48h - 96h" },
  tinghir: { price: 45, delais: "48h - 96h" },
  zagora: { price: 45, delais: "48h - 96h" },
  taroudant: { price: 39, delais: "24h - 72h" },
  tiznit: { price: 39, delais: "24h - 72h" },
  figuig: { price: 45, delais: "24h - 72h" },
  tan_tan: { price: 45, delais: "24h - 72h" },
  sidi_ifni: { price: 45, delais: "48h - 96h" },
  ain_harrouda: { price: 29, delais: "24h - 48h" },
  demnate: { price: 45, delais: "24h - 48h" },
  azrou: { price: 45, delais: "24h - 72h" },
  ifrane: { price: 45, delais: "24h - 72h" },
  sefrou: { price: 45, delais: "48h - 96h" },
  khemisset: { price: 39, delais: "24h - 72h" },
  sidi_kacem: { price: 45, delais: "24h - 72h" },
  sidi_slimane: { price: 45, delais: "24h - 72h" },
  ain_harrouda: { price: 29, delais: "24h - 48h" },
  benslimane: { price: 35, delais: "24h - 48h" },
  bouznika: { price: 35, delais: "48h - 96h" },
  skhirat: { price: 39, delais: "24h - 48h" },
  el_ksiba: { price: 45, delais: "48h - 96h" },
  ben_ahmed: { price: 39, delais: "24h - 72h" },
  tiflet: { price: 39, delais: "24h - 72h" },
  ksar_el_kebir: { price: 39, delais: "24h - 72h" },
  larache: { price: 39, delais: "24h - 48h" },
  assilah: { price: 39, delais: "24h - 72h" },
  fnideq: { price: 39, delais: "24h - 72h" },
  mdiq: { price: 39, delais: "24h - 72h" },
  martil: { price: 39, delais: "24h - 48h" },
  oulad_teima: { price: 39, delais: "24h - 72h" },
  bir_anzerane: { price: 35, delais: "24h - 48h" },
  ait_melloul: { price: 35, delais: "24h - 48h" },
  inzegane: { price: 35, delais: "24h - 48h" },
  benguerir: { price: 39, delais: "24h - 72h" },
  kelaa_des_sraghna: { price: 39, delais: "24h - 72h" },
  kenitra: { price: 35, delais: "24h - 48h" },
  youssoufia: { price: 39, delais: "24h - 72h" },
  sidi_bennour: { price: 39, delais: "24h - 48h" },
  azemmour: { price: 39, delais: "24h - 48h" },
  bir_jdid: { price: 45, delais: "24h - 72h" },
  bni_abbes: { price: 45, delais: "48h - 96h" },
  bni_tait: { price: 45, delais: "48h - 96h" },
};

/** Normalize city for lookup: lowercase, remove accents, collapse spaces/hyphens */
window.SENDIT_NORMALIZE = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s\-']/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");

/** City names for datalist autocomplete */
window.SENDIT_CITIES = [
  "Agadir", "Aïn Harrouda", "Assilah", "Azrou", "Benguerir", "Beni Mellal", "Benslimane",
  "Berrechid", "Bouznika", "Casablanca", "Chefchaouen", "Dakhla", "Demnate", "El Jadida",
  "Errachidia", "Essaouira", "Fès", "Fnideq", "Guelmim", "Ifrane", "Kénitra", "Khemisset",
  "Khouribga", "Laâyoune", "Larache", "Marrakech", "Martil", "Mdiq", "Meknès", "Midelt",
  "Mohammedia", "Nador", "Ouarzazate", "Oujda", "Rabat", "Safi", "Sale", "Sefrou",
  "Settat", "Sidi Bennour", "Sidi Ifni", "Sidi Kacem", "Sidi Slimane", "Tanger", "Taroudant",
  "Taza", "Témara", "Tétouan", "Tinghir", "Tiznit", "Zagora",
];

/** Find delivery for city. Tries exact match then startsWith. Fallback: 45 DH, 48-96h */
window.SENDIT_LOOKUP = (cityInput) => {
  const data = window.SENDIT_DELIVERY;
  if (!data) return { price: 45, delais: "48h - 96h" };
  const n = window.SENDIT_NORMALIZE(cityInput);
  if (!n) return null;
  if (data[n]) return data[n];
  for (const [key, val] of Object.entries(data)) {
    if (n.startsWith(key) || key.startsWith(n)) return val;
  }
  return { price: 45, delais: "48h - 96h" };
};
