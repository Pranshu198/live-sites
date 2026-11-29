# SupportDesk Practice CRM

Ek **original** mobile-first customer-support **practice simulator** — badi companies (Blinkit / Swiggy / Amazon style) ke support desk ka pura workflow ghar baithe seekhne aur practice karne ke liye. Saara data seeded/simulated hai; koi asli customer data nahi hai.

Feature *ideas* bade open-source CRM/support tools (Twenty, Odoo, ERPNext, Chatwoot, Zammad, Krayin wagera) ke GitHub scan se liye gaye hain — **code, design, naam aur text sab original hai**, kisi project ka code/UI copy nahi hai.

## Home screen — Chat-first (simple)

App khulte hi **Chat Inbox** khulta hai: left me chat list, right me open chat — bilkul support inbox jaisa. Bade features sidebar me hain, lekin roz ka kaam chat se hi hota hai:

- **Ek hi Action Panel chat ke andar:** 💸 Refund (full/partial, wallet ya bank) · 👛 Wallet +/− (reason ke saath) · 🎟️ Compensation coupon (code auto-generate hoke chat me jata hai) · 🕐 Reschedule · ✖ Order Cancel · 🚨 Escalate · 🤖 AI Check · ✔ Resolve. **Har action ka result message chat thread me aata hai**, aur customer khud reply/typing karke react karta hai.
- **Har order pura khulta hai aur editable hai:** items add/remove/quantity, address, delivery slot, order status, rider assignment, payment method/status, rider distance — save karte hi total recalc aur chat me update note.
- **Har customer ki full in-app profile:** details, order history, saare tickets, wallet (wahi se adjust), diye gaye coupons, aur agent notes.

## Realism layer — demo nahi, deep duniya

- **Asli Delhi/India duniya:** West/Central Delhi ke asli areas (Uttam Nagar, Janakpuri, Dwarka, Rohini, Pitampura, Rajouri Garden…), Indian naam, aur **real price catalogue (₹)** — har order ka bill breakup: items total + delivery fee (₹499+ par FREE) + GST 5% + member discount.
- **Full order lifecycle timeline:** Placed → Confirmed → Packed → Rider Assigned → Picked Up → Out for Delivery → Delivered/Cancelled — har step timestamp + note ke saath order ke andar; delays ke asli causes (traffic jam, baarish, store rush, rider puncture, society gate…).
- **Refund realism:** wallet refund **turant**, bank/UPI refund **3–5 working days** (chat me exact date range ke saath); refund modal me **per-item partial refund** — item tick karo, amount auto.
- **Chat realism:** typing delays + indicator, Hinglish/English mix, spelling variations ("nhi", "bhot", "pls"), customer emotions (😠/😐/😊 mood tag), slow reply par follow-ups, damaged/wrong cases me **photo placeholder message**, resolve ke baad customer ka thank-you/closing message.
- **Har entity ka audit timeline:** customer profile me full timeline (tickets, first-response/resolution times, system audit events), order timeline, ticket history — kisne kab kya kiya.
- **Volumes & queues:** shaam 7–10 PM **peak hours** me inflow apne aap badhta hai, nayi query par toast notification, SLA breach alerts, aur Chat home par agent stats strip (queue, aaj handled, avg first response, meri CSAT).
- **Search everything:** upar 🔍 Search — naam/phone se customer (20,000 virtual samet), order id, ticket id, sab ek jagah se khulta hai.

## Kya-kya hai

