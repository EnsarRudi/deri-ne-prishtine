const forma = document.getElementById('forma');
const lista = document.getElementById('lista-admin');
const mesazhi = document.getElementById('mesazhi');
const anulo = document.getElementById('anulo');
const vitiTani = new Date().getFullYear();

let poNdryshohet = null; // id e kerrit qe po ndryshohet, ose null kur shtohet i ri

// Kerret ma te vjetra se 10 vjet s'importohen
forma.viti.min = vitiTani - 10;
forma.viti.max = vitiTani + 1;

function shfaqListen() {
  lista.innerHTML = merriKerret().map((k) => `
    <li>
      <img src="${paster(k.foto)}" alt="">
      <span><strong>${paster(k.marka)} ${paster(k.modeli)}</strong> ${k.viti}, Gjermani ${euro(k.gjermani)}, Kore ${euro(k.kore)}</span>
      <button type="button" data-ndrysho="${k.id}">Ndrysho</button>
      <button type="button" data-fshij="${k.id}">Fshij</button>
    </li>`).join('');
}

function pastroFormen() {
  forma.reset();
  poNdryshohet = null;
  document.getElementById('titulli').textContent = 'Shto kerr';
  anulo.hidden = true;
}

// Fotoja zvogelohet para se me u ruajt, se localStorage mban vetem rreth 5 MB
function lexoFoton(skedari) {
  return new Promise((gati, gabim) => {
    const foto = new Image();
    foto.onload = () => {
      const canvas = document.createElement('canvas');
      const shkalla = Math.min(900 / foto.width, 1);
      canvas.width = foto.width * shkalla;
      canvas.height = foto.height * shkalla;
      canvas.getContext('2d').drawImage(foto, 0, 0, canvas.width, canvas.height);
      gati(canvas.toDataURL('image/jpeg', 0.75));
    };
    foto.onerror = () => gabim(new Error('foto'));
    foto.src = URL.createObjectURL(skedari);
  });
}

forma.addEventListener('submit', async (e) => {
  e.preventDefault();
  const kerret = merriKerret();
  const iVjetri = kerret.find((k) => k.id === poNdryshohet);
  const skedari = forma.foto.files[0];

  if (!skedari && !iVjetri) {
    mesazhi.textContent = 'Zgjidhe një foto.';
    return;
  }

  try {
    const kerri = {
      id: iVjetri ? iVjetri.id : Math.max(0, ...kerret.map((k) => k.id)) + 1,
      marka: forma.marka.value.trim(),
      modeli: forma.modeli.value.trim(),
      viti: Number(forma.viti.value),
      km: Number(forma.km.value),
      karburanti: forma.karburanti.value,
      cc: Number(forma.cc.value),
      gjermani: Number(forma.gjermani.value),
      kore: Number(forma.kore.value),
      pershkrimi: forma.pershkrimi.value.trim(),
      foto: skedari ? await lexoFoton(skedari) : iVjetri.foto,
    };

    ruajKerret(iVjetri ? kerret.map((k) => (k.id === kerri.id ? kerri : k)) : [...kerret, kerri]);
    mesazhi.textContent = `${kerri.marka} ${kerri.modeli} u ruajt.`;
    pastroFormen();
    shfaqListen();
  } catch (gabimi) {
    mesazhi.textContent = gabimi.message === 'foto'
      ? 'Kjo foto s\'mund të lexohet. Provo me JPG ose PNG.'
      : 'S\'ka ma vend në browser. Fshij një kerr edhe provo prapë.';
  }
});

lista.addEventListener('click', (e) => {
  const kerret = merriKerret();

  if (e.target.dataset.fshij) {
    const kerri = kerret.find((k) => k.id === Number(e.target.dataset.fshij));
    if (confirm(`A me e fshi ${kerri.marka} ${kerri.modeli}?`)) {
      ruajKerret(kerret.filter((k) => k !== kerri));
      if (poNdryshohet === kerri.id) pastroFormen();
      shfaqListen();
    }
  }

  if (e.target.dataset.ndrysho) {
    const kerri = kerret.find((k) => k.id === Number(e.target.dataset.ndrysho));
    ['marka', 'modeli', 'viti', 'km', 'karburanti', 'cc', 'gjermani', 'kore', 'pershkrimi'].forEach((fusha) => {
      forma[fusha].value = kerri[fusha];
    });
    poNdryshohet = kerri.id;
    document.getElementById('titulli').textContent = 'Ndrysho kerrin';
    anulo.hidden = false;
    mesazhi.textContent = '';
    forma.scrollIntoView();
  }
});

anulo.addEventListener('click', pastroFormen);

document.getElementById('rikthe').addEventListener('click', () => {
  if (confirm('Fshihen krejt ndryshimet edhe kthehen kerret e para. A je i sigurt?')) {
    localStorage.removeItem(VENDI_I_RUAJTJES);
    pastroFormen();
    shfaqListen();
  }
});

shfaqListen();
