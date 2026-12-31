// ALQAB MOBILE (AM) — Shared Store & Admin Configuration + Firestore Bridge
window.ALQAB_CONFIG = {
    ADMIN_EMAIL: 'alqabelectronics40@gmail.com',
    FIREBASE_CONFIG: {
        // Apni Firebase Console -> Project Settings -> Web App se values yahan paste karein
        apiKey: "PASTE_YOUR_API_KEY_HERE",
        authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
        projectId: "PASTE_YOUR_PROJECT_ID",
        storageBucket: "PASTE_YOUR_PROJECT_ID.appspot.com",
        messagingSenderId: "PASTE_YOUR_SENDER_ID",
        appId: "PASTE_YOUR_APP_ID"
    }
};

if (!firebase.apps.length && window.ALQAB_CONFIG.FIREBASE_CONFIG.apiKey !== "PASTE_YOUR_API_KEY_HERE") {
    firebase.initializeApp(window.ALQAB_CONFIG.FIREBASE_CONFIG);
}

window.AlqabDB = (function () {
    const DEFAULT_SETTINGS = {
        SHOP_NAME: 'AM',
        SHOP_TAGLINE: 'Online Customer Store',
        ADMIN_EMAIL: 'alqabelectronics40@gmail.com',
        SHOP_WHATSAPP: '923000000000',
        DELIVERY_TEXT: '7–10 Days Delivery',
        JAZZCASH_NUMBER: '0300-0000000',
        EASYPAISA_NUMBER: '0300-0000000',
        BANK_DETAILS: 'Account Title: ALQAB ELECTRONICS',
        DELIVERY_RATES: { Kotli: 200, Islamabad: 250, Rawalpindi: 250, Lahore: 300, Gujranwala: 250 },
        DEFAULT_DELIVERY_FEE: 250,
        OFFER_TITLE: '',
        OFFER_TEXT: ''
    };

    let cacheProducts = JSON.parse(localStorage.getItem('alqab_products') || '[]');
    let cacheSettings = Object.assign({}, DEFAULT_SETTINGS, JSON.parse(localStorage.getItem('alqab_settings') || '{}'));
    let cacheOrders = JSON.parse(localStorage.getItem('alqab_cust_orders') || '[]');
    let cacheReviews = JSON.parse(localStorage.getItem('alqab_reviews') || '{}');

    const db = () => (firebase.apps.length ? firebase.firestore() : null);

    // Live sync for Products & Settings
    if (db()) {
        db().collection('products').onSnapshot(snap => {
            cacheProducts = snap.docs.map(d => d.data()).sort((a, b) => (b.id || 0) - (a.id || 0));
            localStorage.setItem('alqab_products', JSON.stringify(cacheProducts));
            if (typeof window.AlqabDB.onChange === 'function') window.AlqabDB.onChange();
        }, err => console.warn('Products sync:', err));

        db().collection('settings').doc('store').onSnapshot(doc => {
            if (doc.exists) {
                cacheSettings = Object.assign({}, DEFAULT_SETTINGS, doc.data());
                localStorage.setItem('alqab_settings', JSON.stringify(cacheSettings));
                if (typeof window.AlqabDB.onChange === 'function') window.AlqabDB.onChange();
            }
        }, err => console.warn('Settings sync:', err));
    }

    return {
        onChange: null,
        formatPKR(n) {
            return 'Rs. ' + Number(n || 0).toLocaleString('en-PK');
        },
        normalizePKPhone(p) {
            const digits = String(p || '').replace(/\D/g, '');
            if (digits.startsWith('92')) return digits;
            if (digits.startsWith('0')) return '92' + digits.slice(1);
            return digits;
        },
        getSettings() { return cacheSettings; },
        async saveSettings(s) {
            cacheSettings = Object.assign({}, DEFAULT_SETTINGS, s);
            localStorage.setItem('alqab_settings', JSON.stringify(cacheSettings));
            if (db()) await db().collection('settings').doc('store').set(cacheSettings, { merge: true });
        },
        getProducts() { return cacheProducts; },
        async saveProducts(list) {
            const oldIds = new Set(cacheProducts.map(p => String(p.id)));
            const newIds = new Set(list.map(p => String(p.id)));
            cacheProducts = list;
            localStorage.setItem('alqab_products', JSON.stringify(list));
            if (!db()) return;
            const batch = db().batch();
            list.forEach(p => batch.set(db().collection('products').doc(String(p.id)), p));
            oldIds.forEach(id => { if (!newIds.has(id)) batch.delete(db().collection('products').doc(id)); });
            await batch.commit();
        },
        getOrders() { return cacheOrders; },
        async saveOrders(list) {
            const oldIds = new Set(cacheOrders.map(o => String(o.id)));
            const newIds = new Set(list.map(o => String(o.id)));
            cacheOrders = list;
            localStorage.setItem('alqab_cust_orders', JSON.stringify(list));
            if (!db()) return;
            const batch = db().batch();
            list.forEach(o => batch.set(db().collection('orders').doc(String(o.id)), o, { merge: true }));
            oldIds.forEach(id => { if (!newIds.has(id)) batch.delete(db().collection('orders').doc(id)); });
            await batch.commit();
        },
        async placeOrder(order) {
            const cleanOrder = {
                id: String(order.id),
                name: String(order.name || '').trim(),
                phone: String(order.phone || '').trim(),
                city: String(order.city || '').trim(),
                address: String(order.address || '').trim(),
                payment: String(order.payment || 'Cash on Delivery').trim(),
                trx: String(order.trx || 'N/A').trim(),
                items: String(order.items || '').trim(),
                subtotal: Number(order.subtotal || 0),
                delivery: Number(order.delivery || 0),
                total: Number(order.total || 0),
                date: String(order.date || '').trim(),
                status: 'Pending Confirmation',
                createdAt: Number(order.createdAt || Date.now())
            };
            if (!db()) throw new Error('Firebase config missing in config.js');
            await db().collection('orders').doc(cleanOrder.id).set(cleanOrder);
            cacheOrders = [cleanOrder, ...cacheOrders.filter(x => x.id !== cleanOrder.id)];
            localStorage.setItem('alqab_cust_orders', JSON.stringify(cacheOrders));
            return cleanOrder;
        },
        async startAdmin() {
            if (!db()) return;
            db().collection('orders').orderBy('createdAt', 'desc').onSnapshot(snap => {
                cacheOrders = snap.docs.map(d => d.data());
                localStorage.setItem('alqab_cust_orders', JSON.stringify(cacheOrders));
                if (typeof window.AlqabDB.onChange === 'function') window.AlqabDB.onChange();
            });
        },
        getReviews() { return cacheReviews; },
        saveReviews(r) {
            cacheReviews = r;
            localStorage.setItem('alqab_reviews', JSON.stringify(r));
        }
    };
})();
