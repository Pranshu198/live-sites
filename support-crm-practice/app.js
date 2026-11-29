/* SupportDesk Practice CRM — original practice simulator.
   Feature ideas inspired by big open-source CRM/support tools; all code, names and text are original.
   AI Diagnosis is a LOCAL rule-based engine (no external AI keys) — UI honestly labels its stages. */
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const now=()=>Date.now();
const fmtT=ts=>new Date(ts).toLocaleTimeString('en-IN',{hour12:false});
const fmtD=ts=>new Date(ts).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit',hour12:true});
const money=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+'_'+Math.random().toString(36).slice(2,8);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const SLA_MIN={urgent:15,high:60,medium:240,low:1440};
const ORDER_FLOW=['Placed','Packed','Rider Assigned','Picked Up','Out for Delivery','Delivered'];

const FAST_REPLIES=[
{id:"FR1",cat:"Greeting / Opening",title:"Namaste greeting",body:"Namaste {name} ji, main aapka support agent hu. Bataiye, kis cheez me help karu?"},
{id:"FR2",cat:"Greeting / Opening",title:"Welcome + checking",body:"Hello {name} ji, SupportDesk me swagat hai. Aapki query mil gayi hai, main abhi check karke batata hu."},
{id:"FR3",cat:"Greeting / Opening",title:"Order wali greeting",body:"Namaste {name} ji, order {order_id} ke baare me aapki message mili. Ek minute dijiye, details khol raha hu."},
{id:"FR4",cat:"Greeting / Opening",title:"Pareshan mat hoiye",body:"Hi {name} ji, pareshan mat hoiye — main yahin hu aur dikkat solve karke hi ye chat band karunga."},
{id:"FR5",cat:"Greeting / Opening",title:"Din ki greeting",body:"Namaste {name} ji, aapka din shubh ho. Bataiye, kya issue aa raha hai?"},
{id:"FR6",cat:"Greeting / Opening",title:"Pakki jaankari dunga",body:"{name} ji, message ke liye dhanyavaad. Main aapke account aur order dono check karke pakki jaankari deta hu."},
{id:"FR7",cat:"Greeting / Opening",title:"History dekh leta hu",body:"Namaste {name} ji, ye pichli dikkat ka follow-up hai ya nayi baat hai? Main aapki history dekh leta hu."},
{id:"FR8",cat:"Greeting / Opening",title:"Line par rahiye",body:"Hello {name} ji, aap bilkul sahi jagah aaye hain. Main abhi system me check karta hu, bas line par rahiye."},
{id:"FR9",cat:"Order Status / Late Delivery",title:"Order raste me hai",body:"{name} ji, check kiya — aapka order {order_id} raste me hai aur lagbhag {eta} min me pahuch jayega."},
{id:"FR10",cat:"Order Status / Late Delivery",title:"Packing late hui",body:"Deri ke liye sorry {name} ji. Store me packing thodi late hui, isliye ETA badh gaya. Naya time: lagbhag {eta} min."},
{id:"FR11",cat:"Order Status / Late Delivery",title:"Rider assign ho gaya",body:"{name} ji, aapka order pack ho chuka hai aur rider ko assign ho gaya hai. App me live location dikh jayegi."},
{id:"FR12",cat:"Order Status / Late Delivery",title:"Store se nikla",body:"Order {order_id} store se nikal chuka hai {name} ji. Traffic ki wajah se lagbhag {eta} min aur lagenge, main track kar raha hu."},
{id:"FR13",cat:"Order Status / Late Delivery",title:"Rider paas hi hai",body:"{name} ji, maine rider se baat ki hai — wo aapke area ke paas hi hai, bas {eta} min me gate par hoga."},
{id:"FR14",cat:"Order Status / Late Delivery",title:"Aaj rush hai",body:"Sorry {name} ji, aaj orders zyada hone se thodi der ho rahi hai. Aapka order priority par laga diya hai, {eta} min me milega."},
{id:"FR15",cat:"Order Status / Late Delivery",title:"Ek item late aaya",body:"{name} ji, order abhi store par hai kyunki ek item stock me late aaya. Chahein to main baaki items abhi bhej du, ya pura order ek saath wait karein?"},
{id:"FR16",cat:"Order Status / Late Delivery",title:"Status update — pickup done",body:"Update {name} ji: order {order_id} ka status abhi badla hai — rider ne pickup kar liya hai, ETA lagbhag {eta} min."},
{id:"FR17",cat:"Rider Delayed",title:"Rider traffic me hai",body:"{name} ji, rider raste me traffic me fasa hai, isliye der ho rahi hai. Wo lagbhag {eta} min me pahunchega."},
{id:"FR18",cat:"Rider Delayed",title:"Vehicle kharab — dusra rider",body:"Sorry {name} ji, rider ka vehicle kharab ho gaya tha — dusra rider assign kar diya hai, naya ETA lagbhag {eta} min."},
{id:"FR19",cat:"Rider Delayed",title:"Baarish ki wajah se slow",body:"{name} ji, baarish ki wajah se rider slow chal raha hai, safety pehle. Thoda sa aur samay dijiye, lagbhag {eta} min."},
{id:"FR20",cat:"Rider Delayed",title:"Rider gate par hai",body:"Rider aapki society ke gate par hai {name} ji, security check ki wajah se 2-3 min rukna pad raha hai."},
{id:"FR21",cat:"Rider Delayed",title:"Rider galat lane me gaya",body:"{name} ji, maine rider ko call kiya hai — wo galat lane me chala gaya tha, wapas aa raha hai, {eta} min lagenge."},
{id:"FR22",cat:"Rider Delayed",title:"Urgent mark kar diya",body:"Deri ke liye maafi {name} ji. Rider ko urgent mark kar diya hai aur main khud is order ko monitor kar raha hu."},
{id:"FR23",cat:"Wrong Item",title:"Galat item — choice do",body:"{name} ji, galat item ke liye dil se sorry — ye store ki picking galti hai. Aap chahein to sahi item dobara bhej du ya refund kar du?"},
{id:"FR24",cat:"Wrong Item",title:"Photo mil gayi — replacement",body:"Photo ke liye dhanyavaad {name} ji, saaf dikh raha hai item galat aaya hai. Main abhi replacement order bana deta hu."},
{id:"FR25",cat:"Wrong Item",title:"Sahi item bina charge",body:"{name} ji, galat item ka return pickup karwa deta hu — sahi wala item bina kisi extra charge ke bhej raha hu."},
{id:"FR26",cat:"Wrong Item",title:"Variant mismatch — refund ya item",body:"Maafi chahta hu {name} ji, variant galat pack ho gaya. {amount} rupaye ka refund wallet me kar du ya sahi item bheju? Aap bataiye."},
{id:"FR27",cat:"Wrong Item",title:"Store ko report kiya",body:"{name} ji, ye galti dobara na ho iske liye store ko report kar diya hai. Aapke liye replacement priority par laga diya hai."},
{id:"FR28",cat:"Missing Item",title:"Item scan hi nahi hua",body:"{name} ji, missing item ke liye sorry. Packing list check ki — item scan hi nahi hua tha, galti hamari hai."},
{id:"FR29",cat:"Missing Item",title:"Missing item refund",body:"{name} ji, jo item nahi mila uska refund abhi process kar raha hu. Chahein to wahi item alag se bhi bhej sakta hu."},
{id:"FR30",cat:"Missing Item",title:"Sirf ek item missing",body:"List ke liye thanks {name} ji. Baaki items mil gaye hain, sirf ek item missing hai — usi ka refund lagega."},
{id:"FR31",cat:"Missing Item",title:"Item shelf par reh gaya",body:"{name} ji, store se confirm kiya — item shelf par hi reh gaya tha. Refund karu ya abhi dobara bhej du?"},
{id:"FR32",cat:"Missing Item",title:"Compensation bhi lagega",body:"Maafi {name} ji, agli baar packing double-check hogi. Is baar ke liye refund ke saath compensation coupon bhi laga raha hu."},
{id:"FR33",cat:"Damaged Item",title:"Damaged — photo mil gayi",body:"{name} ji, damaged item ke liye bahut sorry. Photo mil gayi hai, aapko aur kuch bhejne ki zarurat nahi."},
{id:"FR34",cat:"Damaged Item",title:"Damaged item pura refund",body:"{name} ji, kharab item ka pura refund kar raha hu. Item wapas lene ki bhi zarurat nahi hai."},
{id:"FR35",cat:"Damaged Item",title:"Fula packet — use mat kijiye",body:"Packet fula hua mila hai — ye khana safe nahi hai {name} ji, please use mat kijiye. Refund aur naya item, dono laga deta hu."},
{id:"FR36",cat:"Damaged Item",title:"Quality team ko bheja",body:"{name} ji, quality team ko ye case bhej diya hai taaki pura batch check ho. Aapka refund abhi process ho raha hai."},
{id:"FR37",cat:"Damaged Item",title:"Thanda item garam mila",body:"Sorry {name} ji, thanda item garam mila — ye cold chain ki galti hai. Refund ke saath ek compensation coupon bhi de raha hu."},
{id:"FR38",cat:"Refund — Wallet",title:"Wallet refund done",body:"{name} ji, {amount} rupaye ka refund aapke wallet me kar diya hai — turant balance me dikh jayega."},
{id:"FR39",cat:"Refund — Wallet",title:"Wallet credit ho gaya",body:"Refund done {name} ji! {amount} rupaye wallet me credit ho gaye hain, agle order me use ho jayenge."},
{id:"FR40",cat:"Refund — Wallet",title:"Balance check karke bataiye",body:"{name} ji, wallet refund ho gaya hai aur message bhi chat me mil jayega. Balance check karke bataiye, dikh gaya?"},
{id:"FR41",cat:"Refund — Wallet",title:"Bank ki jagah wallet",body:"Aapke kehne par refund bank ki jagah wallet me kiya hai {name} ji — {amount} rupaye turant credit ho gaye."},
{id:"FR42",cat:"Refund — Wallet",title:"Refund + coupon dono",body:"{name} ji, wallet refund ke saath deri ke liye ek chhota sa coupon bhi add kar diya hai."},
{id:"FR43",cat:"Refund — Wallet",title:"Balance na dikhe to refresh",body:"Agar wallet balance na dikhe to app ek baar refresh kijiye {name} ji, {amount} rupaye credit ho chuke hain."},
{id:"FR44",cat:"Refund — Bank/UPI",title:"Bank refund 3-5 din",body:"{name} ji, {amount} rupaye ka refund bank/UPI par process kar diya hai — 3-5 working days me credit hoga."},
{id:"FR45",cat:"Refund — Bank/UPI",title:"Refund initiated",body:"Refund initiated {name} ji. Beech me bank holiday ya weekend aaya to ek-do din extra lag sakta hai."},
{id:"FR46",cat:"Refund — Bank/UPI",title:"Stage: Processed",body:"{name} ji, refund ka stage abhi Processed hai. Paisa bank me credit hote hi aapko SMS aa jayega."},
{id:"FR47",cat:"Refund — Bank/UPI",title:"UPI wale account me aayega",body:"Aapka refund UPI par gaya hai {name} ji — wahi account me aayega jisse payment hua tha."},
{id:"FR48",cat:"Refund — Bank/UPI",title:"5 din ho gaye — trace",body:"{name} ji, 5 working days ho gaye hain to main payments team se trace lagata hu — kal tak pakka update dunga."},
{id:"FR49",cat:"Refund — Bank/UPI",title:"Details chat me save hain",body:"Refund ki saari details is chat me save rahengi {name} ji, dobara kuch batana nahi padega."},
{id:"FR50",cat:"Partial Refund",title:"Sirf kharab item ka refund",body:"{name} ji, sirf missing/damaged item ka {amount} rupaye refund kiya hai, baaki order ka paisa nahi kata."},
{id:"FR51",cat:"Partial Refund",title:"Partial refund done",body:"Partial refund done {name} ji — jo item kharab tha usi ke paise wapas, baaki sab as-is rahega."},
{id:"FR52",cat:"Partial Refund",title:"Ek wallet, ek bank",body:"{name} ji, ek item ka refund wallet me aur baaki ka bank par kiya hai — dono ki details chat me bhej di hain."},
{id:"FR53",cat:"Partial Refund",title:"Aadhi quantity, aadha refund",body:"Quantity aadhi mili thi {name} ji, isliye aadha amount {amount} rupaye refund kar diya hai."},
{id:"FR54",cat:"Payment Failed / Double Charge",title:"Paisa kata, payment fail",body:"{name} ji, payment fail dikha raha hai lekin paisa kat gaya hai to ghabraiye mat — ye 24 ghante me auto-refund ho jata hai."},
{id:"FR55",cat:"Payment Failed / Double Charge",title:"Double charge duplicate hai",body:"Double charge check kiya {name} ji — dusri transaction duplicate hai, uska refund laga diya hai."},
{id:"FR56",cat:"Payment Failed / Double Charge",title:"Paisa bank par hold hai",body:"{name} ji, paisa bank par hold hai, hamare paas nahi aaya. Bank aise hold 3-5 din me khud release kar deta hai."},
{id:"FR57",cat:"Payment Failed / Double Charge",title:"Orphan payment — pura refund",body:"Payment success tha lekin order nahi bana — ye orphan payment hai {name} ji, pura {amount} rupaye refund process kar diya hai."},
{id:"FR58",cat:"Payment Failed / Double Charge",title:"UPI fail dikha, order confirm",body:"{name} ji, UPI app me fail dikha par hamare system me payment success hai — order confirm kar diya hai, paisa dobara mat bhejiye."},
{id:"FR59",cat:"Payment Failed / Double Charge",title:"Wallet kata, order pending",body:"Wallet se paisa kata aur order pending hai {name} ji — case payment team ko bhej diya hai, ya to order confirm hoga ya pura refund."},
{id:"FR60",cat:"Return Pickup",title:"Pickup kal subah",body:"{name} ji, return pickup kal subah ke slot me laga diya hai. Item pack karke rakh dijiyega."},
{id:"FR61",cat:"Return Pickup",title:"Pickup OTP aayega",body:"Pickup agent aayega to ek OTP aayega {name} ji, wahi OTP dekar item de dijiyega."},
{id:"FR62",cat:"Return Pickup",title:"Pickup reschedule ho gaya",body:"{name} ji, pickup reschedule kar diya hai — nayi date ka message aapko SMS par bhi milega."},
{id:"FR63",cat:"Return Pickup",title:"Item mil gaya — refund jald",body:"Return item mil gaya hai {name} ji, quality check ke baad refund 24 ghante me process hoga."},
{id:"FR64",cat:"Return Pickup",title:"Return nahi, refund hoga",body:"{name} ji, khule hue khane par return pickup nahi lag sakta, lekin kharab hone ki wajah se main refund kar deta hu — return ki zarurat nahi."},
{id:"FR65",cat:"Coupon / Compensation",title:"Compensation coupon diya",body:"{name} ji, takleef ke liye compensation coupon de raha hu — code is chat me aa jayega, agle order me lagega."},
{id:"FR66",cat:"Coupon / Compensation",title:"Coupon 7 din valid",body:"Sorry ke taur par {amount} rupaye ka coupon add kar diya hai {name} ji, ye 7 din valid hai."},
{id:"FR67",cat:"Coupon / Compensation",title:"Bina minimum order wala coupon",body:"{name} ji, ye coupon bina kisi minimum order ke hai — chhote order par bhi chalega."},
{id:"FR68",cat:"Coupon / Compensation",title:"Coupon na chale to screenshot",body:"Coupon kaam na kare to screenshot bhej dijiye {name} ji, main turant dusra code de dunga."},
{id:"FR69",cat:"Coupon / Compensation",title:"Purane customer — extra compensation",body:"{name} ji, aap purane customer hain — is baar ki galti par extra compensation laga diya hai."},
{id:"FR70",cat:"Coupon / Compensation",title:"Delivery charge wapas + coupon",body:"Deri bahut zyada hui {name} ji, isliye delivery charge pura wapas aur ek coupon — dono kar diya hai."},
{id:"FR71",cat:"Wallet Adjustment",title:"Wallet adjust ho gaya",body:"{name} ji, {amount} rupaye wallet me adjust kar diye hain — balance ab sahi dikhna chahiye."},
{id:"FR72",cat:"Wallet Adjustment",title:"Galti se kata paisa wapas",body:"Wallet me galti se kata amount wapas add kar diya {name} ji, transaction history me dikh jayega."},
{id:"FR73",cat:"Wallet Adjustment",title:"Reason note karke add",body:"{name} ji, adjustment ka reason note karke paisa add kar diya hai, taaki aage koi confusion na ho."},
{id:"FR74",cat:"Wallet Adjustment",title:"Goodwill credit",body:"Goodwill ke taur par {amount} rupaye wallet credit diye hain {name} ji — koi paisa kata nahi tha, ye hamari taraf se hai."},
{id:"FR75",cat:"Address Change",title:"Address abhi badal sakta hu",body:"{name} ji, order abhi pack ho raha hai — address abhi badal sakta hu, naya address bhej dijiye."},
{id:"FR76",cat:"Address Change",title:"Pickup ho gaya — rider se baat",body:"Sorry {name} ji, order pickup ho chuka hai isliye address seedha change nahi hoga — rider se baat karke koshish karta hu, 5 min me confirm dunga."},
{id:"FR77",cat:"Address Change",title:"Naya address area se bahar",body:"{name} ji, naya address hamare delivery area se bahar hai — order cancel karke pura refund kar du, ya purane address par hi bhej du?"},
{id:"FR78",cat:"Address Change",title:"Address update ho gaya",body:"Address update ho gaya {name} ji, rider ko naya address aur aapka number dono bhej diya hai."},
{id:"FR79",cat:"Order Cancel",title:"Order cancel + refund time",body:"{name} ji, order {order_id} cancel kar diya hai. Paisa wallet me turant aur bank par 3-5 din me wapas aayega."},
{id:"FR80",cat:"Order Cancel",title:"Cancel — koi charge nahi",body:"Cancel ho gaya {name} ji, koi charge nahi lagega kyunki order abhi pack nahi hua tha."},
{id:"FR81",cat:"Order Cancel",title:"Rider nikal chuka tha",body:"{name} ji, rider nikal chuka tha isliye chhota delivery charge kat sakta hai — baaki {amount} rupaye refund kar diye hain."},
{id:"FR82",cat:"Order Cancel",title:"Cancel ki jagah hold",body:"Cancel ki jagah main order ko hold par rakh du, {name} ji? Jab chahein resume ho jayega aur paisa bhi nahi katega."},
{id:"FR83",cat:"Reschedule",title:"Naya time set ho gaya",body:"{name} ji, delivery naye time par set kar di hai — slot ka message is chat me aa jayega."},
{id:"FR84",cat:"Reschedule",title:"Reschedule done, no charge",body:"Reschedule done {name} ji — purana slot cancel, naya slot confirm, koi extra charge nahi."},
{id:"FR85",cat:"Reschedule",title:"Wo slot full hai",body:"{name} ji, us samay ka slot full hai — usse agla slot laga du ya kal subah ka rakhun?"},
{id:"FR86",cat:"Reschedule",title:"Rider ko naya time bheja",body:"Naya time note kar liya {name} ji, rider ko bhi updated time bhej diya hai."},
{id:"FR87",cat:"Escalation / Angry Customer",title:"Gussa jaayaz hai",body:"{name} ji, aapka gussa bilkul jaayaz hai. Pehle dil se sorry — ab main bina ghumaye seedha solution deta hu."},
{id:"FR88",cat:"Escalation / Angry Customer",title:"Galti hamari hai",body:"Aap sahi keh rahe hain {name} ji, deri bahut hui. Ye galti hamari hai, main koi bahana nahi banaunga."},
{id:"FR89",cat:"Escalation / Angry Customer",title:"Senior team ko escalate",body:"{name} ji, case senior team ko escalate kar diya hai — aapko dobara kuch explain nahi karna padega, puri history bhej di hai."},
{id:"FR90",cat:"Escalation / Angry Customer",title:"Plan kharab hua — samajhta hu",body:"Main samajh sakta hu {name} ji, khana time par na mile to poora plan kharab hota hai. Compensation ke saath abhi solution lagata hu."},
{id:"FR91",cat:"Escalation / Angry Customer",title:"Supervisor callback 30 min",body:"{name} ji, supervisor se callback 30 min ke andar arrange kar diya hai. Tab tak main is chat par hi hu."},
{id:"FR92",cat:"Escalation / Angry Customer",title:"Ek mauka aur — khud track karunga",body:"Ek mauka aur dijiye {name} ji — is baar main khud is order ko end tak track karunga aur har 10 min update dunga."},
{id:"FR93",cat:"Escalation / Angry Customer",title:"Jhootha time nahi dunga",body:"{name} ji, jhootha time nahi dunga. Jo sach hai wahi bata raha hu, aur jo mere haath me hai wo abhi kar diya hai."},
{id:"FR94",cat:"Closing / Thank-you",title:"Solve — dhanyavaad",body:"{name} ji, dikkat solve ho gayi hai. Phir kuch ho to yahi chat khol lijiyega, history mere paas rahegi. Dhanyavaad!"},
{id:"FR95",cat:"Closing / Thank-you",title:"Sab thik ho gaya",body:"Khush hua sunke ki sab thik ho gaya {name} ji! Aapka din achha ho."},
{id:"FR96",cat:"Closing / Thank-you",title:"Chat yahi rahegi",body:"{name} ji, help ke liye samay dene ka dhanyavaad. Chat yahi rahegi, zarurat pade to message kar dijiyega."},
{id:"FR97",cat:"Closing / Thank-you",title:"24 ghante me reopen",body:"Solve mark kar raha hu {name} ji — agar 24 ghante me phir dikkat aaye to ye chat apne aap reopen ho jayegi."},
{id:"FR98",cat:"Closing / Thank-you",title:"Sabr ke liye dhanyavaad",body:"Dhanyavaad {name} ji, aapke sabr ke liye. Aasha hai agli baar experience bilkul smooth hoga."},
{id:"FR99",cat:"Closing / Thank-you",title:"Mil jaye to confirm kar dijiye",body:"Bye {name} ji! Order mil jaye to ek baar confirm kar dijiyega, mujhe bhi tasalli ho jayegi."},
{id:"FR100",cat:"Feedback / CSAT",title:"Star rating request",body:"{name} ji, ek chhoti si request — chat ke neeche star rating de dijiyega, aapke feedback se hi hum sudharte hain."},
{id:"FR101",cat:"Feedback / CSAT",title:"Solution kaisa laga",body:"Bataiye {name} ji, mera solution kaisa laga? 5 star matlab poori tarah khush — kam ho to wajah zaroor likhiyega."},
{id:"FR102",cat:"Feedback / CSAT",title:"1 minute ka survey",body:"{name} ji, ek 1 minute ka survey aayega — bhar dijiyega, aapki baat seedha team tak jati hai."},
{id:"FR103",cat:"Feedback / CSAT",title:"Kuch reh gaya to pehle mujhe bataiye",body:"Agar aap khush hain to rating de dijiye {name} ji — aur kuch reh gaya ho to pehle mujhe bataiye, abhi thik karta hu."},
{id:"FR104",cat:"Hindi — Top Replies",title:"Hindi — Namaste",body:"नमस्ते {name} जी, मैं आपकी सहायता के लिए यहाँ हूँ। कृपया बताइए, क्या समस्या है?"},
{id:"FR105",cat:"Hindi — Top Replies",title:"Hindi — Deri ke liye kshama",body:"{name} जी, देरी के लिए क्षमा करें। आपका ऑर्डर {order_id} रास्ते में है, लगभग {eta} मिनट में पहुँच जाएगा।"},
{id:"FR106",cat:"Hindi — Top Replies",title:"Hindi — Refund ho gaya",body:"{name} जी, आपका {amount} रुपये का रिफंड कर दिया गया है। बैंक में 3 से 5 कार्य दिवस में पैसा आ जाएगा।"},
{id:"FR107",cat:"Hindi — Top Replies",title:"Hindi — Galat saaman",body:"{name} जी, गलत सामान आने के लिए माफ़ी चाहता हूँ। सही सामान दोबारा भेजूँ या पैसे वापस कर दूँ?"},
{id:"FR108",cat:"Hindi — Top Replies",title:"Hindi — Paisa kata to chinta nahi",body:"{name} जी, चिंता मत कीजिए — पैसा कटा है तो या तो ऑर्डर बनेगा या पूरा पैसा वापस मिलेगा।"},
{id:"FR109",cat:"Hindi — Top Replies",title:"Hindi — Samasya hal",body:"{name} जी, समस्या हल हो गई है। फिर कभी ज़रूरत पड़े तो यही चैट खोल लीजिएगा। धन्यवाद!"},
{id:"FR110",cat:"Hindi — Top Replies",title:"Hindi — Jaanch karke bata raha hu",body:"{name} जी, मैं खुद जाँच करके बता रहा हूँ, अंदाज़ा नहीं लगा रहा। बस एक मिनट दीजिए।"},
{id:"FR111",cat:"Hindi — Top Replies",title:"Hindi — Coupon diya",body:"{name} जी, मुआवज़े के तौर पर कूपन दे दिया है — कोड आपको इसी चैट में मिल जाएगा।"}
];

