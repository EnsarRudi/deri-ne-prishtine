const cmimi = document.getElementById('cmimi');
const prejardhja = document.getElementById('prejardhja');
const transporti = document.getElementById('transporti');
const rezultati = document.getElementById('rezultati');

// Kur ndrrohet vendi, vihet transporti i atij vendi
function vendosTransportin() {
  transporti.value = VENDET[prejardhja.value].transporti;
}

prejardhja.addEventListener('input', vendosTransportin);
vendosTransportin();

function shfaq() {
  const c = Math.max(Number(cmimi.value), 0);
  const t = Math.max(Number(transporti.value), 0);

  rezultati.innerHTML = c === 0
    ? '<p>Shkruaje çmimin e kerrit.</p>'
    : shiritiICmimit(llogarit(c, prejardhja.value, t));
}

document.getElementById('forma').addEventListener('input', shfaq);
document.getElementById('forma').addEventListener('submit', (e) => e.preventDefault());
shfaq();
