---
layout: default
title: Yazını Gönder
permalink: /gonder/
---
<header class="sayfa-ust">
  <h1>Yazını Gönder</h1>
  <p>Şiirini, fablını, denemeni ya da hikâyeni bizimle paylaş.</p>
</header>

<p>Aşağıdaki formu doldur. Gönderdiğin yazı doğrudan yayınlanır, lütfen kurallara uygun yaz.</p>


<form class="gonder-form" id="gonder-form" action="[https://hook.eu1.make.com/ahc6rfoa2aavf8r4lkkujjtctaol1l4n](https://script.google.com/macros/s/AKfycby-96sccRdC2LzkwkuGFN_GFkstBgY8vze2dChOa8r2eSOLsoePZ3FmhaIC73Bq5Tuwvg/exec)" method="POST">
  <label>Adın Soyadın
    <input type="text" name="yazar" required>
  </label>
  <label>Sınıfın
    <input type="text" name="sinif" required>
  </label>
  <label>E-posta (öğretmen sana ulaşabilsin)
    <input type="email" name="email" required>
  </label>
  <label>Yazı türü
    <select name="tur" required>
      <option value="siir">Şiir</option>
      <option value="fabl">Fabl</option>
      <option value="deneme">Deneme</option>
      <option value="hikaye">Hikâye</option>
    </select>
  </label>
  <label>Başlık
    <input type="text" name="baslik" required>
  </label>
  <label>Yazın
    <textarea name="yazi" rows="12" required></textarea>
  </label>
  <input type="text" name="_gotcha" style="display:none">
  <button type="submit">Gönder</button>
</form>
<p id="gonder-sonuc" hidden>Yazın gönderildi! Birkaç dakika içinde sitede görünecek.</p>
<script>
document.getElementById('gonder-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = e.target;
  fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' })
    .then(function () {
      f.hidden = true;
      document.getElementById('gonder-sonuc').hidden = false;
    })
    .catch(function () { alert('Gönderilemedi, lütfen tekrar dene.'); });
});
</script>