- **Sidebar — 10 groups, 70+ modules:** Live Operations, Conversations & Tickets, Customer 360, Orders & Operations, AI Centre, Knowledge & Quality, Practice Mode, Reports, Automation & Admin, Data & Developer. Phone par sidebar drawer + bottom bar ban jata hai.
- **Live 1-second simulation:** order status, rider distance/ETA, payment & refund stages, wallet, SLA countdowns har second badalte hain. Pause / speed (1×/5×/20×) controls, aur inject-event buttons (rider delayed, payment failed, out of stock, store pause). Har badlaav Event Log me timestamp ke saath.
- **Continuous inflow:** nayi query tickets apne aap aati rehti hain (calm/busy/peak modes) — 12 issue families × kai message templates × 30 items × customers ka combinatorial generator, cases rarely repeat hote hain.
- **Unified Inbox + Ticket workflow:** search/filter, public reply, private note, canned responses, status/priority/assignee change, escalate, bulk resolve, refund/replacement actions, live SLA.
- **Live Chat Practice:** simulated customer chat karta hai — typing indicator, follow-ups, der par "??" nudges, mood system (polite = shant, rude/slow = gussa), post-chat scorecard (diagnosis, action, tone, speed, CSAT). **Mock Shift** — 5-minute timed shift with queue pressure.
- **AI Diagnosis (100% local, rule-based):** query se intent → usi customer ke live order/payment/delivery data par checklist → root-cause verdict with proof lines → suggested action + editable draft reply. Stages honestly labelled hain: **Primary check → Deep-check (fallback)** — ye purane Gemini-primary / Mistral-fallback *workflow pattern* ko sikhata hai; is app ke paas koi external AI key nahi hai, isliye koi cloud AI call nahi hoti.
- **Scale data (phone-fast):** **20,000 customers** aur **1,000 riders** procedurally/deterministically generate hote hain — sirf halka index cache, puri detail (order history, wallet, membership) kholne par banti hai, localStorage me save nahi hoti. Search + pagination ke saath Scale Directory.
- **Real Map:** Leaflet + OpenStreetMap (free, no API key) par live rider markers jo har second customer ki taraf badhte hain, customer markers ke saath.
- **Returns & Refunds module:** return requests, pickup status flow, refund stages (Initiated → Bank processing → Credited) with progress.
- **JSON Seed Studio:** apna JSON paste/upload karo — validation (missing fields, duplicate ids, broken references) ke saath Merge/Replace import, poori duniya ka one-tap Export, aur built-in **Practice Pack** (10 graded cases: late order, orphan payment, missing item, wrong item, coupon, address change, refund stuck…). `sample-seed.json` format ka ready example hai.
- **Persistence:** core duniya `localStorage` me save hoti hai — refresh ke baad bhi practice wahi se chalu.

## Chalana kaise

Static site hai — koi build nahi. Repo ko GitHub Pages par host kiya gaya hai, ya local me:

```bash
python3 -m http.server 8000
# http://localhost:8000 kholo
```

## Practice shuru karne ka flow

1. Dashboard par simulation controls aur SLA risk dekho.
2. **Data → Practice Pack** load karo (ya seed pehle se loaded hai).
3. Inbox me T-101 kholo → **AI Diagnosis chalao** → proof padho → draft edit karke Reply + Resolve.
4. **Chat Practice** me live customer se chat karke scorecard dekho.
5. Apna data chahiye to **JSON Seed Studio** me `sample-seed.json` jaisa JSON import karo.

## Tech

Vanilla HTML/CSS/JS (single-page app), Leaflet + OpenStreetMap for map, localStorage persistence. No backend, no keys, no tracking.

## Update — Mobile UI + Fast Replies (111)

- **Phone-first UI:** mobile par bottom navigation (Chats · Tickets · Dash · Customer · ⚡ Replies · ☰ Menu), sidebar drawer, saare tap targets ~44px+, chat screen me **sticky Action Panel + Fast Reply panel + reply box** (bottom nav ke upar rehta hai), tables mobile par cards ban jati hain, koi horizontal scroll/clipping nahi, safe-area padding, 16px input font (auto-zoom nahi).
- **⚡ Fast Replies — 111 ready replies, 20 categories:** Greeting, Order Status/Late, Rider Delayed, Wrong/Missing/Damaged Item, Refund (Wallet / Bank-UPI / Partial), Payment Failed/Double Charge, Return Pickup, Coupon/Compensation, Wallet Adjustment, Address Change, Cancel, Reschedule, Escalation/Angry Customer, Closing, CSAT, aur Hindi top replies. Chat ke andar **search + category filter + one-tap chips** — tap karte hi reply box me text aa jata hai aur `{name}` `{order_id}` `{amount}` `{eta}` open chat/order se **auto-fill** ho jate hain. Knowledge & Quality section me poori list browsable hai — wahi se **edit / delete / apna naya fast reply add** bhi hota hai.
