/**
 * CV Oluşturucu - Ana Uygulama JavaScript Dosyası
 * Yazar: Muhammed Enes Aktaş
 * 
 * Bu dosya, CV oluşturucu uygulamasının tüm etkileşim mantığını içerir:
 * - Form alanlarından CV önizlemesine anlık veri aktarımı
 * - Fotoğraf yükleme ve önizleme
 * - Dinamik bölüm ekleme/silme (Deneyim, Eğitim, Sertifika, Yetenek, Dil)
 * - PDF olarak dışa aktarma (html2pdf.js kütüphanesi ile)
 */

(function () {
  'use strict';

  // ============================================
  // YARDIMCI FONKSİYONLAR
  // ============================================

  /**
   * Kısa ID seçici - document.getElementById kısayolu
   * @param {string} id - HTML elemanının ID'si
   * @returns {HTMLElement|null}
   */
  function $(id) {
    return document.getElementById(id);
  }

  /**
   * Belirtilen ID'li elemanın metin içeriğini günceller
   * @param {string} id - Hedef elemanın ID'si
   * @param {string} val - Yeni metin değeri
   */
  function setText(id, val) {
    var el = $(id);
    if (el) el.textContent = val || '';
  }

  // ============================================
  // SABİT FORM ALANLARI - ANLIK ÖNİZLEME
  // ============================================

  // Her form alanı değiştiğinde ilgili CV alanını güncelle
  $('input-name').addEventListener('input', function () {
    setText('cv-name', this.value || 'Ad Soyad');
  });

  $('input-title').addEventListener('input', function () {
    setText('cv-title', this.value || 'Unvan / Meslek');
  });

  $('input-summary').addEventListener('input', function () {
    setText('cv-summary', this.value || 'Kısa özet buraya gelecek…');
  });

  $('input-email').addEventListener('input', function () {
    setText('cv-email', this.value || '—');
  });

  $('input-phone').addEventListener('input', function () {
    setText('cv-phone', this.value || '—');
  });

  $('input-location').addEventListener('input', function () {
    setText('cv-location', this.value || '—');
  });

  $('input-linkedin').addEventListener('input', function () {
    setText('cv-linkedin', this.value || '—');
  });

  $('input-website').addEventListener('input', function () {
    setText('cv-website', this.value || '—');
  });

  // ============================================
  // FOTOĞRAF YÜKLEME
  // ============================================

  $('input-photo').addEventListener('change', function () {
    var file = this.files[0];
    if (!file) return;

    var reader = new FileReader();
    reader.onload = function (e) {
      var b64 = e.target.result;
      // Form tarafındaki küçük resim
      $('photo-thumb').src = b64;
      $('photo-thumb').style.display = 'block';
      $('photo-placeholder').style.display = 'none';
      // CV önizlemedeki fotoğraf
      $('cv-photo').src = b64;
    };
    reader.readAsDataURL(file);
  });

  // ============================================
  // DİNAMİK ELEMAN SİLME
  // ============================================

  /**
   * Form ve CV tarafından bir öğeyi kaldırır
   * @param {string} formId - Form kartının data-id değeri
   * @param {string} cvId - CV elemanının ID'si
   */
  function removeItem(formId, cvId) {
    var f = document.querySelector('[data-id="' + formId + '"]');
    if (f) f.remove();
    var c = $(cvId);
    if (c) c.remove();
  }

  // Global erişim için (inline onclick desteği)
  window.removeItem = removeItem;

  // ============================================
  // İŞ DENEYİMİ BÖLÜMÜ
  // ============================================

  $('btn-add-exp').addEventListener('click', function () {
    var id = 'exp-' + Date.now();

    // Form kartı oluştur
    var card = document.createElement('div');
    card.className = 'dynamic-item';
    card.setAttribute('data-id', id);
    card.innerHTML =
      '<button class="btn-remove" data-form="' + id + '" data-cv="cv-exp-' + id + '">✕ Sil</button>' +
      '<div class="field-group"><label class="field-label">Pozisyon</label>' +
      '<input class="field-input" type="text" id="fe-role-' + id + '" placeholder="Yazılım Mühendisi" /></div>' +
      '<div class="field-group"><label class="field-label">Şirket</label>' +
      '<input class="field-input" type="text" id="fe-company-' + id + '" placeholder="Şirket Adı" /></div>' +
      '<div class="field-row">' +
      '<div class="field-group"><label class="field-label">Başlangıç</label>' +
      '<input class="field-input" type="text" id="fe-start-' + id + '" placeholder="Oca 2021" /></div>' +
      '<div class="field-group"><label class="field-label">Bitiş</label>' +
      '<input class="field-input" type="text" id="fe-end-' + id + '" placeholder="Devam ediyor" /></div>' +
      '</div>' +
      '<div class="field-group"><label class="field-label">Açıklama</label>' +
      '<textarea class="field-input field-textarea" id="fe-desc-' + id + '" rows="3" placeholder="Yaptığınız işi açıklayın…"></textarea></div>';
    $('list-experience').appendChild(card);

    // Silme butonu event listener
    card.querySelector('.btn-remove').addEventListener('click', function () {
      removeItem(this.dataset.form, this.dataset.cv);
    });

    // CV önizleme kartı oluştur
    var cvItem = document.createElement('div');
    cvItem.className = 'cv-exp-item';
    cvItem.id = 'cv-exp-' + id;
    cvItem.innerHTML =
      '<div class="cv-item-role"    id="cv-er-' + id + '">Pozisyon</div>' +
      '<div class="cv-item-company" id="cv-ec-' + id + '">Şirket</div>' +
      '<div class="cv-item-date"    id="cv-ed-' + id + '">—</div>' +
      '<div class="cv-item-desc"    id="cv-edesc-' + id + '"></div>';
    $('cv-exp-list').appendChild(cvItem);

    // Anlık güncelleme event listener'ları
    $('fe-role-' + id).addEventListener('input', function () {
      setText('cv-er-' + id, this.value || 'Pozisyon');
    });
    $('fe-company-' + id).addEventListener('input', function () {
      setText('cv-ec-' + id, this.value || 'Şirket');
    });
    $('fe-desc-' + id).addEventListener('input', function () {
      setText('cv-edesc-' + id, this.value);
    });

    // Tarih alanları güncellemesi
    function upExpDate() {
      var s = $('fe-start-' + id).value;
      var e = $('fe-end-' + id).value;
      setText('cv-ed-' + id, (s || e) ? (s || '?') + ' – ' + (e || '?') : '—');
    }
    $('fe-start-' + id).addEventListener('input', upExpDate);
    $('fe-end-' + id).addEventListener('input', upExpDate);
  });

  // ============================================
  // EĞİTİM BÖLÜMÜ
  // ============================================

  $('btn-add-edu').addEventListener('click', function () {
    var id = 'edu-' + Date.now();

    var card = document.createElement('div');
    card.className = 'dynamic-item';
    card.setAttribute('data-id', id);
    card.innerHTML =
      '<button class="btn-remove" data-form="' + id + '" data-cv="cv-edu-' + id + '">✕ Sil</button>' +
      '<div class="field-group"><label class="field-label">Okul / Üniversite</label>' +
      '<input class="field-input" type="text" id="feu-school-' + id + '" placeholder="İTÜ" /></div>' +
      '<div class="field-group"><label class="field-label">Bölüm / Derece</label>' +
      '<input class="field-input" type="text" id="feu-dept-' + id + '" placeholder="Bilgisayar Müh. – Lisans" /></div>' +
      '<div class="field-row">' +
      '<div class="field-group"><label class="field-label">Başlangıç</label>' +
      '<input class="field-input" type="text" id="feu-start-' + id + '" placeholder="2016" /></div>' +
      '<div class="field-group"><label class="field-label">Bitiş</label>' +
      '<input class="field-input" type="text" id="feu-end-' + id + '" placeholder="2020" /></div>' +
      '</div>' +
      '<div class="field-group"><label class="field-label">Notlar</label>' +
      '<textarea class="field-input field-textarea" id="feu-desc-' + id + '" rows="2" placeholder="GPA, burs…"></textarea></div>';
    $('list-education').appendChild(card);

    card.querySelector('.btn-remove').addEventListener('click', function () {
      removeItem(this.dataset.form, this.dataset.cv);
    });

    var cvItem = document.createElement('div');
    cvItem.className = 'cv-edu-item';
    cvItem.id = 'cv-edu-' + id;
    cvItem.innerHTML =
      '<div class="cv-item-role"    id="cv-eur-' + id + '">Bölüm</div>' +
      '<div class="cv-item-company" id="cv-eus-' + id + '">Okul</div>' +
      '<div class="cv-item-date"    id="cv-eud-' + id + '">—</div>' +
      '<div class="cv-item-desc"    id="cv-eudesc-' + id + '"></div>';
    $('cv-edu-list').appendChild(cvItem);

    $('feu-school-' + id).addEventListener('input', function () {
      setText('cv-eus-' + id, this.value || 'Okul');
    });
    $('feu-dept-' + id).addEventListener('input', function () {
      setText('cv-eur-' + id, this.value || 'Bölüm');
    });
    $('feu-desc-' + id).addEventListener('input', function () {
      setText('cv-eudesc-' + id, this.value);
    });

    function upEduDate() {
      var s = $('feu-start-' + id).value;
      var e = $('feu-end-' + id).value;
      setText('cv-eud-' + id, (s || e) ? (s || '?') + ' – ' + (e || '?') : '—');
    }
    $('feu-start-' + id).addEventListener('input', upEduDate);
    $('feu-end-' + id).addEventListener('input', upEduDate);
  });

  // ============================================
  // SERTİFİKA BÖLÜMÜ
  // ============================================

  $('btn-add-cert').addEventListener('click', function () {
    var id = 'cert-' + Date.now();

    var card = document.createElement('div');
    card.className = 'dynamic-item';
    card.setAttribute('data-id', id);
    card.innerHTML =
      '<button class="btn-remove" data-form="' + id + '" data-cv="cv-cert-' + id + '">✕ Sil</button>' +
      '<div class="field-group"><label class="field-label">Sertifika Adı</label>' +
      '<input class="field-input" type="text" id="fc-name-' + id + '" placeholder="AWS SAA" /></div>' +
      '<div class="field-group"><label class="field-label">Veren Kurum</label>' +
      '<input class="field-input" type="text" id="fc-issuer-' + id + '" placeholder="Amazon Web Services" /></div>' +
      '<div class="field-group"><label class="field-label">Tarih</label>' +
      '<input class="field-input" type="text" id="fc-date-' + id + '" placeholder="Mart 2023" /></div>';
    $('list-cert').appendChild(card);

    card.querySelector('.btn-remove').addEventListener('click', function () {
      removeItem(this.dataset.form, this.dataset.cv);
    });

    var cvItem = document.createElement('div');
    cvItem.className = 'cv-cert-item';
    cvItem.id = 'cv-cert-' + id;
    cvItem.innerHTML =
      '<div class="cv-item-role"    id="cv-cn-' + id + '">Sertifika</div>' +
      '<div class="cv-item-company" id="cv-ci-' + id + '">Kurum</div>' +
      '<div class="cv-item-date"    id="cv-cd-' + id + '"></div>';
    $('cv-cert-list').appendChild(cvItem);

    $('fc-name-' + id).addEventListener('input', function () {
      setText('cv-cn-' + id, this.value || 'Sertifika');
    });
    $('fc-issuer-' + id).addEventListener('input', function () {
      setText('cv-ci-' + id, this.value || 'Kurum');
    });
    $('fc-date-' + id).addEventListener('input', function () {
      setText('cv-cd-' + id, this.value);
    });
  });

  // ============================================
  // YETENEK BÖLÜMÜ
  // ============================================

  $('btn-add-skill').addEventListener('click', function () {
    var id = 'skill-' + Date.now();

    var card = document.createElement('div');
    card.className = 'dynamic-item';
    card.setAttribute('data-id', id);
    card.innerHTML =
      '<button class="btn-remove" data-form="' + id + '" data-cv="cv-skill-' + id + '">✕ Sil</button>' +
      '<div class="field-row">' +
      '<div class="field-group"><label class="field-label">Yetenek</label>' +
      '<input class="field-input" type="text" id="fs-name-' + id + '" placeholder="JavaScript" /></div>' +
      '<div class="field-group"><label class="field-label">Seviye (0–100)</label>' +
      '<input class="field-input" type="number" min="0" max="100" id="fs-level-' + id + '" placeholder="80" /></div>' +
      '</div>';
    $('list-skill').appendChild(card);

    card.querySelector('.btn-remove').addEventListener('click', function () {
      removeItem(this.dataset.form, this.dataset.cv);
    });

    var cvItem = document.createElement('li');
    cvItem.className = 'cv-skill-item';
    cvItem.id = 'cv-skill-' + id;
    cvItem.innerHTML =
      '<span class="cv-skill-name" id="cv-sn-' + id + '">Yetenek</span>' +
      '<div class="cv-skill-bar-wrap"><div class="cv-skill-bar-fill" id="cv-sb-' + id + '" style="width:0%"></div></div>';
    $('cv-skill-list').appendChild(cvItem);

    $('fs-name-' + id).addEventListener('input', function () {
      setText('cv-sn-' + id, this.value || 'Yetenek');
    });

    $('fs-level-' + id).addEventListener('input', function () {
      var v = parseInt(this.value, 10);
      if (isNaN(v)) v = 0;
      v = Math.max(0, Math.min(100, v));
      var bar = $('cv-sb-' + id);
      if (bar) bar.style.width = v + '%';
    });
  });

  // ============================================
  // DİL BÖLÜMÜ
  // ============================================

  $('btn-add-lang').addEventListener('click', function () {
    var id = 'lang-' + Date.now();

    var card = document.createElement('div');
    card.className = 'dynamic-item';
    card.setAttribute('data-id', id);
    card.innerHTML =
      '<button class="btn-remove" data-form="' + id + '" data-cv="cv-lang-' + id + '">✕ Sil</button>' +
      '<div class="field-row">' +
      '<div class="field-group"><label class="field-label">Dil</label>' +
      '<input class="field-input" type="text" id="fl-name-' + id + '" placeholder="İngilizce" /></div>' +
      '<div class="field-group"><label class="field-label">Seviye</label>' +
      '<select class="field-input" id="fl-level-' + id + '">' +
      '<option>Başlangıç</option><option>Temel</option><option>Orta</option>' +
      '<option>İleri</option><option selected>Ana Dil</option>' +
      '</select></div>' +
      '</div>';
    $('list-lang').appendChild(card);

    card.querySelector('.btn-remove').addEventListener('click', function () {
      removeItem(this.dataset.form, this.dataset.cv);
    });

    var cvItem = document.createElement('li');
    cvItem.className = 'cv-lang-item';
    cvItem.id = 'cv-lang-' + id;
    cvItem.innerHTML =
      '<span class="cv-lang-name"  id="cv-ln-' + id + '">Dil</span>' +
      '<span class="cv-lang-level" id="cv-ll-' + id + '">Ana Dil</span>';
    $('cv-lang-list').appendChild(cvItem);

    $('fl-name-' + id).addEventListener('input', function () {
      setText('cv-ln-' + id, this.value || 'Dil');
    });
    $('fl-level-' + id).addEventListener('change', function () {
      setText('cv-ll-' + id, this.value);
    });
  });

  // ============================================
  // PDF DIŞA AKTARMA
  // ============================================

  $('btn-pdf').addEventListener('click', function () {
    var btn = this;

    // html2pdf kütüphanesinin yüklenip yüklenmediğini kontrol et
    if (typeof html2pdf === 'undefined') {
      alert('html2pdf kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin.');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Hazırlanıyor…';

    var element = $('area-cv');

    // PDF ayarları
    var opt = {
      margin: 0,
      filename: 'cv.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 4,
        useCORS: true,
        letterRendering: true,
        scrollX: 0,
        scrollY: 0
      },
      jsPDF: {
        unit: 'mm',
        format: 'a4',
        orientation: 'portrait'
      }
    };

    // PDF oluştur ve indir
    html2pdf().set(opt).from(element).save().then(function () {
      btn.disabled = false;
      btn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
        '<polyline points="7 10 12 15 17 10"/>' +
        '<line x1="12" y1="15" x2="12" y2="3"/></svg> PDF İndir';
    }).catch(function (err) {
      console.error('PDF oluşturma hatası:', err);
      btn.disabled = false;
      btn.textContent = 'PDF İndir';
    });
  });

})();
