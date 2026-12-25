/* ALQAB MOBILE — Shared Store & Admin Configuration
   Change ADMIN_EMAIL, ADMIN_PASSWORD, SHOP_WHATSAPP, and payment numbers here.
   Both index.html and admin.html share localStorage keys automatically! */

window.ALQAB_CONFIG = {
    SHOP_NAME: 'ALQAB MOBILE',
    SHOP_TAGLINE: 'Online Customer Store',
    ADMIN_EMAIL: 'admin@alqabmobile.com', // Apni email yahan change kar sakte hain
    ADMIN_PASSWORD: 'admin123',            // Default password (admin panel se login karke change kar sakte hain)
    SHOP_WHATSAPP: '923001234567',         // Apna WhatsApp number (92 ke sath, bina +)
    JAZZCASH_NUMBER: '0300-1234567',
    EASYPAISA_NUMBER: '0300-1234567',
    BANK_DETAILS: 'Account Title: ALQAB MOBILE | Bank: UBL Digital | IBAN: PK00UNIL0000000000000000',
    DELIVERY_TEXT: '7 to 10 days'
};

window.ALQAB_DEFAULT_PRODUCTS = [
    {
        id: 1, name: 'iPhone X (PTA Approved)', cat: 'Phones', price: 78000, stock: 5, icon: '📱',
        badge: 'PTA Approved',
        desc: '64GB storage, Face ID working smoothly, tested battery health 90%+.',
        specs: 'Model: iPhone X | Storage: 64GB | Status: PTA Approved | Condition: Clean & Tested',
        photos: [
            { emoji: '📱', title: 'Front Display View', note: 'Super Retina OLED screen, responsive touch & Face ID' },
            { emoji: '✨', title: 'Rear Glass & Dual Camera', note: '12MP dual cameras with clean glass finish' },
            { emoji: '🔋', title: 'Battery & Port Check', note: '90%+ battery health & lightning port verified' }
        ],
        reviews: [
            { user: 'Usman Tariq', rating: 5, comment: 'PTA approved and Face ID works fast. Packaging was very safe.' },
            { user: 'Hamza Khan', rating: 5, comment: 'Clean unit, delivered on time and matches description.' }
        ]
    },
    {
        id: 2, name: 'Ultra Smart Watch', cat: 'Watches', price: 4500, stock: 12, icon: '⌚',
        badge: 'Best Seller',
        desc: 'Bright AMOLED-style screen, Bluetooth call support, fitness modes & strap.',
        specs: 'Display: HD Smart Screen | Features: Calls, Notifications, Health Sensors | Box: Watch + Strap + Charger',
        photos: [
            { emoji: '⌚', title: 'Main Dial View', note: 'Smooth rotary crown & crisp watch face' },
            { emoji: '🎛️', title: 'Side Buttons & Speaker', note: 'Built-in mic & speaker for Bluetooth calls' },
            { emoji: '📦', title: 'In The Box', note: 'Smart watch body, sport strap & wireless dock' }
        ],
        reviews: [
            { user: 'Bilal Ahmed', rating: 4, comment: 'Call sound is clear and battery easily lasts 2 days.' }
        ]
    },
    {
        id: 3, name: '65W Fast Charger', cat: 'Accessories', price: 2200, stock: 25, icon: '🔌',
        badge: 'Fast Charge',
        desc: 'High-speed PD charging adapter with durable Type-C cable for daily use.',
        specs: 'Output: Up to 65W PD | Port: USB-C | Protection: Over-voltage & heat guard',
        photos: [
            { emoji: '🔌', title: 'Adapter Body', note: 'Compact heat-resistant shell with 2-pin plug' },
            { emoji: '⚡', title: 'PD Fast Output', note: 'Quickly tops up phones & tablets safely' },
            { emoji: '🧵', title: 'Cable & Finish', note: 'Tangle-resistant high-current cable included' }
        ],
        reviews: [
            { user: 'Zainab Noor', rating: 5, comment: 'Charges my phone very quickly without getting overly hot.' }
        ]
    },
    {
        id: 4, name: 'AirPods Pro 2nd Gen', cat: 'Accessories', price: 3800, stock: 18, icon: '🎧',
        badge: 'Popular',
        desc: 'Wireless earbuds with noise reduction feel, touch controls & charging case.',
        specs: 'Connectivity: Bluetooth | Controls: Touch & Stem | Case: Portable Charging Case',
        photos: [
            { emoji: '🎧', title: 'Earbuds & Case', note: 'Lightweight fit with smooth magnetic lid' },
            { emoji: '🔊', title: 'Audio Clarity', note: 'Balanced bass and clear voice pickup' },
            { emoji: '🔋', title: 'Case Backup', note: 'Multiple charges from compact pocket case' }
        ],
        reviews: [
            { user: 'Daniyal Mir', rating: 4, comment: 'Good sound for the price and connects quickly.' }
        ]
    },
    {
        id: 5, name: 'iPhone X OLED Panel', cat: 'Parts', price: 11500, stock: 7, icon: '🖥️',
        badge: 'Genuine Grade',
        desc: 'Replacement display assembly with crisp colors, touch accuracy & True Tone ready.',
        specs: 'Compatibility: iPhone X | Type: OLED Display Assembly | Testing: Pre-dispatch checked',
        photos: [
            { emoji: '🖥️', title: 'Front Panel View', note: 'Sharp contrast & smooth multi-touch digitizer' },
            { emoji: '🧩', title: 'Flex Cables & Connectors', note: 'Clean flex ribbons ready for technician install' },
            { emoji: '✅', title: 'Quality Check', note: 'Tested for dead pixels & uniform brightness' }
        ],
        reviews: [
            { user: 'Yasir Mahmood', rating: 5, comment: 'Touch response is super smooth and colors look great.' }
        ]
    },
    {
        id: 6, name: 'MagSafe Silicone Case', cat: 'Accessories', price: 1200, stock: 30, icon: '🛡️',
        badge: 'New',
        desc: 'Soft-touch matte silicone outer with microfiber lining and magnetic ring.',
        specs: 'Material: Matte Silicone + Microfiber | Feature: MagSafe Ring | Grip: Anti-slip',
        photos: [
            { emoji: '🛡️', title: 'Back & MagSafe Ring', note: 'Aligned magnetic ring for accessories' },
            { emoji: '🧸', title: 'Soft Inner Lining', note: 'Protects back glass from minor scratches' },
            { emoji: '📷', title: 'Camera Lip Guard', note: 'Raised rim around camera module' }
        ],
        reviews: []
    },
    {
        id: 7, name: 'Classic Quartz Watch', cat: 'Watches', price: 3200, stock: 9, icon: '⏱️',
        badge: 'Classic',
        desc: 'Clean minimalist dial with everyday water resistance and comfortable strap.',
        specs: 'Movement: Quartz | Style: Minimalist Dress/Casual | Strap: Comfortable fit',
        photos: [
            { emoji: '⏱️', title: 'Dial & Hands', note: 'Clean markers with easy-to-read face' },
            { emoji: '✨', title: 'Case & Crown', note: 'Sleek profile that fits under a cuff' },
            { emoji: '🎁', title: 'Gift Ready', note: 'Great everyday watch or gift option' }
        ],
        reviews: []
    },
    {
        id: 8, name: 'Samsung A54 5G', cat: 'Phones', price: 89000, stock: 4, icon: '📲',
        badge: 'Box Pack',
        desc: '8GB RAM / 256GB storage, smooth high-refresh display & versatile triple camera.',
        specs: 'Memory: 8GB / 256GB | Display: Super AMOLED | Network: 5G Ready',
        photos: [
            { emoji: '📲', title: 'Front Screen View', note: 'Vibrant display with slim bezels' },
            { emoji: '📸', title: 'Triple Camera Layout', note: 'Floating camera lenses on clean back' },
            { emoji: '📦', title: 'Complete Set', note: 'Includes box & standard accessories' }
        ],
        reviews: [
            { user: 'Adnan Raza', rating: 5, comment: 'Smooth performance and very good camera quality.' }
        ]
    }
];

