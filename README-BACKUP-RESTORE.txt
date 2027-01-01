AM POS / ALQAB Mobile – Updated package

Included changes
1. Admin page: Settings tab now has Download Full Backup and Import Backup.
2. Backup reads the latest Products, Orders and settings/shop data directly from Firestore.
3. Restore replaces the existing products and orders collections and the settings/shop document.
4. Restore requires the authenticated, verified admin account and asks for confirmation.
5. Customer index page: removed desktop and mobile Admin links. Keep using the separate GitHub admin.html URL.
6. Service worker cache version bumped to am-v2 so browsers fetch updated assets.

Firebase Rules
- firestore.rules is included as a reference copy of the existing rules.
- No Firestore Rules change is required for this backup feature. Existing admin permissions already allow admin reads/writes for products, orders and settings.
- The admin email in config.js and the rules must remain the same: alqabelectronics40@gmail.com.

Important
- Make a fresh backup before importing another backup. Restore replaces current Products, Orders and Store Settings.
- Keep downloaded JSON backup private because it contains customer contact/address and order information.
- Firestore writes are committed in batches of up to 450 documents. If a very large restore fails part-way through, check the data before retrying.
- This package was syntax-checked locally; a live Firebase/GitHub deployment test was not possible here.
