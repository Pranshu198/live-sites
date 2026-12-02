import{R as B,w as O,aI as tt,aw as et,f as it}from"./index-BhgydARh.js";import"./media-ITMC7Ahv.js";import{q as st,u as at}from"./upi-xSVzxGGK.js";function dt(t,e,i){return t==="credit"?e:t==="split"&&i?+i.filter(d=>d.mode==="credit").reduce((d,s)=>d+(+s.amount||0),0).toFixed(2):0}const Ct=t=>+Math.max(0,-t).toFixed(2);function ot(t,e,i="hinglish"){return t<0?i==="hi"?`कुल जमा: ${e(-t)}`:i==="en"?`total deposited: ${e(-t)}`:`kul jama: ${e(-t)}`:t>0?i==="hi"?`कुल बाकी: ${e(t)}`:i==="en"?`total due: ${e(t)}`:`kul baki: ${e(t)}`:i==="hi"?"खाता साफ़":i==="en"?"account clear":"khata saaf"}function F(t,e,i="hinglish"){const d=[],s=t.khataAfter,o=s!==void 0?` (${ot(s,e,i)})`:"";t.balanceUsed&&t.balanceUsed>0&&(i==="hi"?d.push(`खाता बैलेंस से समायोजित: ${e(t.balanceUsed)}${o}`):i==="en"?d.push(`Adjusted from your account balance: ${e(t.balanceUsed)}${o}`):d.push(`Khata balance se adjust: ${e(t.balanceUsed)}${o}`));const n=dt(t.payMode,t.total,t.splits);return n>0&&(i==="hi"?d.push(`खाता बाकी: ${e(n)}${o}`):i==="en"?d.push(`Balance due: ${e(n)}${o}`):d.push(`Khata baki: ${e(n)}${o}`)),t.balanceDeposit&&t.balanceDeposit>0&&(i==="hi"?d.push(`आपके खाते में जमा: ${e(t.balanceDeposit)}${o} — अगले बिल में समायोजित होगा`):i==="en"?d.push(`Deposited in your account: ${e(t.balanceDeposit)}${o} — will be adjusted in your next bill`):d.push(`Khate me jama: ${e(t.balanceDeposit)}${o} — agle bill me adjust hoga`)),d}const G=["11011001100","11001101100","11001100110","10010011000","10010001100","10001001100","10011001000","10011000100","10001100100","11001001000","11001000100","11000100100","10110011100","10011011100","10011001110","10111001100","10011101100","10011100110","11001110010","11001011100","11001001110","11011100100","11001110100","11101101110","11101001100","11100101100","11100100110","11101100100","11100110100","11100110010","11011011000","11011000110","11000110110","10100011000","10001011000","10001000110","10110001000","10001101000","10001100010","11010001000","11000101000","11000100010","10110111000","10111011000","10111000110","10001110110","10111011100","10111001110","10011101110","10101110000","10100111000","10100011110","10010111000","10010001110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","11000111010","11010111000","11000011010","10000110100","10000110010","11000010010","11001010000","11110111010","11000010100","10001111010","10100111100","10010111100","10010011110","10111100100","10011110100","10011110010","11110100100","11110010100","11110010010","11011011110","11011110110","11110110110","10101111000","10100011110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","1100011101011"];function nt(t,e={}){const{height:i=36,scale:d=1.3,showText:s=!0,color:o="#000000",fontSize:n=10}=e,p=(t||"").replace(/[^\x20-\x7E]/g,"")||"0",c=[104];for(const y of p)c.push(y.charCodeAt(0)-32);const _=c.reduce((y,S,a)=>y+(a===0?S:S*a),0)%103;c.push(_,106);const r=c.map(y=>G[y]??G[0]).join(""),l=r.length*d;let m=0;const f=[];for(let y=0;y<r.length;y++)r[y]==="1"&&f.push(`<rect x="${m.toFixed(2)}" y="0" width="${d}" height="${i}" fill="${o}"/>`),m+=d;const k=s?n+3:0;return`<svg xmlns="http://www.w3.org/2000/svg" width="${l.toFixed(0)}" height="${i+k}" viewBox="0 0 ${l.toFixed(0)} ${i+k}">${f.join("")}${s?`<text x="${(l/2).toFixed(0)}" y="${i+n}" font-family="monospace, Courier, sans-serif" font-size="${n}" font-weight="600" text-anchor="middle" fill="${o}">${p}</text>`:""}</svg>`}const rt=(t,e)=>"data:image/svg+xml;utf8,"+encodeURIComponent(nt(t,e)),M=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],lt=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function H(t){return t<20?M[t]:lt[Math.floor(t/10)]+(t%10?" "+M[t%10]:"")}function C(t){const e=Math.floor(t/100),i=t%100;return(e?M[e]+" Hundred"+(i?" ":""):"")+(i?H(i):"")}const R=["","एक","दो","तीन","चार","पाँच","छह","सात","आठ","नौ","दस","ग्यारह","बारह","तेरह","चौदह","पंद्रह","सोलह","सत्रह","अठारह","उन्नीस","बीस","इक्कीस","बाईस","तेईस","चौबीस","पच्चीस","छब्बीस","सत्ताईस","अट्ठाईस","उनतीस","तीस","इकतीस","बत्तीस","तैंतीस","चौंतीस","पैंतीस","छत्तीस","सैंतीस","अड़तीस","उनतालीस","चालीस","इकतालीस","बयालीस","तैंतालीस","चौवालीस","पैंतालीस","छियालीस","सैंतालीस","अड़तालीस","उनचास","पचास","इक्यावन","बावन","तिरपन","चौवन","पचपन","छप्पन","सत्तावन","अट्ठावन","उनसठ","साठ","इकसठ","बासठ","तिरसठ","चौंसठ","पैंसठ","छियासठ","सड़सठ","अड़सठ","उनहत्तर","सत्तर","इकहत्तर","बहत्तर","तिहत्तर","चौहत्तर","पचहत्तर","छिहत्तर","सतहत्तर","अठहत्तर","उनासी","अस्सी","इक्यासी","बयासी","तिरासी","चौरासी","पचासी","छियासी","सत्तासी","अट्ठासी","नवासी","नब्बे","इक्यानवे","बानवे","तिरानवे","चौरानवे","पचानवे","छियानवे","सत्तानवे","अट्ठानवे","निन्यानवे"];function q(t){const e=Math.floor(t/100),i=t%100;return(e?R[e]+" सौ"+(i?" ":""):"")+(i?R[i]:"")}function ct(t){const e=t<0,i=Math.abs(Math.round(t*100)/100),d=Math.floor(i),s=Math.round((i-d)*100);if(d===0&&s===0)return"शून्य रुपये मात्र";const o=[],n=Math.floor(d/1e7),p=Math.floor(d%1e7/1e5),c=Math.floor(d%1e5/1e3),_=d%1e3;n&&o.push(q(n)+" करोड़"),p&&o.push(q(p)+" लाख"),c&&o.push(q(c)+" हज़ार"),_&&o.push(q(_));let r=(e?"ऋण ":"")+o.join(" ")+" रुपये";return s&&(r+=" और "+R[s]+" पैसे"),r.replace(/\s+/g," ").trim()+" मात्र"}function _t(t,e="Rupees",i="Paise"){const d=t<0,s=Math.abs(Math.round(t*100)/100),o=Math.floor(s),n=Math.round((s-o)*100);if(o===0&&n===0)return`Zero ${e} Only`;const p=[],c=Math.floor(o/1e7),_=Math.floor(o%1e7/1e5),r=Math.floor(o%1e5/1e3),l=o%1e3;c&&p.push(C(c)+" Crore"),_&&p.push(C(_)+" Lakh"),r&&p.push(C(r)+" Thousand"),l&&p.push(C(l));let m=(d?"Minus ":"")+p.join(" ")+" "+e;return n&&(m+=" and "+H(n)+" "+i),m.replace(/\s+/g," ").trim()+" Only"}function x(t,e){var i;return((i=t.billLangSections)==null?void 0:i[e])??t.billLanguage??"en"}const K={i_tax_invoice:"TAX INVOICE",i_retail_drug_invoice:"RETAIL DRUG INVOICE",i_invoice_word:"INVOICE",i_bill:"Bill",i_bill_no:"Bill No",i_date:"Date",i_bill_date:"Bill Date",i_time:"Time",i_customer:"Customer",i_patient:"Patient",i_cashier:"Cashier",i_bill_type:"Bill Type",i_no_of_items:"No of Items",i_type:"Type",i_steward:"Steward",i_item:"Item",i_qty:"Qty",i_rate:"Rate",i_amt:"Amt",i_amount:"Amount",i_description:"Description",i_medicine:"Medicine",i_item_hsn:"Item / HSN",i_products:"Products",i_services:"Services",i_by:"by",i_dl_no:"DL No",i_walk_in:"Walk-in",i_gift_receipt:"GIFT RECEIPT",i_day_close:"DAY CLOSE / Z-REPORT",i_estimate:"ESTIMATE",i_delivery_challan:"DELIVERY CHALLAN",i_bill_to:"BILL TO",i_billed_to:"Billed to",i_details:"DETAILS",i_deliver_to:"DELIVER TO",i_dispatch:"DISPATCH",i_prepared_for:"Prepared for",i_packed_by:"Packed by",i_served_by:"Served by",i_channel_word:"Channel",i_items_word:"Items",i_reference_bill:"Reference bill",i_void:"VOID",t_subtotal:"Subtotal",t_you_saved:"You saved",t_cgst:"CGST",t_sgst:"SGST",t_gst:"GST",t_tax:"Tax",t_tax_incl:"Tax incl.",t_taxable_value:"Taxable value",t_taxable_word:"Taxable",t_round_off:"Round off",t_total:"Total",t_total_caps:"TOTAL",t_net:"NET",t_gross_sales:"Gross sales",t_discounts:"Discounts",t_discount:"Discount",t_tax_collected:"Tax collected",t_tax_detail:"Tax Detail",t_gst_summary:"GST SUMMARY",t_paid_via:"Paid via",t_payment:"Payment",t_payment_mode:"Payment Mode",t_tendered:"Tendered",t_tender_amount:"Tender Amount",t_change:"Change",t_balance_amount:"Balance Amount",t_points_earned:"Points earned",t_points_earned_caps:"POINTS EARNED",t_service_charge:"Service charge",t_packaging:"Packaging",t_packing_box:"Packing / Box",t_delivery_charge:"Delivery",t_tip:"Tip",t_bill_total:"Bill Total",t_net_qty:"Net Qty",t_payable_amt:"Payable Amt",t_estimated_total:"Estimated total",t_total_due:"Total due",t_scan_to_pay:"SCAN TO PAY",t_scan_and_pay:"Scan & Pay",t_scan_to_pay_instantly:"Scan to pay instantly",t_scan_upi_apps:"Scan with any UPI app · GPay · PhonePe · Paytm",t_pay:"PAY",t_amount_in_words:"Amount in words",f_thanks_visit:"Thanks for your visit",f_have_a_nice_day:"Have A Nice Day",f_do_visit_again:"Do visit again!",f_rx_note:"Not dispensed without a valid prescription.",f_pharmacist_sign:"Pharmacist signature",f_authorised_signatory:"Authorised signatory",f_receiver_sign:"Receiver signature",f_signature:"Signature",f_exchange_note:"Exchangeable within 7 days with this receipt.",f_keep_slip:"Please keep this slip until your order is served.",f_token_collect:"Show this token at the counter to collect your order.",f_estimate_note:"This is an estimate, not a tax invoice. Prices valid for 7 days and subject to stock availability.",f_order_note:"Order note",f_your_token:"YOUR TOKEN",f_token_no:"TOKEN NO."},pt={i_tax_invoice:"TAX INVOICE",i_retail_drug_invoice:"RETAIL DRUG INVOICE",i_invoice_word:"INVOICE",i_bill:"Bill",i_bill_no:"Bill No",i_date:"Date",i_bill_date:"Bill Date",i_time:"Time",i_customer:"Customer",i_patient:"Patient",i_cashier:"Cashier",i_bill_type:"Bill Type",i_no_of_items:"No of Items",i_type:"Type",i_steward:"Steward",i_item:"Item",i_qty:"Qty",i_rate:"Rate",i_amt:"Amt",i_amount:"Amount",i_description:"Description",i_medicine:"Dawai",i_item_hsn:"Item / HSN",i_products:"Products",i_services:"Services",i_by:"by",i_dl_no:"DL No",i_walk_in:"Walk-in",i_gift_receipt:"GIFT RECEIPT",i_day_close:"DAY CLOSE / Z-REPORT",i_estimate:"ESTIMATE",i_delivery_challan:"DELIVERY CHALLAN",i_bill_to:"BILL TO",i_billed_to:"Billed to",i_details:"DETAILS",i_deliver_to:"DELIVER TO",i_dispatch:"DISPATCH",i_prepared_for:"Prepared for",i_packed_by:"Packed by",i_served_by:"Served by",i_channel_word:"Channel",i_items_word:"Items",i_reference_bill:"Reference bill",i_void:"VOID",t_subtotal:"Subtotal",t_you_saved:"Aapki bachat",t_cgst:"CGST",t_sgst:"SGST",t_gst:"GST",t_tax:"Tax",t_tax_incl:"Tax shamil",t_taxable_value:"Taxable value",t_taxable_word:"Taxable",t_round_off:"Round off",t_total:"Kul",t_total_caps:"KUL TOTAL",t_net:"NET",t_gross_sales:"Kul bikri",t_discounts:"Chhoot",t_discount:"Chhoot",t_tax_collected:"Tax jama",t_tax_detail:"Tax Detail",t_gst_summary:"GST SUMMARY",t_paid_via:"Payment",t_payment:"Payment",t_payment_mode:"Payment Mode",t_tendered:"Diya gaya",t_tender_amount:"Diya gaya",t_change:"Wapas (Change)",t_balance_amount:"Baki rakam",t_points_earned:"Points mile",t_points_earned_caps:"POINTS MILE",t_service_charge:"Service charge",t_packaging:"Packing",t_packing_box:"Packing / Box",t_delivery_charge:"Delivery",t_tip:"Tip",t_bill_total:"Bill Total",t_net_qty:"Kul Qty",t_payable_amt:"Kul Dena",t_estimated_total:"Andaz kul",t_total_due:"Kul dena",t_scan_to_pay:"SCAN KARKE PAY KARO",t_scan_and_pay:"Scan karke pay karo",t_scan_to_pay_instantly:"Scan karke turant pay karo",t_scan_upi_apps:"Kisi bhi UPI app se scan karo · GPay · PhonePe · Paytm",t_pay:"PAY KARO",t_amount_in_words:"Rakam shabdon me",f_thanks_visit:"Aane ke liye dhanyavaad",f_have_a_nice_day:"Aapka din shubh ho",f_do_visit_again:"Phir zaroor aana!",f_rx_note:"Sahi prescription ke bina dawai nahi di jati.",f_pharmacist_sign:"Pharmacist ke sign",f_authorised_signatory:"Authorised signatory",f_receiver_sign:"Lene wale ke sign",f_signature:"Sign",f_exchange_note:"Is bill ke saath 7 din me exchange ho sakta hai.",f_keep_slip:"Order milne tak ye slip sambhal kar rakhein.",f_token_collect:"Token dikhakar counter se order collect karein.",f_estimate_note:"Ye sirf estimate hai, tax invoice nahi. Daam 7 din tak valid hain, stock par nirbhar.",f_order_note:"Order note",f_your_token:"AAPKA TOKEN",f_token_no:"TOKEN NO."},mt={i_tax_invoice:"कर चालान",i_retail_drug_invoice:"दवाई का बिल",i_invoice_word:"बिल",i_bill:"बिल",i_bill_no:"बिल नंबर",i_date:"तारीख़",i_bill_date:"बिल की तारीख़",i_time:"समय",i_customer:"ग्राहक",i_patient:"मरीज़",i_cashier:"कैशियर",i_bill_type:"बिल का प्रकार",i_no_of_items:"सामान की संख्या",i_type:"प्रकार",i_steward:"वेटर",i_item:"सामान",i_qty:"मात्रा",i_rate:"दर",i_amt:"रकम",i_amount:"रकम",i_description:"विवरण",i_medicine:"दवाई",i_item_hsn:"सामान / HSN",i_products:"सामान",i_services:"सेवाएँ",i_by:"द्वारा",i_dl_no:"DL नंबर",i_walk_in:"वॉक-इन ग्राहक",i_gift_receipt:"उपहार रसीद",i_day_close:"दिन बंद / Z-रिपोर्ट",i_estimate:"अनुमान",i_delivery_challan:"डिलीवरी चालान",i_bill_to:"बिल प्राप्तकर्ता",i_billed_to:"बिल प्राप्तकर्ता",i_details:"विवरण",i_deliver_to:"यहाँ पहुँचाएँ",i_dispatch:"रवानगी",i_prepared_for:"इनके लिए तैयार",i_packed_by:"पैक किया",i_served_by:"सेवा दी",i_channel_word:"माध्यम",i_items_word:"सामान",i_reference_bill:"संदर्भ बिल",i_void:"रद्द",t_subtotal:"उप-योग",t_you_saved:"आपकी बचत",t_cgst:"CGST",t_sgst:"SGST",t_gst:"GST",t_tax:"कर",t_tax_incl:"कर सहित",t_taxable_value:"कर योग्य मूल्य",t_taxable_word:"कर योग्य",t_round_off:"पूर्णांकन",t_total:"कुल",t_total_caps:"कुल",t_net:"शुद्ध",t_gross_sales:"कुल बिक्री",t_discounts:"छूट",t_discount:"छूट",t_tax_collected:"वसूला गया कर",t_tax_detail:"कर विवरण",t_gst_summary:"GST सारांश",t_paid_via:"भुगतान माध्यम",t_payment:"भुगतान",t_payment_mode:"भुगतान माध्यम",t_tendered:"दी गई रकम",t_tender_amount:"दी गई रकम",t_change:"वापसी",t_balance_amount:"शेष रकम",t_points_earned:"मिले पॉइंट",t_points_earned_caps:"मिले पॉइंट",t_service_charge:"सेवा शुल्क",t_packaging:"पैकिंग",t_packing_box:"पैकिंग / डिब्बा",t_delivery_charge:"डिलीवरी",t_tip:"टिप",t_bill_total:"बिल का कुल",t_net_qty:"कुल मात्रा",t_payable_amt:"देय रकम",t_estimated_total:"अनुमानित कुल",t_total_due:"कुल देय",t_scan_to_pay:"स्कैन करके भुगतान करें",t_scan_and_pay:"स्कैन करके भुगतान करें",t_scan_to_pay_instantly:"स्कैन करके तुरंत भुगतान करें",t_scan_upi_apps:"किसी भी UPI ऐप से स्कैन करें · GPay · PhonePe · Paytm",t_pay:"भुगतान करें",t_amount_in_words:"रकम शब्दों में",f_thanks_visit:"आने के लिए धन्यवाद",f_have_a_nice_day:"आपका दिन शुभ हो",f_do_visit_again:"फिर ज़रूर आइए!",f_rx_note:"वैध पर्चे के बिना दवा नहीं दी जाती।",f_pharmacist_sign:"फार्मासिस्ट के हस्ताक्षर",f_authorised_signatory:"अधिकृत हस्ताक्षरकर्ता",f_receiver_sign:"प्राप्तकर्ता के हस्ताक्षर",f_signature:"हस्ताक्षर",f_exchange_note:"इस बिल के साथ 7 दिनों में बदला जा सकता है।",f_keep_slip:"ऑर्डर मिलने तक यह पर्ची संभाल कर रखें।",f_token_collect:"टोकन दिखाकर काउंटर से ऑर्डर लें।",f_estimate_note:"यह केवल अनुमान है, कर चालान नहीं। दाम 7 दिनों तक मान्य हैं, स्टॉक पर निर्भर।",f_order_note:"ऑर्डर नोट",f_your_token:"आपका टोकन",f_token_no:"टोकन नंबर"},vt={en:K,hinglish:pt,hi:mt};function D(t){return vt[t]??K}function L(t){const e=D(x(t,"items")),i=D(x(t,"totals")),d=D(x(t,"footer")),s={};for(const[o,n]of Object.entries(e))o.startsWith("i_")&&(s[o]=n);for(const[o,n]of Object.entries(i))o.startsWith("t_")&&(s[o]=n);for(const[o,n]of Object.entries(d))o.startsWith("f_")&&(s[o]=n);return s}const ht={cash:{en:"CASH",hinglish:"Cash",hi:"नकद"},upi:{en:"UPI",hinglish:"UPI",hi:"UPI"},card:{en:"CARD",hinglish:"Card",hi:"कार्ड"},credit:{en:"CREDIT",hinglish:"Udhaar",hi:"उधार"},wallet:{en:"WALLET",hinglish:"Wallet",hi:"वॉलेट"},split:{en:"SPLIT",hinglish:"Split",hi:"बँटा हुआ"}},ut=(t,e)=>{var i;return((i=ht[t.toLowerCase()])==null?void 0:i[e])??t.toUpperCase()},gt={counter:{en:"COUNTER",hinglish:"Counter",hi:"काउंटर"},delivery:{en:"DELIVERY",hinglish:"Delivery",hi:"डिलीवरी"},takeaway:{en:"TAKEAWAY",hinglish:"Takeaway",hi:"टेकअवे"},online:{en:"ONLINE",hinglish:"Online",hi:"ऑनलाइन"},"dine-in":{en:"DINE-IN",hinglish:"Dine-in",hi:"वहीं खाना"},pickup:{en:"PICKUP",hinglish:"Pickup",hi:"पिकअप"}},bt=(t,e)=>{var i;return((i=gt[t.toLowerCase()])==null?void 0:i[e])??t.toUpperCase()};function ft(t,e){return e==="hi"?ct(t):_t(t)}function yt(t,e){return e==="hi"?`आज आपने ${t} बचाए!`:e==="hinglish"?`Aaj aapne ${t} bachaye!`:`You saved ${t} today!`}function xt(t){return t==="hi"?"नमस्ते {customer}, {shop} से बिल {invoice} — कुल {total}। {footer}":t==="hinglish"?"Namaste {customer}, {shop} ka bill {invoice} — kul {total}. {footer}":"Hi {customer}, thanks for shopping at {shop}! Your bill {invoice} of {total} is attached. {footer}"}function kt(t){return t==="hi"?"✕ रद्द — यह बिल रद्द हो गया है ✕":t==="hinglish"?"✕ VOID — ye bill radd ho gaya hai ✕":"✕ VOID — this bill has been cancelled ✕"}const U=t=>(Number.isFinite(t)?t:0).toFixed(3);function wt(t){const e=t.meta??{},i=e.token??e.tokenNo??e.token_no??e.tableNo??"";if(i!==""&&i!==void 0&&i!==null)return String(i);const d=String(t.invoiceNo??"").match(/(\d+)\D*$/);return d?String(parseInt(d[1],10)):""}function Tt(t,e=!0){const i=t.lines.reduce((r,l)=>r+l.price*l.qty,0),d=t.lines.reduce((r,l)=>r+(l.discount||0),0),s=Math.max(0,i-d),o=Math.max(0,s-(t.billDiscount||0)-(t.couponValue||0)),n=s>0?o/s:0,p=new Map,c=[];return t.lines.forEach((r,l)=>{const m=(r.price*r.qty-(r.discount||0))*n,f=r.gst||0,k=e?m*f/(100+f):m*f/100,y=e?m-k:m,S={idx:l,rate:f,taxable:I(y),cgst:I(k/2),sgst:I(k/2)};c.push(S);const a=p.get(f)??{rate:f,taxable:0,cgst:0,sgst:0};a.taxable+=y,a.cgst+=k/2,a.sgst+=k/2,p.set(f,a)}),{rows:[...p.values()].map(r=>({...r,taxable:I(r.taxable),cgst:I(r.cgst),sgst:I(r.sgst)})).sort((r,l)=>r.rate-l.rate),lines:c}}const I=t=>Math.round(t*100)/100;function V(t,e,i={}){const d=e.currency,s=a=>e.currencyPosition==="after"?`${(a??0).toFixed(e.decimals)}${d}`:`${d}${(a??0).toFixed(e.decimals)}`,o=new Date(t.ts),n=t.lines.map((a,u)=>({sr:u+1,name:a.name,qty:a.qty,unit:a.unit,hsn:a.hsn??"",rate:s(a.price),mrp:s(a.basePrice),gst:a.gst+"%",disc:a.discount?s(a.discount):"",amount:s(a.price*a.qty-(a.discount||0)),kind:a.kind??"product",duration:a.durationMin?`${a.durationMin} min`:"",worker:a.workerName??"",note:[a.note,...a.workerName&&e.workerNameOnBill!==!1?[`${L(e).i_by} ${a.workerName}`]:[],...a.meta?Object.entries(a.meta).filter(([,g])=>g).map(([g,A])=>`${g}: ${A}`):[]].filter(Boolean).join(" · ")})),p=(t.itemDiscount||0)+(t.billDiscount||0)+(t.couponValue||0),c=t,_=Tt(t,e.taxInclusive!==!1),r=new Map(_.lines.map(a=>[a.idx,a])),l=n.map((a,u)=>{const g=r.get(u);return{...a,qty3:U(a.qty),group_head:"",taxable:s((g==null?void 0:g.taxable)??0),cgst_amt:s((g==null?void 0:g.cgst)??0),sgst_amt:s((g==null?void 0:g.sgst)??0)}}),m=l.some(a=>a.kind==="service"),f=l.some(a=>a.kind!=="service"),k=m&&f;let y=l;if(k){const a=l.filter(A=>A.kind!=="service"),u=l.filter(A=>A.kind==="service"),g=L(e);a[0]&&(a[0]={...a[0],group_head:g.i_products}),u[0]&&(u[0]={...u[0],group_head:g.i_services}),y=[...a,...u].map((A,J)=>({...A,sr:J+1}))}const S=t.lines.reduce((a,u)=>a+u.qty,0);return{shop_name:e.shopName,tagline:e.tagline,address:e.address,phone:e.phone,phone2:e.phone2,email:e.email,website:e.website,gstin:e.gstin,fssai:e.fssai,drug_license:e.drugLicense,pan:e.panNo,cin:e.cinNo??"",token_no:wt(t),logo:i.logo??e.logoDataUrl,logo_emoji:e.logoEmoji,signature:e.signatureDataUrl,invoice_no:t.invoiceNo,date:o.toLocaleDateString("en-IN"),time:o.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),datetime:o.toLocaleString("en-IN"),copy_label:i.copyLabel??"",customer_name:t.customerName??L(e).i_walk_in,customer_phone:c.customerPhone??"",staff:t.staffName??"",channel:bt(t.channel??"counter",x(e,"items")),table:c.tableName??"",note:t.note??"",terms:e.termsText,footer:e.footerNote,items:y,item_count:t.lines.length,qty_total:S,qty_total3:U(S),has_both_kinds:k,has_services:m,service_count:l.filter(a=>a.kind==="service").length,product_count:l.filter(a=>a.kind!=="service").length,gst_summary:_.rows.map(a=>({rate:a.rate+"%",half_rate:a.rate/2+"%",taxable:s(a.taxable),cgst:s(a.cgst),sgst:s(a.sgst),tax:s(a.cgst+a.sgst),gross:s(a.taxable+a.cgst+a.sgst)})),has_gst_summary:_.rows.length>0,gst_sum_taxable:s(_.rows.reduce((a,u)=>a+u.taxable,0)),gst_sum_cgst:s(_.rows.reduce((a,u)=>a+u.cgst,0)),gst_sum_sgst:s(_.rows.reduce((a,u)=>a+u.sgst,0)),gst_sum_tax:s(_.rows.reduce((a,u)=>a+u.cgst+u.sgst,0)),subtotal:s(t.subTotal),item_discount:s(t.itemDiscount),bill_discount:s(t.billDiscount),coupon:t.couponCode??"",coupon_value:s(t.couponValue),service_charge:s(c.serviceCharge??0),delivery_charge:s(c.deliveryCharge??0),packaging_charge:s(c.packagingCharge??0),tip:s(c.tip??0),taxable:s(t.taxable),cgst:s(t.gstAmount/2),sgst:s(t.gstAmount/2),gst_total:s(t.gstAmount),round_off:s(t.roundOff),total:s(t.total),total_plain:t.total.toFixed(2),total_words:ft(t.total,x(e,"totals")),savings:s(p),has_savings:p>0,pay_mode:ut(t.payMode,x(e,"totals")),tendered:t.tendered?s(t.tendered):"",change:t.change?s(t.change):"",points_earned:t.pointsEarned??0,points_redeemed:t.pointsRedeemed??0,upi_qr:i.upiQr??"",upi_id:i.upiId??"",barcode:rt(t.invoiceNo,{height:34,scale:1.3}),currency:d,year:String(o.getFullYear()),...L(e),you_saved_today:yt(s(p),x(e,"totals")),for_shop:x(e,"footer")==="hi"?`${e.shopName} के लिए`:`For ${e.shopName}`}}function $(t,e){let i=t.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g,(d,s,o)=>{const n=e[s];return Array.isArray(n)?n.map(p=>$(o,{...e,...p})).join(""):n?$(o,e):""});return i=i.replace(/\{\{\^(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g,(d,s,o)=>e[s]?"":$(o,e)),i=i.replace(/\{\{(\w+)\}\}/g,(d,s)=>{const o=e[s];return o==null?"":String(o)}),i}const b=(t,e="")=>`
@page{size:${t} auto;margin:{{margin}}mm}
*{box-sizing:border-box}
body{width:${t};margin:0 auto;padding:2mm;color:#000;background:#fff;font-family:ui-monospace,'Courier New',monospace;font-size:11.5px;line-height:1.35}
.c{text-align:center}.r{text-align:right}.b{font-weight:700}.sm{font-size:10px}.xs{font-size:9px}
h1{font-size:15px;margin:0}
table{width:100%;border-collapse:collapse}
td,th{padding:1.5px 0;vertical-align:top}
.hr{border-top:1px dashed #000;margin:4px 0}
.hr2{border-top:1px solid #000;margin:4px 0}
.tot{font-size:15px;font-weight:800}
img.qr{width:96px;height:96px}
${e}`,P=(t="")=>`
@page{size:A4;margin:12mm}
*{box-sizing:border-box}
body{margin:0;color:#111;background:#fff;font-family:'Segoe UI',system-ui,sans-serif;font-size:12.5px}
h1{margin:0;font-size:23px}
table{width:100%;border-collapse:collapse}
th{background:#f2f4f8;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.04em;padding:7px}
td{padding:7px;border-bottom:1px solid #e6e9ef}
.r{text-align:right}.c{text-align:center}.b{font-weight:700}.muted{color:#667}
.box{border:1px solid #dfe3ea;border-radius:8px;padding:10px}
.tot{font-size:19px;font-weight:800}
img.qr{width:110px;height:110px}
${t}`,v=(t,e)=>`<!doctype html><html><head><meta charset="utf-8"><title>${t}</title><style>${e}</style></head><body>`,h="</body></html>",N=`
<table>
<tr class="b"><td>{{i_item}}</td><td class="r">{{i_qty}}</td><td class="r">{{i_rate}}</td><td class="r">{{i_amt}}</td></tr>
{{#items}}{{#group_head}}<tr><td colspan="4" class="b" style="padding-top:5px">— {{group_head}} —</td></tr>{{/group_head}}<tr><td colspan="4">{{name}}{{#duration}} <span class="xs">({{duration}})</span>{{/duration}}</td></tr>
<tr><td></td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>
{{#note}}<tr><td colspan="4" class="xs">↳ {{note}}</td></tr>{{/note}}{{/items}}
</table>`,E=`
<table class="sm">
<tr><td>{{t_subtotal}}</td><td class="r">{{subtotal}}</td></tr>
{{#has_savings}}<tr><td>{{t_you_saved}}</td><td class="r">-{{savings}}</td></tr>{{/has_savings}}
<tr><td>{{t_cgst}}</td><td class="r">{{cgst}}</td></tr>
<tr><td>{{t_sgst}}</td><td class="r">{{sgst}}</td></tr>
<tr><td>{{t_round_off}}</td><td class="r">{{round_off}}</td></tr>
</table>
<div class="hr"></div>
<table><tr class="tot"><td>{{t_total_caps}}</td><td class="r">{{total}}</td></tr></table>
<table class="sm"><tr><td>{{t_paid_via}}</td><td class="r">{{pay_mode}}</td></tr>
{{#tendered}}<tr><td>{{t_tendered}}</td><td class="r">{{tendered}}</td></tr><tr><td>{{t_change}}</td><td class="r">{{change}}</td></tr>{{/tendered}}
{{#points_earned}}<tr><td>{{t_points_earned}}</td><td class="r">{{points_earned}}</td></tr>{{/points_earned}}</table>`,w='{{#upi_qr}}<div class="hr"></div><div class="c"><div class="b sm">{{t_scan_to_pay}}</div><img class="qr" src="{{upi_qr}}"/><div class="xs">{{upi_id}}</div></div>{{/upi_qr}}',T=[{id:"thermal-classic",name:"Classic Thermal",paper:"80mm",group:"Thermal",desc:"The everyday 80mm receipt — clean, dense, fast to read.",html:v("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div><div class="xs">{{phone}}{{#gstin}} · GSTIN {{gstin}}{{/gstin}}</div></div>
<div class="hr"></div>
<table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr>
<tr><td>{{customer_name}}</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>`+N+'<div class="hr"></div>'+E+w+`
<div class="hr"></div><div class="c xs">{{footer}}</div>
{{#barcode}}<div class="c"><img src="{{barcode}}" style="height:40px"/></div>{{/barcode}}
<div class="c xs">Powered by SwiftPOS Pro</div>`+h},{id:"thermal-compact",name:"Compact 58mm",paper:"58mm",group:"Thermal",desc:"Tiny 58mm roll — only the essentials, saves paper.",html:v("{{invoice_no}}",b("58mm","body{font-size:10px}h1{font-size:13px}"))+`
<div class="c b">{{shop_name}}</div><div class="c xs">{{phone}}</div>
<div class="hr"></div><div class="xs">{{invoice_no}} · {{datetime}}</div><div class="hr"></div>
{{#items}}<table class="xs"><tr><td>{{name}}</td></tr><tr><td>{{qty}} x {{rate}}</td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div><table><tr class="tot"><td>{{t_total_caps}}</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{pay_mode}}{{#change}} · {{t_change}} {{change}}{{/change}}</div>`+w+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-detailed",name:"Detailed Tax Thermal",paper:"80mm",group:"Thermal",desc:"Per-item HSN, GST% and taxable value — audit friendly.",html:v("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div>
<div class="xs">GSTIN {{gstin}}{{#fssai}} · FSSAI {{fssai}}{{/fssai}}</div></div>
<div class="hr2"></div><div class="b c sm">{{i_tax_invoice}}</div><div class="hr"></div>
<table class="xs"><tr><td>{{i_bill}}</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>{{i_date}}</td><td class="r">{{datetime}}</td></tr><tr><td>{{i_customer}}</td><td class="r">{{customer_name}}</td></tr></table>
<div class="hr"></div>
<table class="xs"><tr class="b"><td>#</td><td>{{i_item_hsn}}</td><td class="r">Qty</td><td class="r">Rate</td><td class="r">{{t_gst}}</td><td class="r">Amt</td></tr>
{{#items}}<tr><td>{{sr}}</td><td>{{name}}<br><span class="xs">{{hsn}}</span></td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{gst}}</td><td class="r">{{amount}}</td></tr>{{/items}}
</table><div class="hr"></div>
<table class="sm"><tr><td>{{t_taxable_value}}</td><td class="r">{{taxable}}</td></tr>
<tr><td>{{t_cgst}}</td><td class="r">{{cgst}}</td></tr><tr><td>{{t_sgst}}</td><td class="r">{{sgst}}</td></tr>
<tr><td>{{t_round_off}}</td><td class="r">{{round_off}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>{{t_total_caps}}</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{total_words}}</div>`+w+'<div class="hr"></div><div class="c xs">{{terms}}</div>'+h},{id:"thermal-minimal",name:"Minimal Mono",paper:"80mm",group:"Thermal",desc:"Ultra-clean, no borders, lots of whitespace.",html:v("{{invoice_no}}",b("80mm","body{font-family:system-ui,sans-serif;font-size:12px}.hr{border:0;height:8px}"))+`
<div class="b" style="font-size:17px">{{shop_name}}</div><div class="xs">{{datetime}} · {{invoice_no}}</div>
<div class="hr"></div>
{{#items}}<table><tr><td>{{name}} <span class="xs">x{{qty}}</span></td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div>
<table><tr><td class="sm">{{t_tax_incl}}</td><td class="r sm">{{gst_total}}</td></tr>
<tr class="tot"><td>{{t_total}}</td><td class="r">{{total}}</td></tr></table>
<div class="sm">{{pay_mode}}</div>`+w+'<div class="hr"></div><div class="xs">{{footer}}</div>'+h},{id:"thermal-bold",name:"Bold Header",paper:"80mm",group:"Thermal",desc:"Big inverted shop banner — stands out in a wallet.",html:v("{{invoice_no}}",b("80mm",".banner{background:#000;color:#fff;padding:6px;text-align:center;font-weight:800;font-size:17px;letter-spacing:.05em}"))+`
<div class="banner">{{shop_name}}</div>
<div class="c xs" style="margin-top:3px">{{address}} · {{phone}}</div>
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{date}} {{time}}</td></tr></table>
<div class="hr"></div>`+N+'<div class="hr"></div>'+E+w+`
<div class="hr"></div><div class="c b">{{footer}}</div>`+h},{id:"thermal-restaurant",name:"Restaurant Bill",paper:"80mm",group:"Thermal",desc:"Table, covers, service charge and tip line for dine-in.",html:v("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div><div class="xs">{{phone}}</div></div>
<div class="hr"></div>
<table class="sm"><tr><td>{{i_bill}}</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>{{i_type}}</td><td class="r">{{channel}}{{#table}} · Table {{table}}{{/table}}</td></tr>
<tr><td>{{i_time}}</td><td class="r">{{datetime}}</td></tr><tr><td>{{i_steward}}</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>`+N+`<div class="hr"></div>
<table class="sm"><tr><td>{{t_subtotal}}</td><td class="r">{{subtotal}}</td></tr>
<tr><td>{{t_service_charge}}</td><td class="r">{{service_charge}}</td></tr>
<tr><td>{{t_packaging}}</td><td class="r">{{packaging_charge}}</td></tr>
<tr><td>{{t_delivery_charge}}</td><td class="r">{{delivery_charge}}</td></tr>
<tr><td>{{t_gst}}</td><td class="r">{{gst_total}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>{{t_total_caps}}</td><td class="r">{{total}}</td></tr></table>
<div class="sm">{{t_tip}}: ______________</div>`+w+`
<div class="hr"></div><div class="c xs">{{footer}} · {{f_do_visit_again}}</div>`+h},{id:"thermal-pharmacy",name:"Pharmacy Rx Bill",paper:"80mm",group:"Thermal",desc:"Batch, expiry and drug-licence details for medical stores.",html:v("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div>
<div class="xs">{{i_dl_no}}: {{drug_license}} · GSTIN {{gstin}}</div></div>
<div class="hr2"></div><div class="c b sm">{{i_retail_drug_invoice}}</div><div class="hr"></div>
<table class="xs"><tr><td>{{i_bill}}</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>{{i_patient}}</td><td class="r">{{customer_name}}</td></tr>
<tr><td>{{i_date}}</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>
<table class="xs"><tr class="b"><td>{{i_medicine}}</td><td class="r">Qty</td><td class="r">Rate</td><td class="r">Amt</td></tr>
{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</table>
<div class="hr"></div>`+E+w+`
<div class="hr"></div><div class="xs">{{f_rx_note}} {{terms}}</div>
<div class="c xs" style="margin-top:8px">{{f_pharmacist_sign}}: ____________</div>`+h},{id:"thermal-mithai",name:"Mithai / Halwai 80mm",paper:"80mm",group:"Thermal",desc:"Kali Ghata-style sweets bill — CIN / FSSAI header, 3-decimal qty, HSN per item, rate-wise GST summary, tender & balance, big Token No.",html:v("{{invoice_no}}",b("80mm",`
body{font-size:11.5px}
h1{font-size:15px;letter-spacing:.04em;text-transform:uppercase}
.kv td{padding:.5px 0}.kv td:nth-child(2){text-align:right}
.it td{padding:1px 0}.it .nm{font-weight:700}
.gs td,.gs th{font-size:9.5px;padding:1px 0}.gs th{text-align:right;border-bottom:1px solid #000;font-weight:700}.gs th:first-child{text-align:left}
.pay{font-size:14px;font-weight:900}
.tok{border:2px solid #000;padding:3px 8px;margin:5px auto 3px;display:table;text-align:center}
.tok .l{font-size:9px;letter-spacing:.2em}.tok .n{font-size:32px;font-weight:900;line-height:1.05}
.lbl{font-size:10px;letter-spacing:.2em;text-align:center;font-weight:700}
`))+`
<div class="c">{{#logo}}<img src="{{logo}}" style="max-height:44px;max-width:60mm;margin-bottom:2px"/>{{/logo}}
<h1>{{shop_name}}</h1>{{#tagline}}<div class="sm b">{{tagline}}</div>{{/tagline}}
<div class="xs">{{address}}</div>
{{#cin}}<div class="xs">CIN: {{cin}}</div>{{/cin}}
<div class="xs">{{phone}}{{#phone2}} / {{phone2}}{{/phone2}}</div>
{{#gstin}}<div class="xs b">GSTIN: {{gstin}}</div>{{/gstin}}
{{#fssai}}<div class="xs">FSSAI: {{fssai}}</div>{{/fssai}}</div>
<div class="hr2"></div><div class="lbl">{{i_invoice_word}}{{#copy_label}} · {{copy_label}}{{/copy_label}}</div><div class="hr2"></div>
<table class="xs kv"><tr><td>{{i_bill_no}} : <b>{{invoice_no}}</b></td><td>{{i_bill_date}}: {{date}}</td></tr>
<tr><td>{{i_bill_type}}: {{channel}}</td><td>{{i_cashier}}: {{staff}}</td></tr>
<tr><td>{{i_no_of_items}} : {{item_count}}</td><td>{{i_time}} : {{time}}</td></tr>
<tr><td colspan="2">{{i_customer}}: {{customer_name}}{{#customer_phone}} · {{customer_phone}}{{/customer_phone}}</td></tr></table>
<div class="hr"></div>
<table class="it">
<tr class="b xs"><td>{{i_description}}</td><td class="r">{{i_qty}}</td><td class="r">{{i_rate}}</td><td class="r">{{i_amount}}</td></tr>
{{#items}}<tr><td class="nm">*{{name}}</td><td class="r">{{qty3}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>
<tr><td colspan="4" class="xs">{{#hsn}}HSN : {{hsn}} · {{/hsn}}GST {{gst}} · {{unit}}{{#note}} · {{note}}{{/note}}</td></tr>{{/items}}
</table>
<div class="hr"></div>
<table class="sm kv"><tr><td>{{t_net_qty}} : {{qty_total3}}</td><td>{{t_bill_total}} : {{subtotal}}</td></tr>
{{#has_savings}}<tr><td>{{t_discount}}</td><td>-{{savings}}</td></tr>{{/has_savings}}
<tr><td>{{t_packing_box}}</td><td>{{packaging_charge}}</td></tr>
<tr><td>{{t_round_off}}</td><td>{{round_off}}</td></tr></table>
<div class="hr2"></div>
<table><tr class="pay"><td>{{t_payable_amt}}</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{total_words}}</div>
<div class="hr"></div>
<table class="sm kv"><tr><td>{{t_payment_mode}}- {{pay_mode}}</td><td>{{total}}</td></tr>
<tr><td>{{t_tax_detail}}</td><td>{{gst_total}}</td></tr>
{{#tendered}}<tr><td>{{t_tender_amount}}</td><td>{{tendered}}</td></tr><tr><td>{{t_balance_amount}}</td><td>{{change}}</td></tr>{{/tendered}}
{{#points_earned}}<tr><td>{{t_points_earned}}</td><td>{{points_earned}}</td></tr>{{/points_earned}}</table>
{{#has_gst_summary}}<div class="hr"></div><div class="lbl">{{t_gst_summary}}</div>
<table class="gs"><tr><th>{{t_gst}}%</th><th>{{t_taxable_word}}</th><th>{{t_cgst}}</th><th>{{t_sgst}}</th><th>{{t_tax}}</th></tr>
{{#gst_summary}}<tr><td>OUT @{{rate}}</td><td class="r">{{taxable}}</td><td class="r">{{cgst}}</td><td class="r">{{sgst}}</td><td class="r">{{tax}}</td></tr>{{/gst_summary}}
<tr class="b"><td>{{t_total}}</td><td class="r">{{gst_sum_taxable}}</td><td class="r">{{gst_sum_cgst}}</td><td class="r">{{gst_sum_sgst}}</td><td class="r">{{gst_sum_tax}}</td></tr></table>{{/has_gst_summary}}
{{#token_no}}<div class="tok"><div class="l">{{f_token_no}}</div><div class="n">{{token_no}}</div></div>
<div class="c xs">{{f_token_collect}}</div>{{/token_no}}`+w+`
<div class="hr"></div>
<div class="c b sm">**{{f_thanks_visit}}**</div><div class="c sm">***{{f_have_a_nice_day}}***</div>
{{#website}}<div class="c xs">{{website}}</div>{{/website}}
<div class="c xs" style="margin-top:2px">{{footer}}</div>
{{#barcode}}<div class="c"><img src="{{barcode}}" style="height:38px"/></div>{{/barcode}}
<div class="c xs">Powered by SwiftPOS Pro</div>`+h},{id:"thermal-token",name:"Token / Queue Slip",paper:"58mm",group:"Thermal",desc:"Giant order number for counters and takeaway pickup.",html:v("{{invoice_no}}",b("58mm",".tok{font-size:56px;font-weight:900;text-align:center;line-height:1}"))+`
<div class="c b">{{shop_name}}</div><div class="hr"></div>
<div class="c xs">{{f_your_token}}</div><div class="tok">{{invoice_no}}</div>
<div class="hr"></div><div class="c sm">{{item_count}} {{i_items_word}} · {{total}}</div>
<div class="c xs">{{datetime}}</div><div class="hr"></div>
<div class="c xs">{{f_keep_slip}}</div>`+h},{id:"thermal-gift",name:"Gift Receipt",paper:"80mm",group:"Thermal",desc:"Items without prices — perfect for gifting and exchanges.",html:v("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div></div>
<div class="hr"></div><div class="c b">{{i_gift_receipt}}</div><div class="hr"></div>
{{#items}}<div>• {{name}} <span class="xs">x{{qty}}</span></div>{{/items}}
<div class="hr"></div>
<table class="sm"><tr><td>{{i_bill}}</td><td class="r">{{invoice_no}}</td></tr><tr><td>{{i_date}}</td><td class="r">{{date}}</td></tr></table>
<div class="hr"></div><div class="c xs">{{f_exchange_note}} {{footer}}</div>`+h},{id:"thermal-duplicate",name:"Duplicate Copy",paper:"80mm",group:"Thermal",desc:"Marked CUSTOMER / MERCHANT copy with a watermark strip.",html:v("{{invoice_no}}",b("80mm",".wm{border:2px solid #000;text-align:center;font-weight:800;padding:3px;letter-spacing:.15em}"))+`
<div class="wm">{{copy_label}}</div>
<div class="c" style="margin-top:4px"><h1>{{shop_name}}</h1><div class="xs">GSTIN {{gstin}}</div></div>
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>`+N+'<div class="hr"></div>'+E+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-upi",name:"UPI Pay-First",paper:"80mm",group:"Thermal",desc:"Huge scan-to-pay QR at the top for pay-after-order flows.",html:v("{{invoice_no}}",b("80mm","img.qr{width:150px;height:150px}"))+`
<div class="c"><h1>{{shop_name}}</h1></div>
<div class="c b" style="font-size:19px">{{t_pay}} {{total}}</div>
{{#upi_qr}}<div class="c"><img class="qr" src="{{upi_qr}}"/><div class="sm b">{{upi_id}}</div>
<div class="xs">{{t_scan_upi_apps}}</div></div>{{/upi_qr}}
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>`+N+`<div class="hr"></div>
<table><tr class="tot"><td>{{t_total_caps}}</td><td class="r">{{total}}</td></tr></table>
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-loyalty",name:"Loyalty Focus",paper:"80mm",group:"Thermal",desc:"Highlights points earned, savings and the member panel.",html:v("{{invoice_no}}",b("80mm",".pts{border:1px dashed #000;padding:5px;text-align:center;margin-top:4px}"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{tagline}}</div></div>
<div class="hr"></div><table class="sm"><tr><td>{{customer_name}}</td><td class="r">{{invoice_no}}</td></tr></table>
<div class="hr"></div>`+N+'<div class="hr"></div>'+E+`
<div class="pts"><div class="b">★ {{points_earned}} {{t_points_earned_caps}} ★</div>
{{#has_savings}}<div class="sm">{{you_saved_today}}</div>{{/has_savings}}</div>`+w+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"a4-tax-invoice",name:"A4 GST Tax Invoice",paper:"A4",group:"A4 / Invoice",desc:"Formal GST invoice with party block, HSN table and signature.",html:v("{{invoice_no}}",P())+`
<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #111;padding-bottom:10px">
  <div>{{#logo}}<img src="{{logo}}" style="height:46px"/>{{/logo}}<h1>{{shop_name}}</h1>
    <div class="muted">{{address}}<br>{{phone}} · {{email}}</div>
    <div class="muted">GSTIN: <b>{{gstin}}</b>{{#pan}} · PAN: {{pan}}{{/pan}}</div></div>
  <div class="r"><div class="b" style="font-size:19px">{{i_tax_invoice}}</div>
    <div class="muted">{{invoice_no}}<br>{{datetime}}</div>{{#copy_label}}<div class="b">{{copy_label}}</div>{{/copy_label}}</div>
</div>
<div style="display:flex;gap:12px;margin:12px 0">
  <div class="box" style="flex:1"><div class="muted b">{{i_bill_to}}</div><div class="b">{{customer_name}}</div><div class="muted">{{customer_phone}}</div></div>
  <div class="box" style="flex:1"><div class="muted b">{{i_details}}</div><div>{{i_channel_word}}: {{channel}}</div><div>{{i_served_by}}: {{staff}}</div></div>
</div>
<table><thead><tr><th>#</th><th>{{i_description}}</th><th>HSN</th><th class="r">{{i_qty}}</th><th class="r">{{i_rate}}</th><th class="r">{{t_gst}}</th><th class="r">{{i_amount}}</th></tr></thead>
<tbody>{{#items}}{{#group_head}}<tr><td colspan="7" class="b" style="background:#f2f4f8">{{group_head}}</td></tr>{{/group_head}}<tr><td>{{sr}}</td><td>{{name}}{{#duration}} <span class="muted">({{duration}})</span>{{/duration}}</td><td>{{hsn}}</td><td class="r">{{qty}} {{unit}}</td><td class="r">{{rate}}</td><td class="r">{{gst}}</td><td class="r b">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:space-between;margin-top:14px;gap:16px">
  <div style="flex:1">
    <div class="box"><div class="b">{{t_amount_in_words}}</div><div class="muted">{{total_words}}</div></div>
    {{#upi_qr}}<div class="box" style="margin-top:8px;display:flex;gap:10px;align-items:center"><img class="qr" src="{{upi_qr}}"/><div><div class="b">{{t_scan_and_pay}}</div><div class="muted">{{upi_id}}</div></div></div>{{/upi_qr}}
  </div>
  <div style="width:270px">
    <table>
      <tr><td>{{t_subtotal}}</td><td class="r">{{subtotal}}</td></tr>
      <tr><td>{{t_discount}}</td><td class="r">-{{savings}}</td></tr>
      <tr><td>{{t_taxable_value}}</td><td class="r">{{taxable}}</td></tr>
      <tr><td>{{t_cgst}}</td><td class="r">{{cgst}}</td></tr>
      <tr><td>{{t_sgst}}</td><td class="r">{{sgst}}</td></tr>
      <tr><td>{{t_round_off}}</td><td class="r">{{round_off}}</td></tr>
      <tr><td class="tot">{{t_total_caps}}</td><td class="r tot">{{total}}</td></tr>
      <tr><td>{{t_paid_via}}</td><td class="r">{{pay_mode}}</td></tr>
    </table>
    <div style="margin-top:38px;text-align:center">{{#signature}}<img src="{{signature}}" style="height:40px"/>{{/signature}}
      <div style="border-top:1px solid #333;padding-top:4px" class="muted">{{f_authorised_signatory}}</div></div>
  </div>
</div>
<div class="muted" style="margin-top:14px;border-top:1px solid #e6e9ef;padding-top:8px">{{terms}}<br>{{footer}}</div>`+h},{id:"a4-modern",name:"A4 Modern Accent",paper:"A4",group:"A4 / Invoice",desc:"Colour-blocked modern invoice with a clean summary card.",html:v("{{invoice_no}}",P(".hdr{background:#0f172a;color:#fff;padding:20px;border-radius:12px}.hdr .muted{color:#9fb0c8}th{background:#eef6ff}"))+`
<div class="hdr" style="display:flex;justify-content:space-between">
  <div><div style="font-size:24px;font-weight:800">{{shop_name}}</div><div class="muted">{{tagline}}</div>
  <div class="muted" style="margin-top:6px">{{address}}<br>{{phone}} · GSTIN {{gstin}}</div></div>
  <div class="r"><div style="font-size:13px;letter-spacing:.2em">{{i_invoice_word}}</div>
  <div style="font-size:20px;font-weight:800">{{invoice_no}}</div><div class="muted">{{datetime}}</div></div>
</div>
<div style="display:flex;gap:12px;margin:14px 0"><div class="box" style="flex:1"><div class="muted">{{i_billed_to}}</div><div class="b">{{customer_name}}</div><div class="muted">{{customer_phone}}</div></div>
<div class="box" style="flex:1"><div class="muted">{{t_payment}}</div><div class="b">{{pay_mode}}</div><div class="muted">{{channel}}</div></div>
<div class="box" style="flex:1"><div class="muted">{{t_total_due}}</div><div class="tot">{{total}}</div></div></div>
<table><thead><tr><th>{{i_item}}</th><th class="r">{{i_qty}}</th><th class="r">{{i_rate}}</th><th class="r">{{i_amount}}</th></tr></thead>
<tbody>{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:12px"><table style="width:280px">
<tr><td>{{t_subtotal}}</td><td class="r">{{subtotal}}</td></tr><tr><td>{{t_gst}}</td><td class="r">{{gst_total}}</td></tr>
<tr><td>{{t_round_off}}</td><td class="r">{{round_off}}</td></tr><tr><td class="tot">{{t_total}}</td><td class="r tot">{{total}}</td></tr></table></div>
{{#upi_qr}}<div style="margin-top:14px;display:flex;gap:10px;align-items:center"><img class="qr" src="{{upi_qr}}"/><div><div class="b">{{t_scan_to_pay_instantly}}</div><div class="muted">{{upi_id}}</div></div></div>{{/upi_qr}}
<div class="muted" style="margin-top:16px">{{footer}}</div>`+h},{id:"a4-minimal",name:"A4 Minimal",paper:"A4",group:"A4 / Invoice",desc:"Typography-first, no boxes — elegant and printer friendly.",html:v("{{invoice_no}}",P("th{background:none;border-bottom:2px solid #111}"))+`
<div style="display:flex;justify-content:space-between;align-items:baseline">
  <h1 style="letter-spacing:-.02em">{{shop_name}}</h1><div class="muted">{{invoice_no}} · {{date}}</div></div>
<div class="muted" style="margin-bottom:18px">{{address}} · {{phone}}</div>
<div class="muted">{{i_billed_to}}</div><div class="b" style="font-size:15px;margin-bottom:12px">{{customer_name}}</div>
<table><thead><tr><th>{{i_description}}</th><th class="r">{{i_qty}}</th><th class="r">{{i_rate}}</th><th class="r">{{i_amount}}</th></tr></thead>
<tbody>{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:16px"><div style="width:240px">
<div style="display:flex;justify-content:space-between"><span class="muted">{{t_subtotal}}</span><span>{{subtotal}}</span></div>
<div style="display:flex;justify-content:space-between"><span class="muted">{{t_tax}}</span><span>{{gst_total}}</span></div>
<div style="display:flex;justify-content:space-between;border-top:2px solid #111;margin-top:6px;padding-top:6px" class="tot"><span>{{t_total}}</span><span>{{total}}</span></div>
</div></div>
<div class="muted" style="margin-top:26px">{{total_words}}</div>
<div class="muted" style="margin-top:26px">{{terms}}</div>`+h},{id:"a4-estimate",name:"A4 Quotation / Estimate",paper:"A4",group:"A4 / Invoice",desc:"Non-tax estimate with validity note — great before a sale.",html:v("Estimate {{invoice_no}}",P())+`
<div style="display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:8px">
<div><h1>{{shop_name}}</h1><div class="muted">{{address}}<br>{{phone}}</div></div>
<div class="r"><div class="b" style="font-size:18px">{{i_estimate}}</div><div class="muted">{{invoice_no}}<br>{{date}}</div></div></div>
<div class="box" style="margin:12px 0"><div class="muted">{{i_prepared_for}}</div><div class="b">{{customer_name}}</div></div>
<table><thead><tr><th>#</th><th>{{i_item}}</th><th class="r">{{i_qty}}</th><th class="r">{{i_rate}}</th><th class="r">{{i_amount}}</th></tr></thead>
<tbody>{{#items}}<tr><td>{{sr}}</td><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:12px"><table style="width:260px">
<tr><td class="tot">{{t_estimated_total}}</td><td class="r tot">{{total}}</td></tr></table></div>
<div class="box muted" style="margin-top:16px">{{f_estimate_note}}<br>{{terms}}</div>`+h},{id:"a4-delivery",name:"A4 Delivery Challan",paper:"A4",group:"Specialised",desc:"Dispatch note with address block, no tax summary.",html:v("Challan {{invoice_no}}",P())+`
<div style="display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:8px">
<div><h1>{{shop_name}}</h1><div class="muted">{{phone}} · {{gstin}}</div></div>
<div class="r"><div class="b" style="font-size:18px">{{i_delivery_challan}}</div><div class="muted">{{invoice_no}} · {{datetime}}</div></div></div>
<div style="display:flex;gap:12px;margin:12px 0">
<div class="box" style="flex:1"><div class="muted b">{{i_deliver_to}}</div><div class="b">{{customer_name}}</div><div>{{customer_phone}}</div><div class="muted">{{note}}</div></div>
<div class="box" style="flex:1"><div class="muted b">{{i_dispatch}}</div><div>{{i_channel_word}}: {{channel}}</div><div>{{i_packed_by}}: {{staff}}</div><div>{{i_items_word}}: {{item_count}} · {{i_qty}}: {{qty_total}}</div></div></div>
<table><thead><tr><th>#</th><th>{{i_item}}</th><th class="r">{{i_qty}}</th></tr></thead>
<tbody>{{#items}}<tr><td>{{sr}}</td><td>{{name}}</td><td class="r">{{qty}} {{unit}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:space-between;margin-top:50px" class="muted">
<div style="border-top:1px solid #333;padding-top:4px;width:200px;text-align:center">{{f_receiver_sign}}</div>
<div style="border-top:1px solid #333;padding-top:4px;width:200px;text-align:center">{{for_shop}}</div></div>`+h},{id:"kot-kitchen",name:"Kitchen KOT",paper:"80mm",group:"Specialised",desc:"Kitchen order ticket — big item names, no prices.",html:v("KOT {{invoice_no}}",b("80mm","body{font-size:14px}.it{font-size:16px;font-weight:800;margin:3px 0}"))+`
<div class="c sm">{{shop_name}}</div>
<div class="c b" style="font-size:18px">KOT · {{invoice_no}}</div>
<div class="c sm">{{channel}}{{#table}} · TABLE {{table}}{{/table}}</div>
<div class="c xs">{{datetime}} · {{staff}}</div>
<div class="hr2"></div>
{{#items}}<div class="it">{{qty}} × {{name}}</div>{{#note}}<div class="sm">↳ {{note}}</div>{{/note}}{{/items}}
<div class="hr2"></div><div class="c sm">{{item_count}} {{i_items_word}} · {{qty_total}} {{i_qty}}</div>
{{#note}}<div class="sm">{{f_order_note}}: {{note}}</div>{{/note}}`+h},{id:"label-shelf",name:"Shelf / Price Label",paper:"58mm",group:"Specialised",desc:"Per-item price tag strip with barcode, printed from a bill.",html:v("Labels",b("58mm",".lb{border:1px solid #000;padding:4px;margin-bottom:4px;text-align:center}.pr{font-size:20px;font-weight:900}"))+`
{{#items}}<div class="lb"><div class="sm b">{{name}}</div><div class="pr">{{rate}}</div>
<div class="xs">{{shop_name}}</div></div>{{/items}}`+h},{id:"thermal-eod",name:"Day Close (Z-Report)",paper:"80mm",group:"Specialised",desc:"End-of-day summary layout for the cash drawer reconciliation.",html:v("Z-Report",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="b">{{i_day_close}}</div><div class="xs">{{datetime}}</div></div>
<div class="hr2"></div>
<table class="sm"><tr><td>{{i_reference_bill}}</td><td class="r">{{invoice_no}}</td></tr>
<tr><td>{{i_cashier}}</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>
{{#items}}<table class="sm"><tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div>
<table class="sm"><tr><td>{{t_gross_sales}}</td><td class="r">{{subtotal}}</td></tr>
<tr><td>{{t_discounts}}</td><td class="r">-{{savings}}</td></tr><tr><td>{{t_tax_collected}}</td><td class="r">{{gst_total}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>{{t_net}}</td><td class="r">{{total}}</td></tr></table>
<div class="hr"></div><div class="c xs">{{f_signature}}: ________________</div>`+h}],qt=[{token:"{{shop_name}}",desc:"Store name"},{token:"{{tagline}}",desc:"Store tagline"},{token:"{{address}}",desc:"Full address"},{token:"{{phone}}",desc:"Primary phone"},{token:"{{email}}",desc:"Email"},{token:"{{website}}",desc:"Website"},{token:"{{gstin}}",desc:"GSTIN"},{token:"{{fssai}}",desc:"FSSAI licence"},{token:"{{drug_license}}",desc:"Drug licence no."},{token:"{{pan}}",desc:"PAN"},{token:"{{cin}}",desc:"CIN (company registration no.)"},{token:"{{token_no}}",desc:"Token / queue no. (captured on bill, else bill-no tail)"},{token:"{{logo}}",desc:"Uploaded logo (data URL)"},{token:"{{signature}}",desc:"Signature image"},{token:"{{invoice_no}}",desc:"Bill number"},{token:"{{date}} {{time}} {{datetime}}",desc:"Date & time"},{token:"{{customer_name}}",desc:"Customer name"},{token:"{{customer_phone}}",desc:"Customer phone"},{token:"{{staff}}",desc:"Cashier name"},{token:"{{channel}}",desc:"Counter / delivery / takeaway"},{token:"{{table}}",desc:"Table name (restaurants)"},{token:"{{copy_label}}",desc:"CUSTOMER / MERCHANT copy"},{token:"{{#items}} … {{/items}}",desc:"Loop over line items"},{token:"{{sr}} {{name}} {{qty}} {{unit}} {{rate}} {{mrp}} {{gst}} {{hsn}} {{disc}} {{amount}} {{note}}",desc:"Available inside the items loop"},{token:"{{qty3}} {{taxable}} {{cgst_amt}} {{sgst_amt}}",desc:"Items loop: 3-decimal kg qty + per-line tax split"},{token:"{{item_count}} {{qty_total}} {{qty_total3}}",desc:"Counts (qty_total3 = 3-decimal)"},{token:"{{#gst_summary}} {{rate}} {{half_rate}} {{taxable}} {{cgst}} {{sgst}} {{tax}} {{gross}} {{/gst_summary}}",desc:"Rate-wise GST summary rows (5% / 12% / 18%)"},{token:"{{gst_sum_taxable}} {{gst_sum_cgst}} {{gst_sum_sgst}} {{gst_sum_tax}}",desc:"GST summary total row"},{token:"{{subtotal}} {{item_discount}} {{bill_discount}} {{coupon}} {{coupon_value}}",desc:"Discount block"},{token:"{{service_charge}} {{delivery_charge}} {{packaging_charge}} {{tip}}",desc:"Extra charges"},{token:"{{taxable}} {{cgst}} {{sgst}} {{gst_total}} {{round_off}}",desc:"Tax block"},{token:"{{total}} {{total_plain}} {{total_words}}",desc:"Grand total"},{token:"{{savings}} {{#has_savings}}…{{/has_savings}}",desc:"Savings, shown only when > 0"},{token:"{{pay_mode}} {{tendered}} {{change}}",desc:"Payment info"},{token:"{{points_earned}} {{points_redeemed}}",desc:"Loyalty"},{token:"{{upi_qr}} {{upi_id}}",desc:"UPI QR image + VPA"},{token:"{{barcode}}",desc:"Invoice barcode image"},{token:"{{footer}} {{terms}} {{note}}",desc:"Footer, terms, bill note"}];function Lt(t="grocery"){const e=(c,_,r,l,m="pc",f="")=>({id:Math.random().toString(36).slice(2),productId:"x",name:c,qty:_,price:r,basePrice:r,cost:r*.7,gst:l,unit:m,discount:0,...f?{hsn:f}:{}}),i=t==="sweets"?[e("Kaju Katli",.5,960,5,"kg","2106"),e("Motichoor Laddu",1.25,440,5,"kg","2106"),e("Aloo Bhujia Namkeen",.25,360,12,"kg","2106"),e("Gift Box (Large)",1,40,18,"pc","4819")]:[e("Basmati Rice 1kg",2,115,5),e("Sunflower Oil 1L",1,149,5),e("Tea Powder 500g",1,260,5)],d=i.reduce((c,_)=>c+_.price*_.qty,0),s=(d-20)/d,o=i.reduce((c,_)=>c+_.price*_.qty*s*_.gst/(100+_.gst),0),n=Math.round(d-20),p=Math.ceil(n/100)*100+(t==="sweets"?100:0);return{id:"sample",invoiceNo:"INV-00042",ts:Date.now(),lines:i,subTotal:d,itemDiscount:0,billDiscount:20,couponValue:0,taxable:d-20-o,gstAmount:+o.toFixed(2),roundOff:+(n-(d-20)).toFixed(2),total:n,profit:120,payMode:t==="sweets"?"cash":"upi",tendered:p,change:p-n,customerName:"Aarav Sharma",staffName:"Cashier 1",status:"completed",pointsEarned:6,channel:"counter",...t==="sweets"?{packagingCharge:0,meta:{token:42,boxType:"Gift box"}}:{}}}async function St(){const t=await B.templates.toArray().catch(()=>[]);return[...T,...t.map(e=>({id:e.id,name:e.name,paper:e.paper,group:"Custom",desc:e.desc??"Uploaded template",html:e.html,custom:!0}))]}async function Y(t){const e=T.find(d=>d.id===t);if(e)return e;const i=await B.templates.get(t);return i?{id:i.id,name:i.name,paper:i.paper,group:"Custom",desc:i.desc??"",html:i.html,custom:!0}:T[0]}function j(t,e,i){if(e.status!=="void")return t;const s=`<div style="border:4px solid #b91c1c;color:#b91c1c;font-weight:900;text-align:center;font-size:30px;letter-spacing:6px;padding:8px 4px;margin:8px 0;font-family:Arial,sans-serif">✕ ${i?D(x(i,"items")).i_void:"VOID"} ✕</div>`;return/<body[^>]*>/i.test(t)?t.replace(/<body[^>]*>/i,o=>o+s):s+t}function z(t,e,i){const d=F(e,o=>O(o,i.currency),x(i,"khata"));if(!d.length)return t;const s=`<div style="border:1.5px dashed #000;padding:5px 6px;margin:7px 0;text-align:center;font-weight:700;font-size:12px;line-height:1.5">${d.map(o=>`<div>${o}</div>`).join("")}</div>`;return/<\/body>/i.test(t)?t.replace(/<\/body>/i,s+"</body>"):t+s}function W(t){return t.meta?et(it.getState().systemId).capture.filter(i=>i.printOnBill&&i.scope==="bill"&&t.meta[i.key]).map(i=>`${i.label}: ${t.meta[i.key]}`).join(" · "):""}async function Q(t,e,i,d={}){const s=W(t);s&&(t={...t,note:[t.note,s].filter(Boolean).join(" · ")});const o=await Y(i??e.defaultTemplate),n=d.upi??e.upiAccounts.find(l=>l.isDefault&&l.active)??e.upiAccounts.find(l=>l.active)??null;let p="";if(n&&e.showUpiQrOnBill)try{p=await st(at(n,t.total,t.invoiceNo,t.invoiceNo),260)}catch{p=""}const c=V(t,e,{upiQr:p,upiId:(n==null?void 0:n.vpa)??"",copyLabel:d.copyLabel,logo:e.logoDataUrl});let _=$(o.html,{...c,margin:e.printMargin});const r=e.printFontScale??1;return r!==1&&(_=_.replace("</style>",`body{font-size:calc(1em * ${r}) !important;zoom:${r}}</style>`)),z(j(_,t,e),t,e)}function At(t,e,i="80mm"){const d=i==="a4"?T.find(s=>s.id===e.a4Template)??T[12]:i==="58mm"?T.find(s=>s.paper==="58mm"):T.find(s=>s.id===e.defaultTemplate)??T[0];return z(j($(d.html,{...V(t,e,{logo:e.logoDataUrl}),margin:e.printMargin}),t,e),t,e)}function Z(t,e=1){const i=e>1?t.replace("</body>",Array.from({length:e-1},()=>'<div style="page-break-before:always"></div>').join("")+"</body>"):t,d=document.createElement("iframe");d.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0",document.body.appendChild(d);const s=d.contentDocument;s.open(),s.write(i),s.close(),setTimeout(()=>{var o,n;(o=d.contentWindow)==null||o.focus(),(n=d.contentWindow)==null||n.print(),setTimeout(()=>d.remove(),1500)},300)}async function It(t,e,i,d){Z(await Q(t,e,i,{copyLabel:d}),e.printCopies)}const X="Hi {customer}, thanks for shopping at {shop}! Your bill {invoice} of {total} is attached. {footer}";function Nt(t,e){const i=x(e,"items"),d=D(i),s=m=>`• ${m.name} x${m.qty} = ${O(m.price*m.qty,e.currency)}`,o=t.lines.filter(m=>m.kind==="service"),n=t.lines.filter(m=>m.kind!=="service"),p=o.length&&n.length?[`${d.i_products}:`,...n.map(s),`${d.i_services}:`,...o.map(s)].join(`
`):t.lines.map(s).join(`
`),c=e.upiAccounts.find(m=>m.isDefault&&m.active),r=e.waBillTemplate&&e.waBillTemplate!==X?e.waBillTemplate:xt(i),l=F(t,m=>O(m,e.currency),x(e,"khata"));return(t.status==="void"?kt(i)+`
`:"")+r.replace("{customer}",t.customerName??"there").replace("{shop}",e.shopName).replace("{invoice}",t.invoiceNo).replace("{total}",O(t.total,e.currency)).replace("{footer}",e.footerNote)+`

${p}${l.length?`

${l.join(`
`)}`:""}

${tt(t.ts)}${c?`
UPI: ${c.vpa}`:""}`}const Pt=(t,e)=>`https://wa.me/${t.replace(/\D/g,"").replace(/^0+/,"")}?text=${encodeURIComponent(e)}`,Ot=Object.freeze(Object.defineProperty({__proto__:null,TEMPLATES:T,WA_DEFAULT_TEMPLATE:X,allTemplates:St,getTemplate:Y,metaText:W,printHTML:Z,printSale:It,receiptHTML:At,renderReceipt:Q,saleText:Nt,waLink:Pt,withKhataBlock:z,withVoidStamp:j},Symbol.toStringTag,{value:"Module"}));export{T,Ct as a,St as b,dt as c,Q as d,nt as e,It as f,_t as g,Lt as h,$ as i,V as j,qt as k,Ot as l,Z as p,At as r,Nt as s,Pt as w};