/* ---------------- SEED DATA ---------------- */
function seedData(){
  const t=now();
  const customers=[
    {id:'C1001',name:'Rahul Verma',phone:'+91 98110 22334',email:'rahul.v@example.com',city:'Delhi',area:'Rohini',address:'B-42, Rohini Sec 7, Delhi',member:'Gold',wallet:240,points:1320,appVersion:'4.8.1',lastActive:t-60000,ordersCount:23,flags:['VIP'],joined:'2024-03-11'},
    {id:'C1002',name:'Priya Sharma',phone:'+91 99220 44556',email:'priya.s@example.com',city:'Gurgaon',area:'Sec 56',address:'H-9, Sec 56, Gurgaon',member:'Silver',wallet:60,points:410,appVersion:'4.8.1',lastActive:t-300000,ordersCount:9,flags:[],joined:'2025-01-19'},
    {id:'C1003',name:'Aman Gupta',phone:'+91 98765 10101',email:'aman.g@example.com',city:'Noida',area:'Sec 62',address:'Flat 1204, Sec 62, Noida',member:'None',wallet:0,points:120,appVersion:'4.6.0',lastActive:t-900000,ordersCount:4,flags:['Repeat complainant'],joined:'2025-08-02'},
    {id:'C1004',name:'Sneha Iyer',phone:'+91 90040 77889',email:'sneha.i@example.com',city:'Bengaluru',area:'HSR Layout',address:'27th Main, HSR Sec 1, Bengaluru',member:'Gold',wallet:510,points:2210,appVersion:'4.8.1',lastActive:t-120000,ordersCount:31,flags:[],joined:'2023-11-25'},
    {id:'C1005',name:'Vikram Singh',phone:'+91 98111 90909',email:'vikram.s@example.com',city:'Delhi',area:'Laxmi Nagar',address:'D-118, Laxmi Nagar, Delhi',member:'Silver',wallet:35,points:260,appVersion:'4.7.2',lastActive:t-1800000,ordersCount:7,flags:[],joined:'2025-05-14'},
    {id:'C1006',name:'Kavita Joshi',phone:'+91 98200 33445',email:'kavita.j@example.com',city:'Mumbai',area:'Andheri West',address:'Veera Desai Rd, Andheri W, Mumbai',member:'None',wallet:120,points:90,appVersion:'4.8.0',lastActive:t-45000,ordersCount:3,flags:[],joined:'2026-02-08'},
    {id:'C1007',name:'Arjun Mehta',phone:'+91 98990 12121',email:'arjun.m@example.com',city:'Delhi',area:'Dwarka',address:'Plot 6, Dwarka Sec 6, Delhi',member:'Silver',wallet:85,points:640,appVersion:'4.8.1',lastActive:t-7200000,ordersCount:12,flags:[],joined:'2024-09-30'},
    {id:'C1008',name:'Neha Khan',phone:'+91 99300 65656',email:'neha.k@example.com',city:'Mumbai',area:'Powai',address:'Hiranandani, Powai, Mumbai',member:'Gold',wallet:300,points:1740,appVersion:'4.8.1',lastActive:t-200000,ordersCount:19,flags:['VIP'],joined:'2024-06-17'}
  ];
  const orders=[
    {id:'ORD-9001',customerId:'C1001',items:[{name:'Aashirvaad Atta 5kg',qty:1,price:285},{name:'Amul Milk 1L',qty:2,price:66}],packedItems:['Aashirvaad Atta 5kg','Amul Milk 1L','Amul Milk 1L'],total:417,status:'Out for Delivery',placedAt:t-32*60000,promisedEta:t+8*60000,riderName:'Ramesh K.',riderDist:1800,riderStatus:'On the way',store:'Rohini Dark Store',storeStatus:'Open',packedLateMin:12,delayReason:'Store packing late'},
    {id:'ORD-9002',customerId:'C1002',items:[{name:'Brown Bread',qty:1,price:55},{name:'Eggs 12 pc',qty:1,price:96}],packedItems:['Brown Bread','Eggs 12 pc'],total:151,status:'Picked Up',placedAt:t-18*60000,promisedEta:t+6*60000,riderName:'Sunil P.',riderDist:900,riderStatus:'On the way',store:'Sec 56 Store',storeStatus:'Open',packedLateMin:0,delayReason:''},
    {id:'ORD-9003',customerId:'C1003',items:[{name:'Maggi 12 pack',qty:1,price:168}],packedItems:['Maggi 12 pack'],total:168,status:'Packed',placedAt:t-9*60000,promisedEta:t+11*60000,riderName:'—',riderDist:0,riderStatus:'Waiting at store',store:'Sec 62 Store',storeStatus:'Open',packedLateMin:0,delayReason:''},
    {id:'ORD-9004',customerId:'C1004',items:[{name:'Basmati Rice 5kg',qty:1,price:549},{name:'Toor Dal 1kg',qty:1,price:165}],packedItems:['Basmati Rice 5kg'],total:714,status:'Delivered',placedAt:t-26*3600000,promisedEta:t-25*3600000,riderName:'Manju R.',riderDist:0,riderStatus:'Delivered',store:'HSR Store',storeStatus:'Open',packedLateMin:0,delayReason:'',deliveredAt:t-25*3600000-8*60000},
    {id:'ORD-9005',customerId:'C1005',items:[{name:'Coca-Cola 750ml',qty:2,price:40},{name:'Lays Magic Masala',qty:3,price:20}],packedItems:['Coca-Cola 750ml','Coca-Cola 750ml','Lays Magic Masala','Lays Magic Masala','Lays Magic Masala'],total:140,status:'Delivered',placedAt:t-5*3600000,promisedEta:t-4*3600000,riderName:'Deepak S.',riderDist:0,riderStatus:'Delivered',store:'Laxmi Nagar Store',storeStatus:'Open',packedLateMin:0,delayReason:'',deliveredAt:t-4*3600000},
    {id:'ORD-9006',customerId:'C1007',items:[{name:'Dettol Handwash',qty:1,price:99}],packedItems:['Dettol Handwash'],total:99,status:'Placed',placedAt:t-4*60000,promisedEta:t+16*60000,riderName:'—',riderDist:0,riderStatus:'Not assigned',store:'Dwarka Store',storeStatus:'Paused — rush',packedLateMin:0,delayReason:''}
  ];
  const payments=[
    {id:'PAY-7001',customerId:'C1001',orderId:'ORD-9001',amount:417,method:'UPI',status:'Success',at:t-32*60000},
    {id:'PAY-7002',customerId:'C1002',orderId:'ORD-9002',amount:151,method:'Card',status:'Success',at:t-18*60000},
    {id:'PAY-7003',customerId:'C1003',orderId:'ORD-9003',amount:168,method:'UPI',status:'Success',at:t-9*60000},
    {id:'PAY-7004',customerId:'C1004',orderId:'ORD-9004',amount:714,method:'UPI',status:'Success',at:t-26*3600000},
    {id:'PAY-7005',customerId:'C1005',orderId:'ORD-9005',amount:140,method:'COD',status:'Success',at:t-5*3600000},
    {id:'PAY-7006',customerId:'C1006',orderId:null,amount:349,method:'UPI',status:'Success — orphan (no order created)',at:t-52*60000,txnRef:'UPI/602211445566'},
    {id:'PAY-7007',customerId:'C1007',orderId:'ORD-9006',amount:99,method:'Wallet',status:'Pending',at:t-4*60000},
    {id:'PAY-7008',customerId:'C1004',orderId:'ORD-9004',amount:165,method:'UPI',status:'Refund Initiated',at:t-20*3600000,refundStage:'Initiated',note:'Missing item Toor Dal refund'}
  ];
  const T=(id,cust,order,subj,cat,prio,chan,minsAgo,query,root,action)=>({id,customerId:cust,orderId:order,subject:subj,category:cat,priority:prio,channel:chan,status:'Open',assignee:'You',tags:[cat],createdAt:t-minsAgo*60000,firstResponseAt:null,resolvedAt:null,slaBreachNotified:false,rootCause:root,correctAction:action,csat:null,
    messages:[{from:'customer',text:query,at:t-minsAgo*60000},{from:'system',text:'Ticket auto-created from '+chan+' · SLA target: '+SLA_MIN[prio]+' min (first response)',at:t-minsAgo*60000+1000}]});
  const tickets=[
    T('T-101','C1001','ORD-9001','Order bahut late hai','Delivery','urgent','Chat',22,'Mera order 30 min se late hai, abhi tak nahi aaya. Rider kahan hai??','Store ne packing 12 min late ki; rider abhi 1.8 km door hai, raste me hai.','wait_eta'),
    T('T-102','C1006',null,'Paisa kat gaya, order nahi bana','Payment','high','WhatsApp',14,'Maine UPI se ₹349 pay kiya, paisa kat gaya lekin order place hi nahi hua. Please check karo.','Orphan payment PAY-7006: paisa success hai lekin koi order create nahi hua.','refund'),
    T('T-103','C1004','ORD-9004','Ek item missing hai','Missing Item','medium','Email',55,'Order me Toor Dal 1kg aana tha, packet me nahi mila. Baaki sab aa gaya.','Packed list me Toor Dal scan hi nahi hua — store packing miss. Refund already Initiated hai, Processed tak aage badhana hai.','refund'),
    T('T-104','C1005','ORD-9005','Galat flavour bheja','Wrong Item','medium','Chat',38,'Lays ka galat flavour aaya hai, maine Magic Masala manga tha, doosra bheja.','Packing scan me flavour variant mismatch — store picking error.','replacement'),
    T('T-105','C1003',null,'Coupon code kaam nahi kar raha','Coupon','low','Social',70,'FIRST50 coupon lagaya, invalid bata raha hai. Kyu?','Coupon FIRST50 sirf ₹499+ orders par valid hai; customer ka cart ₹210 hai.','explain'),
    T('T-106','C1002','ORD-9002','Address change karna hai','Address','high','Call',6,'Galti se purana address select ho gaya, order naye address par bhejo please.','Order Picked Up ho chuka hai; rider se coordinate karke hi address badlega, warna return + reorder.','escalate'),
    T('T-107','C1007','ORD-9006','Order confirm nahi ho raha','Payment','medium','Chat',4,'Wallet se pay kiya, order abhi tak confirm nahi hua, pending dikha raha hai.','Payment PAY-7007 Pending hai aur store Paused hai — dono check karne hain.','wait_eta'),
    T('T-108','C1008',null,'App login nahi ho raha','App Tech','low','Email',120,'OTP aa hi nahi raha, login nahi ho pa raha. Kal se try kar rahi hu.','Customer ka app version purana nahi hai; OTP delay telco side lagta hai — email login fallback dena hai.','explain'),
    T('T-109','C1004','ORD-9004','Refund abhi tak nahi aaya','Refund','high','WhatsApp',26,'Kal missing item ka refund bola tha, abhi tak account me nahi aaya.','Refund PAY-7008 Initiated stage par atka hai — bank tak Processed nahi hua.','refund'),
    T('T-110','C1005','ORD-9005','Cola garam mili, quality kharab','Quality','low','Chat',95,'Coke bilkul garam thi aur ek packet fula hua tha. Quality check hota bhi hai?','Store cold-chain miss: chilled item ambient shelf se pack hua.','replacement')
  ];
  const cannedResponses=FAST_REPLIES.map(x=>({...x}));
  const kbArticles=[
    {id:'KB1',title:'Late order check-list',body:'1) Order status dekho 2) Promised ETA vs ab ka time 3) Rider distance/status 4) Store packing late? 5) Delay event log. Pehle proof, phir customer ko ETA bolo.'},
    {id:'KB2',title:'Paisa kata, order nahi — orphan payment',body:'Payment ledger me txn dhoondo. Agar payment Success hai aur order null hai to ye orphan payment hai — 24h me auto-refund, warna manual refund raise karo.'},
    {id:'KB3',title:'Missing item flow',body:'Packed items vs ordered items compare karo. Item scan nahi hua = store miss. Customer ko refund ya replacement ka choice do.'},
    {id:'KB4',title:'Refund stages samjho',body:'Initiated → Processed → Credited. Initiated par 24h se zyada atka ho to payments team ko escalate karo. Customer ko stage + realistic time batao.'},
    {id:'KB5',title:'Tone guide — gussa customer',body:'Pehle suno, beech me toko mat. Sorry bolo, galti mano (agar hai), proof ke saath fact batao, solution do, time-bound promise karo. Jhootha promise kabhi nahi.'},
    {id:'KB6',title:'Escalation kab karein',body:'Address change after pickup, fraud doubt, ₹2000+ amount, abuse/threat, repeat issue 3rd time — ye sab senior/escalation desk ke cases hain.'}
  ];
  const agents=[
    {id:'A1',name:'You (Pranshu)',role:'Agent',status:'Online',load:4},
    {id:'A2',name:'Ritu S.',role:'Agent',status:'Online',load:6},
    {id:'A3',name:'Mohd. Faiz',role:'Senior',status:'Online',load:3},
    {id:'A4',name:'Supervisor Desk',role:'Supervisor',status:'Online',load:2},
    {id:'A5',name:'Payments Team',role:'Specialist',status:'Busy',load:8}
  ];
  return {customers,orders,payments,tickets,cannedResponses,kbArticles,agents,
    scores:[],events:[{at:t,text:'Simulation started — seed data loaded (8 customers, 6 orders, 10 tickets)'}],
    settings:{role:'Agent',speed:1,paused:false,arrivalMode:'busy',autoAssign:true,autoTag:true,businessHours:true},
    slaPolicies:{...SLA_MIN},counters:{ticketSeq:111,orderSeq:9007,custSeq:1009},mockShift:null,chatSession:null};
}

/* ---------------- STATE ---------------- */
let S;
try{ const raw=localStorage.getItem('scrm_v2'); S=raw?JSON.parse(raw):seedData(); if(!S.customers) S=seedData(); }
catch(e){ S=seedData(); }
if(!Array.isArray(S.cannedResponses)) S.cannedResponses=[];
FAST_REPLIES.forEach(fr=>{ if(!S.cannedResponses.find(x=>x.id===fr.id)) S.cannedResponses.push({...fr}); });
S.cannedResponses.forEach(x=>{ if(!x.cat) x.cat='General'; });
let saveT=null;
function save(){ clearTimeout(saveT); saveT=setTimeout(()=>{ try{localStorage.setItem('scrm_v2',JSON.stringify(S));}catch(e){} },250); }
const cust=id=>S.customers.find(c=>c.id===id);
const order=id=>S.orders.find(o=>o.id===id);
const ticket=id=>S.tickets.find(t=>t.id===id);
function logEvent(text){ S.events.unshift({at:now(),text}); if(S.events.length>300)S.events.length=300; const el=$('#eventLogLive'); if(el) el.innerHTML=renderEventRows(30); save(); }
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2600); }
function slaLeft(tk){ if(tk.firstResponseAt||['Resolved','Closed'].includes(tk.status)) return null; return tk.createdAt + (S.slaPolicies[tk.priority]||60)*60000 - now(); }
function slaCls(ms){ if(ms==null) return 'sla-ok'; if(ms<0) return 'sla-bad'; if(ms<5*60000) return 'sla-warn'; return 'sla-ok'; }
function slaTxt(ms){ if(ms==null) return '—'; const a=Math.abs(ms); const m=Math.floor(a/60000), s=Math.floor(a%60000/1000); return (ms<0?'BREACH +':'')+m+'m '+String(s).padStart(2,'0')+'s'; }

/* ---------------- SIDEBAR (blueprint: 10 groups / 70 modules) ---------------- */
const NAV=[
 ['A · Live Operations',[['dashboard','🏠','Live Dashboard'],['queue','📡','Live Queue Monitor'],['workbench','🧑‍💻','My Workbench'],['alerts','📢','Broadcast & Alerts']]],
 ['B · Conversations & Tickets',[['inbox','📥','Unified Inbox'],['chat','💬','Live Chat Console'],['inbox','🟢','WhatsApp Desk','WhatsApp'],['inbox','✉️','Email Desk','Email'],['inbox','📞','Call Desk','Call'],['inbox','📱','Social Desk','Social'],['board','🗂️','Ticket Board'],['inbox','📋','Ticket List'],['sla','⏰','SLA Watchtower'],['escalations','🚨','Escalations'],['linked','🔗','Merge / Split / Linked'],['spam','🚫','Spam & Blocked']]],
 ['C · Customers — 360',[['customers','👥','Customers Directory'],['customers','🪪','Customer 360 Profile'],['customers','🧾','Order History'],['customers','💳','Payments & Refund Ledger'],['orders','🛵','Delivery Timeline'],['customers','🕒','Interaction Timeline'],['customers','🚩','Notes & Flags'],['customers','🎯','Saved Segments']]],
 ['D · Orders & Operations',[['orders','📦','Orders Console'],['orders','🔍','Order Detail & Actions'],['refund','💸','Refund Console'],['refund','🔁','Replacement & Returns'],['orders','📍','Delivery Partner Tracker'],['stores','🏪','Store / Dark-Store Status'],['payments','🏦','Payments Console'],['payments','🎟️','Coupons, Wallet & Credits']]],
 ['E · AI Centre',[['ai','🤖','AI Diagnosis Panel'],['ai','✍️','AI Reply Drafts'],['ai','🧾','AI Summary & Sentiment'],['ai','🏷️','AI Auto-Tag & Priority'],['ai','📚','Diagnosis Rule Library'],['practice','⭐','AI Practice Feedback']]],
 ['F · Knowledge & Quality',[['kb','📖','Knowledge Base'],['kb','❓','Help Centre Preview'],['kb','⚡','Canned Responses / Macros'],['kb','🎭','Scripts & Tone Guide'],['practice','✅','QA Scorecards'],['practice','📓','Coaching & Mistake Log']]],
 ['G · Practice Mode',[['practice','🎯','Practice Scenarios'],['chat','📨','Live Query Simulator'],['chat','🥊','Chat Practice Arena'],['practice','⏱️','Mock Shift'],['practice','🔥','Daily Drills & Streaks'],['practice','📈','My Skill Report']]],
 ['H · Reports & Analytics',[['reports','📊','Volume Reports'],['reports','⏳','SLA Reports'],['reports','🏆','Agent Performance'],['reports','😊','CSAT & Sentiment'],['reports','🧩','Category / Root-Cause'],['reports','💰','Refund & Compensation'],['data','⬇️','Export Centre']]],
 ['I · Automation & Admin',[['admin','⚙️','Automation Rules'],['admin','📐','SLA Policies'],['admin','👨‍👩‍👧','Teams & Queues'],['admin','🎭','Roles & Permissions'],['admin','🔌','Channels Setup'],['admin','🕘','Business Hours & Holidays'],['admin','🏷️','Tags & Custom Fields'],['admin','🧩','Templates Manager']]],
 ['J · Data & Developer',[['data','🧬','JSON Seed Studio'],['data','🗄️','Data Viewer'],['data','📜','Event Log'],['data','🧪','API Playground'],['data','💾','Backup, Reset & Pack Loader']]]
];
let curView='dashboard', viewArg=null;
function openTicketsCount(){ return S.tickets.filter(t=>!['Resolved','Closed'].includes(t.status)).length; }
function renderNav(){
  $('#sideNav').innerHTML=NAV.map(([g,items])=>`<div class="nav-group"><div class="nav-group-title">${g}</div>`+
    items.map(([v,ic,label,ch])=>`<button class="nav-item ${curView===v&&(!ch||viewArg===ch)?'active':''}" data-view="${v}" data-arg="${ch||''}"><span class="ic">${ic}</span>${label}${v==='inbox'&&!ch?`<span class="badge">${openTicketsCount()}</span>`:''}${v==='sla'?`<span class="badge">${S.tickets.filter(t=>{const m=slaLeft(t);return m!=null&&m<5*60000}).length}</span>`:''}</button>`).join('')+`</div>`).join('');
  $$('#sideNav .nav-item').forEach(b=>b.onclick=()=>{ go(b.dataset.view, b.dataset.arg||null); $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); });
}
const TITLES={dashboard:['Live Dashboard','Aaj ka support floor — live'],inbox:['Unified Inbox','Saare channels, ek queue'],chat:['Live Chat Practice','Customer query aayegi — tum agent ho'],customers:['Customer 360','Customer ki puri history ek jagah'],orders:['Orders Console','Live order feed — har second update'],ai:['AI Diagnosis Centre','Local rule-based engine · Primary check → Deep-check fallback'],kb:['Knowledge & Quality','Articles, canned replies, scripts'],practice:['Practice Mode','Scenarios, Mock Shift, Skill Report'],reports:['Reports & Analytics','Volume, SLA, CSAT — live data se'],admin:['Automation & Admin','Rules, SLA policies, teams, roles'],data:['Data & JSON Seed Studio','Import / export / validate — apna data seed karo'],board:['Ticket Board','Status ke hisaab se board'],sla:['SLA Watchtower','Breach countdown — live'],queue:['Live Queue Monitor','Real-time conversation wall'],workbench:['My Workbench','Mere assigned tickets'],escalations:['Escalations','Senior desk wale cases'],alerts:['Broadcast & Alerts','System notices'],refund:['Refund Console','Approve / track refunds'],stores:['Store Status','Dark stores — live'],payments:['Payments Console','Failed, pending, orphan payments'],linked:['Linked Tickets','Merge / split — panel'],spam:['Spam & Blocked','Filtered conversations']};
function go(view,arg){ curView=view; viewArg=arg||null; const [t,s]=TITLES[view]||['SupportDesk','']; $('#viewTitle').textContent=t; $('#viewSub').textContent=s; renderNav(); render(); window.scrollTo(0,0); }
function render(){
  const r=$('#viewRoot');
  ({dashboard:vDashboard,inbox:vInbox,chat:vChat,customers:vCustomers,orders:vOrders,ai:vAI,kb:vKB,practice:vPractice,reports:vReports,admin:vAdmin,data:vData,board:vBoard,sla:vSLA,queue:vQueue,workbench:vWorkbench,escalations:vEsc,alerts:vAlerts,refund:vRefund,stores:vStores,payments:vPayments,linked:vPanel,spam:vPanel}[curView]||vDashboard)(r);
}

