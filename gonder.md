---
layout: page
title: Yazını Gönder
alt_baslik: Şiirini, fablını, denemeni ya da hikâyeni bizimle paylaş.
permalink: /gonder/
---

Aşağıdaki formu doldur. Gönderdiğin yazı önce öğretmenin tarafından okunur, uygun bulunursa blogda yayınlanır. Kurallar için [Hakkında](/hakkinda/) sayfasına bakabilirsin.

{% if site.form_url != "" %}
<div class="form-kutu">
  <iframe src="{{ site.form_url }}" title="Yazı gönderme formu" loading="lazy">Form yükleniyor…</iframe>
</div>
{% else %}
<div class="not-kutu">Yazı gönderme formu çok yakında burada olacak.</div>
{% endif %}