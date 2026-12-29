const el = (id) => document.getElementById(id);

// Secilit kerr ia shtojme krahasimin: k.del.gjermania, k.del.korea, k.del.maLire
const kerret = merriKerret().map((k) => ({ ...k, del: krahasoVendet(k.gjermani, k.kore) }));
const markat = [...new Set(kerret.map((k) => k.marka))].sort();
let vendi = ''; // '', 'Korea' ose 'Gjermania'

// Markat dhe vitet merren prej vete kerreve
markat.forEach((marka) => el('marka').add(new Option(marka)));
[...new Set(kerret.map((k) => k.viti))].sort((a, b) => b - a).forEach((viti) => el('viti').add(new Option(viti)));
el('markat').innerHTML = markat.map((m) => `<button type="button" data-marka="${paster(m)}">${paster(m)}</button>`).join('');

// Modelet varen prej markes se zgjedhur
function mbushModelet() {
  const marka = el('marka').value;
  el('modeli').length = 1;
  kerret.filter((k) => !marka || k.marka === marka).forEach((k) => el('modeli').add(new Option(k.modeli)));
}

const renditjet = {
  lire: (a, b) => a.del.cmimi - b.del.cmimi,
  dallimi: (a, b) => b.del.dallimi - a.del.dallimi,
  reja: (a, b) => b.viti - a.viti,
  km: (a, b) => a.km - b.km,
};

function rreshti(k, emri, celesi) {
  const fiton = k.del.maLire === emri;
  return `<div class="rreshti ${fiton ? 'fiton' : ''}"><dt>${emri}</dt><dd>${euro(k.del[celesi].gjithsej)}</dd></div>`;
}

function shfaq() {
  const marka = el('marka').value;
  const modeli = el('modeli').value;
  const karburanti = el('karburanti').value;
  const viti = Number(el('viti').value);
  const cmimi = Number(el('cmimi').value);
  const kilometrat = Number(el('km').value);

  const gjetur = kerret
    .filter((k) => !vendi || k.del.maLire === vendi)
    .filter((k) => !marka || k.marka === marka)
    .filter((k) => !modeli || k.modeli === modeli)
    .filter((k) => !karburanti || k.karburanti === karburanti)
    .filter((k) => !viti || k.viti >= viti)
    .filter((k) => !cmimi || k.del.cmimi <= cmimi)
    .filter((k) => !kilometrat || k.km <= kilometrat)
    .sort(renditjet[el('rendi').value]);

  el('markat').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.marka === marka));
  el('numri').textContent = gjetur.length === 0
    ? 'Asnjë kerr s\'i plotëson këta filtra. Provo me çmim ma të lartë ose vit ma të vjetër.'
    : `${gjetur.length} ${gjetur.length === 1 ? 'kerr' : 'kerre'}, çmimet deri në Prishtinë me taksa`;

  el('lista').innerHTML = gjetur.map((k) => `
    <a class="kartela" href="kerri.html?id=${k.id}">
      <img src="${paster(k.foto)}" alt="" loading="lazy">
      <div class="kartela-teksti">
        <h2>${paster(k.marka)} ${paster(k.modeli)}</h2>
        <p>${k.viti}, ${km(k.km)}, ${paster(k.karburanti)}</p>
        <dl>${rreshti(k, 'Gjermania', 'gjermania')}${rreshti(k, 'Korea', 'korea')}</dl>
        <b class="vendi ${k.del.maLire.toLowerCase()}">${euro(k.del.dallimi)} ma lirë ${PREJ[k.del.maLire]}</b>
      </div>
    </a>`).join('');
}

el('markat').addEventListener('click', (e) => {
  const marka = e.target.dataset.marka;
  if (!marka) return;
  el('marka').value = el('marka').value === marka ? '' : marka; // klikimi i dyte e heq
  mbushModelet();
  shfaq();
});

el('vendet').addEventListener('click', (e) => {
  if (e.target.dataset.vendi === undefined) return;
  vendi = e.target.dataset.vendi;
  el('vendet').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.target));
  shfaq();
});

el('marka').addEventListener('input', mbushModelet);
el('filtrat').addEventListener('input', shfaq);
el('rendi').addEventListener('input', shfaq);
el('filtrat').addEventListener('submit', (e) => {
  e.preventDefault();
  el('numri').scrollIntoView({ behavior: 'smooth' });
});

// Krahasimi me cmimet qe i shkruan vete
function krahaso() {
  const neGjermani = Math.max(Number(el('ne-gjermani').value), 0);
  const neKore = Math.max(Number(el('ne-kore').value), 0);
  const del = krahasoVendet(neGjermani, neKore);

  el('del-gjermania').innerHTML = shiritiICmimit(del.gjermania);
  el('del-korea').innerHTML = shiritiICmimit(del.korea);
  el('kursimi').textContent = neGjermani && neKore
    ? `Ma lirë del ${PREJ[del.maLire]}, për ${euro(del.dallimi)}.`
    : 'Shkruaji të dy çmimet.';
}

el('ne-gjermani').addEventListener('input', krahaso);
el('ne-kore').addEventListener('input', krahaso);

mbushModelet();
shfaq();
krahaso();
