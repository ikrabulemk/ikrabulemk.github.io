(function () {
  var kutu = document.getElementById('arama-kutusu');
  var sonuc = document.getElementById('arama-sonuc');
  if (!kutu || !sonuc) return;

  var betik = document.querySelector('script[src$="arama.js"]');
  var adres = betik ? betik.src.replace('assets/js/arama.js', 'search.json') : '/search.json';
  var veri = null;
  var yukleniyor = false;

  function kucult(s) { return (s || '').toLocaleLowerCase('tr'); }
  function kacis(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function yukle(devam) {
    if (veri) return devam();
    if (yukleniyor) return;
    yukleniyor = true;
    fetch(adres)
      .then(function (r) { return r.json(); })
      .then(function (j) { veri = j; yukleniyor = false; devam(); })
      .catch(function () { yukleniyor = false; });
  }

  function ara() {
    var q = kucult(kutu.value.trim());
    if (q.length < 2) { sonuc.hidden = true; sonuc.innerHTML = ''; return; }
    var bulunan = veri.filter(function (y) {
      return kucult(y.baslik + ' ' + y.yazar + ' ' + y.ozet).indexOf(q) !== -1;
    }).slice(0, 8);

    if (!bulunan.length) {
      sonuc.innerHTML = '<p>Sonuç bulunamadı.</p>';
    } else {
      sonuc.innerHTML = bulunan.map(function (y) {
        return '<a href="' + kacis(y.url) + '">' + kacis(y.baslik) + '<small>' + kacis(y.yazar) + '</small></a>';
      }).join('');
    }
    sonuc.hidden = false;
  }

  kutu.addEventListener('input', function () { yukle(ara); });
  kutu.addEventListener('focus', function () { yukle(function () {}); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') sonuc.hidden = true; });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.arama')) sonuc.hidden = true;
  });
})();