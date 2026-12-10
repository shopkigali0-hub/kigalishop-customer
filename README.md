# KigaliShop customer app (Android)

The shop itself inside an Android app (`https://kigalishop.web.app/`). Everything on the website works the same, and website updates reach the app without rebuilding it. What the app adds:

- **Location sharing with the screen off.** When the rider is on the way, the customer taps "Share my location now" (the same pop-up as on the website). Inside the app a background-location plugin keeps sharing while the phone is locked or another app is open. Android shows a permanent notification "KigaliShop delivery" while it shares.
- **Alerts while sharing.** If the app is in the background and sharing, the phone shows "Your rider has arrived" and "Your order was delivered". This is **not** a real push notification: nothing arrives when the app is fully closed or not sharing. That needs the paid Blaze plan.
- **Tracking links** (track.html) tapped in WhatsApp offer "Open with: Chrome / KigaliShop".
- **No account change**: customers sign in with the account they already use. Orders, rewards and coupons are the same.

## Build the APK (GitHub, free, no computer setup)
1. Create a free GitHub account and a new **private** repository.
2. Upload everything inside this `customer-app` folder (files, not the folder itself, so `package.json` is at the top). Include the hidden `.github` folder.
3. Repository > **Actions** > **Build customer APK** > **Run workflow**. Wait 5 to 10 minutes.
4. Download **kigalishop-customer-apk** from the finished run and unzip it: `app-debug.apk`.
5. Rename it **`kigalishop-customer.apk`**, put it in `public/downloads/` of the shop project and run `firebase deploy --only hosting`.
6. The page `https://kigalishop.web.app/app.html` now shows a **Download the app** button with the install steps. Customers on Android browsers also see "Get the Android app" in the location pop-up and on the Track page.

## Build on your own computer instead
Needs Node 18+, Java 17 and Android Studio (Android SDK): `npm install`, `npm run setup`, `npm run apk`. The APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## What customers must do (the app.html page says this)
1. Download and open the file. If Android blocks it: Settings > allow installs from this browser.
2. If Play Protect warns about an unknown developer: **More details > Install anyway**. Do **not** tell customers to turn Play Protect off: that removes protection for all their apps.
3. Sign in, allow notifications, Location: **Allow all the time**.
4. If sharing stops after a few minutes: Settings > Apps > KigaliShop > Battery > Unrestricted (Tecno, Infinix, Itel, Xiaomi, Oppo: also allow Auto-start).

## Limits
- Android only. iPhone customers keep using the website (an iPhone app needs a $99 per year Apple account).
- Direct installs show Android warnings, so only a share of customers will install. The Play Store ($25 once) removes the warnings, but Google reviews background location strictly for shop apps.
- A debug-signed APK installs directly but cannot be published on Google Play as it is.
- If your website address is not kigalishop.web.app: change `server.url` and `allowNavigation` in `capacitor.config.json` and set `SHOP_HOST` for `scripts/patch-android.mjs`.
- **Not tested on real phones and not built here** (no internet in the build environment). Test one full delivery with one customer phone first: share, lock the screen for a few minutes, check the rider sees "Live", then arrive and delivered.