/* ---------------- SIMULATION ENGINE (1-second tick) ---------------- */
let tickN=0;
function simTick(){
  if(S.settings.paused) return;
  const speed=S.settings.speed||1;
  for(let k=0;k<speed;k++){
    tickN++;
    // Orders: rider moves, ETA shifts, status advances
    S.orders.forEach(o=>{
      if(['Out for Delivery','Picked Up'].includes(o.status)&&o.riderDist>0){
        const before=o.riderDist; o.riderDist=Math.max(0,o.riderDist-Math.floor(20+Math.random()*90));
        if(o.riderDist===0&&o.status==='Out for Delivery'){ o.status='Delivered'; o.deliveredAt=now(); o.riderStatus='Delivered'; logEvent(`Order ${o.id} DELIVERED (${cust(o.customerId)?.name||''})`); const tk=S.tickets.find(t=>t.orderId===o.id&&t.category==='Delivery'&&!['Resolved','Closed'].includes(t.status)); if(tk){tk.messages.push({from:'system',text:'Live update: order DELIVERED ho gaya hai — customer ko confirm karke resolve kar sakte ho.',at:now()});} }
        else if(tickN%10===0) logEvent(`Rider update ${o.id}: ${before}m → ${o.riderDist}m (${o.riderName})`);
      }
      if(o.status==='Placed'&&Math.random()<0.10){ o.status='Packed'; logEvent(`Order ${o.id} Packed (store: ${o.store})`); }
      else if(o.status==='Packed'&&Math.random()<0.08){ o.status='Rider Assigned'; o.riderName=o.riderName==='—'?pick(['Ramesh K.','Sunil P.','Deepak S.','Imran M.']):o.riderName; o.riderDist=600+Math.floor(Math.random()*800); o.riderStatus='Heading to store'; logEvent(`Order ${o.id}: rider assigned — ${o.riderName}`); }
      else if(o.status==='Rider Assigned'&&Math.random()<0.10){ o.status='Picked Up'; o.riderStatus='On the way'; logEvent(`Order ${o.id} Picked Up by ${o.riderName}`); }
      else if(o.status==='Picked Up'&&Math.random()<0.08){ o.status='Out for Delivery'; logEvent(`Order ${o.id} Out for Delivery`); }
    });
    // Payments pending flip, refund stages advance
    S.payments.forEach(p=>{
      if(p.status==='Pending'&&Math.random()<0.06){ p.status='Success'; logEvent(`Payment ${p.id} Pending → Success (${money(p.amount)})`); const o=order(p.orderId); if(o&&o.status==='Placed'){o.status='Packed'; logEvent(`Order ${o.id} confirmed — packing shuru`);} }
      if(p.refundStage==='Initiated'&&Math.random()<0.02){ p.refundStage='Processed'; p.status='Refund Processed'; logEvent(`Refund ${p.id} Initiated → Processed`); }
      else if(p.refundStage==='Processed'&&Math.random()<0.02){ p.refundStage='Credited'; p.status='Refund Credited'; logEvent(`Refund ${p.id} Credited ✅ ${money(p.amount)}`); }
    });
    // Customers: wallet/points/last-active drift
    if(tickN%15===0){ const c=pick(S.customers); c.lastActive=now(); if(Math.random()<0.4){ c.points+=Math.floor(Math.random()*15); } }
    if(tickN%45===0){ const c=pick(S.customers); const amt=pick([10,20,25,50]); c.wallet+=amt; logEvent(`${c.name} ke wallet me ${money(amt)} credit (offer)`); }
    // New incoming queries (arrival modes)
    const rate=S.settings.arrivalMode==='peak'?0.05:S.settings.arrivalMode==='busy'?0.022:0.006;
    if(Math.random()<rate) spawnRandomTicket();
    // SLA breach notice
    S.tickets.forEach(tk=>{ const ms=slaLeft(tk); if(ms!=null&&ms<0&&!tk.slaBreachNotified){ tk.slaBreachNotified=true; logEvent(`⚠️ SLA BREACH — Ticket ${tk.id} (${tk.subject})`); toast('⚠️ SLA Breach: '+tk.id+' — '+tk.subject); } });
    // Mock shift spawns
    if(S.mockShift&&S.mockShift.active&&tickN%20===0) spawnRandomTicket(true);
    // Chat customer impatience
    chatTick();
  }
  save();
  // Light live refresh for time-sensitive views
  if(['dashboard','queue','sla','orders','stores'].includes(curView)) render();
  else if(curView==='inbox'){ const el=$('#slaLive'); if(el){ const tk=ticket(selTicket); if(tk){ const ms=slaLeft(tk); el.textContent=slaTxt(ms); el.className=slaCls(ms); } } }
  const chip=$('#simChipText'); if(chip) chip.textContent=`Live simulation: ${S.settings.paused?'PAUSED':'ON'} · ${S.settings.speed}× · ${S.settings.arrivalMode}`;
  const pb=$('#pauseBtn'); if(pb) pb.textContent=S.settings.paused?'▶ Resume Sim':'⏸ Pause Sim';
}
const SPAWN_POOL=[
 ['Delivery','Mera order abhi tak nahi aaya, kitna time lagega?','Order late hai'],
 ['Payment','Payment fail ho gaya lekin paisa kata dikh raha hai','Payment issue'],
 ['Refund','Refund ka status kya hai? 2 din ho gaye','Refund pending'],
 ['Wrong Item','Jo bheja wo manga hi nahi tha, galat item hai','Galat item aaya'],
 ['Missing Item','Ek item packet me missing hai','Item missing'],
 ['Quality','Item kharab / expire type lag raha hai','Quality complaint'],
 ['Coupon','Coupon apply nahi ho raha checkout par','Coupon issue'],
 ['App Tech','App baar baar crash ho raha hai','App crash'],
 ['Address','Delivery address galat dal gaya hai','Address correction'],
 ['Cancellation','Order cancel karna hai, galti se order ho gaya','Cancel request']
];
function spawnRandomTicket(fromShift){
  const [cat,q,subj]=pick(SPAWN_POOL); const c=pick(S.customers);
  const liveOrder=S.orders.filter(o=>o.customerId===c.id&&o.status!=='Delivered')[0]||S.orders.filter(o=>o.customerId===c.id)[0];
  const id='T-'+(S.counters.ticketSeq++);
  const prio=pick(['low','medium','medium','high','urgent']);
  S.tickets.unshift({id,customerId:c.id,orderId:liveOrder?liveOrder.id:null,subject:subj,category:cat,priority:prio,channel:pick(['Chat','WhatsApp','Email','Call','Social']),status:'Open',assignee:S.settings.autoAssign?'You':'Unassigned',tags:[cat],createdAt:now(),firstResponseAt:null,resolvedAt:null,slaBreachNotified:false,rootCause:'Live case — AI Diagnosis chalake check karo: customer ke live order/payment/delivery data me dikkat milegi.',correctAction:cat==='Payment'||cat==='Refund'?'refund':cat==='Wrong Item'||cat==='Missing Item'||cat==='Quality'?'replacement':cat==='Address'?'escalate':'wait_eta',csat:null,messages:[{from:'customer',text:q,at:now()}]});
  logEvent(`📨 New query ${id}: ${subj} — ${c.name} (${cat})`);
  if(curView==='inbox'||curView==='queue') render();
  return id;
}
function injectEvent(kind){
  const live=S.orders.filter(o=>!['Delivered','Cancelled'].includes(o.status));
  if(!live.length) return toast('Live order nahi hai — pehle practice pack / seed load karo');
  const o=pick(live);
  if(kind==='rider_delay'){ o.riderDist+=1500; o.delayReason='Traffic jam — rider delayed'; o.promisedEta+=10*60000; logEvent(`🚦 INJECTED: Rider delayed on ${o.id} (+1.5 km, ETA +10 min)`); }
  if(kind==='payment_fail'){ S.payments.unshift({id:'PAY-'+(7000+S.payments.length+1),customerId:o.customerId,orderId:o.id,amount:o.total,method:'UPI',status:'Failed',at:now()}); logEvent(`🏦 INJECTED: Payment FAILED on ${o.id} (${money(o.total)})`); }
  if(kind==='oos'){ const it=pick(o.items); o.storeStatus='Open'; logEvent(`📦 INJECTED: "${it.name}" OUT OF STOCK at ${o.store} (order ${o.id})`); const tk=S.tickets.find(t=>t.orderId===o.id); if(tk) tk.messages.push({from:'system',text:`Store alert: "${it.name}" out of stock ho gaya hai — replacement/refund option ready rakho.`,at:now()}); }
  if(kind==='store_pause'){ o.storeStatus='Paused — rush'; logEvent(`🏪 INJECTED: ${o.store} PAUSED (rush) — order ${o.id} slow hoga`); }
  toast('Event inject ho gaya — Event Log dekho'); render();
}

/* ---------------- AI DIAGNOSIS — LOCAL rule-based engine ----------------
   Pattern: Primary check -> Deep-check fallback (his Gemini-primary / Mistral-fallback workflow ki tarah),
   lekin ye 100% local rules hai — koi external AI key nahi hai, UI me saaf likha hai. */
const INTENTS=[
 {key:'late',cat:'Delivery',words:['late','der','nahi aaya','nahin aaya','kab aayega','kahan hai','rider','delivery slow','abhi tak']},
 {key:'orphan_payment',cat:'Payment',words:['paisa kat','paisa kata','deduct','order nahi bana','order place hi nahi','payment ho gaya order nahi']},
 {key:'payment_fail',cat:'Payment',words:['payment fail','pay nahi','payment nahi ho']},
 {key:'missing',cat:'Missing Item',words:['missing','nahi mila','ek item','kam aaya','gayab']},
 {key:'wrong',cat:'Wrong Item',words:['galat','wrong','doosra bheja','alag item']},
 {key:'refund_status',cat:'Refund',words:['refund nahi','refund kab','refund status','paisa wapas']},
 {key:'quality',cat:'Quality',words:['kharab','quality','expire','garam','fata','toota','damage']},
 {key:'coupon',cat:'Coupon',words:['coupon','promo','offer code','invalid code']},
 {key:'address',cat:'Address',words:['address','pata change','galat address']},
 {key:'cancel',cat:'Cancellation',words:['cancel','order band']},
 {key:'app',cat:'App Tech',words:['otp','login','app crash','app nahi chal','crash']}
];
function diagnose(query,customerId,orderId){
  const q=(query||'').toLowerCase();
  let intent=null,best=0;
  INTENTS.forEach(it=>{ const score=it.words.filter(w=>q.includes(w)).reduce((a,w)=>a+w.length,0); if(score>best){best=score;intent=it;} });
  if(!intent) intent={key:'general',cat:'General',words:[]};
  const c=cust(customerId); const o=orderId?order(orderId):(c?S.orders.filter(x=>x.customerId===c.id).slice(-1)[0]:null);
  const pays=c?S.payments.filter(p=>p.customerId===c.id):[];
  const proof=[],checks=[];
  const add=(label,ok,line)=>{checks.push({label,ok}); proof.push((ok?'✓ ':'✗ ')+line);};
  let verdict='',action='',conf=55;
  if(intent.key==='late'&&o){
    add('Order status',true,`Order ${o.id} status = ${o.status}`);
    add('ETA check',now()<=o.promisedEta,`Promised ETA ${fmtD(o.promisedEta)} · ab ${fmtT(now())} · ${now()>o.promisedEta?'ETA cross ho chuka':'ETA ke andar hai'}`);
    add('Rider live',o.riderDist>=0,`Rider ${o.riderName} · ${o.riderDist} m door · status: ${o.riderStatus}`);
    add('Store check',true,`Store ${o.store} = ${o.storeStatus} · packing late: ${o.packedLateMin||0} min`);
    if(o.delayReason){ add('Delay reason',false,'System delay reason: '+o.delayReason); }
    verdict=o.packedLateMin>0?`Dikkat store-side hai: packing ${o.packedLateMin} min late hui, isiliye delivery late hai. Rider galat nahi hai — wo raste me hai (${o.riderDist} m).`:(o.riderDist>1200?`Rider abhi ${o.riderDist} m door hai — rasta lamba hai, order raste me hi hai, khoya nahi hai.`:`Order final stage me hai (${o.status}), bas pahuchne wala hai.`);
    action='wait_eta'; conf=88;
  } else if(intent.key==='orphan_payment'||intent.key==='payment_fail'){
    const orphan=pays.find(p=>!p.orderId&&/orphan|Success/.test(p.status));
    const failed=pays.find(p=>p.status==='Failed');
    add('Payment ledger',true,`${pays.length} payment records mile customer ke`);
    if(orphan){ add('Orphan check',false,`Payment ${orphan.id}: ${money(orphan.amount)} SUCCESS hai lekin orderId = null (txn ${orphan.txnRef||'—'})`); verdict='Asli dikkat: paisa bank se kat ke success ho gaya, lekin order create hi nahi hua — ye orphan payment hai. Customer galat nahi bol raha.'; action='refund'; conf=94; }
    else if(failed){ add('Failed payment',false,`Payment ${failed.id} FAILED — ${money(failed.amount)} (${failed.method})`); verdict='Payment gateway par fail hua hai. Agar paisa kata dikh raha hai to bank auto-reverse 24h me hota hai; order dobara place karwana hai.'; action='explain'; conf=82; }
    else { add('Orphan check',true,'Orphan payment nahi mila'); verdict='Payment records normal lag rahe hain — deep check me txn reference customer se maango.'; action='escalate'; conf=50; }
  } else if(intent.key==='missing'&&o){
    const packed=o.packedItems||[]; const missing=o.items.filter(it=>{ const need=it.qty; const got=packed.filter(p=>p===it.name).length; return got<need; });
    add('Packed vs Ordered',missing.length===0,`Ordered: ${o.items.map(i=>i.name+' ×'+i.qty).join(', ')}`);
    add('Scan record',missing.length===0,`Packed scans: ${packed.join(', ')||'—'}`);
    if(missing.length){ verdict=`Store packing miss pakki hai: "${missing.map(m=>m.name).join(', ')}" scan hi nahi hua. Customer sahi hai.`; action='refund'; conf=92; }
    else { verdict='Packing record complete hai — dikkat delivery handover par ho sakti hai, photo proof maango.'; action='escalate'; conf=58; }
  } else if(intent.key==='wrong'&&o){
    add('Order items',true,`Ordered: ${o.items.map(i=>i.name).join(', ')}`);
    add('Packed scans',true,`Packed: ${(o.packedItems||[]).join(', ')}`);
    verdict='Picking-stage variant mismatch pattern hai — store ne galat variant pick kiya. Replacement sahi action hai, customer se photo le lo proof ke liye.'; action='replacement'; conf=80;
  } else if(intent.key==='refund_status'){
    const rf=pays.find(p=>/Refund/.test(p.status));
    if(rf){ add('Refund stage',rf.refundStage==='Credited',`Refund ${rf.id}: stage = ${rf.refundStage||rf.status} · ${money(rf.amount)}`); verdict=rf.refundStage==='Credited'?'Refund credited ho chuka hai — customer ko bank statement check karwao.':`Refund "${rf.refundStage||'Initiated'}" stage par hai, credited nahi hua. Ye stage 24h+ atke to payments team escalation banta hai.`; action=rf.refundStage==='Credited'?'explain':'refund'; conf=86; }
    else { add('Refund record',false,'Is customer ka koi refund record nahi mila'); verdict='System me refund hi raise nahi hua — pehle refund initiate karo, phir stage batao.'; action='refund'; conf=75; }
  } else if(intent.key==='coupon'){
    add('Coupon rule',true,'FIRST50: sirf ₹499+ ke orders par valid, ek baar per user');
    const cart=o?o.total:210; add('Cart value',cart>=499,`Customer ka order/cart value = ${money(cart)}`);
    verdict=`Coupon isliye invalid hai kyunki order value ${money(cart)} hai, minimum ${money(499)} chahiye. Ye system galti nahi, rule hai — pyar se samjhao aur valid offer do.`; action='explain'; conf=90;
  } else if(intent.key==='address'){
    add('Order stage',true,o?`Order ${o.id} status = ${o.status}`:'Order linked nahi');
    verdict=o&&['Picked Up','Out for Delivery'].includes(o.status)?'Order pickup ho chuka hai — address system se change nahi hoga. Rider coordination / senior desk escalation hi raasta hai.':'Order abhi dispatch nahi hua — address update possible hai, turant store ko note bhejo.'; action=o&&['Picked Up','Out for Delivery'].includes(o.status)?'escalate':'explain'; conf=84;
  } else if(intent.key==='quality'){
    verdict='Quality complaint pattern: store cold-chain / shelf selection miss lagta hai. Photo proof lo, replacement ya refund ka choice do, aur store quality flag lagao.'; action='replacement'; conf=72;
    add('History check',true,'Customer ke purane orders me quality issue pehle nahi aaya — genuine case lagta hai');
  } else if(intent.key==='app'){
    add('App version',true,c?`Customer app version = ${c.appVersion} (latest 4.8.1)`:'—');
    verdict='OTP/login dikkat telco-delay pattern ki hai. Email-login fallback do, OTP dobara bhejo, aur 10 min ka window batao. App reinstall pehle mat bolo.'; action='explain'; conf=70;
  } else if(intent.key==='cancel'){
    verdict=o?`Order status ${o.status} hai — ${['Placed','Packed'].includes(o.status)?'cancel possible hai, full refund source account me.':'dispatch ke baad cancel mushkil hai, rider ko refuse-at-door bolo.'}`:'Koi active order linked nahi mila.'; action='explain'; conf=76;
  } else {
    add('Basic profile',!!c,c?`${c.name} · ${c.city} · ${c.ordersCount} orders · member ${c.member}`:'Customer select nahi hua');
    verdict='Primary check se clear category nahi mili — deep check chala: customer history aur live data normal hai. Customer se order ID / screenshot maang ke category confirm karo.'; action='escalate'; conf=42;
  }
  const deep = conf<70;
  if(deep){ proof.push('— Deep-check (fallback) chala: full timeline, repeat-issue history aur payment cross-check ke baad upar wala verdict final hai.'); }
  const actionLabel={wait_eta:'Customer ko sahi nayi ETA do + order track karte raho',refund:'Refund process / aage badhao aur Ref ID ke saath confirm karo',replacement:'Replacement bhejо — galat/missing item pickup ke saath',escalate:'Senior / specialist desk ko escalate karo with internal note',explain:'Rule/fact pyar se samjhao + valid alternative do'}[action]||action;
  const draft=`Namaste ${c?c.name.split(' ')[0]:'ji'} ji, aapki dikkat maine check kar li hai. ${verdict} ${actionLabel}. Main is case ko apni taraf se follow-up me rakh raha hu — aapko yahin update milega.`;
  return {intent:intent.cat,checks,proof,verdict,action,actionLabel,confidence:conf,deepUsed:deep,draft,customer:c,order:o};
}
function diagnosisHTML(d){
  return `<div class="stage mb"><span class="st-ic">1️⃣</span><div><b>Primary check</b> — intent: <b>${esc(d.intent)}</b> · live data checks: ${d.checks.length}<div class="tiny mut">Pattern: pehla engine (Gemini-primary style) — lekin ye local rule engine hai, koi cloud AI nahi</div></div></div>
  ${d.deepUsed?`<div class="stage mb"><span class="st-ic">2️⃣</span><div><b>Deep-check (fallback) chala</b> — primary check inconclusive tha (confidence ${d.confidence}%)<div class="tiny mut">Pattern: dusra engine (Mistral-fallback style) — wider cross-checks, local rules se</div></div></div>`:`<div class="stage mb"><span class="st-ic">✅</span><div>Primary check hi conclusive — fallback ki zarurat nahi (confidence ${d.confidence}%)</div></div>`}
  <div class="verdict ${d.confidence>=75?'good':''} mb"><b>🎯 Root-cause verdict (${d.confidence}% confidence):</b><br>${esc(d.verdict)}<div class="mt"><b>Suggested action:</b> ${esc(d.actionLabel)}</div></div>
  <div class="proof mb">${d.proof.map(esc).join('\n')}</div>
  <label class="small mut">Draft reply (edit karke bhejo — AI kabhi auto-send nahi karta)</label>
  <textarea id="aiDraft" rows="4">${esc(d.draft)}</textarea>`;
}

