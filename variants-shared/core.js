/* variants-shared/core.js
 * Shared runtime for SADU landing page variants (V1 Bento, V2 Editorial, V3 Botanical Glass).
 * Consumes window.siteData from ../js/data.js and lazy-loads ../js/location.js without modifying root files.
 */

(function () {
  'use strict';

  // Bridge top-level lexical `const siteData` from ../js/data.js onto window.siteData
  if (typeof siteData !== 'undefined' && !window.siteData) {
    window.siteData = siteData;
  }

  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbydXaQ4jDY7mXDM5xL-TtGyC0vJDQRsIRPKPRUhWPGtD73qXaMMB1DMHDo9ebppfwI/exec';
  const META_PIXEL_ID = '1668129411185900';

  const ICONS = {
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    feather: '<path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    egg: '<path d="M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    alertCircle: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };

  function icon(name, size = 18, extraClass = '') {
    const body = ICONS[name] || ICONS.leaf;
    return `<svg class="taste-icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function resolveAsset(path) {
    if (!path) return '';
    if (/^(https?:|data:|\/|\.\.\/)/.test(path)) return path;
    return '../' + path.replace(/^\.\//, '');
  }

  function stripEmojis(text) {
    if (!text) return '';
    return String(text)
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function plainText(text) {
    if (!text) return '';
    return stripEmojis(
      String(text)
        .replace(/<i[^>]*>.*?<\/i>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/^\s*[\u2713\u2714]\s*/g, '')
    );
  }

  function sanitizeHtml(html) {
    if (!html) return '';
    return stripEmojis(
      String(html)
        .replace(/style="[^"]*"/gi, '')
        .replace(/style='[^']*'/gi, '')
    );
  }

  function mapIconByText(text, fallback = 'check') {
    const lower = String(text || '').toLowerCase();
    if (lower.includes('ship') || lower.includes('vận chuyển') || lower.includes('giao') || lower.includes('đến tận cửa')) return 'truck';
    if (lower.includes('tặng') || lower.includes('trà') || lower.includes('quà') || lower.includes('lễ')) return 'gift';
    if (lower.includes('bảo hành') || lower.includes('đổi') || lower.includes('rủi ro')) return 'shield';
    if (lower.includes('bầu')) return 'heart';
    if (lower.includes('ông bà') || lower.includes('cha mẹ')) return 'users';
    if (lower.includes('gia đình') || lower.includes('chuồng')) return 'home';
    if (lower.includes('nước') || lower.includes('ro')) return 'droplet';
    if (lower.includes('thảo dược') || lower.includes('3 "không"') || lower.includes('3 không')) return 'leaf';
    if (lower.includes('lòng đỏ') || lower.includes('khác biệt')) return 'sun';
    if (lower.includes('gà')) return 'feather';
    if (lower.includes('trứng') || lower.includes('cholesterol')) return 'egg';
    if (lower.includes('phone') || lower.includes('hotline') || lower.includes('1900')) return 'phone';
    if (lower.includes('facebook') || lower.includes('comments')) return 'message';
    if (lower.includes('mail') || lower.includes('envelope')) return 'mail';
    return fallback;
  }

  const state = {
    locationPromise: null,
    alertIndex: 0,
    alertTimer: null,
    countdownIntervals: [],
    lightbox: {
      images: [],
      index: 0,
      touchStartX: 0
    }
  };

  function trackGA4(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        page_location: window.location.href,
        ...params
      });
    }
  }

  function firePurchaseEvent(orderData) {
    if (typeof window.fbq !== 'function') return;
    const rawPrice = (orderData.totalPrice || '').replace(/[^\d]/g, '');
    if (orderData.phone || orderData.name) {
      const cleanPhone = (orderData.phone || '').replace(/[^\d+]/g, '');
      window.fbq('init', META_PIXEL_ID, {
        ph: cleanPhone,
        fn: orderData.name || ''
      });
    }
    window.fbq('track', 'Purchase', {
      content_name: orderData.product,
      value: parseFloat(rawPrice) || 0,
      currency: 'VND'
    }, { eventID: orderData.eventId });
  }

  function setupLocationKeyboardNav() {
    document.querySelectorAll('.searchable-select').forEach((container) => {
      if (container.dataset.kbBound) return;
      container.dataset.kbBound = '1';
      const input = container.querySelector('.searchable-select-input');
      const optionsContainer = container.querySelector('.searchable-select-options');
      if (!input || !optionsContainer) return;

      input.addEventListener('keydown', (e) => {
        const options = Array.from(optionsContainer.querySelectorAll('.searchable-select-option'));
        if (!options.length) return;

        const activeIndex = options.findIndex((opt) => opt.classList.contains('is-focused'));
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = activeIndex < options.length - 1 ? activeIndex + 1 : 0;
          options.forEach((o) => o.classList.remove('is-focused'));
          options[next].classList.add('is-focused');
          options[next].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = activeIndex > 0 ? activeIndex - 1 : options.length - 1;
          options.forEach((o) => o.classList.remove('is-focused'));
          options[prev].classList.add('is-focused');
          options[prev].scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (activeIndex >= 0 && options[activeIndex]) {
            options[activeIndex].click();
          } else if (options[0]) {
            options[0].click();
          }
        } else if (e.key === 'Escape') {
          container.classList.remove('is-open');
        }
      });
    });
  }

  async function ensureLocationsLoaded() {
    if (typeof window.loadLocations === 'function' && typeof locationsData !== 'undefined' && locationsData && Object.keys(locationsData).length > 0) {
      return true;
    }
    if (state.locationPromise) return state.locationPromise;

    const provinceLabel = document.querySelector('.searchable-select[data-target="province"] .searchable-select-label');
    const prevLabel = provinceLabel ? provinceLabel.textContent : '';
    if (provinceLabel && prevLabel.includes('Chọn')) {
      provinceLabel.dataset.prevLabel = prevLabel;
      provinceLabel.textContent = 'Đang tải danh sách tỉnh thành...';
    }

    state.locationPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '../js/location.js';
      script.async = true;
      script.onload = async () => {
        try {
          if (typeof window.loadLocations === 'function') {
            await window.loadLocations();
          }
          if (typeof window.initSearchableSelects === 'function') {
            window.initSearchableSelects();
          }
          setupLocationKeyboardNav();
          resolve(true);
        } catch (err) {
          reject(err);
        }
      };
      script.onerror = (err) => {
        state.locationPromise = null;
        if (provinceLabel && provinceLabel.dataset.prevLabel) {
          provinceLabel.textContent = provinceLabel.dataset.prevLabel;
        }
        reject(err);
      };
      document.body.appendChild(script);
    });

    return state.locationPromise;
  }

  function updateTotalPrice() {
    const selected = document.querySelector('input[name="productOption"]:checked');
    const unitPrice = parseInt(selected?.dataset.price, 10) || 0;
    const qtyInput = document.getElementById('quantity');
    let qty = parseInt(qtyInput?.value, 10) || 1;
    if (qty < 1) {
      qty = 1;
      if (qtyInput) qtyInput.value = '1';
    }

    const subtotal = unitPrice * qty;
    const { freeShipThreshold = 358000, shippingFee = 30000 } = window.siteData?.shipping || {};
    const hasShipFee = subtotal > 0 && subtotal < freeShipThreshold;
    const total = hasShipFee ? subtotal + shippingFee : subtotal;

    const totalEl = document.getElementById('totalPrice');
    const stickyPriceEl = document.getElementById('stickyMobilePrice');
    const summaryProductEl = document.getElementById('summaryProduct');
    const summaryQtyEl = document.getElementById('summaryQuantity');
    const shipRowEl = document.getElementById('summaryShipping');
    const shippingNotice = document.getElementById('shippingNotice');
    const shippingNoticeText = document.getElementById('shippingNoticeText');

    const formattedTotal = total.toLocaleString('vi-VN') + 'đ';
    if (totalEl) totalEl.textContent = formattedTotal;
    if (stickyPriceEl) stickyPriceEl.textContent = formattedTotal;
    if (summaryProductEl) summaryProductEl.textContent = selected?.dataset.product || '—';
    if (summaryQtyEl) summaryQtyEl.textContent = String(qty);
    if (shipRowEl) {
      shipRowEl.textContent = hasShipFee ? `+${shippingFee.toLocaleString('vi-VN')}đ` : 'Miễn phí';
      shipRowEl.classList.toggle('is-free', !hasShipFee);
    }

    if (shippingNotice) {
      shippingNotice.style.display = hasShipFee ? 'block' : 'none';
    }
    if (shippingNoticeText && hasShipFee) {
      shippingNoticeText.innerHTML = `Giá sản phẩm <strong>${subtotal.toLocaleString('vi-VN')}đ</strong> + phí giao hàng <strong>${shippingFee.toLocaleString('vi-VN')}đ</strong> = tổng <strong>${formattedTotal}</strong>. Chọn combo từ ${freeShipThreshold.toLocaleString('vi-VN')}đ để được miễn phí vận chuyển.`;
    }
  }

  function changeQuantity(delta) {
    const qtyInput = document.getElementById('quantity');
    if (!qtyInput) return;
    const min = parseInt(qtyInput.min, 10) || 1;
    const current = parseInt(qtyInput.value, 10) || min;
    qtyInput.value = String(Math.max(min, current + delta));
    updateTotalPrice();
  }

  function openOrderModal(productIndex = 0) {
    ensureLocationsLoaded();

    const radios = document.querySelectorAll('input[name="productOption"]');
    if (radios[productIndex]) {
      radios[productIndex].checked = true;
    } else if (radios[0]) {
      radios[0].checked = true;
    }

    const checked = document.querySelector('input[name="productOption"]:checked');
    if (checked) {
      checked.dispatchEvent(new Event('change', { bubbles: true }));
    }

    const section = document.getElementById('order-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const nameInput = document.getElementById('name');
        if (nameInput && document.activeElement !== nameInput) {
          nameInput.focus({ preventScroll: true });
        }
      }, 550);
    }

    const product = window.siteData?.products?.[productIndex];
    trackGA4('cta_click', {
      button_location: 'order_section',
      product_id: product?.id || 'unknown',
      product_name: product ? plainText(product.name) : 'unknown'
    });
  }

  function resetLocationSelectors() {
    const provinceEl = document.getElementById('province');
    const districtEl = document.getElementById('district');
    const wardEl = document.getElementById('ward');

    if (provinceEl) provinceEl.value = '';
    if (districtEl) {
      districtEl.value = '';
      districtEl.disabled = true;
    }
    if (wardEl) {
      wardEl.value = '';
      wardEl.disabled = true;
    }

    document.querySelectorAll('.searchable-select').forEach((sel) => {
      const label = sel.querySelector('.searchable-select-label');
      const target = sel.dataset.target;
      if (!label) return;
      if (target === 'province') label.textContent = 'Chọn Tỉnh / Thành phố';
      if (target === 'district') {
        label.textContent = 'Chọn Quận / Huyện';
        sel.classList.add('is-disabled');
      }
      if (target === 'ward') {
        label.textContent = 'Chọn Phường / Xã';
        sel.classList.add('is-disabled');
      }
    });
  }

  function showResultModal(type, title, message) {
    const modal = document.getElementById('resultModal');
    const iconEl = document.getElementById('resultModalIcon');
    const titleEl = document.getElementById('resultModalTitle');
    const msgEl = document.getElementById('resultModalMessage');
    if (!modal) return;

    if (iconEl) {
      iconEl.classList.toggle('is-success', type === 'success');
      iconEl.classList.toggle('is-error', type !== 'success');
      iconEl.innerHTML = type === 'success' ? icon('checkCircle', 28) : icon('alertCircle', 28);
    }
    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    modal.classList.add('show');
  }

  function closeResultModal() {
    const modal = document.getElementById('resultModal');
    if (modal) modal.classList.remove('show');
  }

  function openPolicyModal(policyKey) {
    const policy = window.siteData?.policies?.[policyKey];
    const modal = document.getElementById('policyModal');
    const titleEl = document.getElementById('policyModalTitle');
    const bodyEl = document.getElementById('policyModalBody');
    if (!policy || !modal || !titleEl || !bodyEl) return;

    titleEl.textContent = plainText(policy.title);
    bodyEl.innerHTML = sanitizeHtml(policy.content);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    trackGA4('view_policy', { policy_type: policyKey });
  }

  function closePolicyModal() {
    const modal = document.getElementById('policyModal');
    if (modal) {
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }
  }

  function closePolicyModalOnBackdrop(e) {
    if (e.target === document.getElementById('policyModal')) {
      closePolicyModal();
    }
  }

  function openLightbox(index) {
    const imgs = window.siteData?.feedbackImages || [];
    if (!imgs.length) return;
    state.lightbox.images = imgs;
    state.lightbox.index = index;
    renderLightbox();

    const overlay = document.getElementById('imageLightbox');
    if (!overlay) return;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    if (!overlay.dataset.touchBound) {
      overlay.dataset.touchBound = '1';
      overlay.addEventListener('touchstart', (e) => {
        state.lightbox.touchStartX = e.touches[0].clientX;
      }, { passive: true });
      overlay.addEventListener('touchend', (e) => {
        const diff = state.lightbox.touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 48) {
          if (diff > 0) lightboxNext();
          else lightboxPrev();
        }
      }, { passive: true });
    }
  }

  function renderLightbox() {
    const img = document.getElementById('lightboxImg');
    const counter = document.getElementById('lightboxCounter');
    const item = state.lightbox.images[state.lightbox.index];
    if (!img || !item) return;
    img.src = resolveAsset(item.src);
    img.alt = plainText(item.alt);
    if (counter) {
      counter.textContent = `${state.lightbox.index + 1} / ${state.lightbox.images.length}`;
    }
  }

  function lightboxNext() {
    if (!state.lightbox.images.length) return;
    state.lightbox.index = (state.lightbox.index + 1) % state.lightbox.images.length;
    renderLightbox();
  }

  function lightboxPrev() {
    if (!state.lightbox.images.length) return;
    state.lightbox.index = (state.lightbox.index - 1 + state.lightbox.images.length) % state.lightbox.images.length;
    renderLightbox();
  }

  function closeLightbox() {
    const overlay = document.getElementById('imageLightbox');
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function closeLightboxOnBackdrop(e) {
    if (e.target === document.getElementById('imageLightbox')) {
      closeLightbox();
    }
  }

  function submitOrder(event) {
    event.preventDefault();

    const showFieldError = (groupId, errId, message) => {
      const group = document.getElementById(groupId);
      const err = document.getElementById(errId);
      if (group) group.classList.add('has-error');
      if (err) {
        err.textContent = message;
        err.classList.add('visible');
      }
    };

    const clearFieldError = (groupId, errId) => {
      const group = document.getElementById(groupId);
      const err = document.getElementById(errId);
      if (group) group.classList.remove('has-error');
      if (err) {
        err.textContent = '';
        err.classList.remove('visible');
      }
    };

    [
      ['fg-name', 'err-name'],
      ['fg-phone', 'err-phone'],
      ['fg-province', 'err-province'],
      ['fg-district', 'err-district'],
      ['fg-ward', 'err-ward'],
      ['fg-address', 'err-address'],
      ['fg-quantity', 'err-quantity']
    ].forEach(([g, e]) => clearFieldError(g, e));

    let firstErrorGroupId = null;
    const markError = (g, e, msg) => {
      showFieldError(g, e, msg);
      if (!firstErrorGroupId) firstErrorGroupId = g;
    };

    const nameEl = document.getElementById('name');
    if (!nameEl || !nameEl.value.trim()) {
      markError('fg-name', 'err-name', 'Vui lòng nhập họ tên người nhận.');
    }

    const phoneEl = document.getElementById('phone');
    let normalizedPhone = (phoneEl?.value || '').replace(/[\s.\-()]/g, '').trim();
    if (normalizedPhone.startsWith('+84')) normalizedPhone = normalizedPhone.slice(3);
    else if (normalizedPhone.startsWith('84')) normalizedPhone = normalizedPhone.slice(2);
    if (normalizedPhone && !normalizedPhone.startsWith('0')) normalizedPhone = '0' + normalizedPhone;

    if (!/^0(3|5|7|8|9)\d{8}$/.test(normalizedPhone)) {
      markError('fg-phone', 'err-phone', 'Số điện thoại chưa đúng định dạng (VD: 0912345678).');
    } else if (phoneEl) {
      phoneEl.value = normalizedPhone;
    }

    const provinceEl = document.getElementById('province');
    const districtEl = document.getElementById('district');
    const wardEl = document.getElementById('ward');

    if (!provinceEl || !provinceEl.value) markError('fg-province', 'err-province', 'Vui lòng chọn Tỉnh / Thành phố.');
    if (!districtEl || !districtEl.value) markError('fg-district', 'err-district', 'Vui lòng chọn Quận / Huyện.');
    if (!wardEl || !wardEl.value) markError('fg-ward', 'err-ward', 'Vui lòng chọn Phường / Xã.');

    const addressEl = document.getElementById('address');
    if (!addressEl || !addressEl.value.trim()) {
      markError('fg-address', 'err-address', 'Vui lòng nhập số nhà, tên đường cụ thể.');
    }

    const qtyEl = document.getElementById('quantity');
    const qtyNumber = parseInt(qtyEl?.value, 10);
    if (!qtyNumber || qtyNumber < 1) {
      markError('fg-quantity', 'err-quantity', 'Số lượng tối thiểu là 1.');
    }

    if (firstErrorGroupId) {
      const firstGroup = document.getElementById(firstErrorGroupId);
      if (firstGroup) firstGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
      trackGA4('form_error', { error_field: firstErrorGroupId.replace('fg-', '') });
      return;
    }

    const selectedRadio = document.querySelector('input[name="productOption"]:checked');
    const orderData = {
      name: nameEl.value.trim(),
      phone: normalizedPhone,
      province: provinceEl.options[provinceEl.selectedIndex]?.text || '',
      district: districtEl.options[districtEl.selectedIndex]?.text || '',
      ward: wardEl.options[wardEl.selectedIndex]?.text || '',
      address: addressEl.value.trim(),
      note: document.getElementById('note')?.value || '',
      product: selectedRadio?.dataset.product || '',
      quantity: qtyNumber,
      totalPrice: document.getElementById('totalPrice')?.textContent || '',
      eventId: 'order_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)
    };

    try {
      const saved = JSON.parse(localStorage.getItem('sadu_backup_orders') || '[]');
      saved.push({ ...orderData, timestamp: new Date().toISOString() });
      localStorage.setItem('sadu_backup_orders', JSON.stringify(saved.slice(-20)));
    } catch (_) {
      // Ignore storage quota errors
    }

    const submitBtn = event.target.querySelector('.submit-btn');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Hoàn tất đặt hàng';
    if (submitBtn) {
      submitBtn.textContent = 'Đang xử lý đơn hàng...';
      submitBtn.disabled = true;
    }
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) loadingOverlay.classList.add('show');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    trackGA4('order_submit', {
      product_name: orderData.product,
      quantity: orderData.quantity,
      event_id: orderData.eventId
    });

    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: new URLSearchParams(orderData),
      signal: controller.signal
    })
      .then((res) => {
        clearTimeout(timeoutId);
        if (res.type !== 'opaque' && !res.ok) {
          throw new Error('HTTP ' + res.status);
        }
        showResultModal(
          'success',
          'Đặt hàng thành công',
          'Cảm ơn bạn đã đặt trứng gà thảo dược Sadu. Nhân viên sẽ liên hệ xác nhận đơn trong thời gian sớm nhất.'
        );
        event.target.reset();
        updateTotalPrice();
        resetLocationSelectors();
        trackGA4('order_success', {
          product_name: orderData.product,
          quantity: orderData.quantity,
          value: parseFloat((orderData.totalPrice || '').replace(/[^\d]/g, '')) || 0,
          currency: 'VND',
          event_id: orderData.eventId
        });
        firePurchaseEvent(orderData);
      })
      .catch((err) => {
        clearTimeout(timeoutId);
        const isTimeout = err.name === 'AbortError';
        showResultModal(
          'error',
          isTimeout ? 'Kết nối phản hồi chậm' : 'Không thể gửi đơn hàng',
          isTimeout
            ? 'Thông tin đơn đã được lưu lại tạm thời. Bạn vui lòng gọi tổng đài 1900 8952 để được xác nhận ngay.'
            : 'Có sự cố kết nối khi gửi đơn. Dữ liệu bạn nhập vẫn được giữ nguyên, vui lòng thử lại hoặc gọi 1900 8952.'
        );
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
        }
        if (loadingOverlay) loadingOverlay.classList.remove('show');
      });
  }

  function showCustomerAlert() {
    const customers = window.siteData?.customers || [];
    const alertEl = document.getElementById('customAlert');
    if (!alertEl || !customers.length) return;

    const c = customers[state.alertIndex % customers.length];
    const nameEl = document.getElementById('customerName');
    const metaEl = document.getElementById('alertMeta');
    const prodEl = document.getElementById('productName');
    const timeEl = document.getElementById('alertTime');
    const bar = document.getElementById('alertProgressBar');

    if (nameEl) nameEl.textContent = c.name;
    if (metaEl) metaEl.textContent = `${c.location} · vừa đặt mua`;
    if (prodEl) prodEl.textContent = plainText(c.product);
    if (timeEl) {
      const mins = Math.floor(Math.random() * 5) + 1;
      timeEl.textContent = mins <= 1 ? 'vài giây trước' : `${mins} phút trước`;
    }

    if (bar) {
      bar.classList.remove('running');
      void bar.offsetWidth;
    }

    alertEl.classList.remove('hide');
    setTimeout(() => {
      alertEl.classList.add('show');
      if (bar) bar.classList.add('running');
    }, 10);

    clearTimeout(state.alertTimer);
    state.alertTimer = setTimeout(() => {
      hideCustomerAlert();
      state.alertIndex = (state.alertIndex + 1) % customers.length;
      state.alertTimer = setTimeout(showCustomerAlert, 12000);
    }, 5000);
  }

  function hideCustomerAlert() {
    const alertEl = document.getElementById('customAlert');
    if (!alertEl) return;
    alertEl.classList.remove('show');
    alertEl.classList.add('hide');
  }

  function closeCustomerAlert() {
    hideCustomerAlert();
    clearTimeout(state.alertTimer);
    const customers = window.siteData?.customers || [];
    if (customers.length) {
      state.alertIndex = (state.alertIndex + 1) % customers.length;
      state.alertTimer = setTimeout(showCustomerAlert, 8000);
    }
  }

  function startCountdown(targetIds, endDateStr) {
    let targetTime;
    if (endDateStr) {
      const configured = new Date(endDateStr).getTime();
      if (configured > Date.now()) targetTime = configured;
    }
    if (!targetTime) {
      const midnight = new Date();
      midnight.setHours(23, 59, 59, 999);
      targetTime = midnight.getTime();
    }

    const tick = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const totalHours = Math.floor(diff / (1000 * 60 * 60));
      const days = Math.floor(totalHours / 24);
      const hours = totalHours % 24;
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);

      const dEl = targetIds.days ? document.getElementById(targetIds.days) : null;
      const hEl = document.getElementById(targetIds.hours);
      const mEl = document.getElementById(targetIds.minutes);
      const sEl = document.getElementById(targetIds.seconds);

      if (dEl) {
        dEl.style.display = days >= 1 ? 'inline-flex' : 'none';
        if (days >= 1) dEl.textContent = String(days).padStart(2, '0') + 'd';
      }
      if (hEl) hEl.textContent = String(hours).padStart(2, '0');
      if (mEl) mEl.textContent = String(mins).padStart(2, '0');
      if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    };

    tick();
    const id = setInterval(tick, 1000);
    state.countdownIntervals.push(id);
  }

  function initCarousel(imgId, prevBtn, nextBtn, images, counterEl = null) {
    const imgEl = document.getElementById(imgId);
    if (!imgEl || !images?.length) return;
    let idx = 0;

    const show = (nextIdx) => {
      idx = (nextIdx + images.length) % images.length;
      const item = images[idx];
      imgEl.classList.add('is-fading');
      setTimeout(() => {
        imgEl.src = resolveAsset(item.src);
        imgEl.alt = plainText(item.alt);
        if (counterEl) counterEl.textContent = `${idx + 1} / ${images.length}`;
        imgEl.classList.remove('is-fading');
      }, 150);
    };

    prevBtn?.addEventListener('click', () => show(idx - 1));
    nextBtn?.addEventListener('click', () => show(idx + 1));
  }

  function renderSharedModalsAndSwitcher(activeVariant) {
    const host = document.getElementById('sharedOverlays');
    if (!host) return;

    const variants = [
      { key: 'original', label: 'Bản gốc', href: '../index.html' },
      { key: 'v1', label: 'V1 Bento', href: '../landing-v1-bento/index.html' },
      { key: 'v2', label: 'V2 Editorial', href: '../landing-v2-editorial/index.html' },
      { key: 'v3', label: 'V3 Botanical', href: '../landing-v3-conversion/index.html' }
    ];

    host.innerHTML = `
      <div id="customAlert" class="custom-alert" role="status" aria-live="polite">
        <div class="alert-content">
          <div class="alert-avatar">${icon('bag', 18)}</div>
          <div class="alert-body">
            <div class="alert-row-top">
              <div class="alert-name-wrap">
                <span class="alert-live-dot"></span>
                <span class="alert-customer" id="customerName"></span>
              </div>
              <button type="button" class="alert-close" onclick="App.closeCustomerAlert()" aria-label="Đóng thông báo">${icon('x', 14)}</button>
            </div>
            <div class="alert-meta" id="alertMeta"></div>
            <div class="alert-product" id="productName"></div>
            <div class="alert-time tabular-nums" id="alertTime">vài giây trước</div>
          </div>
        </div>
        <div class="alert-progress">
          <div class="alert-progress-bar" id="alertProgressBar"></div>
        </div>
      </div>

      <div id="imageLightbox" class="lightbox-overlay" role="dialog" aria-modal="true" aria-label="Xem ảnh phản hồi" onclick="App.closeLightboxOnBackdrop(event)">
        <button type="button" class="lightbox-close" onclick="App.closeLightbox()" aria-label="Đóng">${icon('x', 20)}</button>
        <button type="button" class="lightbox-nav lightbox-prev" onclick="App.lightboxPrev()" aria-label="Ảnh trước">${icon('chevronLeft', 22)}</button>
        <div class="lightbox-content-wrap">
          <img id="lightboxImg" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Ảnh phản hồi khách hàng" class="lightbox-img">
          <div class="lightbox-counter tabular-nums" id="lightboxCounter">1 / 1</div>
        </div>
        <button type="button" class="lightbox-nav lightbox-next" onclick="App.lightboxNext()" aria-label="Ảnh tiếp">${icon('chevronRight', 22)}</button>
      </div>

      <div id="loadingOverlay" class="loading-overlay">
        <div class="loading-overlay-content">
          <div class="loading-spinner"></div>
          <p class="loading-overlay-text">Đang gửi thông tin đơn hàng...</p>
        </div>
      </div>

      <div id="resultModal" class="modal" role="dialog" aria-modal="true" aria-labelledby="resultModalTitle">
        <div class="modal-content result-modal-content">
          <button type="button" class="close-btn result-modal-close" onclick="App.closeResultModal()" aria-label="Đóng">${icon('x', 18)}</button>
          <div class="result-modal-icon" id="resultModalIcon">${icon('checkCircle', 28)}</div>
          <h3 id="resultModalTitle">Đặt hàng thành công</h3>
          <p id="resultModalMessage"></p>
          <button type="button" class="submit-btn" onclick="App.closeResultModal()">Đã hiểu</button>
        </div>
      </div>

      <div id="policyModal" class="modal policy-modal" role="dialog" aria-modal="true" aria-labelledby="policyModalTitle" onclick="App.closePolicyModalOnBackdrop(event)">
        <div class="modal-content policy-modal-content">
          <button type="button" class="close-btn policy-modal-close" onclick="App.closePolicyModal()" aria-label="Đóng">${icon('x', 18)}</button>
          <div class="policy-modal-header">
            <span class="policy-modal-icon">${icon('fileText', 20)}</span>
            <h3 id="policyModalTitle">Chính sách</h3>
          </div>
          <div class="policy-modal-body" id="policyModalBody"></div>
          <div class="policy-modal-footer">
            <button type="button" class="btn-secondary" onclick="App.closePolicyModal()">Đóng cửa sổ</button>
          </div>
        </div>
      </div>

      <div class="variant-switcher" aria-label="Chuyển đổi phiên bản giao diện">
        <div class="variant-switcher-links">
          ${variants.map((v) => `
            <a href="${v.href}" class="variant-link ${v.key === activeVariant ? 'is-active' : ''}">${v.label}</a>
          `).join('')}
        </div>
        <button type="button" class="variant-top-btn" onclick="App.scrollToTop()" aria-label="Lên đầu trang">${icon('arrowUp', 16)}</button>
      </div>
    `;
  }

  function renderOrderFormMarkup() {
    const products = window.siteData?.products || [];
    return `
      <form id="orderForm" onsubmit="App.submitOrder(event)" novalidate>
        <input type="hidden" id="productSelect">

        <div class="form-group">
          <label>Chọn gói trứng thảo dược <span class="req" aria-hidden="true">*</span></label>
          <div id="productRadioGrid" class="product-radio-grid">
            ${products.map((p, idx) => `
              <label class="product-radio-card">
                <input type="radio" name="productOption"
                       data-product="${plainText(p.name)}"
                       data-price="${p.priceValue}"
                       data-index="${idx}"
                       value="${p.id}|${p.priceValue}"
                       ${p.featured || idx === 0 ? 'checked' : ''}>
                <div class="product-radio-body">
                  <div class="product-radio-head">
                    <strong>${plainText(p.name)}</strong>
                    ${p.featured ? '<span class="radio-featured-tag">Phổ biến</span>' : ''}
                  </div>
                  <div class="product-radio-price tabular-nums">${p.priceDisplay}</div>
                  <div class="product-radio-meta">${(p.specs || []).slice(0, 2).map((s) => plainText(s)).join(' · ')}</div>
                </div>
              </label>
            `).join('')}
          </div>
        </div>

        <div class="form-row form-row-qty">
          <div class="form-group" id="fg-quantity">
            <label for="quantity">Số lượng combo <span class="req" aria-hidden="true">*</span></label>
            <div class="quantity-stepper">
              <button type="button" class="quantity-btn" aria-label="Giảm số lượng" onclick="App.changeQuantity(-1)">-</button>
              <input type="number" id="quantity" min="1" value="1" class="tabular-nums" required>
              <button type="button" class="quantity-btn" aria-label="Tăng số lượng" onclick="App.changeQuantity(1)">+</button>
            </div>
            <span class="field-error-msg" id="err-quantity"></span>
          </div>

          <div class="form-group" id="fg-name">
            <label for="name">Họ và tên người nhận <span class="req" aria-hidden="true">*</span></label>
            <input type="text" id="name" placeholder="Nguyễn Minh Anh" required>
            <span class="field-error-msg" id="err-name"></span>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group" id="fg-phone">
            <label for="phone">Số điện thoại liên hệ <span class="req" aria-hidden="true">*</span></label>
            <input type="tel" id="phone" inputmode="tel" placeholder="0912345678" required>
            <span class="field-error-msg" id="err-phone"></span>
          </div>

          <div class="form-group" id="fg-province">
            <label for="province">Tỉnh / Thành phố <span class="req" aria-hidden="true">*</span></label>
            <div class="searchable-select" data-target="province">
              <button type="button" class="searchable-select-trigger">
                <span class="searchable-select-label">Chọn Tỉnh / Thành phố</span>
                <span class="searchable-select-arrow">${icon('chevronDown', 16)}</span>
              </button>
              <div class="searchable-select-dropdown">
                <input type="text" class="searchable-select-input" placeholder="Tìm tỉnh hoặc thành phố">
                <div class="searchable-select-options"></div>
                <div class="searchable-select-empty">Không tìm thấy kết quả phù hợp</div>
              </div>
            </div>
            <select id="province" required onchange="App.updateDistricts()" class="native-select-hidden">
              <option value="">Chọn Tỉnh / Thành phố</option>
            </select>
            <span class="field-error-msg" id="err-province"></span>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group" id="fg-district">
            <label for="district">Quận / Huyện <span class="req" aria-hidden="true">*</span></label>
            <div class="searchable-select is-disabled" data-target="district">
              <button type="button" class="searchable-select-trigger" disabled>
                <span class="searchable-select-label">Chọn Quận / Huyện</span>
                <span class="searchable-select-arrow">${icon('chevronDown', 16)}</span>
              </button>
              <div class="searchable-select-dropdown">
                <input type="text" class="searchable-select-input" placeholder="Tìm quận hoặc huyện" disabled>
                <div class="searchable-select-options"></div>
                <div class="searchable-select-empty">Không tìm thấy kết quả phù hợp</div>
              </div>
            </div>
            <select id="district" required onchange="App.updateWards()" disabled class="native-select-hidden">
              <option value="">Chọn Quận / Huyện</option>
            </select>
            <span class="field-error-msg" id="err-district"></span>
          </div>

          <div class="form-group" id="fg-ward">
            <label for="ward">Phường / Xã <span class="req" aria-hidden="true">*</span></label>
            <div class="searchable-select is-disabled" data-target="ward">
              <button type="button" class="searchable-select-trigger" disabled>
                <span class="searchable-select-label">Chọn Phường / Xã</span>
                <span class="searchable-select-arrow">${icon('chevronDown', 16)}</span>
              </button>
              <div class="searchable-select-dropdown">
                <input type="text" class="searchable-select-input" placeholder="Tìm phường hoặc xã" disabled>
                <div class="searchable-select-options"></div>
                <div class="searchable-select-empty">Không tìm thấy kết quả phù hợp</div>
              </div>
            </div>
            <select id="ward" required disabled class="native-select-hidden">
              <option value="">Chọn Phường / Xã</option>
            </select>
            <span class="field-error-msg" id="err-ward"></span>
          </div>
        </div>

        <div class="form-group" id="fg-address">
          <label for="address">Địa chỉ nhận hàng chi tiết <span class="req" aria-hidden="true">*</span></label>
          <input type="text" id="address" placeholder="Số nhà, ngõ, tên đường, tòa nhà" required>
          <span class="field-error-msg" id="err-address"></span>
        </div>

        <div class="form-group">
          <label for="note">Ghi chú đơn hàng <span class="field-hint">(tùy chọn, VD: đặt làm quà tặng kèm túi giấy 12.000đ)</span></label>
          <textarea id="note" rows="2" placeholder="Thời gian giao mong muốn hoặc ghi chú quà tặng"></textarea>
        </div>

        <div class="order-summary-box">
          <div class="order-summary-row">
            <span>Gói đã chọn</span>
            <strong id="summaryProduct">—</strong>
          </div>
          <div class="order-summary-row">
            <span>Số lượng</span>
            <strong id="summaryQuantity" class="tabular-nums">1</strong>
          </div>
          <div class="order-summary-row">
            <span>Phí vận chuyển</span>
            <strong id="summaryShipping" class="tabular-nums">Miễn phí</strong>
          </div>
          <div class="order-summary-row order-summary-total">
            <span>Tổng thanh toán (COD)</span>
            <span id="totalPrice" class="order-total-price tabular-nums">0đ</span>
          </div>
        </div>

        <div id="shippingNotice" class="shipping-notice" style="display:none;">
          <div class="shipping-notice-inner">
            <span class="shipping-notice-icon">${icon('truck', 18)}</span>
            <span id="shippingNoticeText"></span>
          </div>
        </div>

        <button type="submit" class="submit-btn">Hoàn tất đặt hàng</button>
        <p class="order-reassurance">
          ${icon('shield', 16)}
          <span>Đồng kiểm trước khi thanh toán · <a href="javascript:void(0)" onclick="App.openPolicyModal('privacy')">Chính sách bảo mật</a> &amp; <a href="javascript:void(0)" onclick="App.openPolicyModal('returns')">Đổi trả 1:1</a></span>
        </p>
      </form>
    `;
  }

  function bindGlobalInteractions() {
    // Radio options -> update total price
    document.querySelectorAll('input[name="productOption"]').forEach((radio) => {
      radio.addEventListener('change', updateTotalPrice);
    });

    const qtyInput = document.getElementById('quantity');
    if (qtyInput) {
      qtyInput.addEventListener('input', () => {
        updateTotalPrice();
        const fg = document.getElementById('fg-quantity');
        const err = document.getElementById('err-quantity');
        if (fg) fg.classList.remove('has-error');
        if (err) { err.textContent = ''; err.classList.remove('visible'); }
      });
      qtyInput.addEventListener('change', updateTotalPrice);
    }

    ['name', 'phone', 'address'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          const fg = document.getElementById('fg-' + id);
          const err = document.getElementById('err-' + id);
          if (fg) fg.classList.remove('has-error');
          if (err) { err.textContent = ''; err.classList.remove('visible'); }
        });
      }
    });

    const wardEl = document.getElementById('ward');
    if (wardEl) {
      wardEl.addEventListener('change', () => {
        const fg = document.getElementById('fg-ward');
        const err = document.getElementById('err-ward');
        if (fg) fg.classList.remove('has-error');
        if (err) { err.textContent = ''; err.classList.remove('visible'); }
      });
    }

    // Trigger lazy load when user clicks any searchable select
    document.querySelectorAll('.searchable-select-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const container = btn.closest('.searchable-select');
        const wasReady = typeof locationsData !== 'undefined' && locationsData && Object.keys(locationsData).length > 0;
        ensureLocationsLoaded().then(() => {
          if (!wasReady && container && !container.classList.contains('is-open')) {
            btn.click();
          }
        });
      });
    });

    // Close searchable selects when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.searchable-select') && typeof window.closeAllSearchableSelects === 'function') {
        window.closeAllSearchableSelects();
      }
    });

    // Close result modal on backdrop
    const resultModal = document.getElementById('resultModal');
    if (resultModal) {
      resultModal.addEventListener('click', (e) => {
        if (e.target === resultModal) closeResultModal();
      });
    }

    // Escape closes modals/lightbox
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeResultModal();
        closePolicyModal();
        closeLightbox();
      } else if (document.getElementById('imageLightbox')?.classList.contains('is-open')) {
        if (e.key === 'ArrowRight') lightboxNext();
        if (e.key === 'ArrowLeft') lightboxPrev();
      }
    });

    // Mobile drawer toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNavDrawer');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileNav.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      mobileNav.querySelectorAll('a, button').forEach((item) => {
        item.addEventListener('click', () => {
          mobileNav.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('#mobileNavDrawer') && !e.target.closest('#mobileMenuBtn')) {
          mobileNav.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Scroll progress bar
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const docH = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
          progressEl.style.width = `${pct}%`;
          ticking = false;
        });
      }, { passive: true });
    }

    // IntersectionObserver for location lazy-load
    const orderSection = document.getElementById('order-section');
    if (orderSection && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          ensureLocationsLoaded();
          obs.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      obs.observe(orderSection);
    } else {
      setTimeout(ensureLocationsLoaded, 2500);
    }

    updateTotalPrice();
    setTimeout(showCustomerAlert, 3200);
  }

  function initReveal(selector = '.reveal') {
    const els = Array.from(document.querySelectorAll(selector));
    if (!els.length) return;

    const checkVisible = () => {
      const threshold = window.innerHeight * 0.94;
      els.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < threshold && rect.bottom > 0) {
          el.classList.add('is-visible');
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      els.forEach((el) => obs.observe(el));
    }

    window.addEventListener('scroll', checkVisible, { passive: true });
    checkVisible();
    setTimeout(checkVisible, 200);
  }

  function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    if (!item) return;
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  }

  function expandFeedbackGallery() {
    const wrap = document.getElementById('feedbackMasonryWrap');
    if (wrap) wrap.classList.remove('is-collapsed');
    const btnWrap = document.getElementById('feedbackLoadMoreWrap');
    if (btnWrap) btnWrap.remove();
  }

  function updateDistricts() {
    if (typeof window.updateDistricts === 'function' && window.updateDistricts !== updateDistricts) {
      window.updateDistricts();
    }
    ['fg-province', 'fg-district', 'fg-ward'].forEach((id) => {
      document.getElementById(id)?.classList.remove('has-error');
    });
    ['err-province', 'err-district', 'err-ward'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.classList.remove('visible'); }
    });
  }

  function updateWards() {
    if (typeof window.updateWards === 'function' && window.updateWards !== updateWards) {
      window.updateWards();
    }
    ['fg-district', 'fg-ward'].forEach((id) => {
      document.getElementById(id)?.classList.remove('has-error');
    });
    ['err-district', 'err-ward'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.classList.remove('visible'); }
    });
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.SaduCore = {
    icon,
    resolveAsset,
    stripEmojis,
    plainText,
    sanitizeHtml,
    mapIconByText,
    renderSharedModalsAndSwitcher,
    renderOrderFormMarkup,
    bindGlobalInteractions,
    initReveal,
    startCountdown,
    initCarousel,
    ensureLocationsLoaded,
    updateTotalPrice,
    trackGA4
  };

  window.App = {
    openOrderModal,
    updateTotalPrice,
    changeQuantity,
    submitOrder,
    toggleFaq,
    openPolicyModal,
    closePolicyModal,
    closePolicyModalOnBackdrop,
    openLightbox,
    closeLightbox,
    closeLightboxOnBackdrop,
    lightboxNext,
    lightboxPrev,
    expandFeedbackGallery,
    closeResultModal,
    closeCustomerAlert,
    updateDistricts,
    updateWards,
    scrollToTop
  };
})();
