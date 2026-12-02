/* ============================================
   SADU LANDING PAGE - MAIN APPLICATION
   ============================================ */

// CONFIGURATION
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbydXaQ4jDY7mXDM5xL-TtGyC0vJDQRsIRPKPRUhWPGtD73qXaMMB1DMHDo9ebppfwI/exec';

const App = {

    // ============================================
    // GA4 TRACKING HELPER — P2-3
    // ============================================
    trackGA4: (eventName, params = {}) => {
        if (typeof gtag === 'function') {
            gtag('event', eventName, {
                page_location: window.location.href,
                ...params
            });
            console.log(`📊 GA4: ${eventName}`, params);
        }
    },


    // ============================================
    // CUSTOMER ALERT NOTIFICATION
    // ============================================
    alertIndex: 0,
    alertTimeout: null,
    alertDismissed: false,

    showCustomerAlert: () => {
        if (App.alertDismissed || !siteData.customers?.length) return;
        const customer = siteData.customers[App.alertIndex % siteData.customers.length];
        const alertEl = document.getElementById('customAlert');
        if (!alertEl) return;

        document.getElementById('customerName').textContent = customer.name;
        document.getElementById('alertMeta').textContent = `từ ${customer.location} • vừa đặt mua`;
        document.getElementById('productName').textContent = customer.product;

        const minutes = Math.floor(Math.random() * 5) + 1;
        document.getElementById('alertTime').textContent =
            minutes <= 1 ? '🕐 vài giây trước' : `🕐 ${minutes} phút trước`;

        const bar = document.getElementById('alertProgressBar');
        if (bar) {
            bar.classList.remove('running');
            void bar.offsetWidth;
        }

        alertEl.classList.remove('hide');
        setTimeout(() => {
            if (App.alertDismissed) return;
            alertEl.classList.add('show');
            if (bar) bar.classList.add('running');
        }, 10);

        clearTimeout(App.alertTimeout);
        App.alertTimeout = setTimeout(() => {
            App.hideCustomerAlert();
            if (App.alertDismissed) return;
            App.alertIndex = (App.alertIndex + 1) % siteData.customers.length;
            App.alertTimeout = setTimeout(App.showCustomerAlert, 12000);
        }, 5000);
    },

    hideCustomerAlert: () => {
        const alertEl = document.getElementById('customAlert');
        if (!alertEl) return;
        alertEl.classList.remove('show');
        alertEl.classList.add('hide');
    },

    closeCustomerAlert: () => {
        App.alertDismissed = true;
        App.hideCustomerAlert();
        clearTimeout(App.alertTimeout);
    },

    // ============================================
    // EVENT POPUP
    // ============================================
    closeEventPopup: () => {
        const popup = document.getElementById('eventPopup');
        if (popup) {
            popup.classList.remove('show');
            document.body.style.overflow = 'auto';

            // Remove from DOM after animation
            setTimeout(() => {
                if (popup && popup.parentNode) {
                    popup.parentNode.removeChild(popup);
                }
            }, 300);
        }
    },

    // ============================================
    // LAZY-LOAD LOCATION DATA & KEYBOARD NAV
    // ============================================
    locationLoadingPromise: null,
    ensureLocationsLoaded: async () => {
        if (typeof loadLocations === 'function' && typeof locationsData !== 'undefined' && locationsData && Object.keys(locationsData).length > 0) {
            return true;
        }
        if (App.locationLoadingPromise) {
            return App.locationLoadingPromise;
        }

        App.locationLoadingPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'js/location.js';
            script.async = true;
            script.onload = async () => {
                try {
                    if (typeof loadLocations === 'function') {
                        await loadLocations();
                    }
                    if (typeof initSearchableSelects === 'function') {
                        initSearchableSelects();
                    }
                    App.setupSearchableKeyboardNav();
                    console.log('✅ Location selectors (1.88MB) lazy-loaded successfully!');
                    resolve(true);
                } catch (err) {
                    console.error('❌ Error executing loadLocations:', err);
                    reject(err);
                }
            };
            script.onerror = (err) => {
                console.error('❌ Failed to load js/location.js:', err);
                App.locationLoadingPromise = null;
                reject(err);
            };
            document.body.appendChild(script);
        });

        return App.locationLoadingPromise;
    },

    setupSearchableKeyboardNav: () => {
        document.querySelectorAll('.searchable-select').forEach(container => {
            const input = container.querySelector('.searchable-select-input');
            const optionsContainer = container.querySelector('.searchable-select-options');
            if (!input || !optionsContainer) return;

            input.addEventListener('keydown', (e) => {
                const options = Array.from(optionsContainer.querySelectorAll('.searchable-select-option'));
                if (!options.length) return;

                let activeIndex = options.findIndex(opt => opt.classList.contains('is-focused'));

                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextIndex = activeIndex < options.length - 1 ? activeIndex + 1 : 0;
                    options.forEach(opt => opt.classList.remove('is-focused'));
                    options[nextIndex].classList.add('is-focused');
                    options[nextIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevIndex = activeIndex > 0 ? activeIndex - 1 : options.length - 1;
                    options.forEach(opt => opt.classList.remove('is-focused'));
                    options[prevIndex].classList.add('is-focused');
                    options[prevIndex].scrollIntoView({ block: 'nearest' });
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (activeIndex >= 0 && options[activeIndex]) {
                        options[activeIndex].click();
                    } else if (options.length > 0) {
                        options[0].click();
                    }
                } else if (e.key === 'Escape') {
                    container.classList.remove('is-open');
                }
            });
        });
    },

    // ============================================
    // ORDER SECTION & MODAL
    // ============================================
    openOrderModal: (productIndex = 0) => {
        App.restoreNavToHeader();
        // Tự động nạp dữ liệu Tỉnh/Huyện/Xã ngay khi nhấp Đặt Mua
        App.ensureLocationsLoaded();

        const radios = document.querySelectorAll('input[name="productOption"]');

        if (radios[productIndex]) {
            radios[productIndex].checked = true;
        } else if (radios.length > 0) {
            radios[0].checked = true;
        }

        const checkedRadio = document.querySelector('input[name="productOption"]:checked');
        if (checkedRadio) {
            checkedRadio.dispatchEvent(new Event('change', { bubbles: true }));
        }

        const section = document.getElementById('order-section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                const nameInput = document.getElementById('name');
                if (nameInput && document.activeElement !== nameInput) {
                    nameInput.focus({ preventScroll: true });
                }
            }, 600);
        }

        // GA4: ghi nhận CTA click và user bắt đầu xem offer — P2-3
        const selectedProduct = siteData.products?.[productIndex];
        App.trackGA4('cta_click', {
            button_location: 'order_modal',
            product_id: selectedProduct?.id || 'unknown',
            product_name: selectedProduct?.name || 'unknown'
        });
        App.trackGA4('view_offer', {
            product_id: selectedProduct?.id || 'unknown',
            product_name: selectedProduct?.name || 'unknown',
            price: selectedProduct?.priceValue || 0
        });
    },


    closeOrderModal: () => {
        const resultModal = document.getElementById('resultModal');
        if (resultModal) {
            resultModal.classList.remove('show');
        }
    },

    // ============================================
    // META PIXEL PURCHASE — P2-4
    // Tách riêng để chỉ gọi sau khi fetch không bị abort/error
    // ============================================
    firePurchaseEvent: (orderData) => {
        if (typeof fbq === 'undefined') return;

        const rawPrice = (orderData.totalPrice || '').replace(/[^\d]/g, '');

        // Manual Advanced Matching: Meta requires digits-only phone with country code (84...) and lowercase name
        if (orderData.phone || orderData.name) {
            const digitsOnly = (orderData.phone || '').replace(/\D/g, '');
            const intlPhone = digitsOnly.startsWith('0') ? '84' + digitsOnly.slice(1) : digitsOnly;
            const userData = { country: 'vn' };
            if (intlPhone) userData.ph = intlPhone;
            if (orderData.name) userData.fn = orderData.name.trim().toLowerCase();
            fbq('init', '1668129411185900', userData);
        }

        fbq('track', 'Purchase', {
            content_name: orderData.product,
            value: parseFloat(rawPrice) || 0,
            currency: 'VND'
        }, { eventID: orderData.eventId });

        console.log('💰 Meta Pixel Purchase fired (post-submit confirm):', orderData.product);
    },


    // ============================================
    // TOTAL PRICE
    // ============================================
    updateTotalPrice: () => {
        const selectedProductRadio = document.querySelector('input[name="productOption"]:checked');
        const productPrice = parseInt(selectedProductRadio?.dataset.price) || 0;
        const quantityInput = document.getElementById('quantity');
        let quantity = parseInt(quantityInput?.value) || 1;
        if (quantity < 1) {
            quantity = 1;
            if (quantityInput) quantityInput.value = 1;
        }
        const subtotal = productPrice * quantity;

        const { freeShipThreshold = 358000, shippingFee = 30000 } = siteData.shipping || {};
        const hasShipFee = subtotal > 0 && subtotal < freeShipThreshold;
        const totalPrice = hasShipFee ? subtotal + shippingFee : subtotal;

        const totalPriceEl = document.getElementById('totalPrice');
        const shippingNotice = document.getElementById('shippingNotice');
        const shippingNoticeText = document.getElementById('shippingNoticeText');
        const summaryProductEl = document.getElementById('summaryProduct');
        const summaryQuantityEl = document.getElementById('summaryQuantity');

        if (totalPriceEl) {
            totalPriceEl.textContent = totalPrice.toLocaleString('vi-VN') + 'đ';
        }

        if (summaryProductEl) {
            summaryProductEl.textContent = selectedProductRadio?.dataset.product || '—';
        }

        if (summaryQuantityEl) {
            summaryQuantityEl.textContent = quantity;
        }

        if (shippingNotice) {
            shippingNotice.style.display = hasShipFee ? 'block' : 'none';
        }

        if (shippingNoticeText && hasShipFee) {
            shippingNoticeText.innerHTML = `<strong>Đã bao gồm phí vận chuyển:</strong> Giá sản phẩm ${subtotal.toLocaleString('vi-VN')}đ + phí ship <strong style="color: #c62828;">${shippingFee.toLocaleString('vi-VN')}đ</strong> = tổng <strong>${totalPrice.toLocaleString('vi-VN')}đ</strong>. Mua combo từ ${freeShipThreshold.toLocaleString('vi-VN')}đ để được <strong>miễn phí ship toàn quốc</strong>.`;
        }
    },

    // ============================================
    // QUANTITY STEPPER
    // ============================================
    changeQuantity: (delta) => {
        const quantityInput = document.getElementById('quantity');
        if (!quantityInput) return;
        const min = parseInt(quantityInput.min) || 1;
        const current = parseInt(quantityInput.value) || min;
        quantityInput.value = Math.max(min, current + delta);
        App.updateTotalPrice();
    },

    // ============================================
    // RESULT MODAL (thay cho alert())
    // ============================================
    showResultModal: (type, title, message) => {
        const modal = document.getElementById('resultModal');
        const icon = document.getElementById('resultModalIcon');
        const titleEl = document.getElementById('resultModalTitle');
        const messageEl = document.getElementById('resultModalMessage');
        if (!modal) return;

        if (icon) icon.textContent = type === 'success' ? '🎉' : '⚠️';
        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;

        modal.classList.add('show');
    },

    closeResultModal: () => {
        const modal = document.getElementById('resultModal');
        if (modal) modal.classList.remove('show');
    },

    // ============================================
    // POLICY MODAL — P1-3
    // ============================================
    openPolicyModal: (policyKey) => {
        const policy = siteData.policies?.[policyKey];
        if (!policy) return;

        const modal = document.getElementById('policyModal');
        const titleEl = document.getElementById('policyModalTitle');
        const bodyEl = document.getElementById('policyModalBody');
        if (!modal || !titleEl || !bodyEl) return;

        titleEl.textContent = policy.title;
        bodyEl.innerHTML = policy.content;

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';

        App.trackGA4('view_policy', { policy_type: policyKey });
    },

    closePolicyModal: () => {
        const modal = document.getElementById('policyModal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    },

    closePolicyModalOnBackdrop: (e) => {
        if (e.target === document.getElementById('policyModal')) {
            App.closePolicyModal();
        }
    },

    // ============================================
    // FULL-SCREEN LOADING OVERLAY
    // ============================================
    showLoadingOverlay: () => {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.add('show');
    },

    hideLoadingOverlay: () => {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.remove('show');
    },

    // ============================================
    // SUBMIT ORDER
    // ============================================
    submitOrder: (event) => {
        event.preventDefault();

        // Form dùng novalidate: toàn bộ validate do JS đảm nhiệm.
        // Lỗi được hiển thị inline ngay dưới từng ô input thay vì qua modal.

        // ---- Helpers ----
        const showFieldError = (groupId, errId, message) => {
            const group = document.getElementById(groupId);
            const errEl = document.getElementById(errId);
            if (group) {
                group.classList.add('has-error');
                group.classList.remove('shake');
                void group.offsetWidth; // restart animation
                group.classList.add('shake');
                setTimeout(() => group.classList.remove('shake'), 450);
            }
            if (errEl) {
                errEl.textContent = message;
                errEl.classList.add('visible');
            }
        };

        const clearFieldError = (groupId, errId) => {
            const group = document.getElementById(groupId);
            const errEl = document.getElementById(errId);
            if (group) group.classList.remove('has-error', 'shake');
            if (errEl) {
                errEl.textContent = '';
                errEl.classList.remove('visible');
            }
        };

        // Clear tất cả lỗi cũ trước khi validate lại
        [
            ['fg-name', 'err-name'],
            ['fg-phone', 'err-phone'],
            ['fg-province', 'err-province'],
            ['fg-district', 'err-district'],
            ['fg-ward', 'err-ward'],
            ['fg-address', 'err-address'],
            ['fg-quantity', 'err-quantity'],
        ].forEach(([g, e]) => clearFieldError(g, e));

        let firstErrorGroupId = null;
        const markError = (groupId, errId, message) => {
            showFieldError(groupId, errId, message);
            if (!firstErrorGroupId) firstErrorGroupId = groupId;
        };

        // 0. Validate Ho Ten
        const nameEl = document.getElementById('name');
        if (!nameEl || !nameEl.value.trim()) {
            markError('fg-name', 'err-name', 'Vui lòng nhập Tên người nhận.');
        }

        // 1. Validate & chuan hoa So Dien Thoai
        // Chap nhan ca dang noi dia (0xxxxxxxxx) lan quoc te (84xxxxxxxxx / +84xxxxxxxxx)
        // roi quy ve dang 0xxxxxxxxx de luu Google Sheet luon thong nhat.
        const phoneEl = document.getElementById('phone');
        let normalizedPhone = (phoneEl?.value || '').replace(/[\s.\-()]/g, '').trim();
        if (normalizedPhone.startsWith('+84')) {
            normalizedPhone = normalizedPhone.slice(3);
        } else if (normalizedPhone.startsWith('84')) {
            normalizedPhone = normalizedPhone.slice(2);
        }
        if (!normalizedPhone.startsWith('0')) {
            normalizedPhone = '0' + normalizedPhone;
        }
        // Đầu số di động VN hiện hành: 03/05/07/08/09 + đủ 10 số
        if (!/^0(3|5|7|8|9)\d{8}$/.test(normalizedPhone)) {
            markError('fg-phone', 'err-phone', 'Số điện thoại không hợp lệ. VD: 0912345678 hoặc +84912345678');
        } else {
            if (phoneEl) phoneEl.value = normalizedPhone;
        }

        // 2. Validate Location
        const provinceEl = document.getElementById('province');
        const districtEl = document.getElementById('district');
        const wardEl = document.getElementById('ward');

        if (!provinceEl || !provinceEl.value) {
            markError('fg-province', 'err-province', 'Vui lòng chọn Tỉnh/Thành Phố.');
        }
        if (!districtEl || !districtEl.value) {
            markError('fg-district', 'err-district', 'Vui lòng chọn Quận/Huyện.');
        }
        if (!wardEl || !wardEl.value) {
            markError('fg-ward', 'err-ward', 'Vui lòng chọn Phường/Xã.');
        }

        // 2b. Validate Địa Chỉ Chi Tiết
        const addressEl = document.getElementById('address');
        if (!addressEl || !addressEl.value.trim()) {
            markError('fg-address', 'err-address', 'Vui lòng nhập Địa Chỉ Chi Tiết, Shipper sẽ giao tận nơi.');
        }

        // 2c. Validate Số Lượng
        const quantityEl = document.getElementById('quantity');
        const quantityNumber = parseInt(quantityEl?.value);
        if (!quantityNumber || quantityNumber < 1) {
            markError('fg-quantity', 'err-quantity', 'Vui lòng nhập số lượng từ 1 trở lên.');
        }

        // Nếu có lỗi → scroll đến field đầu tiên bị lỗi và dừng lại
        if (firstErrorGroupId) {
            const firstGroup = document.getElementById(firstErrorGroupId);
            if (firstGroup) {
                firstGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            // GA4: ghi nhận form có lỗi — P2-3
            App.trackGA4('form_error', {
                error_field: firstErrorGroupId.replace('fg-', '')
            });
            return;
        }


        // 3. Prepare Data Payload (matching template fields)
        const selectedProductRadio = document.querySelector('input[name="productOption"]:checked');
        const productName = selectedProductRadio?.dataset.product || '';
        const quantity = quantityNumber;

        // Get display text instead of ID values
        const provinceText = provinceEl.options[provinceEl.selectedIndex]?.text || '';
        const districtText = districtEl.options[districtEl.selectedIndex]?.text || '';
        const wardText = wardEl.options[wardEl.selectedIndex]?.text || '';

        const orderData = {
            name: document.getElementById('name').value,
            phone: normalizedPhone,
            province: provinceText,
            district: districtText,
            ward: wardText,
            address: document.getElementById('address').value,
            note: document.getElementById('note').value || '',
            product: productName,
            quantity: quantity,
            totalPrice: document.getElementById('totalPrice')?.textContent || '',
            eventId: 'order_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7)
        };

        // 3b. LocalStorage Backup cho an toàn dữ liệu khách hàng
        try {
            const savedOrders = JSON.parse(localStorage.getItem('sadu_backup_orders') || '[]');
            savedOrders.push({ ...orderData, timestamp: new Date().toISOString() });
            localStorage.setItem('sadu_backup_orders', JSON.stringify(savedOrders.slice(-20)));
        } catch (e) {
            console.warn('LocalStorage order backup warning:', e);
        }

        // 4. UI Loading State
        const submitBtn = event.target.querySelector('.submit-btn');
        const originalBtnText = submitBtn?.textContent || 'HOÀN TẤT ĐẶT HÀNG';

        if (submitBtn) {
            submitBtn.textContent = 'Đang gửi...';
            submitBtn.disabled = true;
        }
        App.showLoadingOverlay();

        // 5. Send to Google Sheets với AbortController (Timeout 12s)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        // GA4: ghi nhận form được gửi — P2-3
        App.trackGA4('order_submit', {
            product_name: orderData.product,
            quantity: orderData.quantity,
            event_id: orderData.eventId
        });

        fetch(GOOGLE_SCRIPT_URL, {

            method: 'POST',
            body: new URLSearchParams(orderData),
            signal: controller.signal
        })
            .then(response => {
                clearTimeout(timeoutId);
                if (response.type !== 'opaque' && !response.ok) {
                    throw new Error(`Google Script trả về lỗi HTTP ${response.status}`);
                }

                console.log('Order sent to Google Sheets:', orderData);

                App.showResultModal(
                    'success',
                    'Đặt hàng thành công!',
                    'Cảm ơn bạn đã tin tưởng sản phẩm SADU. Mọi thắc mắc xin vui lòng liên hệ fanpage Trứng Gà Thảo Dược SADU để được giải đáp!'
                );

                event.target.reset();
                App.updateTotalPrice();
                App.resetLocationSelectors();

                // GA4: order_success — chỉ bắn khi endpoint xác nhận (không abort/error) — P2-3
                App.trackGA4('order_success', {
                    product_name: orderData.product,
                    quantity: orderData.quantity,
                    value: parseFloat((orderData.totalPrice || '').replace(/[^\d]/g, '')) || 0,
                    currency: 'VND',
                    event_id: orderData.eventId
                });

                // Meta Pixel Purchase — P2-4
                // Chỉ bắn sau khi fetch không bị abort và không throw error.
                // Lưu ý: do Google Apps Script trả opaque response (CORS no-cors),
                // ta không xác nhận được cụ thể server đã ghi Sheet hay chưa.
                // Tuy nhiên đây là thời điểm an toàn nhất có thể, tránh bắn sớn.
                App.firePurchaseEvent(orderData);

            })
            .catch(error => {
                clearTimeout(timeoutId);
                console.error('Error sending order:', error);
                const isTimeout = error.name === 'AbortError';
                App.showResultModal(
                    'error',
                    isTimeout ? 'Kết nối mạng phản hồi chậm' : 'Đặt hàng không thành công',
                    isTimeout
                        ? 'Yêu cầu gửi đơn bị quá thời gian chờ nên có thể chưa đến được hệ thống. Thông tin bạn nhập vẫn còn nguyên trên form — vui lòng bấm đặt lại hoặc gọi hotline 1900 8952 để được hỗ trợ ngay.'
                        : 'Có lỗi xảy ra khi gửi đơn hàng. Vui lòng thử lại hoặc gọi hotline: 1900 8952. Thông tin bạn vừa nhập vẫn được giữ nguyên trong form.'
                );
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }
                App.hideLoadingOverlay();
            });
    },

    // ============================================
    // UI INTERACTIONS
    // ============================================
    // Ensure body padding-top matches header height to avoid layout jumps
    syncBodyPaddingWithHeader: () => {
        const headerContainer = document.querySelector('header .header-container');
        const siteHeader = document.querySelector('header');
        if (!siteHeader) return;
        const headerHeight = headerContainer ? headerContainer.offsetHeight : siteHeader.offsetHeight;
        document.body.style.paddingTop = headerHeight + 'px';
    },
    toggleFaq: (element) => {
        const clickedItem = element.parentElement;
        const isActive = clickedItem.classList.contains('active');

        const allFaqItems = document.querySelectorAll('.faq-item');
        allFaqItems.forEach(item => {
            item.classList.remove('active');
        });

        if (!isActive) {
            clickedItem.classList.add('active');
        }
    },

    lastMenuToggleTime: 0,

    restoreNavToHeader: () => {
        const nav = document.querySelector('.nav-menu');
        const headerContainer = document.querySelector('header .header-container');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (!nav) return;

        nav.classList.remove('mobile-active');
        ['position', 'top', 'left', 'right', 'width', 'z-index'].forEach(prop => {
            nav.style.removeProperty(prop);
        });
        if (headerContainer && nav.parentElement !== headerContainer) {
            if (mobileMenuBtn && mobileMenuBtn.parentElement === headerContainer) {
                headerContainer.insertBefore(nav, mobileMenuBtn);
            } else {
                headerContainer.appendChild(nav);
            }
        }
    },

    toggleMenu: (e) => {
        if (e) {
            if (typeof e.preventDefault === 'function') e.preventDefault();
            if (typeof e.stopPropagation === 'function') e.stopPropagation();
        }
        const now = Date.now();
        if (now - App.lastMenuToggleTime < 350) return;
        App.lastMenuToggleTime = now;

        const header = document.querySelector('header');
        let nav = document.querySelector('.nav-menu');

        if (nav && header) {
            const isActive = nav.classList.contains('mobile-active');
            if (isActive) {
                App.restoreNavToHeader();
            } else {
                // Escape header stacking context/overflow clipping while mobile drawer is open
                if (nav.parentElement !== document.body) {
                    document.body.appendChild(nav);
                }
                const rect = header.getBoundingClientRect();
                nav.style.setProperty('position', 'fixed', 'important');
                nav.style.setProperty('top', rect.bottom + 'px', 'important');
                nav.style.setProperty('left', '0', 'important');
                nav.style.setProperty('right', '0', 'important');
                nav.style.setProperty('width', '100%', 'important');
                nav.style.setProperty('z-index', '999999', 'important');
                nav.classList.add('mobile-active');
            }
        }
        setTimeout(() => App.syncBodyPaddingWithHeader(), 80);
    },

    scrollToTop: () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    expandFeedbackGallery: () => {
        const wrap = document.getElementById('feedbackMasonryWrap');
        if (wrap) wrap.classList.remove('is-collapsed');

        const loadMoreWrap = document.getElementById('feedbackLoadMoreWrap');
        if (loadMoreWrap) loadMoreWrap.remove();
    },

    // ============================================
    // IMAGE LIGHTBOX
    // ============================================
    _lightbox: {
        currentIndex: 0,
        images: [],
        touchStartX: 0,
    },

    openLightbox: (index) => {
        const lb = App._lightbox;
        lb.images = siteData.feedbackImages || [];
        if (!lb.images.length) return;

        lb.currentIndex = index;
        App._lightboxRender();

        const overlay = document.getElementById('imageLightbox');
        overlay.classList.add('is-open');
        document.body.style.overflow = 'hidden';

        // Keyboard navigation (remove any stale handler before adding)
        if (document._lightboxKeyHandler) {
            document.removeEventListener('keydown', document._lightboxKeyHandler);
        }
        document._lightboxKeyHandler = (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') App.lightboxNext();
            else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') App.lightboxPrev();
            else if (e.key === 'Escape') App.closeLightbox();
        };
        document.addEventListener('keydown', document._lightboxKeyHandler);

        // Bind touch swipe listeners once per page load
        if (!overlay.dataset.touchBound) {
            overlay.dataset.touchBound = '1';
            overlay.addEventListener('touchstart', (e) => {
                App._lightbox.touchStartX = e.touches[0].clientX;
            }, { passive: true });
            overlay.addEventListener('touchend', (e) => {
                const diff = App._lightbox.touchStartX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 50) {
                    if (diff > 0) App.lightboxNext();
                    else App.lightboxPrev();
                }
            }, { passive: true });
        }
    },

    closeLightbox: () => {
        const overlay = document.getElementById('imageLightbox');
        overlay.classList.remove('is-open');
        document.body.style.overflow = '';
        if (document._lightboxKeyHandler) {
            document.removeEventListener('keydown', document._lightboxKeyHandler);
            document._lightboxKeyHandler = null;
        }
    },

    closeLightboxOnBackdrop: (e) => {
        if (e.target === document.getElementById('imageLightbox')) {
            App.closeLightbox();
        }
    },

    lightboxNext: () => {
        const lb = App._lightbox;
        lb.currentIndex = (lb.currentIndex + 1) % lb.images.length;
        App._lightboxRender();
    },

    lightboxPrev: () => {
        const lb = App._lightbox;
        lb.currentIndex = (lb.currentIndex - 1 + lb.images.length) % lb.images.length;
        App._lightboxRender();
    },

    _lightboxRender: () => {
        const lb = App._lightbox;
        const img = document.getElementById('lightboxImg');
        const counter = document.getElementById('lightboxCounter');

        // Trigger re-animation bằng cách clone + replace
        const newImg = img.cloneNode();
        newImg.src = lb.images[lb.currentIndex].src;
        newImg.alt = lb.images[lb.currentIndex].alt;
        img.parentNode.replaceChild(newImg, img);

        counter.textContent = `${lb.currentIndex + 1} / ${lb.images.length}`;
    },

    // ============================================
    // LOCATION SELECTORS
    // ============================================
    updateDistricts: () => {
        if (typeof updateDistricts === 'function') {
            updateDistricts();
        }
        // Xoá lỗi tỉnh khi user đã chọn; reset lỗi huyện/xã vì chúng sẽ cần chọn lại
        const fg = document.getElementById('fg-province');
        const err = document.getElementById('err-province');
        if (fg) fg.classList.remove('has-error', 'shake');
        if (err) { err.textContent = ''; err.classList.remove('visible'); }
        // Reset district/ward errors khi tỉnh thay đổi
        ['fg-district', 'fg-ward'].forEach(id => {
            const g = document.getElementById(id);
            if (g) g.classList.remove('has-error', 'shake');
        });
        ['err-district', 'err-ward'].forEach(id => {
            const e = document.getElementById(id);
            if (e) { e.textContent = ''; e.classList.remove('visible'); }
        });
    },

    updateWards: () => {
        if (typeof updateWards === 'function') {
            updateWards();
        }
        // Xoá lỗi huyện khi user đã chọn; reset lỗi xã vì sẽ cần chọn lại
        const fg = document.getElementById('fg-district');
        const err = document.getElementById('err-district');
        if (fg) fg.classList.remove('has-error', 'shake');
        if (err) { err.textContent = ''; err.classList.remove('visible'); }
        const fgw = document.getElementById('fg-ward');
        const errw = document.getElementById('err-ward');
        if (fgw) fgw.classList.remove('has-error', 'shake');
        if (errw) { errw.textContent = ''; errw.classList.remove('visible'); }
    },

    resetLocationSelectors: () => {
        const provinceEl = document.getElementById('province');
        const districtEl = document.getElementById('district');
        const wardEl = document.getElementById('ward');

        if (provinceEl) provinceEl.value = '';
        if (districtEl) {
            districtEl.innerHTML = '<option value="">-- Chọn Quận/Huyện --</option>';
            districtEl.value = '';
            districtEl.disabled = true;
        }
        if (wardEl) {
            wardEl.innerHTML = '<option value="">-- Chọn Phường/Xã --</option>';
            wardEl.value = '';
            wardEl.disabled = true;
        }

        if (typeof syncSearchableSelect === 'function') {
            ['province', 'district', 'ward'].forEach(id => syncSearchableSelect(id));
            return;
        }

        const searchableSelects = document.querySelectorAll('.searchable-select');
        searchableSelects.forEach(select => {
            const label = select.querySelector('.searchable-select-label');
            const trigger = select.querySelector('.searchable-select-trigger');
            const input = select.querySelector('.searchable-select-input');
            const target = select.dataset.target;
            select.classList.remove('is-open');
            if (target === 'province') {
                if (label) label.textContent = '-- Chọn Tỉnh/Thành Phố --';
            } else if (target === 'district' || target === 'ward') {
                if (label) label.textContent = target === 'district' ? '-- Chọn Quận/Huyện --' : '-- Chọn Phường/Xã --';
                select.classList.add('is-disabled');
                if (trigger) trigger.disabled = true;
                if (input) { input.disabled = true; input.value = ''; }
            }
        });
    },

    // ============================================
    // CAROUSEL FUNCTIONALITY
    // ============================================
    initCarousel: (mainImageId, images) => {
        const mainImage = document.getElementById(mainImageId);
        const carousel = mainImage?.closest('.comparison-carousel, .gift-carousel-wrap');
        if (!mainImage || !images?.length) return;

        const prevBtn = carousel?.querySelector('.carousel-prev');
        const nextBtn = carousel?.querySelector('.carousel-next');

        let currentIndex = 0;
        let autoPlayTimer;

        const startAutoPlay = () => {
            clearInterval(autoPlayTimer);
            autoPlayTimer = setInterval(() => {
                updateCarousel((currentIndex + 1) % images.length);
            }, 5000);
        };

        const updateCarousel = (index) => {
            const img = images[index];
            if (img?.src) {
                mainImage.classList.add('fade-out');
                setTimeout(() => {
                    mainImage.src = img.src;
                    mainImage.alt = img.alt || '';
                    mainImage.classList.remove('fade-out');
                }, 250);
            }
            currentIndex = index;
            startAutoPlay();
        };

        prevBtn?.addEventListener('click', () => {
            updateCarousel((currentIndex - 1 + images.length) % images.length);
        });

        nextBtn?.addEventListener('click', () => {
            updateCarousel((currentIndex + 1) % images.length);
        });

        startAutoPlay();
    },

    // ============================================
    // SPECIAL PROGRAM COUNTDOWN TIMER
    // ============================================
    initSpecialCountdown: () => {
        // Get countdown end date from siteData
        const { specialProgram } = siteData;
        if (!specialProgram || !specialProgram.countdown || !specialProgram.countdown.endDate) {
            console.warn('⚠️ Special program countdown end date not configured');
            return;
        }

        // Set countdown target from data.js
        const countdownDate = new Date(specialProgram.countdown.endDate).getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = countdownDate - now;

            if (distance < 0) {
                const countdownEl = document.getElementById('specialCountdown');
                if (countdownEl) {
                    countdownEl.innerHTML = '<p class="countdown-expired">Chương trình đã kết thúc!</p>';
                }
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');

            if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        };

        updateCountdown();
        clearInterval(App._specialCountdownInterval);
        App._specialCountdownInterval = setInterval(updateCountdown, 1000);
    },

    // ============================================
    // PRODUCT SECTION COUNTDOWN (resets daily at midnight)
    // ============================================
    startProductCountdown: () => {
        const qoCfg = siteData.quickOfferCountdown;
        let targetTime;

        if (qoCfg && qoCfg.endDate) {
            const configured = new Date(qoCfg.endDate).getTime();
            const now = Date.now();
            if (configured > now) {
                targetTime = configured;
            }
        }

        if (!targetTime) {
            const midnight = new Date();
            midnight.setHours(23, 59, 59, 999);
            targetTime = midnight.getTime();
        }

        const update = () => {
            const now = Date.now();
            const distance = targetTime - now;

            const hoursEl = document.getElementById('product-countdown-hours');
            const minutesEl = document.getElementById('product-countdown-minutes');
            const secondsEl = document.getElementById('product-countdown-seconds');

            if (distance <= 0) {
                if (hoursEl) hoursEl.textContent = '00';
                if (minutesEl) minutesEl.textContent = '00';
                if (secondsEl) secondsEl.textContent = '00';
                return;
            }

            const hours = Math.floor(distance / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        };

        update();
        clearInterval(App._productCountdownInterval);
        App._productCountdownInterval = setInterval(update, 1000);
    },

    // ============================================
    // QUICK OFFER COUNTDOWN TIMER
    // ============================================
    startQuickOfferCountdown: () => {
        // Đọc endDate từ data.js — nếu không có hoặc đã qua thì fallback về cuối ngày hôm nay
        const qoCfg = siteData.quickOfferCountdown;
        let targetTime;

        if (qoCfg && qoCfg.endDate) {
            const configured = new Date(qoCfg.endDate).getTime();
            const now = Date.now();
            if (configured > now) {
                targetTime = configured;
            }
        }

        // Fallback: cuối ngày hôm nay nếu không có endDate hoặc đã hết hạn
        if (!targetTime) {
            const midnight = new Date();
            midnight.setHours(23, 59, 59, 999);
            targetTime = midnight.getTime();
        }

        const update = () => {
            const now = Date.now();
            const distance = targetTime - now;

            const daysEl    = document.getElementById('qo-days');
            const hoursEl   = document.getElementById('qo-hours');
            const minutesEl = document.getElementById('qo-minutes');
            const secondsEl = document.getElementById('qo-seconds');

            if (distance <= 0) {
                // Đã hết hạn
                if (daysEl)    { daysEl.style.display = 'none'; }
                if (hoursEl)   hoursEl.textContent   = '00';
                if (minutesEl) minutesEl.textContent = '00';
                if (secondsEl) secondsEl.textContent = '00';
                return;
            }

            const totalHours = Math.floor(distance / (1000 * 60 * 60));
            const days    = Math.floor(totalHours / 24);
            const hours   = totalHours % 24;
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Hiện "ngày" nếu còn >= 1 ngày
            if (daysEl) {
                if (days >= 1) {
                    daysEl.style.display = '';
                    daysEl.textContent = `${String(days).padStart(2, '0')} ngày`;
                } else {
                    daysEl.style.display = 'none';
                }
            }

            if (hoursEl)   hoursEl.textContent   = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        };

        update();
        clearInterval(App._qoCountdownInterval);
        App._qoCountdownInterval = setInterval(update, 1000);
    },

    // ============================================
    // EVENT LISTENERS SETUP
    // ============================================
    // ============================================
    // SCROLL REVEAL (hiệu ứng hiện dần khi cuộn tới từng section)
    // ============================================
    initScrollReveal: () => {
        // Gán hướng chuyển động reveal cho tất cả các khu vực bên dưới Hero
        const applyRevealDirectionClasses = () => {
            // 1. Tiêu đề / Header các section -> Trôi nhẹ từ trên xuống
            document.querySelectorAll(`
                .herbal-story-header, .why-header, .value-header,
                .packaging-header, .gift-header, .statistics-header,
                .section-header, .egg-comparison-header, .order-section-header
            `).forEach(el => {
                if (!el.dataset.revealSet) {
                    el.classList.add('reveal-from-top');
                    el.dataset.revealSet = 'true';
                }
            });

            // 2. Cột bên trái / Hình ảnh bên trái -> Trôi mượt từ trái sang (Bán kính -70px)
            document.querySelectorAll(`
                .farm-story-left, .why-left, .value-left,
                .packaging-left, .farm-story-img, .gift-body, .comparison-left
            `).forEach(el => {
                if (!el.dataset.revealSet) {
                    el.classList.add('reveal-from-left');
                    el.dataset.revealSet = 'true';
                }
            });

            // 3. Cột bên phải / Khối thông tin bên phải -> Trôi mượt từ phải sang (Bán kính +70px)
            document.querySelectorAll(`
                .farm-story-right, .why-right, .value-right,
                .packaging-right, .farm-story-stats, .comparison-right
            `).forEach(el => {
                if (!el.dataset.revealSet) {
                    el.classList.add('reveal-from-right');
                    el.dataset.revealSet = 'true';
                }
            });

            // 4. Các điểm nhấn / Bảng so sánh -> Phóng to nhẹ (Zoom In 0.82 -> 1.0)
            document.querySelectorAll(`
                .comparison-table-wrapper, .special-program-card, .value-card, .order-section-card
            `).forEach(el => {
                if (!el.dataset.revealSet) {
                    el.classList.add('reveal-zoom-in');
                    el.dataset.revealSet = 'true';
                }
            });

            // 5. Thẻ danh sách (Cards) -> Hiện từ dưới lên + Hiệu ứng trễ nối tiếp (Staggered Delays)
            const listSelectors = [
                '.benefit-item', '.herb-card', '.product-card',
                '.stat-card', '.gift-card', '.certificate-card',
                '.feedback-card', '.faq-item', '.farm-process-step', '.value-item', '.faq-support-card'
            ];

            listSelectors.forEach(selector => {
                document.querySelectorAll(selector).forEach((el, index) => {
                    if (!el.dataset.revealSet) {
                        el.classList.add('reveal-from-bottom');
                        const delayClass = `reveal-delay-${(index % 5) + 1}`;
                        el.classList.add(delayClass);
                        el.dataset.revealSet = 'true';
                    }
                });
            });

            // Fallback cho toàn bộ các Section chính
            const sectionIds = [
                'benefits', 'herbal-story', 'statistics', 'why', 'packaging',
                'value-justification', 'certificates', 'special-program',
                'products', 'order-section', 'gift-carousel', 'customer-feedback-gallery',
                'faq', 'final-cta'
            ];
            sectionIds.forEach(id => {
                const el = document.getElementById(id);
                if (el && !el.dataset.revealSet) {
                    el.classList.add('reveal-from-bottom');
                    el.dataset.revealSet = 'true';
                }
            });
        };

        applyRevealDirectionClasses();

        // Danh sách các phần tử cần quan sát
        const getRevealElements = () => Array.from(document.querySelectorAll(`
            [class*="reveal-from-"], .reveal-zoom-in, .reveal-element, .reveal-section
        `));

        let revealElements = getRevealElements();
        if (!revealElements.length) return;

        // Hàm kiểm tra vị trí hiển thị liên tục (Failsafe scroll trigger)
        const checkVisible = () => {
            const viewportBottom = window.innerHeight * 0.92;
            revealElements.forEach(el => {
                if (el.classList.contains('is-visible')) return;
                const rect = el.getBoundingClientRect();
                if (rect.top < viewportBottom && rect.bottom > 0) {
                    el.classList.add('is-visible');
                }
            });
        };

        // 1. Dùng IntersectionObserver nếu trình duyệt hỗ trợ
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: '0px 0px -30px 0px'
            });

            revealElements.forEach(el => observer.observe(el));
        }

        // 2. Dual Trigger: Lắng nghe sự kiện scroll & resize để bảo đảm 100% phần tử xuất hiện mượt mà
        window.addEventListener('scroll', checkVisible, { passive: true });
        window.addEventListener('resize', checkVisible, { passive: true });

        // Trigger ngay lập tức + sau các mốc thời gian load
        checkVisible();
        setTimeout(checkVisible, 150);
        setTimeout(checkVisible, 600);
    },

    setupEventListeners: () => {
        // Close result modal when clicking outside
        const resultModal = document.getElementById('resultModal');
        if (resultModal) {
            resultModal.addEventListener('click', (e) => {
                if (e.target === resultModal) {
                    App.closeResultModal();
                }
            });
        }

        // Close searchable selects when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.searchable-select') && typeof closeAllSearchableSelects === 'function') {
                closeAllSearchableSelects();
            }
        });

        // Update total price when quantity changes
        const quantityInput = document.getElementById('quantity');
        if (quantityInput) {
            quantityInput.addEventListener('input', App.updateTotalPrice);
            quantityInput.addEventListener('change', App.updateTotalPrice);
            // Xoá lỗi số lượng khi user thay đổi giá trị
            quantityInput.addEventListener('input', () => {
                const fg = document.getElementById('fg-quantity');
                const err = document.getElementById('err-quantity');
                if (fg) fg.classList.remove('has-error', 'shake');
                if (err) { err.textContent = ''; err.classList.remove('visible'); }
            });
        }

        // Xoá lỗi Phường/Xã khi user chọn (ward không có onchange ở HTML)
        const wardEl = document.getElementById('ward');
        if (wardEl) {
            wardEl.addEventListener('change', () => {
                const fg = document.getElementById('fg-ward');
                const err = document.getElementById('err-ward');
                if (fg) fg.classList.remove('has-error', 'shake');
                if (err) { err.textContent = ''; err.classList.remove('visible'); }
            });
        }

        // GA4: form_start — chỉ bắn khi user thực sự nhập/chọn dữ liệu (tránh false-positive từ focus tự động của CTA)
        const orderForm = document.getElementById('orderForm');
        if (orderForm) {
            const onFormStart = (e) => {
                if (!e.isTrusted) return;
                App.trackGA4('form_start', { form_id: 'orderForm' });
                orderForm.removeEventListener('input', onFormStart);
                orderForm.removeEventListener('change', onFormStart);
            };
            orderForm.addEventListener('input', onFormStart);
            orderForm.addEventListener('change', onFormStart);
        }

        // Mobile menu toggle button listener
        const mobileMenuBtn = document.getElementById('mobileMenuBtn') || document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.onclick = (e) => App.toggleMenu(e);
            mobileMenuBtn.ontouchstart = (e) => App.toggleMenu(e);
        }

        // Close mobile menu when clicking outside header or nav-menu
        document.addEventListener('click', (e) => {
            if (Date.now() - App.lastMenuToggleTime < 350) return;
            if (!e.target.closest('header') && !e.target.closest('.nav-menu')) {
                const nav = document.querySelector('.nav-menu');
                if (nav && nav.classList.contains('mobile-active')) {
                    App.restoreNavToHeader();
                }
            }
        });

        // Mobile menu close on link click
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-menu a')) {
                App.restoreNavToHeader();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                App.closeOrderModal();
                App.closeResultModal();
                App.closePolicyModal();
            }
        });

        // Transparent header on scroll
        const siteHeader = document.querySelector('header');
        if (siteHeader) {
            const updateHeaderBg = () => {
                siteHeader.classList.toggle('scrolled', window.scrollY > 50);
            };
            window.addEventListener('scroll', updateHeaderBg);
            updateHeaderBg();
        }

        // Keep body padding in sync with header height and restore desktop nav on resize
        App.syncBodyPaddingWithHeader();
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                App.restoreNavToHeader();
            }
            App.syncBodyPaddingWithHeader();
        });

        // Scroll to top button visibility
        const scrollTopBtn = document.getElementById('scrollTop');
        if (scrollTopBtn) {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    scrollTopBtn.classList.add('show');
                } else {
                    scrollTopBtn.classList.remove('show');
                }
            });
        }

        // Scroll progress bar
        const scrollProgressBar = document.getElementById('scrollProgress');
        if (scrollProgressBar) {
            let ticking = false;
            const updateScrollProgress = () => {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
                scrollProgressBar.style.width = `${progress}%`;
                ticking = false;
            };
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    requestAnimationFrame(updateScrollProgress);
                    ticking = true;
                }
            });
            updateScrollProgress();
        }
    },

    // ============================================
    // FACEBOOK PIXEL SCROLL DEPTH TRACKING (25%, 50%, 75%, 100%)
    // ============================================
    initScrollDepthTracking: () => {
        const trackedDepths = { 25: false, 50: false, 75: false, 100: false };
        let ticking = false;

        const handleScroll = () => {
            if (ticking) return;
            ticking = true;

            requestAnimationFrame(() => {
                const scrollTop = window.scrollY || document.documentElement.scrollTop;
                const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

                if (scrollHeight <= 0) {
                    ticking = false;
                    return;
                }

                const percent = Math.min(100, Math.round((scrollTop / scrollHeight) * 100));

                [25, 50, 75, 100].forEach(depth => {
                    if (percent >= depth && !trackedDepths[depth]) {
                        trackedDepths[depth] = true;

                        if (typeof fbq === 'function') {
                            // Tự động bắn Custom Event cho Facebook Pixel
                            fbq('trackCustom', 'ScrollDepth', {
                                depth_percent: depth,
                                page_path: window.location.pathname
                            });

                            console.log(`📊 FB Pixel Tracked Scroll: ${depth}%`);
                        }

                        // Tự động bắn Event cho Google Analytics 4 (GA4)
                        if (typeof gtag === 'function') {
                            gtag('event', 'scroll_depth', {
                                'percent_scrolled': depth,
                                'page_location': window.location.href
                            });

                            console.log(`📊 GA4 Tracked Scroll: ${depth}%`);
                        }
                    }
                });

                ticking = false;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
    },

    // ============================================
    // MAIN INITIALIZATION
    // ============================================
    init: async () => {
        console.log('🚀 SADU Landing Page Initializing...');

        if (typeof Components !== 'undefined') {
            Components.init();
            console.log('✅ Components rendered');
        }

        App.setupEventListeners();
        App.initScrollReveal();
        App.startProductCountdown();
        App.startQuickOfferCountdown();
        App.initScrollDepthTracking();

        // Tự động nạp trước location.js khi cuộn gần tới #order-section
        const orderSection = document.getElementById('order-section');
        if (orderSection && 'IntersectionObserver' in window) {
            const locationObserver = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    App.ensureLocationsLoaded();
                    locationObserver.disconnect();
                }
            }, { rootMargin: '300px 0px' });
            locationObserver.observe(orderSection);
        } else {
            // Fallback: nếu browser không hỗ trợ observer thì pre-load sau 3 giây khi trang rảnh
            setTimeout(() => App.ensureLocationsLoaded(), 3000);
        }

        setTimeout(App.showCustomerAlert, 3000);

        console.log('🎉 SADU Landing Page ready!');
    }
};

// Export App to global window object so inline onclick handlers work across all browsers
window.App = App;

// Run application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
