/**
 * ═══════════════════════════════════════════════════════════════
 * 🎯 JavaScript الرئيسي للموقع
 * ═══════════════════════════════════════════════════════════════
 * استخدام: ضع هذا الرابط في Settings → Code → Head:
 * <script src="https://raw.githack.com/biqc-s/asir-tour/refs/heads/main/script.js"></script>
 * ═══════════════════════════════════════════════════════════════
 */

// انتظر حتى يتم تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function () {
  console.log('🚀 تم تحميل السكريبت بنجاح من ملف منفصل');

  // ═══════════════════════════════════════════════════════════════
  // 📱 SIDEBAR MENU - القائمة الجانبية
  // ═══════════════════════════════════════════════════════════════

  const menuButton = document.getElementById('menuButton');
  const closeButton = document.getElementById('closeButton');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');

  // التحقق من وجود عناصر الـ Sidebar
  if (menuButton && sidebar && overlay) {
    console.log('✅ تم العثور على عناصر القائمة الجانبية');

    // دالة فتح/إغلاق القائمة
    function toggleSidebar() {
      const isActive = sidebar.classList.contains('active');

      if (isActive) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // إعادة التمرير
        console.log('🔒 تم إغلاق القائمة');
      } else {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // منع التمرير
        console.log('📂 تم فتح القائمة');
      }
    }

    // عند الضغط على زر القائمة
    menuButton.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('👆 تم الضغط على زر القائمة');
      toggleSidebar();
    });

    // عند الضغط على زر الإغلاق
    if (closeButton) {
      closeButton.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('👆 تم الضغط على زر الإغلاق');
        toggleSidebar();
      });
    }

    // عند الضغط على الخلفية (overlay)
    overlay.addEventListener('click', function () {
      console.log('👆 تم الضغط على الخلفية');
      toggleSidebar();
    });

    // عند الضغط على روابط القائمة - إغلاق القائمة
    const sidebarLinks = sidebar.querySelectorAll('a');
    sidebarLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        console.log('👆 تم الضغط على رابط في القائمة');
        setTimeout(function () {
          toggleSidebar();
        }, 300);
      });
    });

    console.log('🎉 تم تفعيل القائمة الجانبية بنجاح');
  } else {
    console.warn('⚠️ لم يتم العثور على عناصر القائمة الجانبية');
  }

  // ═══════════════════════════════════════════════════════════════
  // 📧 CONTACT FORM - نموذج التواصل (إذا وجد)
  // ═══════════════════════════════════════════════════════════════

  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    console.log('✅ تم العثور على نموذج التواصل');

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      console.log('📧 تم إرسال نموذج التواصل');

      // يمكن إضافة كود إرسال البيانات هنا
      const formData = new FormData(contactForm);
      console.log('البيانات:', Object.fromEntries(formData));

      alert('✅ تم إرسال رسالتك بنجاح!');
      contactForm.reset();
    });
  }

  // ═══════════════════════════════════════════════════════════════
  // 🎨 SMOOTH SCROLL - التمرير السلس
  // ═══════════════════════════════════════════════════════════════

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      // تجاهل روابط مثل #home إذا كانت فارغة
      if (href === '#' || href === '') return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        // حساب المسافة مع مراعاة ارتفاع الـ Header
        const headerHeight = 70;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        console.log('🎯 التمرير إلى:', href);
      }
    });
  });

  // ═══════════════════════════════════════════════════════════════
  // 🖼️ LAZY LOADING - تحميل الصور بشكل كسول
  // ═══════════════════════════════════════════════════════════════

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
            console.log('🖼️ تم تحميل صورة:', img.src);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(function (img) {
      imageObserver.observe(img);
    });
  }

  // ═══════════════════════════════════════════════════════════════
  // 📱 WHATSAPP BUTTON TRACKING - تتبع نقرات الواتساب
  // ═══════════════════════════════════════════════════════════════

  document.querySelectorAll('.wa-btn, .wa-contact-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      console.log('📱 تم الضغط على زر الواتساب');
      // يمكن إضافة Google Analytics tracking هنا
    });
  });

  // ═══════════════════════════════════════════════════════════════
  // ✅ FOOTER SOCIAL LINKS - روابط التواصل في الفوتر
  // ═══════════════════════════════════════════════════════════════

  document.querySelectorAll('.footer-social-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const platform = this.getAttribute('aria-label') || this.title;
      console.log('🔗 تم الضغط على رابط:', platform);
    });
  });

  // ═══════════════════════════════════════════════════════════════
  // 🖼️ LIGHTBOX - عارض الصور
  // ═══════════════════════════════════════════════════════════════

  // إنشاء عناصر الـ Lightbox وإضافتها للصفحة
  const lightboxOverlay = document.createElement('div');
  lightboxOverlay.className = 'lightbox-overlay';
  lightboxOverlay.innerHTML = `
    <button class="lightbox-close">&times;</button>
    <img src="" alt="Full view" class="lightbox-img">
  `;
  document.body.appendChild(lightboxOverlay);

  const lightboxImg = lightboxOverlay.querySelector('.lightbox-img');
  const lightboxClose = lightboxOverlay.querySelector('.lightbox-close');

  // فتح الصورة
  document.querySelectorAll('.gallery-grid img, .about-image img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightboxOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // منع التمرير
      console.log('🔍 تم فتح الصورة:', img.src);
    });
  });

  // إغلاق الصورة
  function closeLightbox() {
    lightboxOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxOverlay.addEventListener('click', (e) => {
    if (e.target === lightboxOverlay) closeLightbox();
  });

  // إغلاق بزر ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxOverlay.classList.contains('active')) {
      closeLightbox();
    }
  });

  // ═══════════════════════════════════════════════════════════════
  // ✨ SCROLL ANIMATIONS - حركات التمرير
  // ═══════════════════════════════════════════════════════════════

  const revealElements = document.querySelectorAll('.service-card, .gallery-item, .about-text, .section-title');

  // إضافة كلاس reveal للعناصر المستهدفة مبدئياً
  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // تشغيل الحركة مرة واحدة فقط
      }
    });
  }, {
    threshold: 0.15, // تظهر عند رؤية 15% من العنصر
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
  console.log('✨ تم تفعيل نظام الأنيميشن');

  // ═══════════════════════════════════════════════════════════════
  // 💎 PROMO CARD - وظائف البطاقة الترويجية (محدث)
  // ═══════════════════════════════════════════════════════════════

  const promoBox = document.getElementById('promoCard');
  if (promoBox) {
    // التحقق فوراً إذا كان المستخدم قد أغلقها سابقاً
    const isClosed = localStorage.getItem('promoCardClosed_v1'); // v1 للتحكم في الإصدارات

    if (isClosed === 'true') {
      promoBox.style.display = 'none';
      console.log('💎 البطاقة مخفية (تم إغلاقها سابقاً)');
    } else {
      // إظهار البطاقة بعد ثانية ونصف
      setTimeout(() => {
        promoBox.style.display = 'block'; // تأكد أنها ظاهرة (قد تكون مخفية بـ CSS)
        // إذا كنت تستخدم أنيميشن CSS، تأكد من تشغيله هنا
      }, 1500);
    }
  }

  console.log('✨ تم تحميل جميع السكريبتات بنجاح');
});

// ═══════════════════════════════════════════════════════════════
// 💎 PROMO CARD - وظائف البطاقة الترويجية
// ═══════════════════════════════════════════════════════════════

/**
 * دالة إغلاق البطاقة الترويجية وحفظ الحالة
 */
function closePromo() {
  const promoBox = document.getElementById('promoCard');
  if (promoBox) {
    promoBox.style.animation = 'slideOutDown 0.5s ease-in forwards';

    setTimeout(() => {
      promoBox.style.display = 'none';
      // حفظ الحالة في المتصفح
      localStorage.setItem('promoCardClosed_v1', 'true');
      console.log('✅ تم إغلاق البطاقة وحفظ التفضيل');
    }, 500);
  }
}

// ═══════════════════════════════════════════════════════════════
// 🚀 دالة احتياطية
// ═══════════════════════════════════════════════════════════════

if (document.readyState === 'loading') {
  console.log('⏳ في انتظار تحميل الصفحة...');
} else {
  console.log('✅ الصفحة محملة بالفعل');
}