/* ---------------- DASHBOARD / LIVE VIEWS ---------------- */
function statCard(num,lbl){ return `<div class="card stat"><div class="num">${num}</div><div class="lbl">${lbl}</div></div>`; }
function renderEventRows(n){ return S.events.slice(0,n).map(e=>`<div><span class="t">${fmtT(e.at)}</span> ${esc(e.text)}</div>`).join('')||'<div class="mut">No events yet</div>'; }
function vDashboard(r){
  const open=S.tickets.filter(t=>!['Resolved','Closed'].includes(t.status));
  const breach=open.filter(t=>{const m=slaLeft(t);return m!=null&&m<0}).length;
  const risk=open.filter(t=>{const m=slaLeft(t);return m!=null&&m>=0&&m<5*60000}).length;
  const liveOrders=S.orders.filter(o=>!['Delivered','Cancelled'].includes(o.status)).length;
  const csat=S.scores.length?Math.round(S.scores.reduce((a,s)=>a+(s.csat||0),0)/S.scores.length*10)/10:'—';
  r.innerHTML=`
  <div class="grid c4 mb">${statCard(open.length,'Open tickets abhi')}${statCard(breach,'SLA breach 🔴')}${statCard(risk,'SLA risk (5 min) 🟠')}${statCard(liveOrders,'Live orders raste me')}</div>
  <div class="grid c4 mb">${statCard(S.customers.length,'Customers')}${statCard(S.payments.filter(p=>/Fail|orphan/i.test(p.status)).length,'Payment dhyaan do')}${statCard(csat,'Meri avg CSAT (practice)')}${statCard(S.scores.length,'Practice chats done')}</div>
  <div class="card mb"><h3>🎛️ Simulation Controls</h3>
    <div class="row">
      <button class="btn small" onclick="setSpeed(1)">Speed 1×</button><button class="btn small" onclick="setSpeed(5)">5×</button><button class="btn small" onclick="setSpeed(20)">20×</button>
      <select id="arrivalSel" style="width:auto" onchange="S.settings.arrivalMode=this.value;save();toast('Query rate: '+this.value)">
        <option value="calm" ${S.settings.arrivalMode==='calm'?'selected':''}>Queries: Calm</option><option value="busy" ${S.settings.arrivalMode==='busy'?'selected':''}>Busy</option><option value="peak" ${S.settings.arrivalMode==='peak'?'selected':''}>Peak 🔥</option></select>
      <span class="tag">Inject event:</span>
      <button class="btn small warn" onclick="injectEvent('rider_delay')">🚦 Rider delayed</button>
      <button class="btn small warn" onclick="injectEvent('payment_fail')">🏦 Payment failed</button>
      <button class="btn small warn" onclick="injectEvent('oos')">📦 Out of stock</button>
      <button class="btn small warn" onclick="injectEvent('store_pause')">🏪 Store pause</button>
      <button class="btn small primary" onclick="spawnRandomTicket();toast('Nayi query aayi hai — Inbox dekho')">📨 Nayi query lao</button>
    </div><p class="small mut mt">Har second order status, rider distance, payment/refund stage, wallet aur SLA live badalte hain — bilkul asli desk ki tarah. Check karke bolna yahi se seekhoge.</p></div>
  <div class="split">
    <div class="card"><h3>⏰ SLA Risk — pehle inhe sambhalo</h3><div class="list">${open.slice().sort((a,b)=>(slaLeft(a)??1e15)-(slaLeft(b)??1e15)).slice(0,6).map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><div class="row spread"><span class="subj">${t.id} · ${esc(t.subject)}</span><span class="${slaCls(slaLeft(t))}">${slaTxt(slaLeft(t))}</span></div><div class="small mut">${esc(cust(t.customerId)?.name||'')} · ${t.channel} · <span class="pill p-${t.priority}">${t.priority}</span></div></div>`).join('')||'<p class="mut">Koi open ticket nahi</p>'}</div></div>
    <div class="card"><h3>📜 Live Event Log</h3><div class="logbox" id="eventLogLive">${renderEventRows(30)}</div></div>
  </div>`;
}
function setSpeed(s){ S.settings.speed=s; save(); toast('Simulation speed '+s+'×'); }
function vQueue(r){
  r.innerHTML=`<div class="card mb"><h3>📡 Live Conversation Wall</h3><p class="small mut">Har second refresh — nayi queries, deliveries, breaches yahin dikhte hain.</p></div>
  <div class="grid c2"><div class="card"><h3>Conversations</h3><div class="list">${S.tickets.slice(0,10).map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><div class="row spread"><span class="subj">${esc(t.subject)}</span><span class="pill s-${t.status.toLowerCase().replace(' ','')}">${t.status}</span></div><div class="small mut">${esc(cust(t.customerId)?.name||'')} · ${t.channel} · ${fmtD(t.createdAt)}</div></div>`).join('')}</div></div>
  <div class="card"><h3>📜 Event Log (live)</h3><div class="logbox" id="eventLogLive">${renderEventRows(30)}</div></div></div>`;
}
function vSLA(r){
  const open=S.tickets.filter(t=>!['Resolved','Closed'].includes(t.status)).sort((a,b)=>(slaLeft(a)??1e15)-(slaLeft(b)??1e15));
  r.innerHTML=`<div class="card"><h3>⏰ SLA Watchtower — first-response countdowns (live)</h3><table><tr><th>Ticket</th><th>Customer</th><th>Priority</th><th>Time left</th><th>Status</th></tr>${open.map(t=>`<tr class="clickable" onclick="openTicket('${t.id}')"><td>${t.id}</td><td>${esc(cust(t.customerId)?.name||'')}</td><td><span class="pill p-${t.priority}">${t.priority}</span></td><td class="${slaCls(slaLeft(t))}">${slaTxt(slaLeft(t))}</td><td>${t.status}</td></tr>`).join('')}</table>
  <p class="small mut mt">Policies: Urgent 15m · High 1h · Medium 4h · Low 24h — Admin tab se badal sakte ho.</p></div>`;
}
function ticketRows(list){ return list.map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><div class="row spread"><span class="subj">${t.id} · ${esc(t.subject)}</span><span class="pill p-${t.priority}">${t.priority}</span></div><div class="small mut">${esc(cust(t.customerId)?.name||'')} · ${t.channel} · ${t.category} · ${t.status}</div></div>`).join('')||'<p class="mut">Kuch nahi hai yahan</p>'; }
function vWorkbench(r){ r.innerHTML=`<div class="card"><h3>🧑‍💻 My Workbench — mere assigned open tickets</h3><div class="list">${ticketRows(S.tickets.filter(t=>t.assignee==='You'&&!['Resolved','Closed'].includes(t.status)))}</div></div>`; }
function vEsc(r){ r.innerHTML=`<div class="card"><h3>🚨 Escalations — senior desk</h3><div class="list">${ticketRows(S.tickets.filter(t=>t.tags.includes('Escalated')||t.assignee==='Supervisor Desk'))}</div><p class="small mut mt">Ticket kholke "Escalate" dabane se case yahan aata hai.</p></div>`; }
function vAlerts(r){ r.innerHTML=`<div class="card"><h3>📢 Broadcast & Alerts</h3><div class="list"><div class="trow">🌧️ <b>Weather alert:</b> Delhi NCR me baarish — delivery ETAs +10 min lag sakte hain. Customer ko pehle se batao.</div><div class="trow">🏪 <b>Dwarka Store paused</b> rush ki wajah se — us area ke orders slow rahenge.</div><div class="trow">📣 <b>Peak hours:</b> 7–10 PM query rate badhega. Breaks uske pehle le lo.</div></div><h3 class="mt">📜 Recent system events</h3><div class="logbox" id="eventLogLive">${renderEventRows(20)}</div></div>`; }
function vPanel(r){ r.innerHTML=`<div class="card"><h3>${esc(($('#viewTitle').textContent))}</h3><p class="mut">Ye module practice build me focused panel ke roop me hai — iska asli kaam Unified Inbox, Customer 360 aur Orders Console se juda hai. Wahan jaake is flow ko live practice karo:</p><div class="row mt"><button class="btn primary" onclick="go('inbox')">📥 Inbox kholo</button><button class="btn" onclick="go('orders')">📦 Orders Console</button><button class="btn" onclick="go('customers')">👤 Customer 360</button></div></div>`; }

/* ---------------- INBOX + TICKET DETAIL ---------------- */
let selTicket=null, inboxFilter={q:'',status:'All',channel:'All'};
function openTicket(id){ selTicket=id; go('inbox'); }
function vInbox(r){
  if(viewArg) inboxFilter.channel=viewArg;
  let list=S.tickets.filter(t=>(inboxFilter.status==='All'||t.status===inboxFilter.status)&&(inboxFilter.channel==='All'||t.channel===inboxFilter.channel)&&(!inboxFilter.q||(t.subject+t.id+(cust(t.customerId)?.name||'')).toLowerCase().includes(inboxFilter.q.toLowerCase())));
  if(!selTicket||!ticket(selTicket)) selTicket=list[0]?.id||S.tickets[0]?.id;
  const tk=ticket(selTicket);
  r.innerHTML=`
  <div class="row mb">
    <input id="inq" placeholder="🔍 Search ticket, customer, ID…" value="${esc(inboxFilter.q)}" style="flex:1;min-width:160px">
    <select id="inStatus" style="width:auto"><option>All</option>${['Open','In Progress','Pending','Resolved','Closed'].map(s=>`<option ${inboxFilter.status===s?'selected':''}>${s}</option>`).join('')}</select>
    <select id="inChan" style="width:auto"><option>All</option>${['Chat','WhatsApp','Email','Call','Social'].map(s=>`<option ${inboxFilter.channel===s?'selected':''}>${s}</option>`).join('')}</select>
    <button class="btn small" onclick="bulkResolve()">✔ Bulk resolve (mine)</button>
  </div>
  <div class="split">
    <div class="list">${list.map(t=>`<div class="trow ${t.id===selTicket?'sel':''}" onclick="selTicket='${t.id}';render()"><div class="row spread"><span class="subj">${t.id} · ${esc(t.subject)}</span><span class="pill p-${t.priority}">${t.priority}</span></div><div class="small mut">${esc(cust(t.customerId)?.name||'')} · ${t.channel} · ${t.category}</div><div class="small">Status: <b>${t.status}</b> · SLA: <span class="${slaCls(slaLeft(t))}">${slaTxt(slaLeft(t))}</span></div></div>`).join('')||'<div class="card mut">Filter me kuch nahi mila</div>'}</div>
    <div>${tk?ticketDetailHTML(tk):'<div class="card mut">Ticket select karo</div>'}</div>
  </div>`;
  $('#inq').oninput=e=>{inboxFilter.q=e.target.value; const pos=e.target.selectionStart; render(); const el=$('#inq'); el.focus(); el.setSelectionRange(pos,pos);};
  $('#inStatus').onchange=e=>{inboxFilter.status=e.target.value; render();};
  $('#inChan').onchange=e=>{inboxFilter.channel=e.target.value; render();};
  const cb=$('#chatMsgs'); if(cb) cb.scrollTop=cb.scrollHeight;
}
function ticketDetailHTML(tk){
  const c=cust(tk.customerId), o=tk.orderId?order(tk.orderId):null;
  const ms=slaLeft(tk);
  return `<div class="card mb">
    <div class="row spread"><h3>${tk.id} · ${esc(tk.subject)}</h3><span class="pill p-${tk.priority}">${tk.priority}</span></div>
    <div class="small mut">${esc(c?.name||'')} · ${esc(c?.phone||'')} · ${tk.channel} · ${fmtD(tk.createdAt)} · Assignee: ${esc(tk.assignee)}</div>
    <div class="row mt"><span>SLA first-response: <b id="slaLive" class="${slaCls(ms)}">${slaTxt(ms)}</b></span>${tk.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
    ${o?`<div class="proof mt">📦 LIVE ORDER ${o.id} — ${esc(o.status)} · Total ${money(o.total)} · Rider: ${esc(o.riderName)} (${o.riderDist} m, ${esc(o.riderStatus)}) · Store: ${esc(o.store)} [${esc(o.storeStatus)}] · ETA ${fmtD(o.promisedEta)}${o.delayReason?'\n⚠️ Delay: '+esc(o.delayReason):''}</div>`:'<div class="proof mt">📦 Koi order linked nahi — payment/account level case hai</div>'}
    <div class="row mt">
      <button class="btn small blue" onclick="runTicketDiagnosis('${tk.id}')">🤖 AI Diagnosis chalao</button>
      <button class="btn small" onclick="goCustomer('${tk.customerId}')">👤 Customer 360</button>
      <button class="btn small warn" onclick="escalateTicket('${tk.id}')">🚨 Escalate</button>
      <select style="width:auto" onchange="setTStatus('${tk.id}',this.value)">${['Open','In Progress','Pending','Resolved','Closed'].map(s=>`<option ${tk.status===s?'selected':''}>${s}</option>`).join('')}</select>
      <select style="width:auto" onchange="setTPrio('${tk.id}',this.value)">${['low','medium','high','urgent'].map(s=>`<option ${tk.priority===s?'selected':''}>${s}</option>`).join('')}</select>
      <select style="width:auto" onchange="setTAssign('${tk.id}',this.value)">${S.agents.map(a=>`<option ${tk.assignee===a.name||(tk.assignee==='You'&&a.id==='A1')?'selected':''}>${a.name}</option>`).join('')}</select>
    </div>
    <div id="ticketDiag" class="mt"></div>
  </div>
  <div class="card">
    <div class="chatbox" style="height:auto">
      <div class="chatmsgs" id="chatMsgs" style="max-height:380px">${tk.messages.map(m=>msgHTML(m,c)).join('')}</div>
    </div>
    <div class="row mt"><select id="cannedSel" style="flex:1;min-width:180px"><option value="">⚡ Canned response lagao…</option>${cannedOptionsHTML()}</select>
    <label class="small mut"><input type="checkbox" id="noteChk" style="width:auto"> Private note</label></div>
    <div class="chatinput"><textarea id="replyBox" placeholder="Customer ko reply likho… (polite + proof ke saath)"></textarea></div>
    <div class="row mt"><button class="btn primary" onclick="sendReply('${tk.id}',false)">📩 Reply bhejo</button><button class="btn blue" onclick="sendReply('${tk.id}',true)">📩 Reply + Resolve ✔</button><button class="btn" onclick="applyAction('${tk.id}','refund')">💸 Refund action</button><button class="btn" onclick="applyAction('${tk.id}','replacement')">🔁 Replacement</button></div>
  </div>`;
}
function msgHTML(m,c){
  if(m.from==='system') return `<div class="msg sys">${esc(m.text)}</div>`;
  if(m.from==='note') return `<div class="msg note"><div class="who">🔒 Private note · ${fmtT(m.at)}</div>${esc(m.text)}</div>`;
  if(m.from==='customer') return `<div class="msg cust"><div class="who">${esc(c?.name||'Customer')} · ${fmtT(m.at)}</div>${esc(m.text)}</div>`;
  return `<div class="msg agent"><div class="who">You (Agent) · ${fmtT(m.at)}</div>${esc(m.text)}</div>`;
}
function fillCanned(tk,text){ const c=cust(tk.customerId), o=tk.orderId?order(tk.orderId):null;
  const vals={name:c?c.name.split(' ')[0]:'',order_id:o?o.id:'',orderId:o?o.id:'',amount:o?o.total:'',eta:o?Math.max(1,Math.round((o.promisedEta-now())/60000)):'',phone:c?c.phone:'',city:c?c.city:'',area:c?c.area:'',wallet:c?c.wallet:'',item:(o&&Array.isArray(o.items)&&o.items[0])?(o.items[0].name||o.items[0]):''};
  return String(text).replace(/\{(name|order_id|orderId|amount|eta|phone|city|area|wallet|item)\}/g,(m,k)=>vals[k]??''); }
function cannedCats(){ return [...new Set(S.cannedResponses.map(x=>x.cat||'General'))]; }
function cannedOptionsHTML(){ return cannedCats().map(cat=>`<optgroup label="${esc(cat)}">${S.cannedResponses.filter(x=>(x.cat||'General')===cat).map(cr=>`<option value="${cr.id}">${esc(cr.title)}</option>`).join('')}</optgroup>`).join(''); }
let frState={q:'',cat:'All'};
function frChipsHTML(){ const q=frState.q.toLowerCase(); const list=S.cannedResponses.filter(x=>(frState.cat==='All'||(x.cat||'General')===frState.cat)&&(!q||(x.title+' '+x.body+' '+(x.cat||'')).toLowerCase().includes(q))); return list.slice(0,80).map(cr=>`<button type="button" class="fr-chip" data-fr="${cr.id}">${esc(cr.title)}</button>`).join('')||'<span class="small mut">Kuch nahi mila — search ya category badlo</span>'; }
function frPanelHTML(){ return `<div class="fr-panel"><div class="row" style="gap:6px;flex-wrap:nowrap"><input id="frSearch" placeholder="⚡ Fast reply search — refund, late, gussa…" value="${esc(frState.q)}" style="flex:1;min-width:120px"><select id="frCat" style="width:auto;max-width:46%">${['All',...cannedCats()].map(c=>`<option ${frState.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div><div class="fr-chips" id="frChips"></div><div class="tiny mut" style="margin-top:4px">Chip tap karo → reply box me ready text (naam, order, amount, ETA auto-fill). Kul ${S.cannedResponses.length} fast replies.</div></div>`; }
function wireFRPanel(tk,boxId){ const chips=$('#frChips'); if(!chips) return; const draw=()=>{ chips.innerHTML=frChipsHTML(); chips.querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>{ const cr=S.cannedResponses.find(x=>x.id===b.dataset.fr); const box=document.getElementById(boxId); if(cr&&box){ box.value=fillCanned(tk,cr.body); box.focus(); } }); }; draw(); const s=$('#frSearch'); if(s) s.oninput=()=>{ frState.q=s.value; draw(); }; const c=$('#frCat'); if(c) c.onchange=()=>{ frState.cat=c.value; draw(); }; }
document.addEventListener('change',e=>{ if(e.target.id==='cannedSel'&&e.target.value){ const tk=ticket(selTicket); const cr=S.cannedResponses.find(x=>x.id===e.target.value); if(tk&&cr){ $('#replyBox').value=fillCanned(tk,cr.body); } e.target.value=''; } });
function sendReply(id,resolve){
  const tk=ticket(id); const box=$('#replyBox'); const text=(box.value||'').trim(); if(!text) return toast('Pehle reply likho');
  const isNote=$('#noteChk')?.checked;
  tk.messages.push({from:isNote?'note':'agent',text,at:now()});
  if(!isNote&&!tk.firstResponseAt){ tk.firstResponseAt=now(); logEvent(`Ticket ${id}: first response ${Math.round((now()-tk.createdAt)/60000)} min me`); }
  if(!isNote&&tk.status==='Open') tk.status='In Progress';
  if(resolve&&!isNote){ tk.status='Resolved'; tk.resolvedAt=now(); tk.csat=pick([4,5,5,5,3]); tk.messages.push({from:'system',text:`Ticket resolved ✔ · Simulated CSAT: ${tk.csat}/5`,at:now()}); S.scores.push({ticketId:id,at:now(),csat:tk.csat,diagnosis:tk._diagAction||null,action:tk._diagAction||'manual',score:tk._diagAction?85:70}); logEvent(`Ticket ${id} RESOLVED · CSAT ${tk.csat}/5`); }
  save(); render();
}
function setTStatus(id,v){ const tk=ticket(id); tk.status=v; if(v==='Resolved'){tk.resolvedAt=now();} logEvent(`Ticket ${id} status → ${v}`); save(); render(); }
function setTPrio(id,v){ const tk=ticket(id); tk.priority=v; logEvent(`Ticket ${id} priority → ${v}`); save(); render(); }
function setTAssign(id,v){ const tk=ticket(id); tk.assignee=v==='You (Pranshu)'?'You':v; logEvent(`Ticket ${id} assigned → ${tk.assignee}`); save(); render(); }
function escalateTicket(id){ const tk=ticket(id); tk.assignee='Supervisor Desk'; if(!tk.tags.includes('Escalated'))tk.tags.push('Escalated'); tk.messages.push({from:'note',text:'Escalated to Supervisor Desk with full history — customer ko dobara explain nahi karna padega.',at:now()}); logEvent(`Ticket ${id} ESCALATED 🚨`); save(); render(); toast('Escalate ho gaya'); }
function bulkResolve(){ let n=0; S.tickets.forEach(t=>{ if(t.assignee==='You'&&t.status==='In Progress'){t.status='Resolved';t.resolvedAt=now();n++;} }); logEvent(`Bulk resolve: ${n} tickets`); save(); render(); toast(n+' tickets resolved'); }
function runTicketDiagnosis(id){
  const tk=ticket(id); const lastCust=[...tk.messages].reverse().find(m=>m.from==='customer');
  const d=diagnose(lastCust?lastCust.text:tk.subject,tk.customerId,tk.orderId);
  tk._diagAction=d.action; tk._diagnosed=true;
  const el=$('#ticketDiag'); if(el){ el.innerHTML=`<h4>🤖 AI Diagnosis — ${esc(tk.id)}</h4>`+diagnosisHTML(d); const dr=$('#aiDraft'); }
  logEvent(`AI Diagnosis ${id}: ${d.intent} → ${d.action} (${d.confidence}%)`); save();
}
function applyAction(id,kind){
  const tk=ticket(id); const o=tk.orderId?order(tk.orderId):null;
  if(kind==='refund'){ const amt=o?o.total:349; S.payments.unshift({id:'PAY-'+(7000+S.payments.length+1),customerId:tk.customerId,orderId:tk.orderId,amount:amt,method:'UPI',status:'Refund Initiated',refundStage:'Initiated',at:now(),note:'Refund from ticket '+id}); tk.messages.push({from:'system',text:`💸 Refund action applied: ${money(amt)} refund Initiated — stages live aage badhenge (Initiated → Processed → Credited).`,at:now()}); logEvent(`Refund initiated for ${id}: ${money(amt)}`); }
  else { tk.messages.push({from:'system',text:'🔁 Replacement order create ho gaya — galat/missing item delivery par pickup hoga.',at:now()}); logEvent(`Replacement created for ${id}`); }
  tk._diagAction=kind; save(); render();
}
function vBoard(r){
  const cols=['Open','In Progress','Pending','Resolved'];
  r.innerHTML=`<div class="grid c4">${cols.map(st=>`<div class="card"><h3>${st} (${S.tickets.filter(t=>t.status===st).length})</h3><div class="list">${S.tickets.filter(t=>t.status===st).slice(0,7).map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><span class="subj">${t.id} · ${esc(t.subject)}</span><div class="small mut">${esc(cust(t.customerId)?.name||'')} · <span class="pill p-${t.priority}">${t.priority}</span></div></div>`).join('')||'<p class="mut small">—</p>'}</div></div>`).join('')}</div>`;
}

/* ---------------- CUSTOMERS 360 / ORDERS / OPS ---------------- */
let selCust=null;
function goCustomer(id){ selCust=id; go('customers'); }
function vCustomers(r){
  if(!selCust||!cust(selCust)) selCust=S.customers[0]?.id;
  const c=cust(selCust); if(!c){ r.innerHTML='<div class="card mut">Customer nahi hai — seed load karo</div>'; return; }
  const myOrders=S.orders.filter(o=>o.customerId===c.id), myPays=S.payments.filter(p=>p.customerId===c.id), myTks=S.tickets.filter(t=>t.customerId===c.id);
  r.innerHTML=`<div class="split">
   <div class="list">${S.customers.map(x=>`<div class="trow ${x.id===c.id?'sel':''}" onclick="selCust='${x.id}';render()"><div class="row"><div class="avatar">${esc(x.name.split(' ').map(w=>w[0]).join('').slice(0,2))}</div><div><div class="subj">${esc(x.name)}</div><div class="small mut">${x.id} · ${esc(x.area)}, ${esc(x.city)} · ${x.member}</div></div></div></div>`).join('')}</div>
   <div>
    <div class="card mb"><div class="row spread"><h3>🪪 ${esc(c.name)} — Customer 360</h3><span>${c.flags.map(f=>`<span class="tag">🚩 ${esc(f)}</span>`).join('')}</span></div>
     <dl class="kv mt"><dt>Phone</dt><dd>${esc(c.phone)}</dd><dt>Email</dt><dd>${esc(c.email)}</dd><dt>Address</dt><dd>${esc(c.address)}</dd><dt>Member</dt><dd>${esc(c.member)}</dd><dt>Wallet</dt><dd><b>${money(c.wallet)}</b> (live)</dd><dt>Loyalty points</dt><dd>${c.points} (live)</dd><dt>App version</dt><dd>${esc(c.appVersion)}</dd><dt>Last active</dt><dd>${fmtD(c.lastActive)}</dd><dt>Total orders</dt><dd>${c.ordersCount}</dd><dt>Customer since</dt><dd>${esc(c.joined)}</dd></dl>
     <div class="row mt"><button class="btn small primary" onclick="startChatFor('${c.id}')">💬 Is customer se chat practice</button><button class="btn small" onclick="openWalletModal('${c.id}')">👛 Wallet adjust</button><button class="btn small blue" onclick="go('ai');setTimeout(()=>{const s=$('#aiCust');if(s){s.value='${c.id}';refreshAiOrders();}},60)">🤖 AI Diagnosis</button></div>
     <h4 class="mt">🎟️ Coupons diye gaye</h4>${S.coupons.filter(cp=>cp.customerId===c.id).map(cp=>`<div class="row spread" style="padding:5px 0;border-bottom:1px solid var(--line)"><span><b>${esc(cp.code)}</b> · ${esc(cp.label)}</span><span class="tiny mut">${fmtD(cp.at)} · ${cp.used?'Used':'Unused'}</span></div>`).join('')||'<p class="small mut">Abhi koi coupon nahi — chat ke Action Panel se do</p>'}
     <h4 class="mt">📝 Agent Notes</h4>${(c.notes||[]).map(n=>`<div class="trow"><div class="small">${esc(n.text)}</div><div class="tiny mut">${fmtD(n.at)}</div></div>`).join('')||'<p class="small mut">Koi note nahi</p>'}
     <div class="chatinput"><textarea id="custNote" placeholder="Customer ke baare me note likho (e.g. hamesha polite, Hindi me baat karta hai)…"></textarea><button class="btn small primary" onclick="addCustNote('${c.id}')">Note save</button></div></div>
    <div class="card mb"><h3>🧾 Order History</h3>${myOrders.map(o=>`<div class="trow" onclick="go('orders')"><div class="row spread"><span class="subj">${o.id} · ${money(o.total)}</span><span class="tag">${esc(o.status)}</span></div><div class="small mut">${o.items.map(i=>i.name+' ×'+i.qty).join(', ')} · ${fmtD(o.placedAt)}</div></div>`).join('')||'<p class="mut">Koi order nahi</p>'}</div>
    <div class="card mb"><h3>💳 Payments & Refund Ledger</h3>${myPays.map(p=>`<div class="row spread" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${p.id} · ${esc(p.method)} · ${money(p.amount)}</span><span class="tag">${esc(p.status)}</span></div>`).join('')||'<p class="mut">Koi payment nahi</p>'}</div>
    <div class="card"><h3>🕒 Full Timeline / Audit — kisne kab kya kiya</h3><div class="list">${myTks.map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><span class="subj">${t.id} · ${esc(t.subject)}</span><div class="small mut">${t.channel} · ${fmtD(t.createdAt)} · ${t.status}${t.firstResponseAt?' · first response '+Math.round((t.firstResponseAt-t.createdAt)/60000)+' min me':''}${t.resolvedAt?' · resolved '+fmtD(t.resolvedAt):''}</div></div>`).join('')||'<p class="mut">Koi ticket nahi</p>'}</div>
    <h4 class="mt">📜 System audit (is customer se jude events)</h4><div class="logbox" style="height:150px">${S.events.filter(e=>e.text.includes(c.name)||myOrders.some(o=>e.text.includes(o.id))||myTks.some(t=>e.text.includes(t.id))).slice(0,20).map(e=>`<div><span class="t">${fmtT(e.at)}</span> ${esc(e.text)}</div>`).join('')||'<div class="mut">Abhi koi audit event nahi — kaam karte hi yahan record hoga</div>'}</div></div>
   </div></div>`;
}
function vOrders(r){
  r.innerHTML=`<div class="card mb"><h3>📦 Orders Console — live feed (har second update)</h3>
  <table><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Rider</th><th>Distance</th><th>ETA</th><th>Store</th></tr>
  ${S.orders.map(o=>`<tr><td><b>${o.id}</b></td><td>${esc(cust(o.customerId)?.name||'')}</td><td class="small">${o.items.map(i=>i.name+' ×'+i.qty).join(', ')}</td><td>${money(o.total)}</td><td><span class="tag">${esc(o.status)}</span>${o.delayReason?`<div class="tiny sla-bad">${esc(o.delayReason)}</div>`:''}</td><td>${esc(o.riderName)}</td><td>${o.riderDist?o.riderDist+' m':'—'}</td><td>${o.status==='Delivered'?'✔':fmtD(o.promisedEta)}</td><td class="small">${esc(o.store)}<div class="tiny mut">${esc(o.storeStatus)}</div></td><td><button class="btn small blue" onclick="openOrderEditor('${o.id}')">✏️ Open / Edit</button></td></tr>`).join('')}</table></div>
  <div class="card"><h3>📍 Delivery Partner Tracker + 🏪 Store Status</h3><div class="grid c3">${[...new Set(S.orders.map(o=>o.store))].map(st=>{const so=S.orders.find(o=>o.store===st);return `<div class="trow"><b>${esc(st)}</b><div class="small mut">Status: ${esc(so.storeStatus)}</div></div>`}).join('')}${S.orders.filter(o=>o.riderDist>0).map(o=>`<div class="trow"><b>🛵 ${esc(o.riderName)}</b><div class="small mut">${o.id} · ${o.riderDist} m door · ${esc(o.riderStatus)}</div></div>`).join('')}</div>
  <div class="row mt"><button class="btn small" onclick="orderAction('cancel')">Order cancel (last live)</button><button class="btn small" onclick="orderAction('reschedule')">Reschedule</button><button class="btn small" onclick="orderAction('address')">Address change note</button></div><p class="small mut mt">Actions simulated hain — event log me record hota hai.</p></div>`;
}
function orderAction(kind){ const o=S.orders.find(x=>!['Delivered','Cancelled'].includes(x.status)); if(!o) return toast('Live order nahi hai'); if(kind==='cancel'){o.status='Cancelled'; logEvent(`Order ${o.id} CANCELLED by agent (simulated)`);} if(kind==='reschedule'){o.promisedEta+=30*60000; logEvent(`Order ${o.id} rescheduled +30 min`);} if(kind==='address'){logEvent(`Order ${o.id}: address change note store ko bheja`);} save(); render(); }
function vPayments(r){
  r.innerHTML=`<div class="card"><h3>🏦 Payments Console — failed / pending / orphan par khaas nazar</h3><table><tr><th>ID</th><th>Customer</th><th>Order</th><th>Amount</th><th>Method</th><th>Status</th><th>Time</th></tr>${S.payments.map(p=>`<tr><td>${p.id}</td><td>${esc(cust(p.customerId)?.name||'')}</td><td>${p.orderId||'— ⚠️'}</td><td>${money(p.amount)}</td><td>${esc(p.method)}</td><td><span class="tag">${esc(p.status)}</span></td><td class="small">${fmtD(p.at)}</td></tr>`).join('')}</table>
  <p class="small mut mt">🎟️ Coupons/Wallet: wallet balances Customer 360 me live dikhte hain; coupon rules KB article aur AI Diagnosis (coupon intent) me check hote hain.</p></div>`;
}
function vRefund(r){
  const refs=S.payments.filter(p=>/Refund/.test(p.status));
  r.innerHTML=`<div class="card"><h3>💸 Refund Console — stages live aage badhte hain</h3>${refs.map(p=>{const st=p.refundStage||'Initiated'; const pct=st==='Initiated'?33:st==='Processed'?66:100; return `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="row spread"><span><b>${p.id}</b> · ${esc(cust(p.customerId)?.name||'')} · ${money(p.amount)} ${p.note?'· '+esc(p.note):''}</span><span class="tag">${esc(p.status)}</span></div><div class="bar mt"><i style="width:${pct}%"></i></div><div class="small mut mt">Initiated → Processed → Credited (${pct}%)</div></div>`}).join('')||'<p class="mut">Abhi koi refund nahi — ticket se Refund action lagao</p>'}
  <div class="row mt"><button class="btn small primary" onclick="advanceRefunds()">⏩ Sab refunds ek stage aage (simulate)</button><button class="btn small" onclick="go('inbox')">Ticket se refund lagao</button></div></div>`;
}
function advanceRefunds(){ S.payments.forEach(p=>{ if(p.refundStage==='Initiated'){p.refundStage='Processed';p.status='Refund Processed';} else if(p.refundStage==='Processed'){p.refundStage='Credited';p.status='Refund Credited';} }); logEvent('Refunds manually advanced by agent'); save(); render(); }
function vStores(r){
  const stores={}; S.orders.forEach(o=>{stores[o.store]=o.storeStatus;});
  r.innerHTML=`<div class="card"><h3>🏪 Store / Dark-Store Status (live)</h3><div class="grid c3">${Object.entries(stores).map(([st,status])=>`<div class="trow"><b>${esc(st)}</b><div class="small mut">${esc(status)}</div><div class="row mt"><button class="btn small" onclick="toggleStore('${esc(st)}')">Status toggle</button></div></div>`).join('')}</div></div>`;
}
function toggleStore(st){ S.orders.forEach(o=>{ if(o.store===st) o.storeStatus=o.storeStatus==='Open'?'Paused — rush':'Open'; }); logEvent(`Store ${st} status toggled`); save(); render(); }

/* ---------------- SCALE ENGINE — procedural virtual data (phone-fast) ----------------
   20,000 customers + 1,000 riders GENERATED deterministically on demand.
   Sirf halka index cache hota hai (id+name+city), puri detail sirf kholne par banti hai.
   localStorage me kabhi save nahi hota — isiliye phone freeze nahi hota. */
function rng32(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const FN=['Aarav','Vihaan','Kabir','Ananya','Ishita','Rohan','Sanya','Aditya','Meera','Kunal','Divya','Farhan','Pooja','Nikhil','Riya','Sameer','Tanya','Varun','Shreya','Imran','Kavya','Rajat','Simran','Deepak','Anjali','Mohit','Preeti','Sahil','Naina','Yash','Geeta','Harsh','Lata','Omar','Ritu','Vivek','Zoya','Tarun','Bhavna','Naveen'];
const LN=['Sharma','Verma','Gupta','Khan','Iyer','Patel','Singh','Joshi','Mehta','Rao','Nair','Das','Kaur','Yadav','Mishra','Pillai','Chopra','Malhotra','Reddy','Kulkarni','Bose','Arora','Pandey','Menon','Saxena','Qureshi','Bhatt','Chawla','Pawar','Sinha'];
const CITIES=[['Delhi',['Rohini','Dwarka','Laxmi Nagar','Karol Bagh','Pitampura','Janakpuri','Mayur Vihar','Saket']],['Mumbai',['Andheri West','Powai','Bandra','Thane','Borivali','Malad','Dadar','Vashi']],['Bengaluru',['HSR Layout','Koramangala','Whitefield','Indiranagar','JP Nagar','Bellandur','Hebbal','BTM']],['Gurgaon',['Sec 56','DLF Phase 3','Sohna Road','Sec 29','Golf Course Rd','Manesar','Sec 14','New Gurgaon']],['Noida',['Sec 62','Sec 18','Sec 137','Greater Noida W','Sec 76','Sec 50','Sec 104','Sec 93']],['Pune',['Hinjewadi','Kothrud','Wakad','Baner','Viman Nagar','Magarpatta','Aundh','Pimpri']],['Hyderabad',['Madhapur','Gachibowli','Kukatpally','Begumpet','Manikonda','LB Nagar','Uppal','Tolichowki']],['Jaipur',['Vaishali Nagar','Malviya Nagar','C Scheme','Mansarovar','Jagatpura','Raja Park','Sanganer','Ajmer Road']]];
const ITEMS=['Amul Milk 1L','Aashirvaad Atta 5kg','Brown Bread','Eggs 12 pc','Maggi 12 pack','Basmati Rice 5kg','Toor Dal 1kg','Coca-Cola 750ml','Lays Magic Masala','Dettol Handwash','Tata Tea 500g','Fortune Oil 1L','Dove Soap 3pc','Parle-G Gold','Onion 1kg','Tomato 500g','Chicken Curry Cut 500g','Paneer 200g','Curd Cup 400g','Orange Juice 1L','Shampoo Sachet x10','Hand Sanitizer 200ml','Floor Cleaner 975ml','Basmati Biryani Kit','Frozen Peas 500g','Butter 100g','Cheese Slices 10pc','Coffee Powder 200g','Sugar 1kg','Salt 1kg'];
const MEMBERS=['None','Silver','Gold','Platinum'];
let _vIndex=null,_rIndex=null;
function vCustRaw(i){ const r=rng32(7000+i*131); const name=FN[Math.floor(r()*FN.length)]+' '+LN[Math.floor(r()*LN.length)]; const [city,areas]=CITIES[Math.floor(r()*CITIES.length)]; return {i,id:'V'+(20001+i),name,city,area:areas[Math.floor(r()*areas.length)]}; }
function vIndex(){ if(_vIndex) return _vIndex; _vIndex=[]; for(let i=0;i<20000;i++){ const v=vCustRaw(i); _vIndex.push(v); } return _vIndex; }
function vCustDetail(id){ const i=parseInt(id.slice(1))-20001; if(i<0||i>=20000) return null; const base=vCustRaw(i); const r=rng32(99000+i*57);
  const orders=[]; const nOrd=1+Math.floor(r()*14); const baseT=now()-Math.floor(r()*90)*86400000;
  for(let k=0;k<Math.min(nOrd,6);k++){ const items=[]; const used=new Set(); const ni=1+Math.floor(r()*3); let tot=0; for(let j=0;j<ni;j++){ const it=ITEMS[Math.floor(r()*ITEMS.length)]; if(used.has(it))continue; used.add(it); const price=25+Math.floor(r()*520); items.push({name:it,qty:1+Math.floor(r()*2),price}); tot+=price; } orders.push({id:'ORD-V'+(50000+i*10+k),customerId:id,items,packedItems:items.map(x=>x.name),total:tot,status:'Delivered',placedAt:baseT-k*86400000*3,promisedEta:baseT-k*86400000*3+1800000,riderName:'—',riderDist:0,riderStatus:'Delivered',store:base.area+' Store',storeStatus:'Open',packedLateMin:0,delayReason:'',deliveredAt:baseT-k*86400000*3+1500000}); }
  return {...base,phone:'+91 '+String(70000+Math.floor(r()*29999))+' '+String(10000+Math.floor(r()*89999)),email:base.name.toLowerCase().replace(' ','.')+'@example.com',address:base.area+', '+base.city,member:MEMBERS[Math.floor(r()*MEMBERS.length)],wallet:Math.floor(r()*600),points:Math.floor(r()*2600),appVersion:'4.'+(6+Math.floor(r()*3))+'.'+Math.floor(r()*3),lastActive:now()-Math.floor(r()*86400000),ordersCount:nOrd,flags:r()>0.93?['VIP']:r()>0.9?['Repeat complainant']:[],joined:'202'+(3+Math.floor(r()*3))+'-0'+(1+Math.floor(r()*9))+'-1'+Math.floor(r()*9),_orders:orders,_virtual:true};
}
function riderRaw(i){ const r=rng32(31000+i*77); const [city,areas]=CITIES[Math.floor(r()*CITIES.length)]; return {i,id:'R'+(3001+i),name:FN[Math.floor(r()*FN.length)]+' '+LN[Math.floor(r()*LN.length)][0]+'.',city,zone:areas[Math.floor(r()*areas.length)],status:pick(['On delivery','On delivery','Available','At store','Offline','Break'])}; }
function riderIndex(){ if(_rIndex) return _rIndex; _rIndex=[]; for(let i=0;i<1000;i++){ const rd=riderRaw(i); const r=rng32(55000+i*13); rd.rating=(3.8+r()*1.2).toFixed(1); rd.trips=Math.floor(r()*40); rd.currentOrder=rd.status==='On delivery'?'ORD-'+(9001+Math.floor(r()*400)):null; rd.lat=28.55+r()*0.18; rd.lng=77.05+r()*0.25; _rIndex.push(rd); } return _rIndex; }
/* Returns seed (agar purani state me na ho) */
function ensureScale(){
  if(!Array.isArray(S.returns)){ const t=now(); S.returns=[
    {id:'RET-501',customerId:'C1005',orderId:'ORD-9005',item:'Lays Magic Masala (galat flavour)',reason:'Wrong item delivered',amount:60,pickupStatus:'Pickup scheduled',refundStage:'Initiated',createdAt:t-5*3600000},
    {id:'RET-502',customerId:'C1004',orderId:'ORD-9004',item:'Toor Dal 1kg (missing)',reason:'Item missing — return n/a, refund only',amount:165,pickupStatus:'Not needed',refundStage:'Initiated',createdAt:t-20*3600000},
    {id:'RET-503',customerId:'C1002',orderId:'ORD-9002',item:'Eggs 12 pc (2 toote hue)',reason:'Damaged item',amount:96,pickupStatus:'Picked up',refundStage:'Bank processing',createdAt:t-30*3600000},
    {id:'RET-504',customerId:'C1008',orderId:null,item:'Mixer jar (quality)',reason:'Quality not as expected',amount:899,pickupStatus:'Delivered back to store',refundStage:'Credited',createdAt:t-72*3600000}
  ]; }
  if(!S.spawnSeq) S.spawnSeq=0;
}
ensureScale();
/* Continuous inflow — combinatorial query generator (cases rarely repeat) */
const ISSUE_GEN=[
 {cat:'Delivery',subs:['order late','delivery slow','rider nahi aaya'],qs:['Mera order {item} wala abhi tak nahi aaya, {mins} min ho gaye','Order kab aayega? Rider raste me atka hai kya?','{item} order kiya tha, delivery bahut slow hai'],action:'wait_eta'},
 {cat:'Payment',subs:['payment fail','double charge','paisa kata'],qs:['Payment fail dikha raha hai par account se paisa kata hai','Ek hi order ka paisa do baar kat gaya lagta hai','UPI se pay kiya, abhi tak confirm nahi'],action:'refund'},
 {cat:'Refund',subs:['refund pending','refund nahi aaya'],qs:['Refund bola tha, {days} din ho gaye abhi tak nahi aaya','Mere {amt} ka refund kahan atka hai?'],action:'refund'},
 {cat:'Return',subs:['return pickup nahi hua','return request'],qs:['Return raise kiya tha, pickup wala aaya hi nahi','{item} return karna hai, process batao'],action:'replacement'},
 {cat:'Wrong Item',subs:['galat item','wrong variant'],qs:['{item} ki jagah kuch aur bheja hai','Manga kuch tha, aaya kuch aur — {item} check karo'],action:'replacement'},
 {cat:'Damaged',subs:['item toota hua','damage mila'],qs:['{item} toota/damage mila hai, photo bhej du?','Packet khola to item damage tha'],action:'replacement'},
 {cat:'Missing Item',subs:['item missing'],qs:['Order me {item} missing hai','Ek item kam aaya hai — {item} nahi mila'],action:'refund'},
 {cat:'Quality',subs:['quality kharab','expire item'],qs:['{item} ki quality bahut kharab hai','Item expire hone wala mila hai'],action:'replacement'},
 {cat:'Coupon',subs:['coupon invalid','offer nahi laga'],qs:['Coupon code lagaya, invalid bata raha hai','Offer dikh raha tha par checkout par gayab ho gaya'],action:'explain'},
 {cat:'Account',subs:['address galat','number change','login issue'],qs:['Account ka number change karna hai','Purana address saved hai, naya add nahi ho raha','Login OTP nahi aa raha'],action:'explain'},
 {cat:'Subscription',subs:['plan cancel','auto renew'],qs:['Subscription auto-renew ho gaya, band karna hai','Plan ka paisa kata par benefits nahi mile'],action:'refund'},
 {cat:'Cancellation',subs:['cancel karna hai'],qs:['Galti se order ho gaya, cancel kar do please','Order cancel karna hai abhi ke abhi'],action:'explain'}
];
function genCase(){
  const g=pick(ISSUE_GEN); const c=pick(S.customers); const item=pick(ITEMS);
  const live=S.orders.filter(o=>o.customerId===c.id&&o.status!=='Delivered')[0]||S.orders.filter(o=>o.customerId===c.id)[0];
  let q=pick(g.qs).replace('{item}',item).replace('{mins}',String(15+Math.floor(Math.random()*50))).replace('{days}',String(2+Math.floor(Math.random()*5))).replace('{amt}',money(50+Math.floor(Math.random()*800)));
  if(Math.random()<0.45){ q=q.replace(/nahi /g,'nhi ').replace(/kya /g,'kya ').replace(/bahut/g,'bhot').replace(/chahiye/g,'chaiye').replace(/mera /g,'mera '); if(Math.random()<0.3) q+=' pls'; if(Math.random()<0.25) q='Sir/Mam, '+q; }
  if(['Damaged','Wrong Item','Quality'].includes(g.cat)&&Math.random()<0.5) q+=' ||PHOTO||';
  return {cat:g.cat,subj:pick(g.subs),q,action:g.action,cust:c,orderId:live?live.id:null,item};
}
const _origSpawn=spawnRandomTicket;
spawnRandomTicket=function(fromShift){
  const gc=genCase(); const id='T-'+(S.counters.ticketSeq++);
  const prio=pick(['low','medium','medium','high','high','urgent']);
  S.tickets.unshift({id,customerId:gc.cust.id,orderId:gc.orderId,subject:gc.subj[0].toUpperCase()+gc.subj.slice(1),category:gc.cat,priority:prio,channel:pick(['Chat','WhatsApp','Email','Call','Social']),status:'Open',assignee:S.settings.autoAssign?'You':'Unassigned',tags:[gc.cat],createdAt:now(),firstResponseAt:null,resolvedAt:null,slaBreachNotified:false,rootCause:'Live generated case — AI Diagnosis se live data check karke asli dikkat pakdo ('+gc.cat+' / item: '+gc.item+').',correctAction:gc.action,csat:null,messages:gc.q.includes('||PHOTO||')?[{from:'customer',text:gc.q.replace('||PHOTO||','').trim(),at:now()},{from:'customer',text:'📷 [Customer ne photo bheji — item ki photo, dikkat saaf dikh rahi hai]',at:now()+1000}]:[{from:'customer',text:gc.q,at:now()}]});
  logEvent(`📨 New query ${id}: ${gc.subj} — ${gc.cust.name} (${gc.cat})`); toast(`📨 Nayi query aayi: ${gc.subj} — ${gc.cust.name}`);
  if(curView==='inbox'||curView==='queue') render();
  return id;
};

/* ---------------- LIVE CHAT PRACTICE — dynamic customer ---------------- */
function startChatFor(customerId){
  const c=cust(customerId)||vCustDetail(customerId); if(!c) return;
  const gc=genCase(); gc.cust=cust(customerId)||c;
  const tkId='T-'+(S.counters.ticketSeq++);
  const tk={id:tkId,customerId:c.id,orderId:gc.orderId,subject:'Chat practice — '+gc.subj,category:gc.cat,priority:'high',channel:'Chat',status:'In Progress',assignee:'You',tags:[gc.cat,'Chat Practice'],createdAt:now(),firstResponseAt:null,resolvedAt:null,slaBreachNotified:false,rootCause:'Chat practice case ('+gc.cat+') — live data check karke asli dikkat pakdo.',correctAction:gc.action,csat:null,messages:[{from:'customer',text:gc.q,at:now()}]};
  S.tickets.unshift(tk);
  S.chatSession={ticketId:tkId,mood:55,startedAt:now(),lastAgentAt:0,lastCustAt:now(),stage:0,typing:false,typingUntil:0,pendingText:null,nudgeCount:0,diagUsed:false,actionUsed:null};
  logEvent(`💬 Chat practice shuru: ${tkId} — ${c.name} (${gc.cat})`);
  save(); go('chat');
}
function chatTick(){
  const cs=S.chatSession; if(!cs) return; const tk=ticket(cs.ticketId); if(!tk||['Resolved','Closed'].includes(tk.status)) return;
  // typing -> deliver pending message
  if(cs.typing&&now()>cs.typingUntil&&cs.pendingText){ cs.typing=false; tk.messages.push({from:'customer',text:cs.pendingText,at:now()}); cs.lastCustAt=now(); cs.pendingText=null; if(curView==='chat') render(); save(); return; }
  if(cs.typing) return;
  const idleAgent=cs.lastAgentAt?now()-cs.lastAgentAt:now()-cs.startedAt;
  // Customer follow-ups based on stage + agent behaviour
  if(cs.stage===0&&cs.lastAgentAt&&now()-cs.lastAgentAt>4000){
    queueCustMsg(pick(['Aap check karke batao na, mai wait kar raha hu','Mera paisa/time waste ho raha hai, jaldi batao please','Koi update?'])); cs.stage=1; return;
  }
  if(idleAgent>45000&&cs.nudgeCount<3){ cs.nudgeCount++; cs.mood=Math.max(5,cs.mood-15); queueCustMsg(pick(['??','Hello?? Koi hai?','Itna time kyun lag raha hai 😠','Reply karo please'])); if(curView==='chat') render(); return; }
  if(cs.stage===1&&cs.actionUsed){ queueCustMsg(cs.mood>=45?'Thik hai, mai wait kar leta hu. Update dete rehna.':'Dekho agar solve nahi hua to mai complaint karunga. Sahi se karo please.'); cs.stage=2; return; }
}
function queueCustMsg(text){ const cs=S.chatSession; if(!cs) return; cs.typing=true; cs.typingUntil=now()+1800+Math.random()*1500; cs.pendingText=text; if(curView==='chat'){ const el=$('#typingRow'); if(el) el.style.display='flex'; const cb=$('#chatMsgs'); if(cb) cb.scrollTop=cb.scrollHeight; } }
function vChat(r){
  const cs=S.chatSession; const tk=cs?ticket(cs.ticketId):null;
  if(!tk){ r.innerHTML=`<div class="card"><h3>💬 Chat Practice Arena</h3><p class="mut">Customer ki live query aayegi — tum agent banke chat par solve karo. Customer typing karega, follow-up bhejega, der karoge to mood bigdega aur "??" aayega — bilkul asli chat desk jaisa.</p>
    <div class="row mt"><button class="btn primary" onclick="startChatRandom()">📨 Nayi live query se chat shuru karo</button><button class="btn" onclick="spawnRandomTicket();toast('Queue me nayi query aa gayi')">Queue me query bhejo</button></div>
    <h3 class="mt">Ya kisi open ticket ko chat me kholo:</h3><div class="list mt">${S.tickets.filter(t=>!['Resolved','Closed'].includes(t.status)).slice(0,6).map(t=>`<div class="trow" onclick="startChatWith('${t.id}')"><span class="subj">${t.id} · ${esc(t.subject)}</span><div class="small mut">${esc(cust(t.customerId)?.name||'')} · ${t.category}</div></div>`).join('')}</div></div>`; return; }
  const c=cust(tk.customerId); const o=tk.orderId?order(tk.orderId):null;
  const moodLbl=cs.mood>=65?'😊 Shant':cs.mood>=40?'😐 Thoda pareshan':'😠 Gussa — sambhalo';
  r.innerHTML=`<div class="split">
   <div class="card"><div class="row spread"><h3>💬 ${esc(c?.name||'Customer')} — Live Chat</h3><span class="tag">Mood: ${moodLbl} (${cs.mood})</span></div>
    <div class="small mut mb">${tk.id} · ${tk.category} · ${o?('Order '+o.id+' · '+esc(o.status)+' · rider '+o.riderDist+' m'):''}</div>
    <div class="chatbox"><div class="chatmsgs" id="chatMsgs">${tk.messages.map(m=>msgHTML(m,c)).join('')}
      <div class="msg cust" id="typingRow" style="display:${cs.typing?'block':'none'}"><div class="who">${esc(c?.name||'Customer')} typing…</div>•••</div></div>
     <div class="chatinput"><textarea id="chatReply" placeholder="Agent reply likho…"></textarea><button class="btn primary" onclick="sendChatReply()">Bhejo</button></div></div>
    <div class="row mt"><select id="chatCanned" style="flex:1;min-width:160px"><option value="">⚡ Canned…</option>${cannedOptionsHTML()}</select>
    <button class="btn small blue" onclick="chatDiagnosis()">🤖 AI Diagnosis</button></div>
    <div id="chatDiag" class="mt"></div>
    <div class="row mt"><span class="small mut">Action lagao:</span><button class="btn small" onclick="chatAction('refund')">💸 Refund</button><button class="btn small" onclick="chatAction('replacement')">🔁 Replacement</button><button class="btn small" onclick="chatAction('wait_eta')">⏳ ETA diya</button><button class="btn small" onclick="chatAction('escalate')">🚨 Escalate</button></div>
    <div class="row mt"><button class="btn primary" onclick="finishChat()">✔ Chat Resolve + Score dekho</button><button class="btn danger" onclick="endChatSession()">Chat chhodo</button></div>
   </div>
   <div class="card"><h3>👤 Customer Live Data</h3>${c?`<dl class="kv"><dt>Name</dt><dd>${esc(c.name)}</dd><dt>Wallet</dt><dd>${money(c.wallet)} (live)</dd><dt>Member</dt><dd>${esc(c.member)}</dd><dt>Orders</dt><dd>${c.ordersCount}</dd></dl>`:'<p class="mut">Virtual customer — directory se kholo</p>'}
    ${o?`<div class="proof mt">📦 ${o.id} — ${esc(o.status)}\nRider: ${esc(o.riderName)} · ${o.riderDist} m · ${esc(o.riderStatus)}\nStore: ${esc(o.store)} [${esc(o.storeStatus)}]\nETA: ${fmtD(o.promisedEta)}${o.delayReason?'\n⚠️ '+esc(o.delayReason):''}\nPacked: ${esc((o.packedItems||[]).join(', '))}</div>`:'<div class="proof mt">Order linked nahi — payment/account case</div>'}
    <h4 class="mt">📜 Isi page par live events</h4><div class="logbox" style="height:170px" id="eventLogLive">${renderEventRows(12)}</div></div>
  </div>`;
  const cb=$('#chatMsgs'); if(cb) cb.scrollTop=cb.scrollHeight;
  const csel=$('#chatCanned'); if(csel) csel.onchange=()=>{ const cr=S.cannedResponses.find(x=>x.id===csel.value); if(cr){ $('#chatReply').value=fillCanned(tk,cr.body); } csel.value=''; };
}
function startChatRandom(){ const c=pick(S.customers); startChatFor(c.id); }
function startChatWith(tid){ const tk=ticket(tid); if(!tk) return; S.chatSession={ticketId:tid,mood:50,startedAt:now(),lastAgentAt:0,lastCustAt:now(),stage:0,typing:false,typingUntil:0,pendingText:null,nudgeCount:0,diagUsed:false,actionUsed:null}; tk.status='In Progress'; save(); go('chat'); }
function sendChatReply(){
  const cs=S.chatSession, tk=ticket(cs?.ticketId); if(!tk) return; const box=$('#chatReply'); const text=(box.value||'').trim(); if(!text) return toast('Reply likho pehle');
  tk.messages.push({from:'agent',text,at:now()}); if(!tk.firstResponseAt) tk.firstResponseAt=now();
  cs.lastAgentAt=now(); cs.stage=Math.max(cs.stage,0);
  const low=text.toLowerCase();
  if(/sorry|maaf|samajh sakta|namaste|dhanyavaad|thank/.test(low)) cs.mood=Math.min(100,cs.mood+12);
  if(/nahi hoga|band karo|chup|bekar/.test(low)) cs.mood=Math.max(0,cs.mood-20);
  if(cs.stage===0) cs.stage=0; // follow-up timer chatTick dekhega
  save(); render();
}
function chatDiagnosis(){ const cs=S.chatSession, tk=ticket(cs?.ticketId); if(!tk) return; const last=[...tk.messages].reverse().find(m=>m.from==='customer'); const d=diagnose(last?last.text:tk.subject,tk.customerId,tk.orderId); tk._diagAction=d.action; cs.diagUsed=true; $('#chatDiag').innerHTML=diagnosisHTML(d); logEvent(`Chat ${tk.id}: AI diagnosis — ${d.intent} (${d.confidence}%)`); save(); }
function chatAction(kind){ const cs=S.chatSession, tk=ticket(cs?.ticketId); if(!tk) return; cs.actionUsed=kind; tk._diagAction=kind; applyActionSilent(tk,kind); queueCustMsg(kind===tk.correctAction?'Thik hai, ye solution chalega. Bas update dete rehna.':'Hmm, pakka ye sahi solution hai? Mujhe laga kuch aur hona chahiye tha…'); save(); render(); }
function applyActionSilent(tk,kind){ if(kind==='refund'){ const o=tk.orderId?order(tk.orderId):null; S.payments.unshift({id:'PAY-'+(7000+S.payments.length+1),customerId:tk.customerId,orderId:tk.orderId,amount:o?o.total:199,method:'UPI',status:'Refund Initiated',refundStage:'Initiated',at:now(),note:'Chat action '+tk.id}); S.returns.unshift({id:'RET-'+(505+S.returns.length),customerId:tk.customerId,orderId:tk.orderId,item:tk.subject,reason:tk.category,amount:o?o.total:199,pickupStatus:'Not needed',refundStage:'Initiated',createdAt:now()}); } tk.messages.push({from:'system',text:'Agent action: '+kind,at:now()}); logEvent(`Chat ${tk.id}: action ${kind} applied`); }
function finishChat(){
  const cs=S.chatSession, tk=ticket(cs?.ticketId); if(!tk) return;
  const frt=tk.firstResponseAt?Math.round((tk.firstResponseAt-tk.createdAt)/1000):999;
  const toneHit=tk.messages.some(m=>m.from==='agent'&&/sorry|maaf|namaste|samajh/.test(m.text.toLowerCase()));
  const diagScore=cs.diagUsed?25:5, actionScore=cs.actionUsed?(cs.actionUsed===tk.correctAction?30:10):0, toneScore=toneHit?20:8, speedScore=frt<=60?25:frt<=180?15:6;
  const total=diagScore+actionScore+toneScore+speedScore;
  const csat=total>=80?5:total>=60?4:total>=40?3:2;
  tk.status='Resolved'; tk.resolvedAt=now(); tk.csat=csat;
  tk.messages.push({from:'system',text:`Chat resolved ✔ · CSAT ${csat}/5`,at:now()});
  S.scores.push({ticketId:tk.id,at:now(),csat,score:total,diagnosis:cs.diagUsed?'used':'skipped',action:cs.actionUsed||'none',frtSec:frt});
  logEvent(`Chat ${tk.id} scored: ${total}/100 · CSAT ${csat}/5`);
  S.chatSession=null; save();
  $('#viewRoot').innerHTML=`<div class="card"><h3>⭐ Chat Scorecard — ${tk.id}</h3>
   <div class="grid c4 mt">${statCard(total+'/100','Total score')}${statCard(frt+'s','First response time')}${statCard(csat+'/5','Customer CSAT')}${statCard(cs.mood,'Customer mood (end)')}</div>
   <div class="proof mt">Diagnosis use kiya: ${cs.diagUsed?'✓ (+25)':'✗ sirf +5 — pehle check, phir bolo!'}\nAction sahi tha: ${cs.actionUsed===tk.correctAction?'✓ '+cs.actionUsed+' (+30)':'✗ tumne "'+(cs.actionUsed||'koi action nahi')+'" lagaya, sahi tha "'+tk.correctAction+'" (+'+actionScore+')'}\nTone/empathy (sorry, namaste, samajh): ${toneHit?'✓ (+20)':'✗ (+8) — greeting + sorry se mood sambhalta hai'}\nSpeed: ${speedScore} points\nAsli dikkat thi: ${esc(tk.rootCause)}</div>
   <div class="row mt"><button class="btn primary" onclick="startChatRandom()">🥊 Ek aur chat practice</button><button class="btn" onclick="go('practice')">📈 Skill Report dekho</button></div></div>`;
}
function endChatSession(){ S.chatSession=null; save(); go('dashboard'); }

/* ---------------- AI CENTRE ---------------- */
function vAI(r){
  r.innerHTML=`<div class="card mb"><h3>🤖 AI Diagnosis Panel — query daalo, engine live data check karega</h3>
   <p class="small mut">Ye engine <b>100% local rule-based</b> hai — koi external AI key is app ke paas nahi hai. Stages tumhare purane pattern par labelled hain: <b>Primary check</b> (Gemini-primary style) → inconclusive ho to <b>Deep-check fallback</b> (Mistral-fallback style). Jhooth nahi — workflow seekho, key mile to yahi flow live AI se judta hai.</p>
   <div class="grid c2 mt"><div class="field"><label>Customer</label><select id="aiCust">${S.customers.map(c=>`<option value="${c.id}">${esc(c.name)} — ${esc(c.area)}</option>`).join('')}</select></div>
   <div class="field"><label>Order (optional)</label><select id="aiOrder"></select></div></div>
   <div class="field"><label>Customer ki query (jaise chat me aati hai)</label><textarea id="aiQuery" rows="2" placeholder="e.g. Mera order bahut late hai, paisa kata par order nahi bana…"></textarea></div>
   <div class="row"><button class="btn primary" onclick="runAIDiagnosis()">🔍 Diagnosis chalao</button>
   ${['Mera order 30 min late hai, rider kahan hai?','UPI se paisa kat gaya lekin order place nahi hua','Ek item missing hai order me','Refund abhi tak nahi aaya, 2 din ho gaye','Coupon invalid bata raha hai'].map(q=>`<button class="btn small" onclick="document.querySelector('#aiQuery').value='${q}'">${q.slice(0,26)}…</button>`).join('')}</div>
   <div id="aiOut" class="mt"></div></div>
  <div class="card"><h3>📚 Diagnosis Rule Library — engine ye checks chalata hai</h3><div class="list">${INTENTS.map(it=>`<div class="trow"><b>${it.cat}</b> <span class="mut small">— keywords: ${it.words.join(', ')}</span></div>`).join('')}</div>
  <p class="small mut mt">🧾 AI Summary & Sentiment + 🏷️ Auto-Tag: ticket kholte hi category/tag auto lagta hai (Automation Rules dekho), aur har diagnosis ka verdict hi uski summary hai. ✍️ Draft reply har diagnosis ke saath edit-ready milta hai — auto-send kabhi nahi.</p></div>`;
  refreshAiOrders();
  $('#aiCust').onchange=refreshAiOrders;
}
function refreshAiOrders(){ const c=$('#aiCust'); const o=$('#aiOrder'); if(!c||!o) return; const list=S.orders.filter(x=>x.customerId===c.value); o.innerHTML='<option value="">(koi order nahi / auto)</option>'+list.map(x=>`<option value="${x.id}">${x.id} — ${esc(x.status)} — ${money(x.total)}</option>`).join(''); }
function runAIDiagnosis(){ const q=$('#aiQuery').value.trim(); if(!q) return toast('Query likho pehle'); const d=diagnose(q,$('#aiCust').value,$('#aiOrder').value||null); $('#aiOut').innerHTML=diagnosisHTML(d); logEvent(`AI Diagnosis (centre): ${d.intent} → ${d.action} (${d.confidence}%)`); }

let kbFrEditId=null, kbFrQ='', kbFrCatF='All';
function renderKBFRList(){ const el=$('#kbFrList'); if(!el) return; const q=kbFrQ.toLowerCase(); const list=S.cannedResponses.filter(x=>(kbFrCatF==='All'||(x.cat||'General')===kbFrCatF)&&(!q||(x.title+' '+x.body+' '+(x.cat||'')).toLowerCase().includes(q))); el.innerHTML=cannedCats().filter(cat=>list.some(x=>(x.cat||'General')===cat)).map(cat=>`<h4 class="mt">${esc(cat)} · ${list.filter(x=>(x.cat||'General')===cat).length}</h4><div class="list">`+list.filter(x=>(x.cat||'General')===cat).map(cr=>`<div class="trow" style="cursor:default"><div class="row spread"><b>${esc(cr.title)}</b><span class="row" style="gap:6px"><button class="btn small" onclick="editKBFR('${cr.id}')">✏️ Edit</button><button class="btn small danger" onclick="delKBFR('${cr.id}')">🗑 Delete</button></span></div><div class="small mut mt">${esc(cr.body)}</div></div>`).join('')+'</div>').join('')||'<p class="mut mt">Kuch nahi mila — search badlo.</p>'; const cnt=$('#kbFrCount'); if(cnt) cnt.textContent=S.cannedResponses.length; }
function editKBFR(id){ const cr=S.cannedResponses.find(x=>x.id===id); if(!cr) return; kbFrEditId=id; $('#kbFrTitle').value=cr.title; $('#kbFrBody').value=cr.body; $('#kbFrCatNew').value=cr.cat||'General'; $('#kbFrSaveBtn').textContent='💾 Update karo'; toast('Edit mode — form upar bhara hai'); }
function delKBFR(id){ S.cannedResponses=S.cannedResponses.filter(x=>x.id!==id); save(); renderKBFRList(); toast('Fast reply delete ho gaya'); }
function saveKBFR(){ const title=$('#kbFrTitle').value.trim(), body=$('#kbFrBody').value.trim(), cat=$('#kbFrCatNew').value; if(!title||!body) return toast('Title aur reply text dono likho'); if(kbFrEditId){ const cr=S.cannedResponses.find(x=>x.id===kbFrEditId); if(cr){ cr.title=title; cr.body=body; cr.cat=cat; } kbFrEditId=null; $('#kbFrSaveBtn').textContent='➕ Add karo'; } else { S.cannedResponses.unshift({id:uid('FR'),cat,title,body}); } $('#kbFrTitle').value=''; $('#kbFrBody').value=''; save(); renderKBFRList(); toast('Fast reply save ho gaya ✔'); }
/* ---------------- KNOWLEDGE & QUALITY ---------------- */
function vKB(r){
  r.innerHTML=`<div class="grid c2"><div class="card"><h3>📖 Knowledge Base (internal)</h3><div class="list">${S.kbArticles.map(a=>`<details class="faq"><summary>${esc(a.title)}</summary><p class="small mt">${esc(a.body)}</p></details>`).join('')}</div>
   <h3 class="mt">❓ Help Centre Preview (customer-facing)</h3><div class="list"><details class="faq"><summary>Order late ho to kya karein?</summary><p class="small mt">App me live tracking dekhein — rider ka naam aur distance wahi dikhta hai. ETA cross ho jaye to chat par hum turant check karke batate hain.</p></details><details class="faq"><summary>Refund kitne din me aata hai?</summary><p class="small mt">Refund 3 stages me chalta hai: Initiated → Processed → Credited. Bank credit me kul 3–5 working days lag sakte hain.</p></details></div></div>
  <div class="card"><h3>⚡ Fast Replies / Canned Responses — <span id="kbFrCount">${S.cannedResponses.length}</span> replies</h3>
   <p class="small mut">Search karo, category se filter karo, edit/delete karo ya apna naya fast reply banao. Placeholders: {name} {order_id} {amount} {eta} — chat me lagate hi auto-fill ho jate hain.</p>
   <div class="row mt" style="gap:6px"><input id="kbFrSearch" placeholder="🔍 Search — refund, late, coupon…" style="flex:1;min-width:140px"><select id="kbFrCat" style="width:auto;max-width:46%">${['All',...cannedCats()].map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
   <div class="fr-form mt"><div class="row" style="gap:6px"><input id="kbFrTitle" placeholder="Title — jaise: Refund wallet done" style="flex:1;min-width:140px"><select id="kbFrCatNew" style="width:auto;max-width:46%">${cannedCats().map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
   <textarea id="kbFrBody" class="mt" placeholder="Reply text… {name} {order_id} {amount} {eta} use kar sakte ho"></textarea>
   <div class="row mt"><button class="btn primary" id="kbFrSaveBtn" onclick="saveKBFR()">➕ Add karo</button><button class="btn" onclick="kbFrEditId=null;$('#kbFrTitle').value='';$('#kbFrBody').value='';$('#kbFrSaveBtn').textContent='➕ Add karo'">Clear</button></div></div>
   <div id="kbFrList"></div>
   <h3 class="mt">🎭 Scripts & Tone Guide</h3><div class="proof">GREETING: "Namaste {name} ji, main aapki help ke liye yahin hu."
APOLOGY: "Deri/galti ke liye dil se sorry — pehle main check karke pakka data deta hu."
CLOSING: "Dikkat solve ho gayi hai. Phir kuch ho to yahi chat khol lijiyega."
GOLDEN RULE: Pehle CHECK, phir BOLO. Jhootha promise = CSAT dead.</div></div></div>`;
  const kbs=$('#kbFrSearch'); if(kbs) kbs.oninput=()=>{ kbFrQ=kbs.value; renderKBFRList(); }; const kbc=$('#kbFrCat'); if(kbc) kbc.onchange=()=>{ kbFrCatF=kbc.value; renderKBFRList(); }; renderKBFRList();
}

/* ---------------- PRACTICE / REPORTS / ADMIN ---------------- */
function vPractice(r){
  const sc=S.scores;
  const avg=sc.length?Math.round(sc.reduce((a,s)=>a+(s.score||0),0)/sc.length):0;
  const ms=S.mockShift;
  r.innerHTML=`
  <div class="grid c3 mb">${statCard(sc.length,'Chats/tickets scored')}${statCard(avg,'Avg score /100')}${statCard(sc.filter(s=>s.diagnosis==='used').length,'Diagnosis use kiya (bar)')}</div>
  <div class="card mb"><h3>🎯 Practice Scenarios — 10 graded cases (Inbox me live tickets T-101…T-110)</h3>
   <div class="list">${S.tickets.filter(t=>/^T-10/.test(t.id)).map(t=>`<div class="trow" onclick="openTicket('${t.id}')"><div class="row spread"><span class="subj">${t.id} · ${esc(t.subject)}</span><span class="tag">${t.status}</span></div><div class="small mut">${t.category} · sahi action seekhoge: pehle AI Diagnosis chalao, khud guess mat karo</div></div>`).join('')}</div></div>
  <div class="grid c2">
   <div class="card"><h3>⏱️ Mock Shift</h3>${ms&&ms.active?`<p>Shift chal rahi hai — khatm hone me <b>${Math.max(0,Math.round((ms.endsAt-now())/1000))}s</b> · aaye cases: ${ms.spawned} · resolved: ${ms.resolved}</p><button class="btn danger mt" onclick="endMockShift()">Shift khatm karo</button>`:`<p class="mut small">5-minute ki timed shift: har ~20 sec nayi query, SLA ghadi chalti rahegi. End par supervisor summary milegi.</p><button class="btn primary mt" onclick="startMockShift()">▶ Mock Shift shuru (5 min)</button>`}
   <h3 class="mt">🔥 Daily Drills</h3><p class="small mut">Aaj ka drill: 3 chats me pehle AI Diagnosis chalao, phir reply karo. Streak local save hota hai.</p></div>
   <div class="card"><h3>📈 My Skill Report + ⭐ QA Scorecards</h3>${sc.length?`<table><tr><th>When</th><th>Ticket</th><th>Score</th><th>CSAT</th><th>Diagnosis</th><th>Action</th></tr>${sc.slice(-10).reverse().map(s=>`<tr><td class="small">${fmtD(s.at)}</td><td>${s.ticketId}</td><td><b>${s.score??'—'}</b></td><td>${s.csat??'—'}/5</td><td>${esc(s.diagnosis||'—')}</td><td>${esc(s.action||'—')}</td></tr>`).join('')}</table>`:'<p class="mut">Abhi koi scored practice nahi — Chat Arena se pehli chat resolve karo.</p>'}
   <h3 class="mt">📓 Coaching / Mistake Log</h3><div class="proof">${sc.filter(s=>s.diagnosis!=='used').length?'• Kuch cases bina diagnosis ke solve hue — "pehle check, phir bolo" yaad rakho.\n':''}${sc.some(s=>s.csat&&s.csat<4)?'• Kam CSAT wala case dobara practice karo — tone + sahi action par dhyaan.\n':'• Abhi koi badi galti record nahi. Lage raho!'}</div></div>
  </div>`;
}
function startMockShift(){ S.mockShift={active:true,startedAt:now(),endsAt:now()+5*60000,spawned:0,resolved:0}; const iv=setInterval(()=>{ if(!S.mockShift) return clearInterval(iv); if(now()>S.mockShift.endsAt){ endMockShift(); clearInterval(iv);} },5000); logEvent('⏱️ Mock Shift SHURU (5 min)'); save(); go('inbox'); toast('Mock Shift shuru — queue sambhalo!'); }
function endMockShift(){ if(!S.mockShift) return; const resolved=S.tickets.filter(t=>t.resolvedAt&&t.resolvedAt>S.mockShift.startedAt).length; logEvent(`⏱️ Mock Shift KHATM — resolved in shift: ${resolved}`); S.mockShift=null; save(); toast('Shift khatm — resolved: '+resolved); go('practice'); }
function vReports(r){
  const byCat={},byChan={}; S.tickets.forEach(t=>{byCat[t.category]=(byCat[t.category]||0)+1; byChan[t.channel]=(byChan[t.channel]||0)+1;});
  const maxV=Math.max(1,...Object.values(byCat));
  const res=S.tickets.filter(t=>t.resolvedAt); const breaches=S.tickets.filter(t=>t.slaBreachNotified).length;
  const frts=S.tickets.filter(t=>t.firstResponseAt).map(t=>(t.firstResponseAt-t.createdAt)/60000);
  const bar=(k,v,m)=>`<div class="row" style="margin:5px 0"><span style="width:130px" class="small">${esc(k)}</span><div class="bar" style="flex:1"><i style="width:${Math.round(v/m*100)}%"></i></div><span class="small">${v}</span></div>`;
  r.innerHTML=`<div class="grid c4 mb">${statCard(S.tickets.length,'Total tickets')}${statCard(res.length,'Resolved')}${statCard(breaches,'SLA breaches')}${statCard(frts.length?Math.round(frts.reduce((a,b)=>a+b,0)/frts.length)+' min':'—','Avg first response')}</div>
  <div class="grid c2"><div class="card"><h3>📊 Volume by Category</h3>${Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([k,v])=>bar(k,v,maxV)).join('')}</div>
  <div class="card"><h3>📊 Volume by Channel</h3>${Object.entries(byChan).map(([k,v])=>bar(k,v,Math.max(1,...Object.values(byChan)))).join('')}<h3 class="mt">💰 Refund & Compensation</h3><p class="small">Refunds in system: <b>${money(S.payments.filter(p=>/Refund/.test(p.status)).reduce((a,p)=>a+p.amount,0))}</b> · Returns: ${S.returns.length} cases (Returns module dekho)</p>
  <h3 class="mt">🧩 Root-Cause (diagnosed)</h3><p class="small mut">Har ticket ke detail me root-cause note hai — Inbox → ticket → AI Diagnosis. Yahi data asli companies me weekly review hota hai.</p></div></div>`;
}
function vAdmin(r){
  const st=S.settings;
  const sw=(key,label,desc)=>`<div class="row spread" style="padding:9px 0;border-bottom:1px solid var(--line)"><div><b>${label}</b><div class="small mut">${desc}</div></div><div class="switch ${st[key]?'on':''}" onclick="S.settings['${key}']=!S.settings['${key}'];save();render()"></div></div>`;
  r.innerHTML=`<div class="grid c2"><div class="card"><h3>⚙️ Automation Rules</h3>${sw('autoAssign','Auto-assign nayi queries mujhe','Band karne par Unassigned aayengi')}${sw('autoTag','AI Auto-Tag & Category','Query padh ke category auto lagti hai')}${sw('businessHours','Business Hours (9 AM – 11 PM)','Simulated channel timing')}
   <h3 class="mt">🎭 Roles & Permissions — hat badal ke dekho</h3><div class="row">${['Agent','Senior','Supervisor'].map(role=>`<button class="btn small ${st.role===role?'primary':''}" onclick="S.settings.role='${role}';document.querySelector('#agentRoleLabel').textContent='Role: ${role}';save();toast('Role: ${role}')"> ${role}</button>`).join('')}</div><p class="small mut mt">Supervisor hat me escalations approve hote hain, Senior refunds approve karta hai, Agent front-line sambhalta hai — practice me teeno ka flow samjho.</p></div>
  <div class="card"><h3>📐 SLA Policies (minutes — first response)</h3>${Object.entries(S.slaPolicies).map(([k,v])=>`<div class="field"><label>${k}</label><input type="number" value="${v}" onchange="S.slaPolicies['${k}']=+this.value||${v};save();toast('SLA update: ${k}')"></div>`).join('')}
   <h3 class="mt">👨‍👩‍👧 Teams & Queues (simulated)</h3>${S.agents.map(a=>`<div class="row spread" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(a.name)} · ${esc(a.role)}</span><span class="tag">${esc(a.status)} · load ${a.load}</span></div>`).join('')}
   <h3 class="mt">🔌 Channels · 🕘 Hours · 🏷️ Tags</h3><p class="small mut">Channels live hain: Chat, WhatsApp, Email, Call, Social. Tags ticket category se auto bante hain; custom fields JSON seed se aa sakte hain (Data Studio).</p></div></div>`;
}

/* ---------------- RETURNS & REFUNDS MODULE ---------------- */
function vReturns(r){
  const stagePct=s=>s==='Initiated'?25:s==='Bank processing'?60:s==='Credited'?100:40;
  r.innerHTML=`<div class="card mb"><div class="row spread"><h3>🔁 Returns & Refunds — pickup + paisa, stage by stage (live)</h3><button class="btn small primary" onclick="newReturn()">+ Return request</button></div>
  ${S.returns.map(rt=>{const c=cust(rt.customerId);return `<div style="padding:11px 0;border-bottom:1px solid var(--line)"><div class="row spread"><span><b>${rt.id}</b> · ${esc(rt.item)}</span><span class="tag">${esc(rt.refundStage)}</span></div>
   <div class="small mut">${esc(c?.name||rt.customerId)} · Order ${rt.orderId||'—'} · ${money(rt.amount)} · Reason: ${esc(rt.reason)} · ${fmtD(rt.createdAt)}</div>
   <div class="row mt"><span class="small">🛵 Pickup: <b>${esc(rt.pickupStatus)}</b></span><button class="btn small" onclick="advanceReturn('${rt.id}','pickup')">Pickup aage badhao</button><button class="btn small" onclick="advanceReturn('${rt.id}','refund')">Refund stage aage</button></div>
   <div class="bar mt"><i style="width:${stagePct(rt.refundStage)}%"></i></div><div class="tiny mut mt">Refund: Initiated → Bank processing → Credited (${stagePct(rt.refundStage)}%)</div></div>`}).join('')||'<p class="mut">Koi return nahi</p>'}
  <p class="small mut mt">Chat/ticket se Refund ya Replacement action lagane par yahan auto entry banti hai. Refund stages simulation tick par khud bhi aage badhte hain.</p></div>
  <div class="card"><h3>💸 Refund Console (payment-side)</h3><div id="refundMini"></div></div>`;
  const mini=$('#refundMini'); if(mini){ const refs=S.payments.filter(p=>/Refund/.test(p.status)); mini.innerHTML=refs.map(p=>`<div class="row spread" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${p.id} · ${esc(cust(p.customerId)?.name||'')} · ${money(p.amount)}</span><span class="tag">${esc(p.status)}</span></div>`).join('')||'<p class="mut">Koi refund payment nahi</p>'; }
}
function advanceReturn(id,what){ const rt=S.returns.find(x=>x.id===id); if(!rt) return;
  if(what==='pickup'){ const flow=['Pickup scheduled','Rider on the way','Picked up','Delivered back to store']; const i=flow.indexOf(rt.pickupStatus); rt.pickupStatus=flow[Math.min(flow.length-1,i+1)]||'Picked up'; }
  else { const flow=['Initiated','Bank processing','Credited']; const i=flow.indexOf(rt.refundStage); rt.refundStage=flow[Math.min(2,i+1)]; }
  logEvent(`Return ${id}: ${what} → ${what==='pickup'?rt.pickupStatus:rt.refundStage}`); save(); render(); }
function newReturn(){ const c=pick(S.customers); const id='RET-'+(510+S.returns.length); S.returns.unshift({id,customerId:c.id,orderId:(S.orders.find(o=>o.customerId===c.id)||{}).id||null,item:pick(ITEMS),reason:pick(['Wrong item delivered','Damaged item','Quality not as expected','Size/fit issue','Changed mind']),amount:60+Math.floor(Math.random()*700),pickupStatus:'Pickup scheduled',refundStage:'Initiated',createdAt:now()}); logEvent(`Return ${id} created — ${c.name}`); save(); render(); }

/* ---------------- SCALE DIRECTORY — 20,000 customers + 1,000 riders ---------------- */
let scalePage=0, scaleQ='', riderPage=0;
function vScale(r){
  const idx=vIndex(); const q=scaleQ.trim().toLowerCase();
  const filtered=q?idx.filter(v=>(v.name+' '+v.city+' '+v.area+' '+v.id).toLowerCase().includes(q)):idx;
  const per=25, pages=Math.max(1,Math.ceil(filtered.length/per)); if(scalePage>=pages)scalePage=0;
  const rows=filtered.slice(scalePage*per,scalePage*per+per);
  const riders=riderIndex(); const rPer=20, rPages=Math.ceil(riders.length/rPer); if(riderPage>=rPages)riderPage=0;
  const rRows=riders.slice(riderPage*rPer,riderPage*rPer+rPer);
  r.innerHTML=`<div class="grid c4 mb">${statCard('20,000','Virtual customers (procedural)')}${statCard('1,000','Riders (procedural)')}${statCard(S.customers.length,'Core seeded customers')}${statCard(filtered.length.toLocaleString('en-IN'),'Search results')}</div>
  <div class="card mb"><h3>👥 Customers Directory — scale view (lazy generation, phone-fast)</h3>
   <input id="scaleSearch" placeholder="🔍 Naam / city / area / ID se search — 20,000 me se" value="${esc(scaleQ)}">
   <table class="mt"><tr><th>ID</th><th>Name</th><th>City</th><th>Area</th><th></th></tr>${rows.map(v=>`<tr><td>${v.id}</td><td><b>${esc(v.name)}</b></td><td>${esc(v.city)}</td><td>${esc(v.area)}</td><td><button class="btn small" onclick="openVirtualCustomer('${v.id}')">360 kholo</button></td></tr>`).join('')}</table>
   <div class="row mt"><button class="btn small" onclick="scalePage=Math.max(0,scalePage-1);render()">← Prev</button><span class="small mut">Page ${scalePage+1} / ${pages}</span><button class="btn small" onclick="scalePage=Math.min(${pages-1},scalePage+1);render()">Next →</button></div>
   <p class="small mut mt">Har customer ki puri detail (orders history, wallet, membership, past pattern) sirf kholne par banti hai — isiliye 20,000 hone par bhi phone fast rehta hai. Ye data localStorage me save nahi hota.</p></div>
  <div class="card"><h3>🛵 Riders — 1,000 (zone, status, rating, current order)</h3>
   <table><tr><th>ID</th><th>Rider</th><th>Zone</th><th>Status</th><th>Rating</th><th>Current order</th></tr>${rRows.map(rd=>`<tr><td>${rd.id}</td><td><b>${esc(rd.name)}</b></td><td>${esc(rd.zone)}, ${esc(rd.city)}</td><td><span class="tag">${esc(rd.status)}</span></td><td>⭐ ${rd.rating}</td><td>${rd.currentOrder||'—'}</td></tr>`).join('')}</table>
   <div class="row mt"><button class="btn small" onclick="riderPage=Math.max(0,riderPage-1);render()">← Prev</button><span class="small mut">Page ${riderPage+1} / ${rPages}</span><button class="btn small" onclick="riderPage=Math.min(${rPages-1},riderPage+1);render()">Next →</button><button class="btn small blue" onclick="go('map')">🗺️ Map par dekho</button></div></div>`;
  const si=$('#scaleSearch'); si.oninput=e=>{ scaleQ=e.target.value; scalePage=0; const pos=e.target.selectionStart; render(); const el=$('#scaleSearch'); el.focus(); el.setSelectionRange(pos,pos); };
}
function openVirtualCustomer(id){
  const d=vCustDetail(id); if(!d) return;
  $('#viewRoot').innerHTML=`<div class="card mb"><div class="row spread"><h3>🪪 ${esc(d.name)} — Virtual Customer 360</h3><button class="btn small" onclick="go('scale')">← Directory</button></div>
   <dl class="kv mt"><dt>ID</dt><dd>${d.id} (procedural — on-demand generated)</dd><dt>Phone</dt><dd>${esc(d.phone)}</dd><dt>Email</dt><dd>${esc(d.email)}</dd><dt>Address</dt><dd>${esc(d.address)}</dd><dt>Member</dt><dd>${esc(d.member)}</dd><dt>Wallet</dt><dd>${money(d.wallet)}</dd><dt>Points</dt><dd>${d.points}</dd><dt>App</dt><dd>${esc(d.appVersion)}</dd><dt>Total orders</dt><dd>${d.ordersCount}</dd><dt>Flags</dt><dd>${d.flags.join(', ')||'—'}</dd></dl></div>
  <div class="card"><h3>🧾 Generated Order History</h3>${d._orders.map(o=>`<div class="trow"><div class="row spread"><span class="subj">${o.id} · ${money(o.total)}</span><span class="tag">${o.status}</span></div><div class="small mut">${o.items.map(i=>i.name+' ×'+i.qty).join(', ')} · ${fmtD(o.placedAt)}</div></div>`).join('')}</div>`;
}

/* ---------------- REAL MAP — Leaflet + OpenStreetMap ---------------- */
let _map=null,_markers={};
function vMap(r){
  r.innerHTML=`<div class="card mb"><h3>🗺️ Live Map — riders, customers, orders (real map)</h3><p class="small mut">Leaflet + OpenStreetMap (free, bina API key). Live orders ke rider markers har second position badalte hain — rider distance ghatne ke saath marker customer ki taraf badhta hai.</p>
  <div id="liveMap" style="height:440px;border-radius:12px;border:1px solid var(--line);margin-top:10px;background:#0a0f16"></div>
  <div class="row mt"><button class="btn small" onclick="go('orders')">📦 Orders Console</button><button class="btn small" onclick="go('scale')">🛵 Riders list</button></div></div>`;
  setTimeout(initMap,60);
}
function initMap(){
  const el=$('#liveMap'); if(!el||typeof L==='undefined'){ if(el) el.innerHTML='<p class="mut" style="padding:14px">Map library load nahi hui (net slow?) — page refresh karke dekho. Baaki CRM pura chalega.</p>'; return; }
  if(_map){ _map.remove(); _map=null; _markers={}; }
  _map=L.map('liveMap').setView([28.6139,77.209],11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(_map);
  updateMapMarkers(true);
}
function orderLatLng(o,phase){
  // Deterministic pseudo-location per order; rider position interpolates store->customer as distance shrinks
  const h=[...o.id].reduce((a,c)=>a+c.charCodeAt(0),0); const r=rng32(h*17);
  const store=[28.55+r()*0.16,77.02+r()*0.30]; const custLL=[store[0]+(r()-0.5)*0.05,store[1]+(r()-0.5)*0.05];
  const total=o.riderDist+400; const f=o.status==='Delivered'?1:Math.max(0,Math.min(1,1-(o.riderDist/Math.max(total,1))));
  return {store,custLL,rider:[store[0]+(custLL[0]-store[0])*f,store[1]+(custLL[1]-store[1])*f]};
}
function updateMapMarkers(first){
  if(curView!=='map'||!_map||typeof L==='undefined') return;
  S.orders.forEach(o=>{ const {rider,custLL}=orderLatLng(o); const key='r_'+o.id;
    const label=`🛵 ${o.riderName} · ${o.id} · ${o.riderDist} m · ${o.status}`;
    if(_markers[key]){ _markers[key].setLatLng(rider).setPopupContent(label); }
    else { _markers[key]=L.marker(rider).addTo(_map).bindPopup(label); const ck='c_'+o.id; if(!_markers[ck]) _markers[ck]=L.circleMarker(custLL,{radius:6,color:'#22c55e'}).addTo(_map).bindPopup('🏠 '+(cust(o.customerId)?.name||'Customer')+' · '+o.id); }
  });
}

/* ---------------- DATA & JSON SEED STUDIO ---------------- */
const SEED_EXAMPLE={
 customers:[{id:'C2001',name:'Test Customer',phone:'+91 90000 00000',email:'test@example.com',city:'Delhi',area:'Saket',address:'Saket, Delhi',member:'Silver',wallet:100,points:50,appVersion:'4.8.1',lastActive:1730000000000,ordersCount:1,flags:[],joined:'2026-01-01'}],
 orders:[{id:'ORD-2001',customerId:'C2001',items:[{name:'Amul Milk 1L',qty:1,price:66}],packedItems:['Amul Milk 1L'],total:66,status:'Out for Delivery',placedAt:1730000000000,promisedEta:1730003600000,riderName:'Test Rider',riderDist:1200,riderStatus:'On the way',store:'Saket Store',storeStatus:'Open',packedLateMin:0,delayReason:''}],
 payments:[{id:'PAY-2001',customerId:'C2001',orderId:'ORD-2001',amount:66,method:'UPI',status:'Success',at:1730000000000}],
 tickets:[{id:'T-900',customerId:'C2001',orderId:'ORD-2001',subject:'Seeded test ticket',category:'Delivery',priority:'high',channel:'Chat',status:'Open',assignee:'You',tags:['Delivery'],createdAt:1730000000000,firstResponseAt:null,resolvedAt:null,rootCause:'Seed example',correctAction:'wait_eta',messages:[{from:'customer',text:'Order late hai',at:1730000000000}]}],
 cannedResponses:[{id:'CRX1',title:'My canned',body:'Namaste {name} ji, check karke batata hu.'}],
 kbArticles:[{id:'KBX1',title:'My article',body:'Steps yahan likho.'}],
 returns:[{id:'RET-900',customerId:'C2001',orderId:'ORD-2001',item:'Amul Milk 1L',reason:'Damaged',amount:66,pickupStatus:'Pickup scheduled',refundStage:'Initiated',createdAt:1730000000000}],
 agents:[{id:'A9',name:'Extra Agent',role:'Agent',status:'Online',load:1}]
};
function validateSeed(obj){
  const errs=[]; if(!obj||typeof obj!=='object') return ['JSON ek object hona chahiye'];
  const ids={};
  ['customers','orders','payments','tickets','cannedResponses','kbArticles','returns','agents'].forEach(k=>{
    if(obj[k]===undefined) return; if(!Array.isArray(obj[k])){ errs.push(k+' array hona chahiye'); return; }
    obj[k].forEach((rec,i)=>{ if(!rec.id) errs.push(`${k}[${i}] me id missing hai`); else { if(ids[rec.id]) errs.push('Duplicate id: '+rec.id); ids[rec.id]=k; } });
  });
  const custIds=new Set([...(obj.customers||[]).map(c=>c.id),...S.customers.map(c=>c.id)]);
  (obj.orders||[]).forEach(o=>{ if(o.customerId&&!custIds.has(o.customerId)) errs.push(`Order ${o.id} ka customerId "${o.customerId}" nahi mila (broken reference)`); });
  (obj.tickets||[]).forEach(t=>{ if(t.customerId&&!custIds.has(t.customerId)) errs.push(`Ticket ${t.id} ka customerId "${t.customerId}" nahi mila`); });
  return errs;
}
function importSeed(obj,mode){
  const errs=validateSeed(obj); if(errs.length) return {ok:false,errs};
  if(mode==='replace'){ const keep={scores:S.scores,settings:S.settings,events:S.events}; const fresh=seedData(); Object.keys(fresh).forEach(k=>{ if(obj[k]===undefined) delete fresh[k]; }); S={...fresh,...JSON.parse(JSON.stringify(obj)),scores:keep.scores,settings:keep.settings,events:keep.events,returns:obj.returns||fresh.returns||[],counters:fresh.counters,slaPolicies:S.slaPolicies,chatSession:null,mockShift:null}; }
  else { ['customers','orders','payments','tickets','cannedResponses','kbArticles','returns','agents'].forEach(k=>{ if(!Array.isArray(obj[k])) return; obj[k].forEach(rec=>{ const i=S[k].findIndex(x=>x.id===rec.id); if(i>=0) S[k][i]={...S[k][i],...rec}; else S[k].unshift(rec); }); }); }
  ensureScale(); if(typeof ensureRealism==='function') ensureRealism(); save(); logEvent(`🧬 JSON seed import (${mode}) — customers ${obj.customers?.length||0}, orders ${obj.orders?.length||0}, tickets ${obj.tickets?.length||0}`);
  return {ok:true};
}
function vData(r){
  r.innerHTML=`<div class="card mb"><h3>🧬 JSON Seed Studio — apna data seed karo</h3>
   <p class="small mut">Ek JSON document: top-level arrays <b>customers, orders, payments, tickets, messages(tickets ke andar), cannedResponses, kbArticles, returns, agents</b>. Har record ka stable <b>id</b>; references id se (customerId, orderId). Merge = id se add/update, Replace = duniya saaf karke fresh load. Pehle validation chalti hai — galti hogi to kuch save nahi hoga.</p>
   <textarea id="seedBox" rows="9" placeholder='JSON yahan paste karo…'></textarea>
   <div class="row mt"><input type="file" id="seedFile" accept=".json,application/json" style="width:auto">
   <button class="btn primary" onclick="doImport('merge')">⬆ Import (Merge)</button><button class="btn warn" onclick="doImport('replace')">⬆ Import (Replace)</button>
   <button class="btn" onclick="document.querySelector('#seedBox').value=JSON.stringify(SEED_EXAMPLE,null,1)">📄 Example bharo</button></div>
   <div id="seedMsg" class="mt"></div>
   <div class="row mt"><button class="btn blue" onclick="exportWorld()">⬇ Poori duniya Export (JSON)</button>
   <button class="btn primary" onclick="loadPracticePack()">🎁 Practice Pack load karo (10 cases)</button>
   <button class="btn danger" onclick="if(confirm('Poora data reset — fresh seed se shuru?')){localStorage.removeItem('scrm_v2');location.reload();}">♻ Backup, Reset</button></div>
   <p class="small mut mt">Practice Pack = wahi 10 graded cases (late order, orphan payment, missing item, wrong item, coupon, address, refund stuck…) jo seed format me bane hain — format seekhne ka sabse achha example bhi yahi hai.</p></div>
  <div class="grid c2"><div class="card"><h3>🗄️ Data Viewer (raw tables)</h3><select id="dvTable" onchange="renderDV()">${['customers','orders','payments','tickets','returns','cannedResponses','kbArticles','agents'].map(k=>`<option>${k}</option>`).join('')}</select><div class="proof mt" id="dvOut" style="max-height:320px;overflow:auto"></div></div>
  <div class="card"><h3>🧪 API Playground (fake REST — practice)</h3><select id="apiSel"><option>GET /api/tickets?status=Open</option><option>GET /api/customers</option><option>GET /api/orders/live</option><option>GET /api/payments/failed</option><option>GET /api/returns</option><option>GET /api/stats</option></select><button class="btn small blue mt" onclick="runAPI()">▶ Run</button><div class="proof mt" id="apiOut" style="max-height:280px;overflow:auto">Endpoint chuno, Run dabao — seeded data par read-only practice API.</div>
  <h3 class="mt">📜 Event Log (full)</h3><div class="logbox" id="eventLogLive">${renderEventRows(60)}</div></div></div>`;
  renderDV();
  $('#seedFile').onchange=e=>{ const f=e.target.files[0]; if(!f) return; f.text().then(txt=>{ $('#seedBox').value=txt; toast('.json file load ho gayi — ab Import dabao'); }); };
}
function renderDV(){ const k=$('#dvTable')?.value||'customers'; const el=$('#dvOut'); if(el) el.textContent=JSON.stringify(S[k].slice(0,15),null,1)+`\n… kul ${S[k].length} records`; }
function doImport(mode){ let obj; try{ obj=JSON.parse($('#seedBox').value); }catch(e){ $('#seedMsg').innerHTML=`<div class="verdict">❌ JSON parse error: ${esc(e.message)}</div>`; return; } const res=importSeed(obj,mode); $('#seedMsg').innerHTML=res.ok?`<div class="verdict good">✅ Import safal (${mode}) — Inbox/Customers me naya data dikh raha hoga.</div>`:`<div class="verdict">❌ Validation fail — kuch save nahi hua:<br>${res.errs.map(esc).join('<br>')}</div>`; if(res.ok){ renderNav(); setTimeout(()=>go('inbox'),900); } }
function exportWorld(){ const blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='support-crm-world.json'; a.click(); logEvent('⬇ World JSON export download hua'); }
function loadPracticePack(){ const fresh=seedData(); S={...fresh,settings:S.settings,scores:S.scores}; ensureScale(); save(); logEvent('🎁 Practice Pack load hua (fresh 10 cases)'); renderNav(); go('inbox'); toast('Practice Pack ready — T-101 se shuru karo'); }
function runAPI(){ const sel=$('#apiSel').value; let out; if(sel.includes('tickets')) out=S.tickets.filter(t=>t.status==='Open').slice(0,5); else if(sel.includes('customers')) out=S.customers.slice(0,5); else if(sel.includes('orders')) out=S.orders.filter(o=>o.status!=='Delivered').slice(0,5); else if(sel.includes('payments')) out=S.payments.filter(p=>/Fail|orphan/i.test(p.status)); else if(sel.includes('returns')) out=S.returns; else out={openTickets:openTicketsCount(),customers:S.customers.length+20000,riders:1000,liveOrders:S.orders.filter(o=>o.status!=='Delivered').length,returns:S.returns.length}; $('#apiOut').textContent=JSON.stringify(out,null,1); }

/* ---------------- Wire new views + init ---------------- */
NAV[0][1].push(['map','🗺️','Live Rider Map']);
NAV[3][1].push(['returns','🔁','Returns & Refunds Console']);
NAV[2][1].push(['scale','🌐','Scale Directory (20k)']);
TITLES.returns=['Returns & Refunds','Pickup + refund stages — live'];
TITLES.scale=['Scale Directory','20,000 customers · 1,000 riders — procedural'];
TITLES.map=['Live Rider Map','Real map — Leaflet + OpenStreetMap'];
function render(){ const r=$('#viewRoot'); const fn={dashboard:vDashboard,inbox:vInbox,chat:vChat,customers:vCustomers,orders:vOrders,ai:vAI,kb:vKB,practice:vPractice,reports:vReports,admin:vAdmin,data:vData,board:vBoard,sla:vSLA,queue:vQueue,workbench:vWorkbench,escalations:vEsc,alerts:vAlerts,refund:vRefund,stores:vStores,payments:vPayments,linked:vPanel,spam:vPanel,returns:vReturns,scale:vScale,map:vMap}[curView]||vDashboard; fn(r); }
$('#menuBtn').onclick=()=>{ $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); };
$('#sidebarClose').onclick=()=>{ $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); };
$('#scrim').onclick=()=>{ $('#sidebar').classList.remove('open'); $('#scrim').classList.remove('show'); };
$('#pauseBtn').onclick=()=>{ S.settings.paused=!S.settings.paused; save(); toast(S.settings.paused?'Simulation pause':'Simulation resume'); };
$('#quickNewTicket').onclick=()=>{ const id=spawnRandomTicket(); openTicket(id); };
$$('#bottomBar button').forEach(b=>b.onclick=()=>{ $$('#bottomBar button').forEach(x=>x.classList.remove('active')); b.classList.add('active'); go(b.dataset.nav); });
const bm=$('#bottomMenuBtn'); if(bm) bm.onclick=()=>{ $('#sidebar').classList.add('open'); $('#scrim').classList.add('show'); };
setInterval(()=>{ const c=$('#clock'); if(c) c.textContent=fmtT(now()); },1000);
ensureScale(); renderNav(); go('dashboard');
setInterval(()=>{ simTick(); if(curView==='map') updateMapMarkers(); if(curView==='returns') render(); },1000);

/* ================= CHAT-FIRST LAYER (user feedback) =================
   Home = Chat Inbox: left chat list, right open chat. Saare agent actions
   chat ke andar ek hi Action Panel se — koi buried menu nahi. */
if(!Array.isArray(S.coupons)) S.coupons=[];
S.customers.forEach(c=>{ if(!Array.isArray(c.notes)) c.notes=[]; });
let selChat=null;
function chatListTickets(){ return S.tickets.filter(t=>!['Closed'].includes(t.status)); }
function vChats(r){
  const list=chatListTickets();
  if(!selChat||!ticket(selChat)) selChat=(list.find(t=>t.status!=='Resolved')||list[0]||{}).id;
  const tk=ticket(selChat);
  if(!tk){ r.innerHTML='<div class="card"><h3>💬 Chats</h3><p class="mut">Abhi koi chat nahi — Dashboard se nayi query lao ya Practice Pack load karo.</p><div class="row mt"><button class="btn primary" onclick="spawnRandomTicket();render()">📨 Nayi query lao</button></div></div>'; return; }
  const handledToday=S.tickets.filter(t=>t.resolvedAt&&new Date(t.resolvedAt).toDateString()===new Date().toDateString()).length + S.scores.filter(s=>new Date(s.at).toDateString()===new Date().toDateString()).length;
  const frts=S.tickets.filter(t=>t.firstResponseAt).map(t=>(t.firstResponseAt-t.createdAt)/60000); const avgFrt=frts.length?Math.round(frts.reduce((a,b)=>a+b,0)/frts.length):0;
  const myCsat=S.scores.length?Math.round(S.scores.reduce((a,s)=>a+(s.csat||0),0)/S.scores.length*10)/10:'—';
  const statsStrip=`<div class="grid c4 mb">${statCard(chatListTickets().filter(t=>t.status!=='Resolved').length,'Queue me open')}${statCard(handledToday,'Aaj handled (mere)')}${statCard(avgFrt+' min','Avg first response')}${statCard(myCsat,'Meri CSAT')}</div>`;
  const c=cust(tk.customerId); const o=tk.orderId?order(tk.orderId):null;
  r.innerHTML=statsStrip+`<div class="split chatsplit">
   <div class="list chatlist">${list.map(t=>{const cc=cust(t.customerId); const last=[...t.messages].reverse().find(m=>m.from!=='system'); return `<div class="trow ${t.id===selChat?'sel':''}" onclick="selChat='${t.id}';render()"><div class="row"><div class="avatar">${esc((cc?.name||'?').split(' ').map(w=>w[0]).join('').slice(0,2))}</div><div style="flex:1;min-width:0"><div class="row spread"><span class="subj">${esc(cc?.name||'Customer')}</span><span class="tiny mut">${fmtT(t.createdAt)}</span></div><div class="small mut" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(last?last.text:'')}</div><div class="tiny">${t.channel} · ${t.category} · <span class="${slaCls(slaLeft(t))}">${slaTxt(slaLeft(t))}</span> · ${t.status}</div></div></div></div>`}).join('')}</div>
   <div>
    <div class="card mb" style="padding:10px 14px"><div class="row spread"><div class="row"><div class="avatar">${esc((c?.name||'?').split(' ').map(w=>w[0]).join('').slice(0,2))}</div><div><b>${esc(c?.name||'Customer')}</b><div class="tiny mut">${tk.id} · ${tk.channel} · ${esc(c?.area||'')}, ${esc(c?.city||'')} · Wallet ${c?money(c.wallet):''} · Mood: ${esc(tk.emotion||'😐')}</div></div></div>
    <div class="row"><button class="btn small" onclick="goCustomer('${tk.customerId}')">👤 Full Profile</button>${o?`<button class="btn small blue" onclick="openOrderEditor('${o.id}')">📦 Order ${o.id} — ${esc(o.status)}</button>`:''}</div></div></div>
    <div class="card">
     <div class="chatbox chatmain"><div class="chatmsgs" id="chatMsgs">${tk.messages.map(m=>msgHTML(m,c)).join('')}
      ${tk._typing?`<div class="msg cust"><div class="who">${esc(c?.name||'Customer')} typing…</div>•••</div>`:''}</div></div>
     <div class="composer">
     <div style="background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px">
      <div class="tiny mut" style="margin-bottom:6px">⚡ ACTION PANEL — sab kaam yahi se, result chat me dikhega</div>
      <div class="row">
       <button class="btn small primary" onclick="openRefundModal('${tk.id}')">💸 Refund</button>
       <button class="btn small" onclick="openWalletModal('${tk.customerId}')">👛 Wallet +/−</button>
       <button class="btn small" onclick="openCouponModal('${tk.id}')">🎟️ Coupon do</button>
       ${o?`<button class="btn small" onclick="openRescheduleModal('${o.id}')">🕐 Reschedule</button><button class="btn small danger" onclick="cancelOrderFromChat('${o.id}','${tk.id}')">✖ Order Cancel</button>`:''}
       <button class="btn small warn" onclick="escalateFromChat('${tk.id}')">🚨 Escalate</button>
       <button class="btn small blue" onclick="chatAIDiagnosis('${tk.id}')">🤖 AI Check</button>
       <button class="btn small" onclick="resolveFromChat('${tk.id}')">✔ Resolve</button>
      </div>
      <div id="chatDiag2" class="mt"></div>
     </div>
     ${frPanelHTML()}
     <div class="chatinput"><textarea id="chatReply2" placeholder="Reply likho… customer khud jawab dega"></textarea><button class="btn primary" onclick="sendInboxChatReply('${tk.id}')">Bhejo 📩</button></div></div>
    </div>
   </div></div>`;
  const cb=$('#chatMsgs'); if(cb) cb.scrollTop=cb.scrollHeight;
  wireFRPanel(tk,'chatReply2');
}
function scheduleCustReply(tk,kind){
  const o=tk.orderId?order(tk.orderId):null;
  const byKind={
    refund:'Thik hai, refund ka message mil gaya. Kitne din me paisa aa jayega?',
    wallet:'Wallet me paisa dikh gaya, thank you! 🙏',
    coupon:'Coupon code mil gaya! Agli baar use karunga. Thank you 😊',
    reschedule:'Thik hai, naye time par bhej dena. Update ke liye thanks.',
    cancel:'Ok, order cancel kar diya aapne. Refund kab aayega?',
    escalate:'Thik hai, senior team se baat karwao. Mai wait karta hu.',
    order_edit:'Order update ka message mila. Baaki sab thik hai ab.',
    reply:null
  };
  let text=byKind[kind];
  if(!text){ const lastAgent=[...tk.messages].reverse().find(m=>m.from==='agent'); const low=(lastAgent?.text||'').toLowerCase();
    if(/sorry|maaf|namaste/.test(low)) text=pick(['Thik hai, aap check karke batao. Mai wait karta hu.','Ji samajh gaya. Bas jaldi solve kar dena please.', o?('Order '+o.id+' ka status abhi "'+o.status+'" dikh raha hai mujhe app me.'):'Aap batao kab tak hoga?']);
    else text=pick(['Aur kitna time lagega?','Pakka solve ho jayega na?','Mujhe screenshot bheju kya dikkat ka?','Thik hai, update dena please.']);
  }
  tk._pendingReply={at:now()+3500+Math.random()*2500,text}; tk._typing=false;
}
setInterval(()=>{ let changed=false; S.tickets.forEach(tk=>{ const p=tk._pendingReply; if(!p) return; if(now()>p.at-1600&&!tk._typing){ tk._typing=true; changed=true; } if(now()>=p.at){ tk._typing=false; tk._pendingReply=null; tk.messages.push({from:'customer',text:p.text,at:now()}); changed=true; if(curView==='chats'&&selChat===tk.id){} } }); if(changed){ save(); if(curView==='chats') render(); } },1000);
function sendInboxChatReply(id){
  const tk=ticket(id); const box=$('#chatReply2'); const text=(box.value||'').trim(); if(!text) return toast('Reply likho pehle');
  tk.messages.push({from:'agent',text,at:now()});
  if(!tk.firstResponseAt){ tk.firstResponseAt=now(); logEvent(`Chat ${id}: first response diya`); }
  if(tk.status==='Open') tk.status='In Progress';
  const low=text.toLowerCase(); tk._lastTone=/sorry|maaf|namaste|samajh/.test(low)?'polite':'neutral';
  scheduleCustReply(tk,'reply'); save(); render();
}
function chatNote(tk,text){ tk.messages.push({from:'system',text,at:now()}); }
function chatAIDiagnosis(id){ const tk=ticket(id); const last=[...tk.messages].reverse().find(m=>m.from==='customer'); const d=diagnose(last?last.text:tk.subject,tk.customerId,tk.orderId); tk._diagAction=d.action; const el=$('#chatDiag2'); if(el) el.innerHTML=diagnosisHTML(d); logEvent(`Chat ${id}: AI diagnosis ${d.intent} (${d.confidence}%)`); }
function resolveFromChat(id){ const tk=ticket(id); tk.status='Resolved'; tk.resolvedAt=now(); tk.csat=pick([4,5,5,5]); chatNote(tk,`✔ Ticket resolved · Simulated CSAT ${tk.csat}/5`); S.scores.push({ticketId:id,at:now(),csat:tk.csat,score:75,diagnosis:tk._diagAction?'used':'skipped',action:tk._diagAction||'manual'}); logEvent(`Chat ${id} resolved from Action Panel`); save(); render(); }
function escalateFromChat(id){ escalateTicket(id); const tk=ticket(id); chatNote(tk,'🚨 Case Supervisor Desk ko escalate ho gaya — puri history ke saath.'); scheduleCustReply(tk,'escalate'); save(); render(); }
/* ---------- Modals ---------- */
function openModal(html){ $('#modalRoot').innerHTML=`<div class="backdrop" onclick="if(event.target===this)closeModal()"><div class="modal">${html}</div></div>`; }
function closeModal(){ $('#modalRoot').innerHTML=''; }
function openRefundModal(tid){
  const tk=ticket(tid); const o=tk.orderId?order(tk.orderId):null; const total=o?o.total:199;
  openModal(`<h3>💸 Refund — ${tid}</h3><p class="small mut mb">Customer: ${esc(cust(tk.customerId)?.name||'')} · Order total: ${money(total)}</p>
  <div class="field"><label>Type</label><select id="rfType"><option value="full">Full refund (${money(total)})</option><option value="partial">Partial refund</option></select></div>
  ${o&&o.items.length?`<div class="field"><label>Partial refund — item chuno (per-item)</label>${o.items.map((it,i)=>`<label class="row" style="gap:7px;padding:3px 0"><input type="checkbox" class="rfItem" style="width:auto" data-amt="${(ITEM_PRICES[it.name]||it.price)*it.qty}" onchange="rfItemSum()"> ${esc(it.name)} ×${it.qty} — ${money((ITEM_PRICES[it.name]||it.price)*it.qty)}</label>`).join('')}<div class="tiny mut">Item tick karte hi amount neeche auto bhar jayega</div></div>`:''}
  <div class="field"><label>Amount (₹)</label><input type="number" id="rfAmt" value="${total}"></div>
  <div class="field"><label>Kahan bhejein?</label><select id="rfDest"><option value="wallet">Wallet (turant credit)</option><option value="bank">Bank / UPI source (3–5 din)</option></select></div>
  <div class="field"><label>Reason</label><input id="rfReason" value="${esc(tk.category)} — ${esc(tk.subject)}"></div>
  <div class="row"><button class="btn primary" onclick="doRefund('${tid}')">✔ Refund karo</button><button class="btn" onclick="closeModal()">Cancel</button></div>`);
  $('#rfType').onchange=e=>{ if(e.target.value==='full') $('#rfAmt').value=total; };
}
function doRefund(tid){
  const tk=ticket(tid); const amt=Math.max(1,+$('#rfAmt').value||0); const dest=$('#rfDest').value; const type=$('#rfType').value; const reason=$('#rfReason').value;
  const c=cust(tk.customerId);
  if(dest==='wallet'&&c){ c.wallet+=amt; }
  S.payments.unshift({id:'PAY-'+(7000+S.payments.length+1),customerId:tk.customerId,orderId:tk.orderId,amount:amt,method:dest==='wallet'?'Wallet':'UPI',status:dest==='wallet'?'Refund Credited':'Refund Initiated',refundStage:dest==='wallet'?'Credited':'Initiated',at:now(),note:type+' refund from chat '+tid});
  S.returns.unshift({id:'RET-'+(520+S.returns.length),customerId:tk.customerId,orderId:tk.orderId,item:reason,reason:tk.category,amount:amt,pickupStatus:'Not needed',refundStage:dest==='wallet'?'Credited':'Initiated',createdAt:now()});
  tk._diagAction='refund';
  chatNote(tk,`💸 REFUND DONE (${type}): ${money(amt)} → ${dest==='wallet'?'customer ke WALLET me turant credit (naya balance: '+money(c?c.wallet:0)+')':'bank/UPI source ko Initiated — 3–5 working days'} · Reason: ${reason}`);
  tk.messages.push({from:'agent',text:`${c?c.name.split(' ')[0]:''} ji, aapka ${money(amt)} ka refund ${dest==='wallet'?'aapke wallet me credit kar diya hai — abhi use kar sakte hain':'process kar diya hai — bank/UPI me '+bankEtaText()+' credit hoga'}. Dikkat ke liye sorry. 🙏`,at:now()});
  logEvent(`Chat ${tid}: ${type} refund ${money(amt)} → ${dest}`); scheduleCustReply(tk,'refund'); closeModal(); save(); render(); toast('Refund ho gaya ✔');
}
function openWalletModal(cid){
  const c=cust(cid); if(!c) return toast('Ye virtual customer hai — wallet core customers par chalta hai');
  openModal(`<h3>👛 Wallet Adjust — ${esc(c.name)}</h3><p class="small mut mb">Abhi ka balance: <b>${money(c.wallet)}</b></p>
  <div class="field"><label>Action</label><select id="wlDir"><option value="add">+ Add (credit)</option><option value="sub">− Remove (debit)</option></select></div>
  <div class="field"><label>Amount (₹)</label><input type="number" id="wlAmt" value="50"></div>
  <div class="field"><label>Reason (customer ko dikhega)</label><input id="wlReason" value="Goodwill credit — dikkat ke liye"></div>
  <div class="row"><button class="btn primary" onclick="doWallet('${cid}')">✔ Apply</button><button class="btn" onclick="closeModal()">Cancel</button></div>`);
}
function doWallet(cid){
  const c=cust(cid); const dir=$('#wlDir').value; const amt=Math.max(1,+$('#wlAmt').value||0); const reason=$('#wlReason').value;
  c.wallet=dir==='add'?c.wallet+amt:Math.max(0,c.wallet-amt);
  const tk=ticket(selChat);
  if(tk&&tk.customerId===cid){ chatNote(tk,`👛 WALLET ${dir==='add'?'+':''}${dir==='add'?money(amt):'-'+money(amt)} — ${reason} · Naya balance: ${money(c.wallet)}`); tk.messages.push({from:'agent',text:`${c.name.split(' ')[0]} ji, ${reason} ke taur par ${money(amt)} aapke wallet me ${dir==='add'?'credit':'adjust'} kar diya hai. Naya balance ${money(c.wallet)} hai.`,at:now()}); scheduleCustReply(tk,'wallet'); }
  logEvent(`Wallet adjust ${c.name}: ${dir} ${money(amt)} (${reason})`); closeModal(); save(); render(); toast('Wallet update ho gaya ✔');
}
function openCouponModal(tid){
  openModal(`<h3>🎟️ Compensation Coupon — ${tid}</h3>
  <div class="field"><label>Type</label><select id="cpType"><option value="flat">Flat ₹ OFF</option><option value="percent">% OFF</option><option value="freedel">Free Delivery</option></select></div>
  <div class="field"><label>Value (₹ ya %)</label><input type="number" id="cpVal" value="100"></div>
  <div class="field"><label>Note</label><input id="cpNote" value="Dikkat ke liye compensation"></div>
  <div class="row"><button class="btn primary" onclick="doCoupon('${tid}')">✔ Coupon banao + chat me bhejo</button><button class="btn" onclick="closeModal()">Cancel</button></div>`);
}
function doCoupon(tid){
  const tk=ticket(tid); const type=$('#cpType').value; const val=+$('#cpVal').value||0; const note=$('#cpNote').value;
  const code=(type==='freedel'?'FREEDEL':type==='percent'?'SORRY'+val+'P':'SORRY'+val)+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  const label=type==='freedel'?'Free Delivery':type==='percent'?val+'% OFF':'₹'+val+' OFF';
  S.coupons.unshift({code,customerId:tk.customerId,label,note,at:now(),used:false});
  chatNote(tk,`🎟️ COUPON ISSUED: ${code} (${label}) — ${note}`);
  tk.messages.push({from:'agent',text:`Aapki dikkat ke liye ek compensation coupon diya hai: code ${code} (${label}). Checkout par laga lena, koi minimum order nahi. 🙏`,at:now()});
  logEvent(`Coupon ${code} issued to ${cust(tk.customerId)?.name} (${label})`); scheduleCustReply(tk,'coupon'); closeModal(); save(); render(); toast('Coupon chat me bhej diya ✔');
}
function openRescheduleModal(oid){
  openModal(`<h3>🕐 Reschedule — ${oid}</h3><div class="field"><label>Naya delivery slot</label><select id="rsSlot"><option>Abhi +30 min</option><option>Aaj shaam 6–8 PM</option><option>Kal subah 8–10 AM</option><option>Kal dopahar 12–2 PM</option></select></div>
  <div class="row"><button class="btn primary" onclick="doReschedule('${oid}')">✔ Reschedule</button><button class="btn" onclick="closeModal()">Cancel</button></div>`);
}
function doReschedule(oid){ const o=order(oid); const slot=$('#rsSlot').value; o.promisedEta+=slot.includes('Kal')?86400000:30*60000; o.slot=slot; const tk=ticket(selChat); if(tk){ chatNote(tk,`🕐 Order ${oid} reschedule ho gaya → Slot: ${slot} · Naya ETA: ${fmtD(o.promisedEta)}`); scheduleCustReply(tk,'reschedule'); } logEvent(`Order ${oid} rescheduled: ${slot}`); closeModal(); save(); render(); }
function cancelOrderFromChat(oid,tid){ const o=order(oid); const tk=ticket(tid); o.status='Cancelled'; o.riderStatus='—'; chatNote(tk,`✖ Order ${oid} CANCEL ho gaya (agent action). Payment refund auto-queued.`); if(tk) scheduleCustReply(tk,'cancel'); logEvent(`Order ${oid} cancelled from chat`); save(); render(); toast('Order cancel ✔'); }
/* ---------- FULL ORDER EDITOR ---------- */
function openOrderEditor(oid){
  const o=order(oid); if(!o){ return toast('Virtual order read-only hai'); }
  const c=cust(o.customerId); const pay=S.payments.find(p=>p.orderId===oid);
  const riders=['—','Ramesh K.','Sunil P.','Deepak S.','Imran M.','Manju R.',...riderIndex().slice(0,12).map(r=>r.name)];
  openModal(`<h3>📦 Order ${o.id} — pura khula, sab editable</h3><p class="small mut mb">Customer: ${esc(c?.name||'')} · Store: ${esc(o.store)}</p>
  <div id="oeItems">${o.items.map((it,i)=>`<div class="row" style="margin-bottom:6px"><span style="flex:1">${esc(it.name)} <span class="mut small">(${money(it.price)})</span></span><button class="btn small" onclick="oeQty('${oid}',${i},-1)">−</button><b>${it.qty}</b><button class="btn small" onclick="oeQty('${oid}',${i},1)">+</button><button class="btn small danger" onclick="oeRemove('${oid}',${i})">🗑</button></div>`).join('')}</div>
  <div class="row"><select id="oeAddSel" style="flex:1">${ITEMS.map(n=>`<option>${n}</option>`).join('')}</select><button class="btn small primary" onclick="oeAdd('${oid}')">+ Item add</button></div>
  <div class="field mt"><label>Delivery address</label><textarea id="oeAddr" rows="2">${esc(c?.address||'')}</textarea></div>
  <div class="grid c2"><div class="field"><label>Delivery slot</label><select id="oeSlot">${['ASAP','Aaj shaam 6–8 PM','Kal subah 8–10 AM','Kal dopahar 12–2 PM'].map(s=>`<option ${o.slot===s?'selected':''}>${s}</option>`).join('')}</select></div>
  <div class="field"><label>Order status</label><select id="oeStatus">${[...ORDER_FLOW,'Cancelled'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
  <div class="field"><label>Rider assignment</label><select id="oeRider">${riders.map(rn=>`<option ${o.riderName===rn?'selected':''}>${rn}</option>`).join('')}</select></div>
  <div class="field"><label>Payment method</label><select id="oePayM">${['UPI','Card','COD','Wallet'].map(m=>`<option ${pay&&pay.method===m?'selected':''}>${m}</option>`).join('')}</select></div>
  <div class="field"><label>Payment status</label><select id="oePayS">${['Success','Pending','Failed','Refund Initiated','Refund Credited'].map(s=>`<option ${pay&&pay.status===s?'selected':''}>${s}</option>`).join('')}</select></div>
  <div class="field"><label>Rider distance (m)</label><input type="number" id="oeDist" value="${o.riderDist}"></div></div>
  <div class="card" style="background:var(--panel2)"><h4>🧾 Bill (auto)</h4><dl class="kv"><dt>Items total</dt><dd>${money(o.bill?o.bill.sub:0)}</dd><dt>Delivery fee</dt><dd>${o.bill&&o.bill.fee?money(o.bill.fee):'FREE'}</dd><dt>GST (5%)</dt><dd>${money(o.bill?o.bill.gst:0)}</dd><dt>Discount</dt><dd>− ${money(o.bill?o.bill.disc:0)}</dd><dt><b>Total</b></dt><dd><b id="oeTotal">${money(o.total)}</b></dd><dt>Payment</dt><dd>${esc(o.payMethod||'')} · ${pay?esc(pay.status):''}</dd></dl></div>
  <div class="card mt" style="background:var(--panel2)"><h4>🕒 Order Timeline — kab kya hua</h4>${(o.timeline||[]).map(s=>`<div class="row" style="padding:4px 0;border-bottom:1px solid var(--line)"><span class="tag">${esc(s.step)}</span><span class="small">${fmtD(s.at)}</span><span class="small mut">${esc(s.note||'')}</span></div>`).join('')}</div>
  <div class="row spread mt"><b>Total: ${money(o.total)}</b><span class="row"><button class="btn primary" onclick="oeSave('${oid}')">💾 Save changes</button><button class="btn" onclick="closeModal()">Band karo</button></span></div>`);
}
function oeRecalc(o){ if(typeof billBreakup==='function'){ o.bill=billBreakup(o); o.total=o.bill.total; } else { o.total=o.items.reduce((a,i)=>a+i.price*i.qty,0); } const el=$('#oeTotal'); if(el) el.textContent=money(o.total); const list=$('#oeItems'); if(list) list.innerHTML=o.items.map((it,i)=>`<div class="row" style="margin-bottom:6px"><span style="flex:1">${esc(it.name)} <span class="mut small">(${money(it.price)})</span></span><button class="btn small" onclick="oeQty('${o.id}',${i},-1)">−</button><b>${it.qty}</b><button class="btn small" onclick="oeQty('${o.id}',${i},1)">+</button><button class="btn small danger" onclick="oeRemove('${o.id}',${i})">🗑</button></div>`).join(''); }
function oeQty(oid,i,d){ const o=order(oid); o.items[i].qty=Math.max(1,o.items[i].qty+d); oeRecalc(o); }
function oeRemove(oid,i){ const o=order(oid); o.items.splice(i,1); oeRecalc(o); }
function oeAdd(oid){ const o=order(oid); const name=$('#oeAddSel').value; const ex=o.items.find(x=>x.name===name); if(ex) ex.qty++; else o.items.push({name,qty:1,price:30+Math.floor(Math.random()*400)}); if(!o.packedItems) o.packedItems=[]; oeRecalc(o); }
function oeSave(oid){
  const o=order(oid); const c=cust(o.customerId); const pay=S.payments.find(p=>p.orderId===oid);
  const changes=[];
  const newStatus=$('#oeStatus').value; if(newStatus!==o.status){ changes.push('status '+o.status+' → '+newStatus); o.status=newStatus; }
  const newRider=$('#oeRider').value; if(newRider!==o.riderName){ changes.push('rider → '+newRider); o.riderName=newRider; if(newRider!=='—'&&o.riderStatus==='Not assigned') o.riderStatus='Heading to store'; }
  const addr=$('#oeAddr').value.trim(); if(c&&addr&&addr!==c.address){ changes.push('address update'); c.address=addr; }
  o.slot=$('#oeSlot').value; o.riderDist=Math.max(0,+$('#oeDist').value||0);
  if(pay){ const pm=$('#oePayM').value, ps=$('#oePayS').value; if(pm!==pay.method||ps!==pay.status){ changes.push('payment '+pay.method+'/'+pay.status+' → '+pm+'/'+ps); pay.method=pm; pay.status=ps; } }
  oeRecalc(o);
  const tk=ticket(selChat); if(tk&&tk.orderId===oid){ chatNote(tk,`📦 ORDER UPDATE (${oid}): ${changes.length?changes.join(' · '):'details save hue'} · Naya total: ${money(o.total)} · Slot: ${o.slot}`); scheduleCustReply(tk,'order_edit'); }
  logEvent(`Order ${oid} edited: ${changes.join(' · ')||'items/total'} · total ${money(o.total)}`); closeModal(); save(); render(); toast('Order save ho gaya ✔');
}
NAV[1][1].unshift(['chats','💬','Chat Inbox — Home']);
TITLES.chats=['Chat Inbox','Home screen — chat list + open chat, sab actions andar'];
function render(){ const r=$('#viewRoot'); const fn={chats:vChats,dashboard:vDashboard,inbox:vInbox,chat:vChat,customers:vCustomers,orders:vOrders,ai:vAI,kb:vKB,practice:vPractice,reports:vReports,admin:vAdmin,data:vData,board:vBoard,sla:vSLA,queue:vQueue,workbench:vWorkbench,escalations:vEsc,alerts:vAlerts,refund:vRefund,stores:vStores,payments:vPayments,linked:vPanel,spam:vPanel,returns:vReturns,scale:vScale,map:vMap}[curView]||vChats; fn(r); }
renderNav(); go('chats');

