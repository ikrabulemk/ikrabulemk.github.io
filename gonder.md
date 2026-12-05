<form class="gonder-form" action="https://formspree.io/f/xoewqvpo" method="POST">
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