/* SwiftPOS Pro service worker — ultra offline-first shell caching with background refresh.
 * VERSION har build par vite plugin se badalta hai (2026-12-04-0129 →
 * build stamp). Isi badlav se browser naya worker pehchanta hai.
 * NIYAM: naya worker khud laagu NAHI hota — wo "waiting" me rukta hai
 * jab tak dukaan-daar "Abhi update karo" na dabaye (billing ke beech
 * zabardasti reload kabhi nahi). Update sirf program files badalta
 * hai; IndexedDB/localStorage wala dukaan ka data isse kabhi nahi
 * udta — cache sirf app ki files ka hai. */
const VERSION = 'swiftpos-2026-12-04-0129';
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
const PRECACHE = /*__PRECACHE__*/["./apple-touch-icon.png","./assets/Activity-D1hD6Y22.js","./assets/Appointments-BhHyhmXq.js","./assets/Attendance-qGwsuSEm.js","./assets/AutoPO-4zbunyN_.js","./assets/Branches-Q9ZDjbjI.js","./assets/Campaigns-CL-OQ25s.js","./assets/Cleanup-BJpC1Psu.js","./assets/Cloud-B5hqLPm0.js","./assets/CustomerPanel-Dnqb1vlx.js","./assets/Customers-yk761fPV.js","./assets/Dashboard-9Fflc1Eb.js","./assets/DayClose-rUQZcbMc.js","./assets/Diagnostics-Wc-lsDHD.js","./assets/Display-CNPAIAti.js","./assets/Expenses-TK1m7Qqx.js","./assets/Features-C26LI_Q_.js","./assets/Feedback-B0pAoCNv.js","./assets/FoodMarks-Db_wLbKF.js","./assets/GuideLangToggle-8sokuUSN.js","./assets/Help-BvH4MWbc.js","./assets/Insights-Cwf5Shck.js","./assets/Inventory-DuBRi6k-.js","./assets/JoinScreen-ASHNuY8Y.js","./assets/Labels-CdelthE5.js","./assets/Ledger-B_Q-X4Ws.js","./assets/Legal-B_w_JX-k.js","./assets/Live-Bp0m0f_B.js","./assets/LiveOrderCard-0AdXLI3v.js","./assets/Loyalty-C6clCFxI.js","./assets/Menu-BDxjajeB.js","./assets/MenuDoodles-C7EkudUR.js","./assets/Offers-DfFQRNHj.js","./assets/OrderProgress-BJ4mHw6m.js","./assets/Orders-CVdYyXNa.js","./assets/Overview-DExicKmq.js","./assets/POS-CuwuBYXB.js","./assets/Pricing-CcvH-o31.js","./assets/ProductImage-CipUtCbb.js","./assets/Purchases-CRTJOpK4.js","./assets/QrOrder-CUXvZ515.js","./assets/Quotes-DjNaCqWN.js","./assets/Recipes-D353z271.js","./assets/Reminders-Bgk-Bjsa.js","./assets/Reports-DGXCXy6h.js","./assets/Returns-vL08Ic9O.js","./assets/SaleDetailModal-v47QESwb.js","./assets/Sales-DJzP2DWC.js","./assets/Scanner-tnnjgGbg.js","./assets/Service-CwUvzwVD.js","./assets/Settings-1_WSRwiT.js","./assets/ShareBillModal-B1Vs5mKM.js","./assets/Simulator-CyeUa1h6.js","./assets/Staff-BuPtoRZ5.js","./assets/StockTake-CgIFDcL8.js","./assets/Subscriptions-CdVz0lfe.js","./assets/Systems-DeyW1ekL.js","./assets/Tables-BXLTGlum.js","./assets/Targets-DiadRWpb.js","./assets/Tasks-BXmlmTMT.js","./assets/TaxCenter-Cj4XCcUF.js","./assets/Vendors-Cj1ddO5r.js","./assets/Virtual-BE1TeloP.js","./assets/Welcome-BCp7_Y3e.js","./assets/WriteOff-CsvWF2Uu.js","./assets/activity-_B8uNjdb.js","./assets/analytics-Q2Ybupuf.js","./assets/analytics.worker-DNJU044b.js","./assets/arrow-right-DH8JLAj6.js","./assets/arrow-up-right-CIuiVxTi.js","./assets/backup-BB0Fw09y.js","./assets/bike-D4eegX90.js","./assets/cake-D6kbXfPb.js","./assets/camera-BInn8Ipb.js","./assets/chartColors-Dssr6hJ5.js","./assets/charts-BOMukOQ2.js","./assets/chevron-down-BgsqbXVn.js","./assets/chevron-right-CbJ6C440.js","./assets/clipboard-BnlhZ7TT.js","./assets/clock-3-DTvODprs.js","./assets/cloud-upload-DEtIPURN.js","./assets/configs-BWDvB4Cc.js","./assets/csv-DzJOz_sl.js","./assets/data-Cbd1dyuB.js","./assets/drive-CngaiFBB.js","./assets/duplicates-DXw1CWYH.js","./assets/external-link-CqMEfsFv.js","./assets/eye-DkuRLMXn.js","./assets/file-json-WGvkfSwc.js","./assets/flag-gZR4bQmA.js","./assets/guide-mjAu0mHW.js","./assets/guideLang-CBG686f4.js","./assets/hardware-CEDjZNL9.js","./assets/hr-BAgPC_QP.js","./assets/importer-BmnYLSQy.js","./assets/index-C2BXNto2.js","./assets/index-CyYOGOra.js","./assets/index-DJobzv4Q.js","./assets/index-v7emlhGb.css","./assets/integrations-D_wjRqN4.js","./assets/integrationsActions-H2JSjKR3.js","./assets/jobs-g4BMdkjb.js","./assets/kirana-DrGXvb5A.js","./assets/landmark-JxWJz_Zk.js","./assets/link-2-DwS-b7RJ.js","./assets/list-plus-B3C171Ok.js","./assets/mail-f9_5VMO-.js","./assets/main-VMZptYdk.js","./assets/map-pin-C3Y8_Sy_.js","./assets/maximize-2-DOrulCHB.js","./assets/media-ITMC7Ahv.js","./assets/menu-N81wdJrD.js","./assets/message-square-DNlu4S8r.js","./assets/minus-B69WyYJk.js","./assets/ort.bundle.min-DcTrksc9.js","./assets/ort.webgpu.bundle.min-CH34nIS5.js","./assets/ownerReport-CVMBwGgB.js","./assets/package-check-CfoP3xtP.js","./assets/pause-CEO2ZX6n.js","./assets/pencil-C969sJPn.js","./assets/percent-D75TZ71i.js","./assets/pharmacy-l2B1raOo.js","./assets/phone-D0Un-0pU.js","./assets/piggy-bank-cyCba2ib.js","./assets/play-DKDnbRmj.js","./assets/plus-RsHg2ys9.js","./assets/productFormFields-CqrrxcQd.js","./assets/qr-code-DEbkPVrx.js","./assets/qrpublish-CoWsobF3.js","./assets/react-C1Texq47.js","./assets/receipt-ZDYiFoB4.js","./assets/rotate-ccw-UiMtdAUv.js","./assets/salon-DOWcoxXC.js","./assets/scan-barcode-BhCfxkSg.js","./assets/scan-line-Db-CvYip.js","./assets/send-BMAbi3ve.js","./assets/share-2-Dp0ARQn8.js","./assets/shield-check-DeVnB93Y.js","./assets/shopFormats-BEWQwZ8m.js","./assets/tags-D4gRXoGg.js","./assets/trash-2-CnnmdzE4.js","./assets/trending-down-CH9WRWs3.js","./assets/upi-ZrsIydLu.js","./assets/upload-Dffe49vE.js","./assets/user-check-DzJ445i0.js","./assets/user-plus-BdOxYHWB.js","./assets/weight-C_sElDz-.js","./assets/workers-BZ3I-xTz.js","./data/catalog-lite.json","./data/catalog-pharmacy.json","./favicon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-384.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/icon-maskable-512.png","./index.html","./landing.html","./manifest.webmanifest","./menu.html"];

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
