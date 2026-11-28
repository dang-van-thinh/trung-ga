// js/data.js
/* ============================================
   SADU LANDING PAGE - DATA
   ============================================ */

const siteData = {

    // Shipping Config — chỉnh tại đây để thay đổi phí ship & ngưỡng miễn ship
    shipping: {
        freeShipThreshold: 358000, // Đơn từ mức này trở lên: miễn phí ship
        shippingFee: 30000          // Phí ship cho đơn dưới ngưỡng
    },

    // Event Popup Configuration
    eventPopup: {
        enabled: false, // Đổi thành false để tắt popup
        title: '🏖️ THÔNG BÁO',
        message: 'Kính chào Quý Khách hàng,<br><br>SADU sẽ có chuyến du lịch nghỉ mát từ <strong>ngày 24/05 đến 26/05/2026</strong>.<br><br>Trong thời gian này,các đơn hàng chưa được xử lý sẽ được bảo lưu và sẽ được ưu tiên xử lý ngay lập tức khi công ty làm việc trở lại vào ngày 27/05.<br><br>Chúng tôi xin lỗi vì sự bất tiện này và cảm ơn Quý khách đã thông cảm!<br><br><strong style="color: var(--primary);">Trân trọng,<br>Trứng Gà Thảo Dược SADU</strong>',
        closeText: 'Đã hiểu',
        image: '' // Có thể để trống nếu không dùng ảnh
    },

    // Navigation
    navigation: [
        { label: 'Sản Phẩm', href: '#products' },
        { label: 'Đánh Giá', href: '#customer-feedback-gallery' },
        { label: 'Hỏi Đáp', href: '#faq' },
        { label: 'Liên Hệ', href: '#footer' }
    ],

    // Hero Section
    hero: {
        label: 'Trứng Gà Thảo Dược Cao Cấp',
        title: 'Khi Mỗi Bữa Ăn Là Một Lựa Chọn Cho Sức Khỏe',
        description: 'SADU nuôi gà bằng 13 loại thảo dược tự nhiên — không kháng sinh, không chất kích thích, cholesterol thấp hơn 1/2 trứng thường. Từng quả trứng là cam kết bảo vệ sức khỏe gia đình bạn.',
        ctaText: '🛒 Đặt Mua Ngay',
        secondaryCtaText: '<i class="fa-solid fa-circle-info"></i> Tìm Hiểu Thêm',
        secondaryCtaHref: '#herbal-story',
        ctaNote: '',
        offerBadge: "Kiểm tra hàng trước khi thanh toán - Bảo hành vỡ 1 đổi 1",
        image: 'source/san-pham.webp',
        signatureImage: 'source/long-do.webp',
        signatureCaption: 'Lòng đỏ cam sậm<br>tự nhiên, không phẩm màu'
    },

    // Benefits Section
    benefits: [
        {
            icon: '🌿',
            title: 'Tiêu Chí 3 "KHÔNG"',
            description: '3 KHÔNG: Không kháng sinh · Không chất kích thích · Không cám công nghiệp — kiểm định độc lập'
        },
        {
            icon: '💛',
            title: 'Khác Biệt Nhìn Thấy Ngay',
            description: 'Lòng đỏ cam sậm, sánh đặc — màu tự nhiên từ 13 loại thảo dược, không phẩm màu'
        },
        {
            icon: '🛡️',
            title: 'Mua Không Lo Rủi Ro',
            description: 'Đổi mới hoặc hoàn tiền 100% nếu hàng vỡ trong vận chuyển — chụp ảnh, báo ngay'
        },
        {
            icon: '🚚',
            title: 'Đến Tận Cửa, Đúng Hẹn',
            description: 'Giao toàn quốc · Đóng gói chống sốc · Freeship combo từ 3 hộp'
        }
    ],

    // Herbal Story Section
    herbalStory: {
        label: 'Bí Quyết Tạo Nên Sự Khác Biệt',
        title: '13 Loại Thảo Dược — Dưỡng Từ Bên Trong',
        description: 'Không có con đường tắt nào để tạo ra trứng thực sự sạch. SADU phối trộn 13 loại thảo dược quý vào khẩu phần ăn hàng ngày của đàn gà — kết quả hiện ra ngay trên từng quả trứng bạn cầm trên tay.',
        herbs: [
            { name: 'Cà Gai Leo', benefit: 'Hỗ trợ gan, giải độc tự nhiên', image: "source/herbals/cagaileo.jpg", imageAlt: 'Nguyên liệu Cà Gai Leo' },
            { name: 'Xạ Đen', benefit: 'Tăng đề kháng, chống oxy hóa', image: "source/herbals/xa-den.jpg", imageAlt: 'Nguyên liệu Xạ Đen' },
            { name: 'Đinh Lăng', benefit: 'Bổ khí huyết, tăng sức sống', image: "source/herbals/dinh-lang.jpg", imageAlt: 'Nguyên liệu Đinh Lăng' },
            { name: 'Khôi Đốm', benefit: 'Kháng viêm, bảo vệ đường tiêu hóa', image: "source/herbals/khoi-dom.png", imageAlt: 'Nguyên liệu Khôi Đốm' },
            { name: 'Ngô Sơn La', benefit: 'Nguồn tinh bột sạch từ vùng cao', image: "source/herbals/ngo.jpg", imageAlt: 'Nguyên liệu Ngô Sơn La' },
            { name: 'Cám Gạo Tươi', benefit: 'Vitamin E tự nhiên, dưỡng lòng đỏ', image: "source/herbals/cam-gao.jpg", imageAlt: 'Nguyên liệu Cám Gạo Tươi' },
            { name: 'Khô Đậu Tương', benefit: 'Protein thực vật, không cholesterol xấu', image: "source/herbals/kho-dau-tuong.png", imageAlt: 'Nguyên liệu Khô Đậu Tương' },
            { name: '+ 6 Thảo Dược Khác', benefit: 'Bổ sung khoáng chất & premix tự nhiên', image: "source/thuc-an.webp", imageAlt: 'Nguyên liệu thảo dược khác' }
        ],
        gridBackground: ''  // [THAY] ảnh làm background cho herb grid
    },

    // Why Section
    why: {
        title: 'Tại sao bạn nên lựa chọn <span style="color: var(--primary) "> TRỨNG GÀ THẢO DƯỢC SADU ?</span>',
        subtitle: 'So sánh chi tiết giữa trứng SADU và trứng công nghiệp thông thường',
        farmStory: {
            title: 'Cam kết "3 KHÔNG" từ SADU',
            image: 'source/yolk.webp',
            uspList: [
                'KHÔNG KHÁNG SINH',
                'KHÔNG HORMONE TĂNG TRƯỞNG',
                'KHÔNG CÁM CÔNG NGHIỆP'
            ],
            description: 'Đàn gà được ăn thức ăn 100% từ thực vật (ngô sơn la, cám gạo tươi, khô đậu tương, khoáng, premix,...), thức ăn được phối trộn thêm 13 loại thảo dược tự nhiên (cà gai leo, xạ đen, đinh lăng, khôi đốm,...), uống nước sạch lọc qua hệ thống RO + khử khuẩn qua tia UV và được chăm sóc theo quy trình để cho ra những quả trứng an toàn nhất.'
        },
        // Bảng so sánh gộp (trước đây tách thành 2 section riêng: "comparison" + "egg-comparison")
        table: [
            { criteria: 'Đội Ngũ Chuyên Gia', sadu: true, regular: false },
            { criteria: 'Cám Công Nghiệp', sadu: false, regular: true },
            { criteria: 'Thức Ăn 100% Từ Thực Vật', sadu: true, regular: false },
            { criteria: 'Phối Trộn Thảo Dược', sadu: true, regular: false },
            { criteria: 'Không Kháng Sinh', sadu: true, regular: false },
            { criteria: 'Cholesterol xấu', sadu: 'Thấp', regular: 'Cao' },
            { criteria: 'Chế Độ Chăm Sóc Đặc Biệt', sadu: true, regular: false },
            { criteria: 'Chất Lượng Trứng', sadu: 'Sánh đặc, hạn chế mùi tanh', regular: 'Nhạt màu, dễ vỡ, có mùi tanh nồng' },
            { criteria: 'Thời Gian Bảo Quản', sadu: '15–20 ngày thường / 45 ngày trong tủ lạnh', regular: '7–10 ngày thường / 20–30 ngày trong tủ lạnh' }
        ],
        comparison: {
            image: 'source/long-do.webp',
            title: 'Sự khác biệt được nhìn thấy bằng mắt thường',
            description: 'Lòng đỏ trứng SADU luôn sánh màu, tươi ngon và đậm đà hơn so với trứng thường. Đây là kết quả của chế độ dinh dưỡng tự nhiên và chăm sóc đặc biệt từ trang trại.'
        },
        safety: {
            image: 'source/me-bau-3.webp',
            title: 'An Toàn Cho Cả Gia Đình',
            description: 'Chất lượng và độ an toàn của thực phẩm cho gia đình là ưu tiên hàng đầu. Trứng thường chứa tồn dư kháng sinh từ thức ăn công nghiệp, gây lo lắng cho sức khỏe gia đình, đặc biệt là bé nhỏ và người lớn tuổi.'
        }
    },

    // Gift Section
    giftSection: {
        label: 'Quà Tặng Sức Khỏe',
        title: 'Trứng SADU — Món Quà Ý Nghĩa',
        subtitle: 'Không cần đắt tiền để thể hiện sự quan tâm. Một hộp trứng thảo dược chất lượng cao là món quà thiết thực, tốt cho sức khỏe — được lòng người nhận hơn bất kỳ lời chúc nào.',
        occasions: [
            {
                icon: '🤰',
                title: 'Tặng Mẹ Bầu',
                desc: 'Bổ sung dinh dưỡng an toàn, không kháng sinh — món quà thiết thực nhất cho thai kỳ khỏe mạnh'
            },
            {
                icon: '👴',
                title: 'Biếu Ông Bà Cha Mẹ',
                desc: 'Cholesterol thấp, thảo dược tự nhiên — phù hợp người lớn tuổi cần kiểm soát tim mạch'
            },
            {
                icon: '🏠',
                title: 'Tặng Gia Đình, Bạn Bè',
                desc: 'Thực phẩm sạch là quà tặng mà ai cũng cần — ý nghĩa hơn hoa quả, thiết thực hơn bánh kẹo'
            },
            {
                icon: '🎂',
                title: 'Dịp Lễ, Tết, Sinh Nhật',
                desc: 'Combo 3–6 hộp đóng gói đẹp, giao tận nơi — phù hợp làm quà biếu mọi dịp trong năm'
            }
        ],
        packaging: {
            title: 'Đóng Gói Cẩn Thận, Trao Tay Trọn Vẹn',
            points: [
                'Hộp carton chắc chắn, chống va đập khi vận chuyển',
                'Tem SADU dán trên từng quả — nhận diện hàng chính hãng',
                'Giao tận địa chỉ người nhận theo yêu cầu',
                'Túi giấy lịch sự, sang trọng — phù hợp làm quà biếu',
                "LƯU Ý: Quý khách vui lòng ghi chú cho đơn hàng nếu muốn đặt trứng làm quà tặng, giá hỗ trợ túi quà là 12.000đ/túi"
            ]
        },
        images: [
            { src: 'source/qua-5.webp', alt: 'Quà tặng SADU' },
            { src: 'source/qua-1.webp', alt: 'Hộp trứng SADU' },
            { src: 'source/qua-2.webp', alt: 'Quà cho mẹ bầu' },
            { src: 'source/qua-7.webp', alt: 'Quà gia đình' },
            { src: 'source/qua-3.webp', alt: 'Lòng đỏ trứng SADU' }
        ],
        ctaText: '🎁 ĐẶT LÀM QUÀ NGAY'
    },

    // Certificates Carousel
    certificates: {
        title: 'Sự An Toàn Được Chứng Nhận',
        images: [
            { src: 'source/t1.webp', alt: 'Chứng nhận' },
            { src: 'source/t2.webp', alt: 'Khay trứng' },
            { src: 'source/t3.webp', alt: 'Mẹ bầu' },
            { src: 'source/t4.webp', alt: 'Mẹ và bé' },
            { src: 'source/t5.webp', alt: 'Lòng đỏ trứng' }
        ]
    },

    // Products
    products: [
        {
            id: "special-offer",
            name: "COMBO CHÀO THÁNG 12",
            originalPrice: 478000,
            priceValue: 358500,
            priceDisplay: "358.500đ",
            specs: [
                "✓ MUA 3 TẶNG 1",
                // "✓ Miễn phí ship toàn quốc",
                "✓ 4 hộp x 12 quả (~7.100đ/quả)",
                "✓ Tặng kèm 1 Túi Bột Ớt SADU (50g)",
                "✓ Bảo hành 1 đổi 1 (lỗi do vận chuyển)"
            ],
            highlightSpec: true,
            image: "source/khuyen-mai.png",
            featured: true // ⭐ Set true để làm sản phẩm nổi bật
        },

        {
            id: "6-hop",
            name: "COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)",
            originalPrice: 956000,
            priceValue: 717000,
            priceDisplay: "717.000đ",
            specs: [
                "✓ 8 hộp x 12 quả (~ 7.500đ/quả)",
                "✓ Tặng 1 hộp trà (100g)",
                "✓ Miễn phí ship toàn quốc",
                "✓ Bảo hành 1 đổi 1 (lỗi do vận chuyển)"
            ],
            highlightSpec: true,
            image: "source/combo-6hop.webp",
            featured: false
        },
        // {
        //     id: "3-hop",
        //     name: "COMBO 3 HỘP TẶNG 1 HỘP",
        //     originalPrice: 478000,
        //     priceValue: 358500,
        //     priceDisplay: "358.500đ",
        //     specs: [
        //         "✓ 4 hộp x 12 quả (~ 7.500đ/quả)",
        //         "✓ Miễn phí ship toàn quốc",
        //         "✓ Bảo hành 1 đổi 1 (lỗi do vận chuyển)"
        //     ],
        //     highlightSpec: true,
        //     image: "source/combo-3hop.webp",
        //     featured: true // ⭐ Set true để làm sản phẩm nổi bật
        // },
        // {
        //     id: "1-hop",
        //     name: "1 HỘP TRỨNG GÀ THẢO DƯỢC SADU",
        //     originalPrice: 0,
        //     priceValue: 119500,
        //     priceDisplay: "119.500đ",
        //     specs: [
        //         "✓ 1 hộp 12 quả",
        //         "✓ Phụ thu 30.000đ tiền ship",
        //         "✓ Bảo hành 1 đổi 1 (lỗi do vận chuyển)"
        //     ],
        //     highlightSpec: true,
        //     image: "source/1-hop.webp",
        //     featured: false // ⭐ Set true để làm sản phẩm nổi bật
        // },


        // {
        //     id: "trung-so",
        //     name: "COMBO 5 HỘP TẶNG 2 (TRỨNG SO)",
        //     originalPrice: 836500,
        //     priceValue: 597500,
        //     priceDisplay: "597.500đ",
        //     specs: [
        //         "✓ 7 hộp x 12 quả",
        //         "✓ Miễn phí ship toàn quốc",
        //         "✓ Bảo hành 1 đổi 1 (lỗi do vận chuyển)",
        //         "Chỉ áp dụng cho sản phẩm trứng so (trứng nhỏ)"
        //     ],
        //     highlightSpec: true,
        //     image: "source/qua-1.webp",
        //     featured: false
        // },

    ],

    // Testimonials
    testimonials: [
        {
            name: 'Chị Hương',
            role: 'Mẹ bầu tháng 7 — Hà Nội',
            avatar: 'source/avatar-1.jpg',
            content: 'Ban đầu mình cũng phân vân vì giá cao hơn trứng thường. Nhưng nhìn lòng đỏ cam sậm, sánh đặc thế này là biết ngay khác biệt rồi. Bác sĩ cũng nói cholesterol trong máu mình ổn định dù ăn trứng mỗi ngày. Xứng đáng từng đồng!'
        },
        {
            name: 'Chị Linh',
            role: 'Mẹ bỉm sữa — Con 3 tháng',
            avatar: 'source/avatar-2.jpg',
            content: 'Sau sinh mình ăn rất nhiều trứng để có sữa. Chọn SADU vì không dám đánh cược sức khỏe của con bằng trứng không rõ nguồn gốc. Sữa nhiều hơn hẳn, con tăng cân đều. Đắt hơn một chút nhưng ngủ ngon hơn nhiều!'
        },
        {
            name: 'Anh Long',
            role: 'Kỹ sư — Khách hàng 8 tháng',
            avatar: 'source/avatar-4.jpg',
            content: 'Mình là người kỹ tính về thực phẩm, đọc kỹ thành phần trước khi mua. SADU là lần đầu tiên mình thấy một thương hiệu trứng dám liệt kê đầy đủ 13 loại thảo dược và con số cholesterol cụ thể. Không cần quảng cáo nhiều — sự minh bạch đó đã đủ thuyết phục tôi rồi.'
        },
        {
            name: 'Chị Bích',
            role: 'Ăn chay — TP. HCM',
            avatar: 'source/avatar-5.jpg',
            content: 'Gia đình mình ăn chay 10 ngày mỗi tháng. Tìm mãi mới thấy trứng nuôi hoàn toàn bằng thực vật và thảo dược như SADU. Cả nhà an tâm, không lo tồn dư thuốc. Đây là loại trứng duy nhất mình tin dùng.'
        },
        {
            name: 'Chị Minh',
            role: 'Mẹ trẻ — Con 2 tuổi',
            avatar: 'source/avatar-3.jpg',
            content: 'Hai năm dùng SADU, chưa một lần phải lo về chất lượng. Con mình ăn trứng mỗi ngày, khỏe mạnh và phát triển tốt. Với mình, trả thêm vài nghìn mỗi quả để không phải lo — đó là khoản đầu tư xứng đáng nhất cho con.'
        }
    ],

    // Customer Feedback Images (Masonry Gallery)
    feedbackImages: [
        { src: 'source/fb1.webp', alt: 'Khách hàng hài lòng 1' },
        { src: 'source/fb2.webp', alt: 'Khách hàng hài lòng 2' },
        { src: 'source/fb3.webp', alt: 'Khách hàng hài lòng 3' },
        { src: 'source/fb4.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb5.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb7.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb9.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb10.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb11.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb13.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb14.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb15.webp', alt: 'Khách hàng hài lòng 4' },
        { src: 'source/fb16.webp', alt: 'Khách hàng hài lòng 4' },
    ],

    // FAQ
    faqs: [
        {
            question: 'Trứng Sadu có an toàn cho mẹ bầu không?',
            answer: 'Có, trứng SADU 100% an toàn cho mẹ bầu. Sản phẩm được nuôi bằng thảo dược tự nhiên, không tồn dư kháng sinh, và có cholesterol thấp.'
        },
        {
            question: 'Giao hàng mất bao lâu?',
            answer: '- Đối với các đơn nội thành TP Hà Nội: thời gian giao hàng từ 1–2 ngày kể từ khi xác nhận đơn.<br>- Đối với các tỉnh thành khác: thời gian giao hàng từ 3–5 ngày tùy thuộc vào khu vực.'
        },
        {
            question: 'Trứng để được bao nhiêu ngày và bảo quản như thế nào?',
            answer: 'Bạn có thể bảo quản trứng theo hai cách sau: <br>- Ở nhiệt độ thường: trứng để được từ 15 - 20 ngày. <br> - Trong ngăn mát tủ lạnh: trứng để được tới 45 ngày ạ. <br>Lưu ý: Nên bảo quản trong ngăn mát tủ lạnh.'
        },
        {
            question: 'Có chính sách đổi trả không?',
            answer: 'Có, SADU có chính sách 1 đổi 1 hoặc hoàn tiền cho các trường hợp trứng bị vỡ trong quá trình vận chuyển. Nếu trứng không tươi hoặc bị vỡ, vui lòng liên hệ với chúng tôi qua hotline hoặc fanpage để được hỗ trợ.<br><span style="color: red;">(Lưu ý: Cần quay hoặc chụp lại hình ảnh khi mở hộp)</span>'
        },
        {
            question: 'Cholesterol trong trứng SADU thấp bao nhiêu?',
            answer: 'Trứng Sadu có cholesterol thấp hơn 1/2 so với trứng thường. Điều này rất phù hợp cho mẹ bầu, mẹ bỉm sữa và những người cần kiểm soát cholesterol.'
        },
        {
            question: 'Làm thế nào để biết đây là hàng chính hãng của SADU?',
            answer: 'Để nhận biết sản phẩm chính hãng của SADU, bạn có thể dựa vào các đặc điểm sau: <br>- Trên mỗi quả trứng đều có tem SADU. <br>- Vỏ thùng có in đầy đủ thông tin địa chỉ trang trại, mã vạch để truy xuất nguồn gốc. <br>- Đặc biệt, số hotline chính thức 19008952 của công ty sẽ được in trên bao bì sản phẩm.'
        },
        {
            question: 'Có hỗ trợ khách hàng 24/7 không?',
            answer: 'Có, chúng tôi có đội hỗ trợ khách hàng 24/7. Bạn có thể liên hệ qua Hotline: 1900 8952, Email: nongnghiepcncthanglong@gmail.com hoặc nhắn tin qua fanpage Trứng Gà Thảo Dươc SADU.'
        }
    ],

    // FAQ Support Cards (Thay thế nút Messenger)
    faqSupport: {
        title: 'HỖ TRỢ BẠN',
        subtitle: 'Cần tư vấn hay có thắc mắc? Đội ngũ SADU luôn ở đây vì bạn.',
        cards: [
            {
                icon: '<i class="fa-solid fa-phone"></i>',
                label: 'HOTLINE',
                value: '1900 8952',
                href: 'tel:19008952',
                note: '8:00 – 17:30 mỗi ngày'
            },
            {
                icon: '<i class="fa-solid fa-comments"></i>',
                label: 'FACEBOOK',
                value: 'Trứng Gà Thảo Dược SADU',
                href: 'https://www.facebook.com/trunggasach.sadu/',
                note: 'Phản hồi trong vòng 30 phút'
            },
            {
                icon: '<i class="fa-solid fa-envelope"></i>',
                label: 'EMAIL',
                value: 'nongnghiepcncthanglong@gmail.com',
                href: 'mailto:nongnghiepcncthanglong@gmail.com',
                note: 'Phản hồi trong 24 giờ'
            }
        ]
    },

    // Contact Info
    contact: {
        phone: '1900 8952',
        email: 'nongnghiepcncthanglong@gmail.com',
        address: 'HTX NÔNG NGHIỆP CÔNG NGHỆ CAO KIÊN CÀ - Thôn Ứng Hòa - Xã Quảng Bị - TP.Hà Nội.',
        facebook: 'https://www.facebook.com/trunggasach.sadu/',
        messenger: 'https://m.me/346886209053680',  // [THAY] nếu link Messenger khác
        mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d578.1946638146984!2d105.7084532920405!3d20.887101247562136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDUzJzEzLjkiTiAxMDXCsDQyJzI5LjkiRQ!5e1!3m2!1svi!2s!4v1781854042056!5m2!1svi!2s', // [THAY] Dán src từ Google Maps > Chia sẻ > Nhúng bản đồ vào đây
        socialLinks: [
            { name: 'Facebook', url: 'https://www.facebook.com/trunggasach.sadu/', icon: 'f' },
            // { name: 'Instagram', url: '#', icon: '📷' },
            // { name: 'Zalo', url: '#', icon: 'Z' }
        ]
    },

    // Customers for Alert Notification
    customers: [
        // === COMBO CHÀO THÁNG 12 (ƯU ĐÃI MỚI NHẤT) ===
        { name: 'Nguyễn Mai Anh', location: 'Hà Nội', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Trần Tuấn Kiệt', location: 'TP. Hồ Chí Minh', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Hoàng Phương Thảo', location: 'Đà Nẵng', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Vũ Minh Trí', location: 'Hải Phòng', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Lê Bích Ngọc', location: 'Hà Nội', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Đặng Thanh Hương', location: 'Bắc Ninh', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Phạm Trọng Hiếu', location: 'Quảng Ninh', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Bùi Thu Trang', location: 'TP. Hồ Chí Minh', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Đỗ Hoàng Yến', location: 'Cần Thơ', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Ngô Quốc Bảo', location: 'Bình Dương', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Trịnh Thùy Dung', location: 'Nghệ An', product: 'COMBO CHÀO THÁNG 12' },
        { name: 'Lương Đình Khang', location: 'Hà Nội', product: 'COMBO CHÀO THÁNG 12' },
        // === COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ ===
        { name: 'Nguyễn Thị Hương', location: 'Hà Nội', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Trần Mỹ Linh', location: 'TP. Hồ Chí Minh', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Phạm Thanh Thảo', location: 'Hải Phòng', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Lê Thu Hoài', location: 'Hà Nội', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Trần Văn Đức', location: 'TP. Hồ Chí Minh', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Lâm Sung', location: 'Đà Nẵng', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Hoàng Thị Thúy', location: 'Nam Định', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Cao Thị Minh', location: 'TP. Hồ Chí Minh', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },
        { name: 'Tống Công Dũng', location: 'Bình Dương', product: 'COMBO 6 HỘP TẶNG 2 HỘP - TẶNG 1 HỘP TRÀ (100G)' },

        // === COMBO 3 HỘP TẶNG 1 HỘP ===
        { name: 'Lê Hoàng Nam', location: 'Đà Nẵng', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Vũ Quỳnh Anh', location: 'Cần Thơ', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Nguyễn Bảo Châu', location: 'Hà Nội', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Đặng Thùy Linh', location: 'Bắc Ninh', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Hoàng Minh Tuấn', location: 'Hải Phòng', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Phan Ngọc Hà', location: 'Nghệ An', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Trần Ngọc Bảo', location: 'TP. Hồ Chí Minh', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Nguyễn Thị Mai', location: 'Thanh Hóa', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Bùi Phương Linh', location: 'Hà Nội', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Trương Tú Uyên', location: 'TP. Hồ Chí Minh', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Đinh Thị Hà', location: 'Hưng Yên', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Lâm Khánh Vy', location: 'Đà Nẵng', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Phạm Thanh Dung', location: 'Phú Thọ', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Ngô Như Quỳnh', location: 'Quảng Ninh', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Minh Châu Nguyễn', location: 'Hải Phòng', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Nguyễn Văn An', location: 'Hà Nội', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Phạm Thị Linh', location: 'Đà Nẵng', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Lê Thị Hoa', location: 'Cần Thơ', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Đỗ Văn Hùng', location: 'Bắc Ninh', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Bùi Văn Long', location: 'Nghệ An', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Trương Thị Mai', location: 'Thanh Hóa', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Nguyễn Hải Long', location: 'Vĩnh Phúc', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Phan Hải Uyên', location: 'Hà Nội', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },
        { name: 'Liên Nguyễn', location: 'Hưng Yên', product: 'COMBO 3 HỘP TẶNG 1 HỘP' },

        // === 1 HỘP TRỨNG GÀ THẢO DƯỢC SADU ===
        { name: 'Đỗ Lan Anh', location: 'Hải Dương', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Vũ Thị Xuân', location: 'Hà Nội', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Gia Quyên', location: 'TP. Hồ Chí Minh', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Lê Thị Tiếm', location: 'Phú Thọ', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Vũ Quốc Huy', location: 'Cần Thơ', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Nguyễn Quỳnh Nga', location: 'Hà Nội', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Lê Thị Kim Oanh', location: 'Bình Dương', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
        { name: 'Dương Thị Hồng', location: 'Vĩnh Phúc', product: '1 HỘP TRỨNG GÀ THẢO DƯỢC SADU' },
    ],

    // Countdown Timer cho Quick Offer
    quickOfferCountdown: {
        enabled: true,
        label: '⏱️ Ưu đãi kết thúc sau:',
        endDate: '2026-09-25T23:59:59' // Ngày kết thúc chương trình 25/9
    },

    // ============================================================
    // CHƯƠNG TRÌNH KHUYẾN MÃI HÀNG THÁNG
    // Mỗi tháng chỉ cần thay các trường được đánh dấu [THAY]
    // Đặt enabled: false để ẩn section này đi
    // ============================================================
    specialProgram: {
        enabled: false,                          // [THAY] true = hiện, false = ẩn section

        // --- Nhận diện chương trình ---
        tag: 'Khuyến Mãi Tháng 9/2026',        // [THAY] nhãn nhỏ phía trên
        title: 'Mừng Tết Độc Lập 2/9',          // [THAY] tiêu đề chính
        subtitle: 'Ưu Đãi Đặc Biệt',       // [THAY] tiêu đề phụ
        description: 'Nhân dịp kỷ niệm 10 năm thành lập, SADU dành tặng chương trình ưu đãi đặc biệt chưa từng có! Chỉ áp dụng đến <strong>hết ngày 07/06/2026</strong>.', // [THAY]

        // --- Hình ảnh ---
        image: 'source/banner-special.webp',     // [THAY] ảnh minh họa chương trình
        imageAlt: 'Chương trình đặc biệt SADU', // [THAY]
        highlightText: 'CHỈ 100 SUẤT ĐẦU TIÊN',// [THAY] text nổi bật trên ảnh (bỏ trống nếu không cần)

        // --- Quyền lợi (tối đa 4 mục) ---
        features: [
            {
                icon: '🎁',
                title: 'Quà Tặng Đặc Biệt',
                description: 'Tặng 1 túi đậu xanh (150g)'         // [THAY]
            },
            {
                icon: '🚚',
                title: 'Miễn Phí Vận Chuyển',
                description: 'Freeship toàn quốc'
            },
            {
                icon: '🛡️',
                title: 'Bảo Hành Đặc Biệt',
                description: '1 đổi 1 hoặc hoàn tiền nếu có lỗi do vận chuyển'
            },
            {
                icon: '⭐',
                title: 'Giá Ưu Đãi',
                description: 'Giảm đến 25% so với giá thông thường' // [THAY]
            }
        ],

        ctaText: '🛒 ĐẶT HÀNG NGAY',           // [THAY] nếu muốn

        // --- Đếm ngược ---
        countdown: {
            title: '⏰ Kết thúc sau:',
            enabled: true,                      // [THAY] true = hiện đếm ngược
            endDate: '2026-06-07T23:59:59'      // [THAY] ngày kết thúc chương trình
        }
    },

    // Packaging & Shipping Section
    packaging: {
        label: 'Đóng Gói & Vận Chuyển',
        title: 'Trứng Đến Tay Bạn — Nguyên Vẹn Từng Quả',
        subtitle: 'Dù bạn ở Hà Nội hay bất kỳ tỉnh thành nào, SADU đều có quy trình đóng gói riêng để đảm bảo từng quả trứng đến tay bạn hoàn toàn nguyên vẹn.',
        methods: [
            {
                tag: 'Nội Thành Hà Nội',
                icon: '🛵',
                title: 'Shipper SADU Giao Trực Tiếp',
                description: 'Đơn hàng trong nội thành Hà Nội được chính shipper của SADU đảm nhận — không qua trung gian, không lo va đập ngoài tầm kiểm soát.',
                points: [
                    'Shipper nội bộ SADU, được đào tạo xử lý hàng dễ vỡ',
                    'Giao trong 1–2 ngày kể từ khi xác nhận đơn ()',
                    'Liên hệ trực tiếp ngay khi có vấn đề phát sinh'
                ],
                image: 'source/ship-ha-noi.webp',
                imageAlt: 'Giao hàng nội thành — shipper SADU'
            },
            {
                tag: 'Ngoại Thành & Các Tỉnh',
                icon: '📦',
                title: 'Thùng Trấu Chống Sốc Có Vách Ngăn',
                description: 'Đơn đi tỉnh được đóng trong thùng trấu chuyên dụng có vách ngăn từng quả — trấu hút ẩm tự nhiên, vách ngăn chống va chạm suốt hành trình dài.',
                points: [
                    'Thùng trấu tự nhiên — hút ẩm, giữ nhiệt ổn định',
                    'Vách ngăn riêng từng quả, không va chạm nhau',
                    'Kiểm tra kỹ lưỡng trước khi bàn giao đơn vị vận chuyển'
                ],
                image: 'source/ship-tinh.webp',
                imageAlt: 'Đóng gói thùng trấu chống sốc — đơn tỉnh SADU'
            }
        ],
        guarantee: {
            icon: '🛡️',
            title: 'Cam Kết Bảo Hành Vận Chuyển',
            description: 'Nếu trứng bị vỡ trong quá trình vận chuyển — SADU đổi mới hoặc hoàn tiền 100%, không hỏi thêm.',
            note: 'Chỉ cần quay hoặc chụp lại video/ảnh khi mở hộp là đủ điều kiện.'
        },
        ctaText: '🛒 ĐẶT HÀNG NGAY'
    },

    // Farm Story (merged into Herbal Story section as its second chapter)
    farmStory: {
        title: 'Nơi Mỗi Quả Trứng Được Tạo Ra Với Tất Cả Sự Tận Tâm',
        stats: [
            {
                icon: '🐓',
                number: '20.000',
                unit: 'con gà',
                label: 'Đàn Gà Hiện Tại'
            },
            {
                icon: '🥚',
                number: '~ 17.000',
                unit: 'quả/ngày',
                label: 'Trứng Xuất Mỗi Ngày'
            }
        ],
        process: {
            title: 'Quy Trình Nuôi Dưỡng Chuẩn',
            steps: [
                {
                    icon: '🏠',
                    title: 'Chuồng Trại Kiểm Soát',
                    description: 'Gà được nuôi nhốt chuồng trong môi trường kiểm soát chặt chẽ — đảm bảo vệ sinh và loại trừ các yếu tố dịch bệnh từ bên ngoài.'
                },
                {
                    icon: '💧',
                    title: 'Nước Lọc RO + Khử Khuẩn UV',
                    description: 'Nguồn nước uống được xử lý qua hệ thống lọc RO tiêu chuẩn và khử khuẩn bằng tia UV.'
                },
                {
                    icon: '🌿',
                    title: 'Thảo Dược Tự Phối Trộn',
                    description: 'Toàn bộ nguyên liệu 13 loại thảo dược được lấy từ chính vùng trồng đạt chuẩn VietGAP của SADU — kiểm soát chất lượng từ gốc đến bàn ăn.'
                },
                {
                    icon: '✅',
                    title: 'Kiểm Tra Mỗi Ngày',
                    description: 'Mỗi lô trứng đều được kiểm tra chất lượng trực tiếp trước khi đóng gói và đảm bảo trứng được xuất đi đều là trứng mới trong ngày.'
                }
            ]
        },
        image: 'source/chuong-trai.webp',
        imageAlt: 'Trang trại SADU — ảnh thực tế',
        ctaText: '🛒 ĐẶT HÀNG NGAY'
    },

    // Final CTA Section
    finalCta: {
        title: 'Bắt Đầu Hành Trình Ăn Sạch Hôm Nay',
        subtitle: 'Hàng nghìn gia đình đã tin dùng — Đến lượt bạn trải nghiệm sự khác biệt',
        highlights: [
            { icon: '🌿', text: '100% thảo dược tự nhiên, 0% kháng sinh' },
            { icon: '🥚', text: 'Cholesterol thấp hơn 1/2 so với trứng thường' },
            { icon: '🚚', text: 'Freeship toàn quốc cho combo từ 3 hộp' },
            { icon: '🛡️', text: 'Bảo hành 1 đổi 1 nếu lỗi vận chuyển' }
        ],
        ctaText: '🛒 ĐẶT HÀNG NGAY',
        ctaSubtext: 'Giao hàng toàn quốc • Thanh toán khi nhận hàng'
    },

    // Policies Content — P1-3
    policies: {
        privacy: {
            title: 'Chính Sách Bảo Mật Thông Tin',
            content: `
                <p>SADU cam kết bảo vệ tuyệt đối thông tin cá nhân của Quý khách hàng khi đặt mua sản phẩm trên website.</p>
                <h4>1. Mục đích thu thập thông tin</h4>
                <p>Thông tin cá nhân (Họ tên, Số điện thoại, Địa chỉ giao hàng) chỉ được sử dụng cho các mục đích:</p>
                <ul>
                    <li>Xử lý và hoàn tất đơn hàng giao đến tận tay Quý khách.</li>
                    <li>Nhân viên tư vấn gọi điện xác nhận đơn và tư vấn sản phẩm.</li>
                    <li>Giải quyết khiếu nại, sự cố vỡ hỏng trong quá trình vận chuyển (nếu có).</li>
                </ul>
                <h4>2. Phạm vi sử dụng thông tin</h4>
                <p>SADU chỉ sử dụng thông tin trong nội bộ doanh nghiệp và cung cấp cho đối tác vận chuyển để hoàn thành việc giao hàng. Chúng tôi <strong>tuyệt đối không kinh doanh, chia sẻ hay bán thông tin</strong> cho bất kỳ bên thứ ba nào khác.</p>
            
            `
        },
        terms: {
            title: 'Điều Khoản Sử Dụng',
            content: `
                <p>Khi truy cập và đặt mua sản phẩm Trứng Gà Thảo Dược SADU, Quý khách đồng ý tuân thủ các điều khoản sau:</p>
                <h4>1. Quy trình đặt hàng & Xác nhận</h4>
                <p>Sau khi Quý khách điền form đặt hàng thành công, đơn hàng của quý khách sẽ được ưu tiên để xử lý trước</p>
                <h4>2. Phương thức thanh toán</h4>
                <p>SADU áp dụng hình thức <strong>Thanh toán khi nhận hàng (COD)</strong> toàn quốc. Quý khách kiểm tra hàng trước khi thanh toán cho nhân viên giao hàng.</p>
                <h4>3. Quyền hạn & Trách nhiệm</h4>
                <p>SADU cam kết cung cấp đúng chủng loại, số lượng và chất lượng trứng tươi mới nhất. Quý khách có trách nhiệm cung cấp chính xác Số điện thoại và Địa chỉ giao hàng để việc nhận hàng diễn ra thuận lợi.</p>
            `
        },
        returns: {
            title: 'Chính Sách Đổi Trả & Bảo Hành Vận Chuyển',
            content: `
                <p>SADU áp dụng chính sách <strong>bảo hành 1 đổi 1 hoặc hoàn tiền 100%</strong> đối với các sự cố vỡ hỏng do vận chuyển.</p>
                <h4>1. Điều kiện bảo hành</h4>
                <ul>
                    <li>Trứng bị vỡ, nứt hoặc hỏng trong quá trình vận chuyển.</li>
                    <li>Sản phẩm giao không đúng chủng loại, số lượng so với đơn đặt hàng.</li>
                </ul>
                <h4>2. Quy trình xử lý đổi trả</h4>
                <ol>
                    <li>Quý khách vui lòng <strong>quay video hoặc chụp ảnh</strong> thực tế sản phẩm bị hỏng ngay khi mở hộp.</li>
                    <li>Gửi hình ảnh/video qua Hotline/Zalo: <strong>1900 8952</strong> hoặc Fanpage <strong>Trứng Gà Thảo Dược SADU</strong>.</li>
                    <li>Đội ngũ CSKH sẽ kiểm tra và lập tức chọn phương án giải quyết tốt nhất (Hoàn tiền hoặc gửi bù trứng cho những đơn hàng sau).</li>
                </ol>
            `
        },
        shipping: {
            title: 'Chính Sách Giao Hàng & Đóng Gói',
            content: `
                <p>SADU áp dụng quy trình đóng gói và vận chuyển chuyên dụng để đảm bảo từng quả trứng đến tay khách hàng nguyên vẹn.</p>
                <h4>1. Thời gian giao hàng (Nếu không nợ đơn)</h4>
                <ul>
                    <li><strong>Nội thành Hà Nội:</strong> 1–2 ngày làm việc kể từ khi xác nhận đơn. Do shipper nội bộ SADU giao trực tiếp.</li>
                    <li><strong>Các tỉnh thành khác:</strong> 3–5 ngày làm việc tùy khu vực địa lý. Đóng thùng trấu chống sốc có vách ngăn.</li>
                </ul>
                <h4>2. Phí giao hàng & Miễn phí ship</h4>
                <ul>
                    <li><strong>Miễn phí ship toàn quốc:</strong> Cho các đơn hàng Combo từ 3 hộp trở lên (hoặc tổng giá trị đơn từ 358.000đ).</li>
                    <li><strong>Phí ship cố định:</strong> 30.000đ cho đơn mua lẻ 1 hộp.</li>
                </ul>
                <h4>3. Đồng kiểm khi nhận hàng</h4>
                <p>Khách hàng được quyền mở thùng kiểm tra số lượng và tình trạng sản phẩm trước khi thanh toán tiền cho nhân viên giao hàng.</p>
            `
        }
    }
};

