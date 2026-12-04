/* SwiftPOS Pro service worker — ultra offline-first shell caching with background refresh.
 * VERSION har build par vite plugin se badalta hai (2026-12-04-0115 →
 * build stamp). Isi badlav se browser naya worker pehchanta hai.
 * NIYAM: naya worker khud laagu NAHI hota — wo "waiting" me rukta hai
 * jab tak dukaan-daar "Abhi update karo" na dabaye (billing ke beech
 * zabardasti reload kabhi nahi). Update sirf program files badalta
 * hai; IndexedDB/localStorage wala dukaan ka data isse kabhi nahi
 * udta — cache sirf app ki files ka hai. */
const VERSION = 'swiftpos-2026-12-04-0115';
const CORE = [
  './',
  './index.html',
  './menu.html',
  './manifest.webmanifest',
  './favicon.png',
  './apple-touch-icon.png',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './data/catalog-lite.json',
  './data/catalog-pharmacy.json',
];

/* Build ke SAARE chunks/assets — vite plugin har build par is
 * suchi ko asal file-naamon se bhar deta hai (__PRECACHE__).
 * Review sudhaar (Dec 2026): pehle sirf khole hue pages ke chunks
 * pehle-fetch par cache hote the — jo page pehle kabhi khula hi
 * nahi, wo pehli baar offline khulne par fail ho jata tha. Ab
 * install par hi poori app (har page ka chunk) cache ho jati hai:
 * fresh profile par sirf home khula ho, phir bhi offline me koi
 * bhi page khul sakta hai. Badi data files (2MB+) isme nahi hain —
 * wo pehle istemal par runtime cache ho jati hain. */
