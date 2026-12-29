// Ky skedar perdoret nga krejt faqet: kerret, llogaritja dhe pamja e cmimit

// Secili kerr i ka DY cmime blerjeje: sa kushton ne Gjermani edhe sa ne Kore.
// Cmimet jane shembuj, ndrroji ketu.
const KERRET_E_PARA = [
  { id: 1, marka: 'Audi', modeli: 'A3 40 TFSI', viti: 2022, km: 60000, karburanti: 'Benzinë', cc: 1984, gjermani: 23900, kore: 16500, foto: 'foto/a3.jpg', pershkrimi: 'Limuzinë kompakte, e lehtë për qytet.' },
  { id: 2, marka: 'Audi', modeli: 'A4 40 TDI', viti: 2021, km: 78000, karburanti: 'Naftë', cc: 1968, gjermani: 21500, kore: 14500, foto: 'foto/a4.jpg', pershkrimi: 'Limuzinë me naftë për autostradë.' },
  { id: 3, marka: 'Audi', modeli: 'A6 40 TDI', viti: 2026, km: 8000, karburanti: 'Naftë', cc: 1968, gjermani: 56000, kore: 46500, foto: 'foto/a6.jpg', pershkrimi: 'Gjenerata e re, gati si e re.' },
  { id: 4, marka: 'Audi', modeli: 'Q5 40 TDI', viti: 2025, km: 11000, karburanti: 'Naftë', cc: 1968, gjermani: 49500, kore: 39500, foto: 'foto/q5.jpg', pershkrimi: 'SUV quattro, gjenerata e re.' },
  { id: 5, marka: 'BMW', modeli: '320d', viti: 2019, km: 96000, karburanti: 'Naftë', cc: 1995, gjermani: 18900, kore: 14400, foto: 'foto/bmw-3.jpg', pershkrimi: 'Seria 3 me naftë dhe automatik.' },
  { id: 6, marka: 'BMW', modeli: '520d', viti: 2018, km: 124000, karburanti: 'Naftë', cc: 1995, gjermani: 17900, kore: 14900, foto: 'foto/bmw-5.jpg', pershkrimi: 'Seria 5, M Sport.' },
  { id: 7, marka: 'BMW', modeli: 'X3 20d', viti: 2025, km: 16000, karburanti: 'Naftë', cc: 1995, gjermani: 47500, kore: 43500, foto: 'foto/bmw-x3.jpg', pershkrimi: 'SUV i gjeneratës së re.' },
  { id: 8, marka: 'Mercedes-Benz', modeli: 'C 200', viti: 2022, km: 58000, karburanti: 'Benzinë', cc: 1496, gjermani: 29900, kore: 22500, foto: 'foto/c-class.jpg', pershkrimi: 'Limuzinë komode me teknologji të re.' },
  { id: 9, marka: 'Mercedes-Benz', modeli: 'E 220 d', viti: 2019, km: 109000, karburanti: 'Naftë', cc: 1950, gjermani: 22900, kore: 16900, foto: 'foto/e-class.jpg', pershkrimi: 'Klasa E, e rehatshme për rrugë të gjata.' },
  { id: 10, marka: 'Volkswagen', modeli: 'Golf 8 2.0 TDI', viti: 2022, km: 61000, karburanti: 'Naftë', cc: 1968, gjermani: 17400, kore: 14900, foto: 'foto/golf.jpg', pershkrimi: 'Golf 8 me naftë, harxhim i ulët.' },
  { id: 11, marka: 'Volkswagen', modeli: 'Passat 2.0 TDI', viti: 2018, km: 128000, karburanti: 'Naftë', cc: 1968, gjermani: 11400, kore: 9700, foto: 'foto/passat.jpg', pershkrimi: 'Familjar me bagazh të madh.' },
];

// Dallimi mes dy vendeve. Transporti eshte shembull, ndrroje kur ta kesh nje oferte te vertete
const VENDET = {
  Korea: { transporti: 1500, dogana: 0.1 },
  Gjermania: { transporti: 700, dogana: 0 },
};

// ---------- Ruajtja ne browser ----------
const VENDI_I_RUAJTJES = 'kerret-dy-cmime';

function merriKerret() {
  try {
    return JSON.parse(localStorage.getItem(VENDI_I_RUAJTJES)) || KERRET_E_PARA;
  } catch {
    return KERRET_E_PARA;
  }
}

function ruajKerret(kerret) {
  localStorage.setItem(VENDI_I_RUAJTJES, JSON.stringify(kerret));
}

// ---------- Taksat (rregullat prej 1 janarit 2027) ----------
function llogaritAkcizen(vlera) {
  const deri30 = Math.min(Math.max(vlera - 10000, 0), 20000);
  const mbi30 = Math.max(vlera - 30000, 0);
  return 400 + deri30 * 0.1 + mbi30 * 0.2;
}

function llogarit(cmimi, prejardhja, transporti = VENDET[prejardhja].transporti) {
  const vlera = cmimi + transporti;
  const dogana = vlera * VENDET[prejardhja].dogana;
  const akciza = llogaritAkcizen(vlera);
  const tvsh = (vlera + dogana + akciza) * 0.18;
  return { cmimi, transporti, dogana, akciza, tvsh, gjithsej: vlera + dogana + akciza + tvsh };
}

// I njejti kerr, dy rruge: kthen edhe cili vend del ma lire
function krahasoVendet(cmimiGjermani, cmimiKore) {
  const gjermania = llogarit(cmimiGjermani, 'Gjermania');
  const korea = llogarit(cmimiKore, 'Korea');
  const dallimi = Math.abs(gjermania.gjithsej - korea.gjithsej);
  const maLire = korea.gjithsej < gjermania.gjithsej ? 'Korea' : 'Gjermania';
  return { gjermania, korea, dallimi, maLire, cmimi: Math.min(gjermania.gjithsej, korea.gjithsej) };
}

const PREJ = { Korea: 'prej Koresë', Gjermania: 'prej Gjermanisë' };

// ---------- Pamja ----------
// 23500 behet "23.500 €"
function euro(numri) {
  return Math.round(numri).toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' €';
}

function km(numri) {
  return numri.toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' km';
}

// Teksti qe e shkruan dikush te admin-i s'guxon me u bo kod HTML
function paster(teksti) {
  const el = document.createElement('div');
  el.textContent = teksti;
  return el.innerHTML.replace(/"/g, '&quot;');
}

// Shiriti: secila pjese e ka gjeresine sa pjesa e saj ne cmim (flex-grow)
function shiritiICmimit(c) {
  const pjeset = [
    ['Kerri', c.cmimi, 'p1'],
    ['Transporti', c.transporti, 'p2'],
    ['Dogana', c.dogana, 'p3'],
    ['Akciza', c.akciza, 'p4'],
    ['TVSH', c.tvsh, 'p5'],
  ];
  return `
    <div class="shiriti">
      ${pjeset.map(([, shuma, ngjyra]) => `<i class="${ngjyra}" style="flex-grow: ${shuma}"${shuma ? '' : ' hidden'}></i>`).join('')}
    </div>
    <dl class="pjeset">
      ${pjeset.map(([emri, shuma, ngjyra]) => `<div><dt><i class="${ngjyra}"></i>${emri}</dt><dd>${euro(shuma)}</dd></div>`).join('')}
      <div class="gjithsej"><dt>Gjithsej</dt><dd>${euro(c.gjithsej)}</dd></div>
    </dl>`;
}
