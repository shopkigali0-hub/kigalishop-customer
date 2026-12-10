// Run once after "npx cap add android". Adds what the customer app needs to AndroidManifest.xml:
//  - location (also in the background), foreground service and notification permissions
//  - an "open with" entry for tracking links (track.html), so tapping a tracking link offers the app next to the browser.
//    It is NOT auto-verified on purpose: Android then asks "Open with Chrome / KigaliShop", so each customer chooses.
// Safe to run twice.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const HOST = process.env.SHOP_HOST || "kigalishop.web.app";
const file = "android/app/src/main/AndroidManifest.xml";
if (!existsSync(file)) { console.error("Run `npx cap add android` first."); process.exit(1); }
let x = readFileSync(file, "utf8");

const perms = ["ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION", "ACCESS_BACKGROUND_LOCATION", "FOREGROUND_SERVICE", "FOREGROUND_SERVICE_LOCATION", "POST_NOTIFICATIONS", "WAKE_LOCK"];
const missing = perms.filter(p => !x.includes(`android.permission.${p}"`));
if (missing.length) x = x.replace("</manifest>", missing.map(p => `    <uses-permission android:name="android.permission.${p}" />\n`).join("") + "</manifest>");

if (!x.includes('android:pathPrefix="/track.html"')) {
  const filter = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="https" android:host="${HOST}" android:pathPrefix="/track.html" />
            </intent-filter>
`;
  const i = x.indexOf("</activity>");
  if (i < 0) { console.error("No <activity> found in the manifest."); process.exit(1); }
  x = x.slice(0, i) + filter + "        " + x.slice(i);
}
writeFileSync(file, x);
console.log("AndroidManifest.xml patched.");