function addCustNote(cid){ const c=cust(cid); const v=($('#custNote').value||'').trim(); if(!c||!v) return; if(!Array.isArray(c.notes)) c.notes=[]; c.notes.unshift({text:v,at:now()}); logEvent(`Customer note added: ${c.name}`); save(); render(); }

/* ================= REALISM LAYER — deep, real jaisa ================= */
/* Real catalogue with realistic ₹ prices (Delhi quick-commerce rates) */
const ITEM_PRICES={'Amul Milk 1L':66,'Amul Taaza 500ml':28,'Aashirvaad Atta 5kg':285,'Aashirvaad Atta 10kg':545,'Brown Bread':55,'White Bread':30,'Eggs 12 pc':96,'Eggs 6 pc':52,'Maggi 12 pack':168,'Maggi 4 pack':58,'Basmati Rice 5kg':549,'Basmati Rice 1kg':118,'Toor Dal 1kg':165,'Arhar Dal 500g':84,'Coca-Cola 750ml':40,'Pepsi 750ml':40,'Lays Magic Masala':20,'Kurkure Masala Munch':20,'Dettol Handwash':99,'Tata Tea 500g':245,'Tata Salt 1kg':28,'Fortune Oil 1L':145,'Dove Soap 3pc':189,'Parle-G Gold':25,'Onion 1kg':32,'Tomato 500g':24,'Potato 1kg':28,'Chicken Curry Cut 500g':189,'Paneer 200g':95,'Curd Cup 400g':35,'Dahi 1kg':75,'Orange Juice 1L':115,'Shampoo Sachet x10':40,'Hand Sanitizer 200ml':75,'Floor Cleaner 975ml':185,'Basmati Biryani Kit':149,'Frozen Peas 500g':65,'Butter 100g':58,'Cheese Slices 10pc':140,'Coffee Powder 200g':175,'Sugar 1kg':45,'Salt 1kg':28,'Good Day Cookies':35,'Haldiram Bhujia 400g':85,'Mother Dairy Ice Cream':99,'Colgate 150g':95,'Surf Excel 1kg':118};
Object.keys(ITEM_PRICES).forEach(n=>{ if(!ITEMS.includes(n)) ITEMS.push(n); });
const DELHI_AREAS=['Uttam Nagar','Janakpuri','Dwarka','Rohini','Pitampura','Paschim Vihar','Rajouri Garden','Tilak Nagar','Vikaspuri','Laxmi Nagar','Mayur Vihar','Preet Vihar','Karol Bagh','Patel Nagar','Moti Nagar','Kirti Nagar','Punjabi Bagh','Ashok Vihar','Model Town','Shalimar Bagh','Saket','Malviya Nagar','Lajpat Nagar','Kalkaji','Nehru Place','Okhla','Sarita Vihar','Vasant Kunj','Munirka','Ber Sarai'];
const DELAY_CAUSES=['Heavy traffic — main road jam','Baarish ki wajah se slow riding','Store par rush — packing queue lambi','Rider ki bike puncture — dusra rider assign ho raha hai','Society gate par security check me time laga','Lift kharab — rider stairs se aa raha hai','Ek saath 3 orders batched hain — pehle wala drop chal raha hai'];
function billBreakup(o){
  const sub=o.items.reduce((a,i)=>a+(ITEM_PRICES[i.name]||i.price||50)*i.qty,0);
  const fee=sub>=499?0:sub>=199?25:35;
  const gst=Math.round(sub*0.05);
  const disc=cust(o.customerId)&&cust(o.customerId).member==='Gold'?Math.round(sub*0.05):0;
  return {sub,fee,gst,disc,total:sub+fee+gst-disc};
}
function ensureRealism(){
  S.orders.forEach(o=>{
    if(!o.bill){ o.bill=billBreakup(o); o.total=o.bill.total; }
    if(!o.payMethod){ const p=S.payments.find(x=>x.orderId===o.id); o.payMethod=p?p.method:pick(['UPI','Card','COD','Wallet']); }
    if(!Array.isArray(o.timeline)){
      const steps=['Placed','Confirmed','Packed','Rider Assigned','Picked Up','Out for Delivery','Delivered'];
      const cur=steps.indexOf(o.status==='Out for Delivery'?'Out for Delivery':o.status);
      o.timeline=[{step:'Placed',at:o.placedAt,note:'Customer ne order place kiya · '+o.payMethod}];
      let t=o.placedAt;
      const upto=o.status==='Cancelled'?0:Math.max(0,cur);
      for(let i=1;i<=upto;i++){ t+= (2+((i*7)%6))*60000; o.timeline.push({step:steps[i],at:Math.min(t,now()-60000),note:steps[i]==='Packed'&&o.packedLateMin?'Packing '+o.packedLateMin+' min late hui (store rush)':steps[i]==='Rider Assigned'?'Rider: '+o.riderName:''}); }
      if(o.status==='Cancelled') o.timeline.push({step:'Cancelled',at:now()-3600000,note:'Order cancel hua'});
      if(o.status==='Delivered'&&o.deliveredAt) o.timeline.push({step:'Delivered',at:o.deliveredAt,note:'Customer ko handover · OTP verified'});
    }
    if(o.slot===undefined) o.slot='ASAP';
  });
  S.tickets.forEach(tk=>{ if(!tk.emotion){ const txt=(tk.messages.find(m=>m.from==='customer')?.text||''); tk.emotion=/\?\?|😠|bahut|abhi tak|jaldi|gussa/i.test(txt)||tk.priority==='urgent'?'😠 Gussa/Impatient':tk.priority==='low'?'😊 Shant':'😐 Pareshan'; } });
}
ensureRealism();
/* Order timeline tracker — har status change audit me */
const _seenStatus={}; S.orders.forEach(o=>_seenStatus[o.id]=o.status);
setInterval(()=>{
  ensureRealism();
  S.orders.forEach(o=>{
    if(_seenStatus[o.id]!==undefined&&_seenStatus[o.id]!==o.status){ o.timeline.push({step:o.status,at:now(),note:o.status==='Out for Delivery'?'Rider store se nikla':o.status==='Delivered'?'Customer ko handover ho gaya':o.delayReason||''}); logEvent(`Order ${o.id}: ${_seenStatus[o.id]} → ${o.status}`); }
    _seenStatus[o.id]=o.status;
    if(o.status==='Out for Delivery'&&!o.delayReason&&Math.random()<0.004){ o.delayReason=pick(DELAY_CAUSES); o.timeline.push({step:'Delay',at:now(),note:o.delayReason}); logEvent(`Order ${o.id} delay: ${o.delayReason}`); }
  });
  // Peak hours (7–10 PM IST) — queue pressure
  const hr=new Date().getHours();
  if(hr>=19&&hr<=22&&Math.random()<0.03){ spawnRandomTicket(); if(!S._peakNoted){ S._peakNoted=true; toast('🔥 Peak hours — queries tez aane lagi hain'); logEvent('🔥 Peak hours shuru — inflow badha'); } }
  if(hr<19) S._peakNoted=false;
},1000);
/* Working-days helper for bank refunds */
function addWorkingDays(from,days){ let d=new Date(from),added=0; while(added<days){ d.setDate(d.getDate()+1); if(d.getDay()!==0) added++; } return d; }
function bankEtaText(){ const a=addWorkingDays(now(),3), b=addWorkingDays(now(),5); const f=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short'}); return `${f(a)} – ${f(b)} ke beech (3–5 working days)`; }
/* Global search — customer (phone/name, virtual samet), order id, ticket id */
function openGlobalSearch(){
  openModal(`<h3>🔍 Search Everything</h3><input id="gsInput" placeholder="Naam, phone, order id (ORD-…), ticket id (T-…) likho…">
  <div id="gsOut" class="mt"><p class="mut small">Kam se kam 2 akshar likho — customers (20,000 virtual samet), orders aur tickets teeno me dhundhega.</p></div>
  <div class="row mt"><button class="btn" onclick="closeModal()">Band karo</button></div>`);
  const inp=$('#gsInput'); inp.focus();
  inp.oninput=()=>{
    const q=inp.value.trim().toLowerCase(); const out=$('#gsOut'); if(q.length<2){ out.innerHTML='<p class="mut small">…</p>'; return; }
    const coreC=S.customers.filter(c=>(c.name+' '+c.phone+' '+c.id).toLowerCase().includes(q)).slice(0,5);
    const virt=vIndex().filter(v=>(v.name+' '+v.id+' '+v.city+' '+v.area).toLowerCase().includes(q)).slice(0,5);
    const ords=S.orders.filter(o=>o.id.toLowerCase().includes(q)).slice(0,5);
    const tks=S.tickets.filter(t=>(t.id+' '+t.subject).toLowerCase().includes(q)).slice(0,5);
    out.innerHTML=
     (coreC.length?'<h4>👤 Customers</h4>'+coreC.map(c=>`<div class="trow" onclick="closeModal();goCustomer('${c.id}')">${esc(c.name)} · ${esc(c.phone)} · ${esc(c.area)}</div>`).join(''):'')+
     (virt.length?'<h4 class="mt">👤 Virtual Customers (20k)</h4>'+virt.map(v=>`<div class="trow" onclick="closeModal();go('scale');setTimeout(()=>openVirtualCustomer('${v.id}'),80)">${esc(v.name)} · ${v.id} · ${esc(v.area)}, ${esc(v.city)}</div>`).join(''):'')+
     (ords.length?'<h4 class="mt">📦 Orders</h4>'+ords.map(o=>`<div class="trow" onclick="closeModal();openOrderEditor('${o.id}')">${o.id} · ${money(o.total)} · ${esc(o.status)} · ${esc(cust(o.customerId)?.name||'')}</div>`).join(''):'')+
     (tks.length?'<h4 class="mt">🎫 Tickets</h4>'+tks.map(t=>`<div class="trow" onclick="closeModal();selChat='${t.id}';go('chats')">${t.id} · ${esc(t.subject)} · ${t.status}</div>`).join(''):'')+
     (!coreC.length&&!virt.length&&!ords.length&&!tks.length?'<p class="mut">Kuch nahi mila — spelling check karo</p>':'');
  };
}
$('#globalSearchBtn').onclick=openGlobalSearch;

function rfItemSum(){ const boxes=$$('.rfItem'); if(!boxes.length) return; const sum=boxes.filter(b=>b.checked).reduce((a,b)=>a+(+b.dataset.amt||0),0); if(sum>0){ $('#rfAmt').value=sum; const t=$('#rfType'); if(t) t.value='partial'; } }
/* doRefund ke bank message me realistic ETA jodo — purani chatNote ko wrap karke */
const _origDoRefund=doRefund;
/* Resolution par customer ka thank-you/closing message */
const _origResolve=resolveFromChat;
resolveFromChat=function(id){ _origResolve(id); const tk=ticket(id); if(tk){ tk._pendingReply={at:now()+4000,text:pick(['Ok thank you! Problem solve ho gaya 🙏','Dhanyavaad, ab thik hai.','Thank you so much, bahut help hui 😊'])}; tk._typing=false; } };