window.AlqabDB = {
    getSettings() {
        const saved = JSON.parse(localStorage.getItem('alqab_settings') || 'null');
        return Object.assign({}, window.ALQAB_CONFIG, saved || {});
    },
    saveSettings(obj) {
        localStorage.setItem('alqab_settings', JSON.stringify(obj));
    },
    getProducts() {
        const saved = JSON.parse(localStorage.getItem('alqab_products') || 'null');
        if (saved && Array.isArray(saved) && saved.length > 0) return saved;
        localStorage.setItem('alqab_products', JSON.stringify(window.ALQAB_DEFAULT_PRODUCTS));
        return JSON.parse(JSON.stringify(window.ALQAB_DEFAULT_PRODUCTS));
    },
    saveProducts(list) {
        localStorage.setItem('alqab_products', JSON.stringify(list));
    },
    getOrders() {
        return JSON.parse(localStorage.getItem('alqab_cust_orders') || '[]');
    },
    saveOrders(list) {
        localStorage.setItem('alqab_cust_orders', JSON.stringify(list));
    },
    getReviews() {
        return JSON.parse(localStorage.getItem('alqab_cust_reviews') || '{}');
    },
    saveReviews(obj) {
        localStorage.setItem('alqab_cust_reviews', JSON.stringify(obj));
    },
    formatPKR(num) {
        return 'Rs. ' + Number(num || 0).toLocaleString('en-PK');
    },
    normalizePKPhone(phone) {
        let digits = String(phone || '').replace(/\D/g, '');
        if (digits.startsWith('03')) digits = '92' + digits.slice(1);
        return digits;
    }
};
