(function () {
  var html = document.documentElement;
  var KEY = 'amd-lang';

  function setLang(l) {
    html.setAttribute('lang', l);
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'en' || saved === 'id') setLang(saved);
  else if (!/^id\b/i.test(navigator.language || '') && /^en\b/i.test(navigator.language || '')) setLang('en');

  document.getElementById('lang').addEventListener('click', function () {
    setLang(html.getAttribute('lang') === 'id' ? 'en' : 'id');
  });

  var menu = document.getElementById('menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  var form = document.getElementById('enq'), err = document.getElementById('err');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, nama = f.nama.value.trim();
    if (!nama) { err.hidden = false; f.nama.focus(); return; }
    err.hidden = true;
    var en = html.getAttribute('lang') === 'en';
    var lines = [
      en ? 'Hello PT Attar Mohamed Dawood, I would like samples and a quotation.' : 'Halo PT Attar Mohamed Dawood, saya ingin minta sampel dan penawaran.',
      '',
      (en ? 'Name: ' : 'Nama: ') + nama
    ];
    if (f.perusahaan.value.trim()) lines.push((en ? 'Company: ' : 'Perusahaan: ') + f.perusahaan.value.trim());
    if (f.kota.value.trim()) lines.push((en ? 'City: ' : 'Kota: ') + f.kota.value.trim());
    lines.push((en ? 'Need: ' : 'Kebutuhan: ') + f.produk.value);
    if (f.catatan.value.trim()) lines.push((en ? 'Notes: ' : 'Catatan: ') + f.catatan.value.trim());
    window.open('https://wa.me/6285121828185?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });
})();
