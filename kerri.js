// kerri.html?id=3 e hap kerrin me id 3
const id = Number(new URLSearchParams(location.search).get('id'));
const kerri = merriKerret().find((k) => k.id === id);
const main = document.getElementById('kerri');

if (!kerri) {
  main.innerHTML = '<h1>Ky kerr s\'ekziston ma.</h1><p><a href="index.html">Shiko krejt kerret</a></p>';
} else {
  const emri = `${kerri.marka} ${kerri.modeli}`;
  const mesazhi = encodeURIComponent(`Tung, po interesohem për ${emri} ${kerri.viti}.`);
  document.title = `${emri} - Deri n'Prishtinë`;

  const del = krahasoVendet(kerri.gjermani, kerri.kore);
  const ana = (vendi, c) => `
    <article class="${vendi.toLowerCase()}">
      <h3>${PREJ[vendi].replace('prej', 'Prej')}${del.maLire === vendi ? ' <b class="fituesi">Ma lirë</b>' : ''}</h3>
      ${shiritiICmimit(c)}
    </article>`;

  main.innerHTML = `
    <a class="kthehu" href="index.html">← Krejt kerret</a>
    <div class="kerri">
      <div class="majtas">
        <img src="${paster(kerri.foto)}" alt="${paster(emri)}">
      </div>
      <div class="djathtas">
        <h1>${paster(emri)}</h1>
        <p>${paster(kerri.pershkrimi)}</p>
        <dl class="te-dhenat">
          <div><dt>Viti</dt><dd>${kerri.viti}</dd></div>
          <div><dt>Kilometrat</dt><dd>${km(kerri.km)}</dd></div>
          <div><dt>Karburanti</dt><dd>${paster(kerri.karburanti)}</dd></div>
          <div><dt>Motori</dt><dd>${kerri.cc} cc</dd></div>
        </dl>
        <p class="verdikti">Del <strong>${euro(del.dallimi)}</strong> ma lirë ${PREJ[del.maLire]}.</p>
        <a class="butoni" href="https://wa.me/?text=${mesazhi}" target="_blank" rel="noopener">Dërgoje në WhatsApp</a>
      </div>
    </div>
    <section class="dallimi">
      <h2>Sa kushton deri në Prishtinë</h2>
      <div class="dy-kolona">${ana('Gjermania', del.gjermania)}${ana('Korea', del.korea)}</div>
      <p class="shenim">Çmimet janë shembuj për kerre me vit e kilometra të ngjashme. Çmimet e vërteta shikoji në <a href="https://www.mobile.de" target="_blank" rel="noopener">mobile.de</a> (Gjermani) dhe <a href="https://www.encar.com" target="_blank" rel="noopener">encar.com</a> (Kore). Shumën e saktë të taksave e cakton Dogana.</p>
    </section>`;
}