const PRECACHE = /*__PRECACHE__*/["./apple-touch-icon.png","./assets/Activity-DdvTljFG.js","./assets/Appointments-B_t9Jcv7.js","./assets/Attendance-BXPw2IYZ.js","./assets/AutoPO-D0bPQ6QA.js","./assets/Branches-DxnSCzrr.js","./assets/Campaigns-ZDuO74Qe.js","./assets/Cleanup-CjLxz0IZ.js","./assets/Cloud-DAElkxxC.js","./assets/CustomerPanel-CClChWtX.js","./assets/Customers-YaajChXt.js","./assets/Dashboard-DUTZd-6j.js","./assets/DayClose-BfFQjaFW.js","./assets/Diagnostics-CEGONaI2.js","./assets/Display-DQGP-BTi.js","./assets/Expenses-DkF8dzRJ.js","./assets/Features-CLkzkMJw.js","./assets/Feedback-BodLQIef.js","./assets/FoodMarks-Cst_DiYO.js","./assets/GuideLangToggle-C88V7RMo.js","./assets/Help-BuwJq4Kc.js","./assets/Insights-COfH3zty.js","./assets/Inventory-DiY2jtTL.js","./assets/JoinScreen-C_rGVCMf.js","./assets/Labels-lS3XUiTq.js","./assets/Ledger-B7l4rg4K.js","./assets/Legal-DdeLyl0W.js","./assets/Live-CuatMdoF.js","./assets/LiveOrderCard-7IdZGWH-.js","./assets/Loyalty-CLneRgNr.js","./assets/Menu-CPEZSMbU.js","./assets/MenuDoodles-DLP7Kskk.js","./assets/Offers-B9x8TYJ7.js","./assets/OrderProgress-BYcbdipY.js","./assets/Orders-o_C8pnzs.js","./assets/Overview-BwbAU6oN.js","./assets/POS-BShx-YHA.js","./assets/Pricing-DmqXR5eE.js","./assets/ProductImage-CxI5SO8j.js","./assets/Purchases-CXG3qy2A.js","./assets/QrOrder-CHy7HN0t.js","./assets/Quotes-Ce4cixf6.js","./assets/Recipes-DjeFvKaS.js","./assets/Reminders-A3QjMImx.js","./assets/Reports-BfZ5SmlU.js","./assets/Returns-m5DA4Izn.js","./assets/SaleDetailModal-DKsAmm6Q.js","./assets/Sales-7j7OQmoe.js","./assets/Scanner-2SjEFWrC.js","./assets/Service-BBG3QF0i.js","./assets/Settings-BUyEoCI1.js","./assets/ShareBillModal-Bm7dYZyr.js","./assets/Simulator-DmFJ8eIv.js","./assets/Staff-C2zlKupo.js","./assets/StockTake-jbgYmorI.js","./assets/Subscriptions-M9xpDzTg.js","./assets/Systems-DfL8KA73.js","./assets/Tables-pAVcnzxU.js","./assets/Targets-YnerdYh-.js","./assets/Tasks-DT0O_hp2.js","./assets/TaxCenter-BjdtkJtS.js","./assets/Vendors-DNB3oLyQ.js","./assets/Virtual-7EKlKcyW.js","./assets/Welcome-BDqbXD2h.js","./assets/WriteOff-P3c2jYQn.js","./assets/activity-BdugEQVw.js","./assets/analytics-so_Qh2Aa.js","./assets/analytics.worker-DNJU044b.js","./assets/arrow-right-CU6tP-Ea.js","./assets/arrow-up-right-BUnvEu8H.js","./assets/backup-hgTHu1Co.js","./assets/bike-CP8b4vOg.js","./assets/cake-DamDHgxf.js","./assets/camera-DhFmwekS.js","./assets/chartColors-Dssr6hJ5.js","./assets/charts-BOMukOQ2.js","./assets/chevron-down-Cr7PiVtw.js","./assets/chevron-right-C8bIw9dW.js","./assets/clipboard-CiAd1p-z.js","./assets/clock-3-BzxkVv4r.js","./assets/cloud-upload-vQKvkQzj.js","./assets/configs-BWDvB4Cc.js","./assets/csv-DzJOz_sl.js","./assets/data-Cbd1dyuB.js","./assets/drive-TPdMZOdL.js","./assets/duplicates-DXw1CWYH.js","./assets/external-link-C_CEL5xu.js","./assets/eye-CS0MWd8l.js","./assets/file-json-D5pRFaqX.js","./assets/flag-4i1Lirmr.js","./assets/guide-S0vKXf58.js","./assets/guideLang-ClrusuQ1.js","./assets/hardware-BcJ--Zup.js","./assets/hr-nYJ2k4bv.js","./assets/importer-3vocejvX.js","./assets/index-C2BXNto2.js","./assets/index-CR_fmahZ.js","./assets/index-v7emlhGb.css","./assets/index-ySRbCv2S.js","./assets/integrations-BQJiiZBc.js","./assets/integrationsActions-DaXzYgYt.js","./assets/jobs-Czv8oeEL.js","./assets/kirana-DrGXvb5A.js","./assets/landmark-DZptt1bt.js","./assets/link-2-7lNj5NwS.js","./assets/list-plus-BP8GZbOV.js","./assets/mail-BYhGIe9V.js","./assets/main-Do8n-pMb.js","./assets/map-pin-yWu0HFkx.js","./assets/maximize-2-8nFFBYzo.js","./assets/media-ITMC7Ahv.js","./assets/menu-CsNziRA8.js","./assets/message-square-r5MSII9B.js","./assets/minus-izqj3KFf.js","./assets/ort.bundle.min-DcTrksc9.js","./assets/ort.webgpu.bundle.min-CH34nIS5.js","./assets/ownerReport-CbYUdHhK.js","./assets/package-check-cEzvImDm.js","./assets/pause-CI3-kKz3.js","./assets/pencil-B9hq0xq1.js","./assets/percent-CsxtZr_F.js","./assets/pharmacy-BOSDAwd4.js","./assets/phone-BmHlgTTV.js","./assets/piggy-bank-Bk9llDET.js","./assets/play-Bx5KaqKL.js","./assets/plus-XZzrvFfp.js","./assets/productFormFields-BC6p1FYN.js","./assets/qr-code-CVdnePDA.js","./assets/qrpublish-i2EBkfV5.js","./assets/react-C1Texq47.js","./assets/receipt-1NwZW9Nt.js","./assets/rotate-ccw-DJicgxIx.js","./assets/salon-DOWcoxXC.js","./assets/scan-barcode-XtoOl3Q6.js","./assets/scan-line-C5mO3bbW.js","./assets/send-DAtMh_XN.js","./assets/share-2-Bi6VkNSJ.js","./assets/shield-check-68cevsqI.js","./assets/shopFormats-BEWQwZ8m.js","./assets/tags-DcXrCbY5.js","./assets/trash-2-3zv9j9ML.js","./assets/trending-down-BkQtsmu4.js","./assets/upi-yPhpugYV.js","./assets/upload-iUJdn3yk.js","./assets/user-check-OoXGqXP1.js","./assets/user-plus-BIYgrr7U.js","./assets/weight-C_sElDz-.js","./assets/workers-BCUMJjpt.js","./data/catalog-lite.json","./data/catalog-pharmacy.json","./favicon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-384.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/icon-maskable-512.png","./index.html","./landing.html","./manifest.webmanifest","./menu.html"];

self.addEventListener('install', (e) => {
  // skipWaiting JANBOOJH kar nahi bulaya — naya worker waiting me
  // rukega; app use tabhi activate karegi jab user "Abhi update
  // karo" dabayega (neeche 'message' handler dekho).
  e.waitUntil(
    caches
      .open(VERSION)
      .then(async (c) => {
        await c.addAll(CORE).catch((err) => console.warn('SW precache error:', err));
        // Har chunk alag-alag: ek file fail ho to baaki na rukein.
        await Promise.allSettled(PRECACHE.map((u) => c.add(u)));
      }),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting' || e.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // HTML / Navigation requests: Network first with fast fallback to cached index.html
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return r;
        })
        .catch(() => caches.match(req).then((m) => m || caches.match('./index.html') || caches.match('./'))),
    );
    return;
  }

  // Assets (JS, CSS, fonts, images, JSON): Cache first, refresh in background
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((r) => {
          if (r.ok) {
            const copy = r.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return r;
        })
        .catch(() => hit);
      return hit || net;
    }),
  );
});
