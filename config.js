/* ALQAB MOBILE - configuration + Firebase data layer */

window.ALQAB_CONFIG = {
    SHOP_NAME: 'AM',
    SHOP_TAGLINE: 'Online Customer Store',
    ADMIN_EMAIL: 'alqabelectronics40@gmail.com',
    SHOP_WHATSAPP: '923215047066',
    JAZZCASH_NUMBER: '03215047066',
    EASYPAISA_NUMBER: '',
    BANK_DETAILS: '',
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
        reviews: []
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
        reviews: []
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
        reviews: []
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
        reviews: []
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
        reviews: []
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
    }
];

firebase.initializeApp({
    apiKey: "AIzaSyCnNxjJmIkiy018YRg1IcWJ5FKitWZGBpE",
    authDomain: "alqab-store.firebaseapp.com",
    projectId: "alqab-store",
    storageBucket: "alqab-store.firebasestorage.app",
    messagingSenderId: "909460672428",
    appId: "1:909460672428:web:53a3afdc371981f357b409"
});
const fdb = firebase.firestore();
const cache = { products: [], orders: [], settings: {}, private: {}, admin: false };
const fail = e => { console.error(e); alert('Save/load failed: ' + e.message); };
function sync(col, before, after) {
    after.forEach(x => {
        const old = before.find(o => String(o.id) === String(x.id));
        if (JSON.stringify(old) !== JSON.stringify(x)) fdb.collection(col).doc(String(x.id)).set(x).catch(fail);
    });
    before.filter(o => !after.some(x => String(x.id) === String(o.id)))
        .forEach(o => fdb.collection(col).doc(String(o.id)).delete().catch(fail));
}
const copy = v => JSON.parse(JSON.stringify(v));
window.AlqabDB = {
    onChange() {},
    getSettings() { return Object.assign({}, window.ALQAB_CONFIG, cache.settings); },
    saveSettings(obj) { cache.settings = obj; fdb.doc('settings/shop').set(obj).catch(fail); },
    getPrivate(id) { return cache.private[id] || {}; },
    savePrivate(id, d) { cache.private[id] = d; fdb.collection('private').doc(String(id)).set(d).catch(fail); },
    deletePrivate(id) { delete cache.private[id]; fdb.collection('private').doc(String(id)).delete().catch(fail); },
    getProducts() { return copy(cache.products); },
    saveProducts(list) { const before = cache.products; cache.products = copy(list); sync('products', before, list); },
    getOrders() { return cache.admin ? copy(cache.orders) : JSON.parse(localStorage.getItem('alqab_cust_orders') || '[]'); },
    saveOrders(list) { const before = cache.orders; cache.orders = copy(list); sync('orders', before, list); },
    async placeOrder(order) {
        await fdb.collection('orders').doc(order.id).set(order);
        const mine = this.getOrders(); mine.unshift(order);
        localStorage.setItem('alqab_cust_orders', JSON.stringify(mine));
    },
    async startAdmin() {
        cache.admin = true;
        const first = await fdb.collection('products').limit(1).get();
        const shop = await fdb.doc('settings/shop').get();
        if (first.empty && !shop.exists) {
            const b = fdb.batch();
            window.ALQAB_DEFAULT_PRODUCTS.forEach(p => b.set(fdb.collection('products').doc(String(p.id)), p));
            b.set(fdb.doc('settings/shop'), window.ALQAB_CONFIG);
            await b.commit();
        }
        fdb.collection('private').onSnapshot(s => { cache.private = Object.fromEntries(s.docs.map(d => [d.id, d.data()])); this.onChange(); }, fail);
        fdb.collection('orders').onSnapshot(s => {
            cache.orders = s.docs.map(d => d.data()).sort((a, b) => b.createdAt - a.createdAt);
            this.onChange();
        }, fail);
    },

    // Admin-only full backup from Firestore (not just the in-memory cache).
    async createAdminBackup() {
        if (!cache.admin || !firebase.auth().currentUser) throw new Error('Admin sign-in required.');
        const [productsSnap, ordersSnap, settingsSnap] = await Promise.all([
            fdb.collection('products').get(),
            fdb.collection('orders').get(),
            fdb.doc('settings/shop').get()
        ]);
        return {
            app: 'ALQAB Mobile',
            backupType: 'alqab-admin-full-backup',
            schemaVersion: 2,
            createdAt: new Date().toISOString(),
            data: {
                products: productsSnap.docs.map(d => d.data()),
                orders: ordersSnap.docs.map(d => d.data()),
                settings: settingsSnap.exists ? settingsSnap.data() : {},
                private: cache.private
            }
        };
    },
    async restoreAdminBackup(data) {
        if (!cache.admin || !firebase.auth().currentUser) throw new Error('Admin sign-in required.');
        if (!data || !Array.isArray(data.products) || !Array.isArray(data.orders) ||
            !data.settings || typeof data.settings !== 'object' || Array.isArray(data.settings)) {
            throw new Error('Backup structure is invalid.');
        }
        const writeCollection = async (name, records) => {
            const ref = fdb.collection(name);
            const existing = await ref.get();
            const ops = [];
            existing.docs.forEach(doc => ops.push({ type: 'delete', ref: doc.ref }));
            records.forEach(record => {
                if (!record || record.id === undefined || record.id === null) {
                    throw new Error('Every ' + name + ' record must contain an id.');
                }
                ops.push({ type: 'set', ref: ref.doc(String(record.id)), data: record });
            });
            // Firestore allows at most 500 writes per batch; stay below that.
            for (let i = 0; i < ops.length; i += 450) {
                const batch = fdb.batch();
                ops.slice(i, i + 450).forEach(op => {
                    if (op.type === 'delete') batch.delete(op.ref);
                    else batch.set(op.ref, op.data);
                });
                await batch.commit();
            }
        };
        await writeCollection('products', data.products);
        await writeCollection('orders', data.orders);
        await fdb.doc('settings/shop').set(data.settings);
        for (const [id, d] of Object.entries(data.private || {})) await fdb.collection('private').doc(id).set(d);
        cache.products = copy(data.products);
        cache.orders = copy(data.orders);
        cache.settings = copy(data.settings);
        this.onChange();
        return { products: data.products.length, orders: data.orders.length };
    },
    getReviews() { return JSON.parse(localStorage.getItem('alqab_cust_reviews') || '{}'); },
    saveReviews(obj) { localStorage.setItem('alqab_cust_reviews', JSON.stringify(obj)); },
    formatPKR(num) { return 'Rs. ' + Number(num || 0).toLocaleString('en-PK'); },
    normalizePKPhone(phone) {
        let d = String(phone || '').replace(/\D/g, '');
        return d.startsWith('03') ? '92' + d.slice(1) : d;
    }
};
fdb.collection('products').onSnapshot(s => { cache.products = s.docs.map(d => d.data()).sort((a, b) => b.id - a.id); AlqabDB.onChange(); }, console.error);
fdb.doc('settings/shop').onSnapshot(s => { cache.settings = s.data() || {}; AlqabDB.onChange(); }, console.error);
