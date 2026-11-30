import{O as L,v as O,aG as U,au as H,e as Q}from"./index-Dtb6cSwb.js";import"./media-ITMC7Ahv.js";import{q as V,u as K}from"./upi-BPDBFcak.js";const E=["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"],Y=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];function $(t){return t<20?E[t]:Y[Math.floor(t/10)]+(t%10?" "+E[t%10]:"")}function C(t){const s=Math.floor(t/100),d=t%100;return(s?E[s]+" Hundred"+(d?" ":""):"")+(d?$(d):"")}function W(t,s="Rupees",d="Paise"){const i=t<0,a=Math.abs(Math.round(t*100)/100),r=Math.floor(a),n=Math.round((a-r)*100);if(r===0&&n===0)return`Zero ${s} Only`;const o=[],v=Math.floor(r/1e7),m=Math.floor(r%1e7/1e5),l=Math.floor(r%1e5/1e3),c=r%1e3;v&&o.push(C(v)+" Crore"),m&&o.push(C(m)+" Lakh"),l&&o.push(C(l)+" Thousand"),c&&o.push(C(c));let x=(i?"Minus ":"")+o.join(" ")+" "+s;return n&&(x+=" and "+$(n)+" "+d),x.replace(/\s+/g," ").trim()+" Only"}const R=["11011001100","11001101100","11001100110","10010011000","10010001100","10001001100","10011001000","10011000100","10001100100","11001001000","11001000100","11000100100","10110011100","10011011100","10011001110","10111001100","10011101100","10011100110","11001110010","11001011100","11001001110","11011100100","11001110100","11101101110","11101001100","11100101100","11100100110","11101100100","11100110100","11100110010","11011011000","11011000110","11000110110","10100011000","10001011000","10001000110","10110001000","10001101000","10001100010","11010001000","11000101000","11000100010","10110111000","10111011000","10111000110","10001110110","10111011100","10111001110","10011101110","10101110000","10100111000","10100011110","10010111000","10010001110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","11000111010","11010111000","11000011010","10000110100","10000110010","11000010010","11001010000","11110111010","11000010100","10001111010","10100111100","10010111100","10010011110","10111100100","10011110100","10011110010","11110100100","11110010100","11110010010","11011011110","11011110110","11110110110","10101111000","10100011110","10001011110","10111101000","10111100010","11110101000","11110100010","10111011110","10111101110","11101011110","11110101110","11010000100","11010010000","11010011100","1100011101011"];function Z(t,s={}){const{height:d=36,scale:i=1.3,showText:a=!0,color:r="#000000",fontSize:n=10}=s,o=(t||"").replace(/[^\x20-\x7E]/g,"")||"0",v=[104];for(const y of o)v.push(y.charCodeAt(0)-32);const m=v.reduce((y,k,e)=>y+(e===0?k:k*e),0)%103;v.push(m,106);const l=v.map(y=>R[y]??R[0]).join(""),c=l.length*i;let x=0;const f=[];for(let y=0;y<l.length;y++)l[y]==="1"&&f.push(`<rect x="${x.toFixed(2)}" y="0" width="${i}" height="${d}" fill="${r}"/>`),x+=i;const _=a?n+3:0;return`<svg xmlns="http://www.w3.org/2000/svg" width="${c.toFixed(0)}" height="${d+_}" viewBox="0 0 ${c.toFixed(0)} ${d+_}">${f.join("")}${a?`<text x="${(c/2).toFixed(0)}" y="${d+n}" font-family="monospace, Courier, sans-serif" font-size="${n}" font-weight="600" text-anchor="middle" fill="${r}">${o}</text>`:""}</svg>`}const X=(t,s)=>"data:image/svg+xml;utf8,"+encodeURIComponent(Z(t,s)),M=t=>(Number.isFinite(t)?t:0).toFixed(3);function J(t){const s=t.meta??{},d=s.token??s.tokenNo??s.token_no??s.tableNo??"";if(d!==""&&d!==void 0&&d!==null)return String(d);const i=String(t.invoiceNo??"").match(/(\d+)\D*$/);return i?String(parseInt(i[1],10)):""}function tt(t,s=!0){const d=t.lines.reduce((l,c)=>l+c.price*c.qty,0),i=t.lines.reduce((l,c)=>l+(c.discount||0),0),a=Math.max(0,d-i),r=Math.max(0,a-(t.billDiscount||0)-(t.couponValue||0)),n=a>0?r/a:0,o=new Map,v=[];return t.lines.forEach((l,c)=>{const x=(l.price*l.qty-(l.discount||0))*n,f=l.gst||0,_=s?x*f/(100+f):x*f/100,y=s?x-_:x,k={idx:c,rate:f,taxable:S(y),cgst:S(_/2),sgst:S(_/2)};v.push(k);const e=o.get(f)??{rate:f,taxable:0,cgst:0,sgst:0};e.taxable+=y,e.cgst+=_/2,e.sgst+=_/2,o.set(f,e)}),{rows:[...o.values()].map(l=>({...l,taxable:S(l.taxable),cgst:S(l.cgst),sgst:S(l.sgst)})).sort((l,c)=>l.rate-c.rate),lines:v}}const S=t=>Math.round(t*100)/100;function z(t,s,d={}){const i=s.currency,a=e=>s.currencyPosition==="after"?`${(e??0).toFixed(s.decimals)}${i}`:`${i}${(e??0).toFixed(s.decimals)}`,r=new Date(t.ts),n=t.lines.map((e,g)=>({sr:g+1,name:e.name,qty:e.qty,unit:e.unit,hsn:e.hsn??"",rate:a(e.price),mrp:a(e.basePrice),gst:e.gst+"%",disc:e.discount?a(e.discount):"",amount:a(e.price*e.qty-(e.discount||0)),kind:e.kind??"product",duration:e.durationMin?`${e.durationMin} min`:"",worker:e.workerName??"",note:[e.note,...e.workerName&&s.workerNameOnBill!==!1?[`by ${e.workerName}`]:[],...e.meta?Object.entries(e.meta).filter(([,u])=>u).map(([u,P])=>`${u}: ${P}`):[]].filter(Boolean).join(" · ")})),o=(t.itemDiscount||0)+(t.billDiscount||0)+(t.couponValue||0),v=t,m=tt(t,s.taxInclusive!==!1),l=new Map(m.lines.map(e=>[e.idx,e])),c=n.map((e,g)=>{const u=l.get(g);return{...e,qty3:M(e.qty),group_head:"",taxable:a((u==null?void 0:u.taxable)??0),cgst_amt:a((u==null?void 0:u.cgst)??0),sgst_amt:a((u==null?void 0:u.sgst)??0)}}),x=c.some(e=>e.kind==="service"),f=c.some(e=>e.kind!=="service"),_=x&&f;let y=c;if(_){const e=c.filter(u=>u.kind!=="service"),g=c.filter(u=>u.kind==="service");e[0]&&(e[0]={...e[0],group_head:"Products"}),g[0]&&(g[0]={...g[0],group_head:"Services"}),y=[...e,...g].map((u,P)=>({...u,sr:P+1}))}const k=t.lines.reduce((e,g)=>e+g.qty,0);return{shop_name:s.shopName,tagline:s.tagline,address:s.address,phone:s.phone,phone2:s.phone2,email:s.email,website:s.website,gstin:s.gstin,fssai:s.fssai,drug_license:s.drugLicense,pan:s.panNo,cin:s.cinNo??"",token_no:J(t),logo:d.logo??s.logoDataUrl,logo_emoji:s.logoEmoji,signature:s.signatureDataUrl,invoice_no:t.invoiceNo,date:r.toLocaleDateString("en-IN"),time:r.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),datetime:r.toLocaleString("en-IN"),copy_label:d.copyLabel??"",customer_name:t.customerName??"Walk-in",customer_phone:v.customerPhone??"",staff:t.staffName??"",channel:(t.channel??"counter").toUpperCase(),table:v.tableName??"",note:t.note??"",terms:s.termsText,footer:s.footerNote,items:y,item_count:t.lines.length,qty_total:k,qty_total3:M(k),has_both_kinds:_,has_services:x,service_count:c.filter(e=>e.kind==="service").length,product_count:c.filter(e=>e.kind!=="service").length,gst_summary:m.rows.map(e=>({rate:e.rate+"%",half_rate:e.rate/2+"%",taxable:a(e.taxable),cgst:a(e.cgst),sgst:a(e.sgst),tax:a(e.cgst+e.sgst),gross:a(e.taxable+e.cgst+e.sgst)})),has_gst_summary:m.rows.length>0,gst_sum_taxable:a(m.rows.reduce((e,g)=>e+g.taxable,0)),gst_sum_cgst:a(m.rows.reduce((e,g)=>e+g.cgst,0)),gst_sum_sgst:a(m.rows.reduce((e,g)=>e+g.sgst,0)),gst_sum_tax:a(m.rows.reduce((e,g)=>e+g.cgst+g.sgst,0)),subtotal:a(t.subTotal),item_discount:a(t.itemDiscount),bill_discount:a(t.billDiscount),coupon:t.couponCode??"",coupon_value:a(t.couponValue),service_charge:a(v.serviceCharge??0),delivery_charge:a(v.deliveryCharge??0),packaging_charge:a(v.packagingCharge??0),tip:a(v.tip??0),taxable:a(t.taxable),cgst:a(t.gstAmount/2),sgst:a(t.gstAmount/2),gst_total:a(t.gstAmount),round_off:a(t.roundOff),total:a(t.total),total_plain:t.total.toFixed(2),total_words:W(t.total),savings:a(o),has_savings:o>0,pay_mode:t.payMode.toUpperCase(),tendered:t.tendered?a(t.tendered):"",change:t.change?a(t.change):"",points_earned:t.pointsEarned??0,points_redeemed:t.pointsRedeemed??0,upi_qr:d.upiQr??"",upi_id:d.upiId??"",barcode:X(t.invoiceNo,{height:34,scale:1.3}),currency:i,year:String(r.getFullYear())}}function q(t,s){let d=t.replace(/\{\{#(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g,(i,a,r)=>{const n=s[a];return Array.isArray(n)?n.map(o=>q(r,{...s,...o})).join(""):n?q(r,s):""});return d=d.replace(/\{\{\^(\w+)\}\}([\s\S]*?)\{\{\/\1\}\}/g,(i,a,r)=>s[a]?"":q(r,s)),d=d.replace(/\{\{(\w+)\}\}/g,(i,a)=>{const r=s[a];return r==null?"":String(r)}),d}const b=(t,s="")=>`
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
${s}`,N=(t="")=>`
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
${t}`,p=(t,s)=>`<!doctype html><html><head><meta charset="utf-8"><title>${t}</title><style>${s}</style></head><body>`,h="</body></html>",A=`
<table>
<tr class="b"><td>Item</td><td class="r">Qty</td><td class="r">Rate</td><td class="r">Amt</td></tr>
{{#items}}{{#group_head}}<tr><td colspan="4" class="b" style="padding-top:5px">— {{group_head}} —</td></tr>{{/group_head}}<tr><td colspan="4">{{name}}{{#duration}} <span class="xs">({{duration}})</span>{{/duration}}</td></tr>
<tr><td></td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>
{{#note}}<tr><td colspan="4" class="xs">↳ {{note}}</td></tr>{{/note}}{{/items}}
</table>`,I=`
<table class="sm">
<tr><td>Subtotal</td><td class="r">{{subtotal}}</td></tr>
{{#has_savings}}<tr><td>You saved</td><td class="r">-{{savings}}</td></tr>{{/has_savings}}
<tr><td>CGST</td><td class="r">{{cgst}}</td></tr>
<tr><td>SGST</td><td class="r">{{sgst}}</td></tr>
<tr><td>Round off</td><td class="r">{{round_off}}</td></tr>
</table>
<div class="hr"></div>
<table><tr class="tot"><td>TOTAL</td><td class="r">{{total}}</td></tr></table>
<table class="sm"><tr><td>Paid via</td><td class="r">{{pay_mode}}</td></tr>
{{#tendered}}<tr><td>Tendered</td><td class="r">{{tendered}}</td></tr><tr><td>Change</td><td class="r">{{change}}</td></tr>{{/tendered}}
{{#points_earned}}<tr><td>Points earned</td><td class="r">{{points_earned}}</td></tr>{{/points_earned}}</table>`,T='{{#upi_qr}}<div class="hr"></div><div class="c"><div class="b sm">SCAN TO PAY</div><img class="qr" src="{{upi_qr}}"/><div class="xs">{{upi_id}}</div></div>{{/upi_qr}}',w=[{id:"thermal-classic",name:"Classic Thermal",paper:"80mm",group:"Thermal",desc:"The everyday 80mm receipt — clean, dense, fast to read.",html:p("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div><div class="xs">{{phone}}{{#gstin}} · GSTIN {{gstin}}{{/gstin}}</div></div>
<div class="hr"></div>
<table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr>
<tr><td>{{customer_name}}</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>`+A+'<div class="hr"></div>'+I+T+`
<div class="hr"></div><div class="c xs">{{footer}}</div>
{{#barcode}}<div class="c"><img src="{{barcode}}" style="height:40px"/></div>{{/barcode}}
<div class="c xs">Powered by SwiftPOS Pro</div>`+h},{id:"thermal-compact",name:"Compact 58mm",paper:"58mm",group:"Thermal",desc:"Tiny 58mm roll — only the essentials, saves paper.",html:p("{{invoice_no}}",b("58mm","body{font-size:10px}h1{font-size:13px}"))+`
<div class="c b">{{shop_name}}</div><div class="c xs">{{phone}}</div>
<div class="hr"></div><div class="xs">{{invoice_no}} · {{datetime}}</div><div class="hr"></div>
{{#items}}<table class="xs"><tr><td>{{name}}</td></tr><tr><td>{{qty}} x {{rate}}</td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div><table><tr class="tot"><td>TOTAL</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{pay_mode}}{{#change}} · Change {{change}}{{/change}}</div>`+T+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-detailed",name:"Detailed Tax Thermal",paper:"80mm",group:"Thermal",desc:"Per-item HSN, GST% and taxable value — audit friendly.",html:p("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div>
<div class="xs">GSTIN {{gstin}}{{#fssai}} · FSSAI {{fssai}}{{/fssai}}</div></div>
<div class="hr2"></div><div class="b c sm">TAX INVOICE</div><div class="hr"></div>
<table class="xs"><tr><td>Bill</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>Date</td><td class="r">{{datetime}}</td></tr><tr><td>Customer</td><td class="r">{{customer_name}}</td></tr></table>
<div class="hr"></div>
<table class="xs"><tr class="b"><td>#</td><td>Item / HSN</td><td class="r">Qty</td><td class="r">Rate</td><td class="r">GST</td><td class="r">Amt</td></tr>
{{#items}}<tr><td>{{sr}}</td><td>{{name}}<br><span class="xs">{{hsn}}</span></td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{gst}}</td><td class="r">{{amount}}</td></tr>{{/items}}
</table><div class="hr"></div>
<table class="sm"><tr><td>Taxable value</td><td class="r">{{taxable}}</td></tr>
<tr><td>CGST</td><td class="r">{{cgst}}</td></tr><tr><td>SGST</td><td class="r">{{sgst}}</td></tr>
<tr><td>Round off</td><td class="r">{{round_off}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>TOTAL</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{total_words}}</div>`+T+'<div class="hr"></div><div class="c xs">{{terms}}</div>'+h},{id:"thermal-minimal",name:"Minimal Mono",paper:"80mm",group:"Thermal",desc:"Ultra-clean, no borders, lots of whitespace.",html:p("{{invoice_no}}",b("80mm","body{font-family:system-ui,sans-serif;font-size:12px}.hr{border:0;height:8px}"))+`
<div class="b" style="font-size:17px">{{shop_name}}</div><div class="xs">{{datetime}} · {{invoice_no}}</div>
<div class="hr"></div>
{{#items}}<table><tr><td>{{name}} <span class="xs">x{{qty}}</span></td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div>
<table><tr><td class="sm">Tax incl.</td><td class="r sm">{{gst_total}}</td></tr>
<tr class="tot"><td>Total</td><td class="r">{{total}}</td></tr></table>
<div class="sm">{{pay_mode}}</div>`+T+'<div class="hr"></div><div class="xs">{{footer}}</div>'+h},{id:"thermal-bold",name:"Bold Header",paper:"80mm",group:"Thermal",desc:"Big inverted shop banner — stands out in a wallet.",html:p("{{invoice_no}}",b("80mm",".banner{background:#000;color:#fff;padding:6px;text-align:center;font-weight:800;font-size:17px;letter-spacing:.05em}"))+`
<div class="banner">{{shop_name}}</div>
<div class="c xs" style="margin-top:3px">{{address}} · {{phone}}</div>
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{date}} {{time}}</td></tr></table>
<div class="hr"></div>`+A+'<div class="hr"></div>'+I+T+`
<div class="hr"></div><div class="c b">{{footer}}</div>`+h},{id:"thermal-restaurant",name:"Restaurant Bill",paper:"80mm",group:"Thermal",desc:"Table, covers, service charge and tip line for dine-in.",html:p("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div><div class="xs">{{phone}}</div></div>
<div class="hr"></div>
<table class="sm"><tr><td>Bill</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>Type</td><td class="r">{{channel}}{{#table}} · Table {{table}}{{/table}}</td></tr>
<tr><td>Time</td><td class="r">{{datetime}}</td></tr><tr><td>Steward</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>`+A+`<div class="hr"></div>
<table class="sm"><tr><td>Subtotal</td><td class="r">{{subtotal}}</td></tr>
<tr><td>Service charge</td><td class="r">{{service_charge}}</td></tr>
<tr><td>Packaging</td><td class="r">{{packaging_charge}}</td></tr>
<tr><td>Delivery</td><td class="r">{{delivery_charge}}</td></tr>
<tr><td>GST</td><td class="r">{{gst_total}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>TOTAL</td><td class="r">{{total}}</td></tr></table>
<div class="sm">Tip: ______________</div>`+T+`
<div class="hr"></div><div class="c xs">{{footer}} · Do visit again!</div>`+h},{id:"thermal-pharmacy",name:"Pharmacy Rx Bill",paper:"80mm",group:"Thermal",desc:"Batch, expiry and drug-licence details for medical stores.",html:p("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div>
<div class="xs">DL No: {{drug_license}} · GSTIN {{gstin}}</div></div>
<div class="hr2"></div><div class="c b sm">RETAIL DRUG INVOICE</div><div class="hr"></div>
<table class="xs"><tr><td>Bill</td><td class="r b">{{invoice_no}}</td></tr>
<tr><td>Patient</td><td class="r">{{customer_name}}</td></tr>
<tr><td>Date</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>
<table class="xs"><tr class="b"><td>Medicine</td><td class="r">Qty</td><td class="r">Rate</td><td class="r">Amt</td></tr>
{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</table>
<div class="hr"></div>`+I+T+`
<div class="hr"></div><div class="xs">Not dispensed without a valid prescription. {{terms}}</div>
<div class="c xs" style="margin-top:8px">Pharmacist signature: ____________</div>`+h},{id:"thermal-mithai",name:"Mithai / Halwai 80mm",paper:"80mm",group:"Thermal",desc:"Kali Ghata-style sweets bill — CIN / FSSAI header, 3-decimal qty, HSN per item, rate-wise GST summary, tender & balance, big Token No.",html:p("{{invoice_no}}",b("80mm",`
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
<div class="hr2"></div><div class="lbl">INVOICE{{#copy_label}} · {{copy_label}}{{/copy_label}}</div><div class="hr2"></div>
<table class="xs kv"><tr><td>Bill No : <b>{{invoice_no}}</b></td><td>Bill Date: {{date}}</td></tr>
<tr><td>Bill Type: {{channel}}</td><td>Cashier: {{staff}}</td></tr>
<tr><td>No of Items : {{item_count}}</td><td>Time : {{time}}</td></tr>
<tr><td colspan="2">Customer: {{customer_name}}{{#customer_phone}} · {{customer_phone}}{{/customer_phone}}</td></tr></table>
<div class="hr"></div>
<table class="it">
<tr class="b xs"><td>DESCRIPTION</td><td class="r">QTY</td><td class="r">RATE</td><td class="r">AMOUNT</td></tr>
{{#items}}<tr><td class="nm">*{{name}}</td><td class="r">{{qty3}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>
<tr><td colspan="4" class="xs">{{#hsn}}HSN : {{hsn}} · {{/hsn}}GST {{gst}} · {{unit}}{{#note}} · {{note}}{{/note}}</td></tr>{{/items}}
</table>
<div class="hr"></div>
<table class="sm kv"><tr><td>Net Qty : {{qty_total3}}</td><td>Bill Total : {{subtotal}}</td></tr>
{{#has_savings}}<tr><td>Discount</td><td>-{{savings}}</td></tr>{{/has_savings}}
<tr><td>Packing / Box</td><td>{{packaging_charge}}</td></tr>
<tr><td>Round Off</td><td>{{round_off}}</td></tr></table>
<div class="hr2"></div>
<table><tr class="pay"><td>Payable Amt</td><td class="r">{{total}}</td></tr></table>
<div class="xs">{{total_words}}</div>
<div class="hr"></div>
<table class="sm kv"><tr><td>Payment Mode- {{pay_mode}}</td><td>{{total}}</td></tr>
<tr><td>Tax Detail</td><td>{{gst_total}}</td></tr>
{{#tendered}}<tr><td>Tender Amount</td><td>{{tendered}}</td></tr><tr><td>Balance Amount</td><td>{{change}}</td></tr>{{/tendered}}
{{#points_earned}}<tr><td>Points earned</td><td>{{points_earned}}</td></tr>{{/points_earned}}</table>
{{#has_gst_summary}}<div class="hr"></div><div class="lbl">GST SUMMARY</div>
<table class="gs"><tr><th>GST%</th><th>Taxable</th><th>CGST</th><th>SGST</th><th>Tax</th></tr>
{{#gst_summary}}<tr><td>OUT @{{rate}}</td><td class="r">{{taxable}}</td><td class="r">{{cgst}}</td><td class="r">{{sgst}}</td><td class="r">{{tax}}</td></tr>{{/gst_summary}}
<tr class="b"><td>Total</td><td class="r">{{gst_sum_taxable}}</td><td class="r">{{gst_sum_cgst}}</td><td class="r">{{gst_sum_sgst}}</td><td class="r">{{gst_sum_tax}}</td></tr></table>{{/has_gst_summary}}
{{#token_no}}<div class="tok"><div class="l">TOKEN NO.</div><div class="n">{{token_no}}</div></div>
<div class="c xs">Token dikhakar counter se order collect karein.</div>{{/token_no}}`+T+`
<div class="hr"></div>
<div class="c b sm">**Thanks for your visit**</div><div class="c sm">***Have A Nice Day***</div>
{{#website}}<div class="c xs">{{website}}</div>{{/website}}
<div class="c xs" style="margin-top:2px">{{footer}}</div>
{{#barcode}}<div class="c"><img src="{{barcode}}" style="height:38px"/></div>{{/barcode}}
<div class="c xs">Powered by SwiftPOS Pro</div>`+h},{id:"thermal-token",name:"Token / Queue Slip",paper:"58mm",group:"Thermal",desc:"Giant order number for counters and takeaway pickup.",html:p("{{invoice_no}}",b("58mm",".tok{font-size:56px;font-weight:900;text-align:center;line-height:1}"))+`
<div class="c b">{{shop_name}}</div><div class="hr"></div>
<div class="c xs">YOUR TOKEN</div><div class="tok">{{invoice_no}}</div>
<div class="hr"></div><div class="c sm">{{item_count}} items · {{total}}</div>
<div class="c xs">{{datetime}}</div><div class="hr"></div>
<div class="c xs">Please keep this slip until your order is served.</div>`+h},{id:"thermal-gift",name:"Gift Receipt",paper:"80mm",group:"Thermal",desc:"Items without prices — perfect for gifting and exchanges.",html:p("{{invoice_no}}",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{address}}</div></div>
<div class="hr"></div><div class="c b">GIFT RECEIPT</div><div class="hr"></div>
{{#items}}<div>• {{name}} <span class="xs">x{{qty}}</span></div>{{/items}}
<div class="hr"></div>
<table class="sm"><tr><td>Bill</td><td class="r">{{invoice_no}}</td></tr><tr><td>Date</td><td class="r">{{date}}</td></tr></table>
<div class="hr"></div><div class="c xs">Exchangeable within 7 days with this receipt. {{footer}}</div>`+h},{id:"thermal-duplicate",name:"Duplicate Copy",paper:"80mm",group:"Thermal",desc:"Marked CUSTOMER / MERCHANT copy with a watermark strip.",html:p("{{invoice_no}}",b("80mm",".wm{border:2px solid #000;text-align:center;font-weight:800;padding:3px;letter-spacing:.15em}"))+`
<div class="wm">{{copy_label}}</div>
<div class="c" style="margin-top:4px"><h1>{{shop_name}}</h1><div class="xs">GSTIN {{gstin}}</div></div>
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>`+A+'<div class="hr"></div>'+I+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-upi",name:"UPI Pay-First",paper:"80mm",group:"Thermal",desc:"Huge scan-to-pay QR at the top for pay-after-order flows.",html:p("{{invoice_no}}",b("80mm","img.qr{width:150px;height:150px}"))+`
<div class="c"><h1>{{shop_name}}</h1></div>
<div class="c b" style="font-size:19px">PAY {{total}}</div>
{{#upi_qr}}<div class="c"><img class="qr" src="{{upi_qr}}"/><div class="sm b">{{upi_id}}</div>
<div class="xs">Scan with any UPI app · GPay · PhonePe · Paytm</div></div>{{/upi_qr}}
<div class="hr"></div><table class="sm"><tr><td class="b">{{invoice_no}}</td><td class="r">{{datetime}}</td></tr></table>
<div class="hr"></div>`+A+`<div class="hr"></div>
<table><tr class="tot"><td>TOTAL</td><td class="r">{{total}}</td></tr></table>
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"thermal-loyalty",name:"Loyalty Focus",paper:"80mm",group:"Thermal",desc:"Highlights points earned, savings and the member panel.",html:p("{{invoice_no}}",b("80mm",".pts{border:1px dashed #000;padding:5px;text-align:center;margin-top:4px}"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="xs">{{tagline}}</div></div>
<div class="hr"></div><table class="sm"><tr><td>{{customer_name}}</td><td class="r">{{invoice_no}}</td></tr></table>
<div class="hr"></div>`+A+'<div class="hr"></div>'+I+`
<div class="pts"><div class="b">★ {{points_earned}} POINTS EARNED ★</div>
{{#has_savings}}<div class="sm">You saved {{savings}} today!</div>{{/has_savings}}</div>`+T+`
<div class="hr"></div><div class="c xs">{{footer}}</div>`+h},{id:"a4-tax-invoice",name:"A4 GST Tax Invoice",paper:"A4",group:"A4 / Invoice",desc:"Formal GST invoice with party block, HSN table and signature.",html:p("{{invoice_no}}",N())+`
<div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #111;padding-bottom:10px">
  <div>{{#logo}}<img src="{{logo}}" style="height:46px"/>{{/logo}}<h1>{{shop_name}}</h1>
    <div class="muted">{{address}}<br>{{phone}} · {{email}}</div>
    <div class="muted">GSTIN: <b>{{gstin}}</b>{{#pan}} · PAN: {{pan}}{{/pan}}</div></div>
  <div class="r"><div class="b" style="font-size:19px">TAX INVOICE</div>
    <div class="muted">{{invoice_no}}<br>{{datetime}}</div>{{#copy_label}}<div class="b">{{copy_label}}</div>{{/copy_label}}</div>
</div>
<div style="display:flex;gap:12px;margin:12px 0">
  <div class="box" style="flex:1"><div class="muted b">BILL TO</div><div class="b">{{customer_name}}</div><div class="muted">{{customer_phone}}</div></div>
  <div class="box" style="flex:1"><div class="muted b">DETAILS</div><div>Channel: {{channel}}</div><div>Served by: {{staff}}</div></div>
</div>
<table><thead><tr><th>#</th><th>Description</th><th>HSN</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">GST</th><th class="r">Amount</th></tr></thead>
<tbody>{{#items}}{{#group_head}}<tr><td colspan="7" class="b" style="background:#f2f4f8">{{group_head}}</td></tr>{{/group_head}}<tr><td>{{sr}}</td><td>{{name}}{{#duration}} <span class="muted">({{duration}})</span>{{/duration}}</td><td>{{hsn}}</td><td class="r">{{qty}} {{unit}}</td><td class="r">{{rate}}</td><td class="r">{{gst}}</td><td class="r b">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:space-between;margin-top:14px;gap:16px">
  <div style="flex:1">
    <div class="box"><div class="b">Amount in words</div><div class="muted">{{total_words}}</div></div>
    {{#upi_qr}}<div class="box" style="margin-top:8px;display:flex;gap:10px;align-items:center"><img class="qr" src="{{upi_qr}}"/><div><div class="b">Scan &amp; Pay</div><div class="muted">{{upi_id}}</div></div></div>{{/upi_qr}}
  </div>
  <div style="width:270px">
    <table>
      <tr><td>Subtotal</td><td class="r">{{subtotal}}</td></tr>
      <tr><td>Discount</td><td class="r">-{{savings}}</td></tr>
      <tr><td>Taxable value</td><td class="r">{{taxable}}</td></tr>
      <tr><td>CGST</td><td class="r">{{cgst}}</td></tr>
      <tr><td>SGST</td><td class="r">{{sgst}}</td></tr>
      <tr><td>Round off</td><td class="r">{{round_off}}</td></tr>
      <tr><td class="tot">TOTAL</td><td class="r tot">{{total}}</td></tr>
      <tr><td>Paid via</td><td class="r">{{pay_mode}}</td></tr>
    </table>
    <div style="margin-top:38px;text-align:center">{{#signature}}<img src="{{signature}}" style="height:40px"/>{{/signature}}
      <div style="border-top:1px solid #333;padding-top:4px" class="muted">Authorised signatory</div></div>
  </div>
</div>
<div class="muted" style="margin-top:14px;border-top:1px solid #e6e9ef;padding-top:8px">{{terms}}<br>{{footer}}</div>`+h},{id:"a4-modern",name:"A4 Modern Accent",paper:"A4",group:"A4 / Invoice",desc:"Colour-blocked modern invoice with a clean summary card.",html:p("{{invoice_no}}",N(".hdr{background:#0f172a;color:#fff;padding:20px;border-radius:12px}.hdr .muted{color:#9fb0c8}th{background:#eef6ff}"))+`
<div class="hdr" style="display:flex;justify-content:space-between">
  <div><div style="font-size:24px;font-weight:800">{{shop_name}}</div><div class="muted">{{tagline}}</div>
  <div class="muted" style="margin-top:6px">{{address}}<br>{{phone}} · GSTIN {{gstin}}</div></div>
  <div class="r"><div style="font-size:13px;letter-spacing:.2em">INVOICE</div>
  <div style="font-size:20px;font-weight:800">{{invoice_no}}</div><div class="muted">{{datetime}}</div></div>
</div>
<div style="display:flex;gap:12px;margin:14px 0"><div class="box" style="flex:1"><div class="muted">Billed to</div><div class="b">{{customer_name}}</div><div class="muted">{{customer_phone}}</div></div>
<div class="box" style="flex:1"><div class="muted">Payment</div><div class="b">{{pay_mode}}</div><div class="muted">{{channel}}</div></div>
<div class="box" style="flex:1"><div class="muted">Total due</div><div class="tot">{{total}}</div></div></div>
<table><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>
<tbody>{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:12px"><table style="width:280px">
<tr><td>Subtotal</td><td class="r">{{subtotal}}</td></tr><tr><td>GST</td><td class="r">{{gst_total}}</td></tr>
<tr><td>Round off</td><td class="r">{{round_off}}</td></tr><tr><td class="tot">Total</td><td class="r tot">{{total}}</td></tr></table></div>
{{#upi_qr}}<div style="margin-top:14px;display:flex;gap:10px;align-items:center"><img class="qr" src="{{upi_qr}}"/><div><div class="b">Scan to pay instantly</div><div class="muted">{{upi_id}}</div></div></div>{{/upi_qr}}
<div class="muted" style="margin-top:16px">{{footer}}</div>`+h},{id:"a4-minimal",name:"A4 Minimal",paper:"A4",group:"A4 / Invoice",desc:"Typography-first, no boxes — elegant and printer friendly.",html:p("{{invoice_no}}",N("th{background:none;border-bottom:2px solid #111}"))+`
<div style="display:flex;justify-content:space-between;align-items:baseline">
  <h1 style="letter-spacing:-.02em">{{shop_name}}</h1><div class="muted">{{invoice_no}} · {{date}}</div></div>
<div class="muted" style="margin-bottom:18px">{{address}} · {{phone}}</div>
<div class="muted">Billed to</div><div class="b" style="font-size:15px;margin-bottom:12px">{{customer_name}}</div>
<table><thead><tr><th>Description</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>
<tbody>{{#items}}<tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:16px"><div style="width:240px">
<div style="display:flex;justify-content:space-between"><span class="muted">Subtotal</span><span>{{subtotal}}</span></div>
<div style="display:flex;justify-content:space-between"><span class="muted">Tax</span><span>{{gst_total}}</span></div>
<div style="display:flex;justify-content:space-between;border-top:2px solid #111;margin-top:6px;padding-top:6px" class="tot"><span>Total</span><span>{{total}}</span></div>
</div></div>
<div class="muted" style="margin-top:26px">{{total_words}}</div>
<div class="muted" style="margin-top:26px">{{terms}}</div>`+h},{id:"a4-estimate",name:"A4 Quotation / Estimate",paper:"A4",group:"A4 / Invoice",desc:"Non-tax estimate with validity note — great before a sale.",html:p("Estimate {{invoice_no}}",N())+`
<div style="display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:8px">
<div><h1>{{shop_name}}</h1><div class="muted">{{address}}<br>{{phone}}</div></div>
<div class="r"><div class="b" style="font-size:18px">ESTIMATE</div><div class="muted">{{invoice_no}}<br>{{date}}</div></div></div>
<div class="box" style="margin:12px 0"><div class="muted">Prepared for</div><div class="b">{{customer_name}}</div></div>
<table><thead><tr><th>#</th><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amount</th></tr></thead>
<tbody>{{#items}}<tr><td>{{sr}}</td><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{rate}}</td><td class="r">{{amount}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:flex-end;margin-top:12px"><table style="width:260px">
<tr><td class="tot">Estimated total</td><td class="r tot">{{total}}</td></tr></table></div>
<div class="box muted" style="margin-top:16px">This is an estimate, not a tax invoice. Prices valid for 7 days and subject to stock availability.<br>{{terms}}</div>`+h},{id:"a4-delivery",name:"A4 Delivery Challan",paper:"A4",group:"Specialised",desc:"Dispatch note with address block, no tax summary.",html:p("Challan {{invoice_no}}",N())+`
<div style="display:flex;justify-content:space-between;border-bottom:2px solid #111;padding-bottom:8px">
<div><h1>{{shop_name}}</h1><div class="muted">{{phone}} · {{gstin}}</div></div>
<div class="r"><div class="b" style="font-size:18px">DELIVERY CHALLAN</div><div class="muted">{{invoice_no}} · {{datetime}}</div></div></div>
<div style="display:flex;gap:12px;margin:12px 0">
<div class="box" style="flex:1"><div class="muted b">DELIVER TO</div><div class="b">{{customer_name}}</div><div>{{customer_phone}}</div><div class="muted">{{note}}</div></div>
<div class="box" style="flex:1"><div class="muted b">DISPATCH</div><div>Channel: {{channel}}</div><div>Packed by: {{staff}}</div><div>Items: {{item_count}} · Qty: {{qty_total}}</div></div></div>
<table><thead><tr><th>#</th><th>Item</th><th class="r">Qty</th></tr></thead>
<tbody>{{#items}}<tr><td>{{sr}}</td><td>{{name}}</td><td class="r">{{qty}} {{unit}}</td></tr>{{/items}}</tbody></table>
<div style="display:flex;justify-content:space-between;margin-top:50px" class="muted">
<div style="border-top:1px solid #333;padding-top:4px;width:200px;text-align:center">Receiver signature</div>
<div style="border-top:1px solid #333;padding-top:4px;width:200px;text-align:center">For {{shop_name}}</div></div>`+h},{id:"kot-kitchen",name:"Kitchen KOT",paper:"80mm",group:"Specialised",desc:"Kitchen order ticket — big item names, no prices.",html:p("KOT {{invoice_no}}",b("80mm","body{font-size:14px}.it{font-size:16px;font-weight:800;margin:3px 0}"))+`
<div class="c sm">{{shop_name}}</div>
<div class="c b" style="font-size:18px">KOT · {{invoice_no}}</div>
<div class="c sm">{{channel}}{{#table}} · TABLE {{table}}{{/table}}</div>
<div class="c xs">{{datetime}} · {{staff}}</div>
<div class="hr2"></div>
{{#items}}<div class="it">{{qty}} × {{name}}</div>{{#note}}<div class="sm">↳ {{note}}</div>{{/note}}{{/items}}
<div class="hr2"></div><div class="c sm">{{item_count}} items · {{qty_total}} qty</div>
{{#note}}<div class="sm">Order note: {{note}}</div>{{/note}}`+h},{id:"label-shelf",name:"Shelf / Price Label",paper:"58mm",group:"Specialised",desc:"Per-item price tag strip with barcode, printed from a bill.",html:p("Labels",b("58mm",".lb{border:1px solid #000;padding:4px;margin-bottom:4px;text-align:center}.pr{font-size:20px;font-weight:900}"))+`
{{#items}}<div class="lb"><div class="sm b">{{name}}</div><div class="pr">{{rate}}</div>
<div class="xs">{{shop_name}}</div></div>{{/items}}`+h},{id:"thermal-eod",name:"Day Close (Z-Report)",paper:"80mm",group:"Specialised",desc:"End-of-day summary layout for the cash drawer reconciliation.",html:p("Z-Report",b("80mm"))+`
<div class="c"><h1>{{shop_name}}</h1><div class="b">DAY CLOSE / Z-REPORT</div><div class="xs">{{datetime}}</div></div>
<div class="hr2"></div>
<table class="sm"><tr><td>Reference bill</td><td class="r">{{invoice_no}}</td></tr>
<tr><td>Cashier</td><td class="r">{{staff}}</td></tr></table>
<div class="hr"></div>
{{#items}}<table class="sm"><tr><td>{{name}}</td><td class="r">{{qty}}</td><td class="r">{{amount}}</td></tr></table>{{/items}}
<div class="hr"></div>
<table class="sm"><tr><td>Gross sales</td><td class="r">{{subtotal}}</td></tr>
<tr><td>Discounts</td><td class="r">-{{savings}}</td></tr><tr><td>Tax collected</td><td class="r">{{gst_total}}</td></tr></table>
<div class="hr2"></div><table><tr class="tot"><td>NET</td><td class="r">{{total}}</td></tr></table>
<div class="hr"></div><div class="c xs">Signature: ________________</div>`+h}],lt=[{token:"{{shop_name}}",desc:"Store name"},{token:"{{tagline}}",desc:"Store tagline"},{token:"{{address}}",desc:"Full address"},{token:"{{phone}}",desc:"Primary phone"},{token:"{{email}}",desc:"Email"},{token:"{{website}}",desc:"Website"},{token:"{{gstin}}",desc:"GSTIN"},{token:"{{fssai}}",desc:"FSSAI licence"},{token:"{{drug_license}}",desc:"Drug licence no."},{token:"{{pan}}",desc:"PAN"},{token:"{{cin}}",desc:"CIN (company registration no.)"},{token:"{{token_no}}",desc:"Token / queue no. (captured on bill, else bill-no tail)"},{token:"{{logo}}",desc:"Uploaded logo (data URL)"},{token:"{{signature}}",desc:"Signature image"},{token:"{{invoice_no}}",desc:"Bill number"},{token:"{{date}} {{time}} {{datetime}}",desc:"Date & time"},{token:"{{customer_name}}",desc:"Customer name"},{token:"{{customer_phone}}",desc:"Customer phone"},{token:"{{staff}}",desc:"Cashier name"},{token:"{{channel}}",desc:"Counter / delivery / takeaway"},{token:"{{table}}",desc:"Table name (restaurants)"},{token:"{{copy_label}}",desc:"CUSTOMER / MERCHANT copy"},{token:"{{#items}} … {{/items}}",desc:"Loop over line items"},{token:"{{sr}} {{name}} {{qty}} {{unit}} {{rate}} {{mrp}} {{gst}} {{hsn}} {{disc}} {{amount}} {{note}}",desc:"Available inside the items loop"},{token:"{{qty3}} {{taxable}} {{cgst_amt}} {{sgst_amt}}",desc:"Items loop: 3-decimal kg qty + per-line tax split"},{token:"{{item_count}} {{qty_total}} {{qty_total3}}",desc:"Counts (qty_total3 = 3-decimal)"},{token:"{{#gst_summary}} {{rate}} {{half_rate}} {{taxable}} {{cgst}} {{sgst}} {{tax}} {{gross}} {{/gst_summary}}",desc:"Rate-wise GST summary rows (5% / 12% / 18%)"},{token:"{{gst_sum_taxable}} {{gst_sum_cgst}} {{gst_sum_sgst}} {{gst_sum_tax}}",desc:"GST summary total row"},{token:"{{subtotal}} {{item_discount}} {{bill_discount}} {{coupon}} {{coupon_value}}",desc:"Discount block"},{token:"{{service_charge}} {{delivery_charge}} {{packaging_charge}} {{tip}}",desc:"Extra charges"},{token:"{{taxable}} {{cgst}} {{sgst}} {{gst_total}} {{round_off}}",desc:"Tax block"},{token:"{{total}} {{total_plain}} {{total_words}}",desc:"Grand total"},{token:"{{savings}} {{#has_savings}}…{{/has_savings}}",desc:"Savings, shown only when > 0"},{token:"{{pay_mode}} {{tendered}} {{change}}",desc:"Payment info"},{token:"{{points_earned}} {{points_redeemed}}",desc:"Loyalty"},{token:"{{upi_qr}} {{upi_id}}",desc:"UPI QR image + VPA"},{token:"{{barcode}}",desc:"Invoice barcode image"},{token:"{{footer}} {{terms}} {{note}}",desc:"Footer, terms, bill note"}];function ct(t="grocery"){const s=(v,m,l,c,x="pc",f="")=>({id:Math.random().toString(36).slice(2),productId:"x",name:v,qty:m,price:l,basePrice:l,cost:l*.7,gst:c,unit:x,discount:0,...f?{hsn:f}:{}}),d=t==="sweets"?[s("Kaju Katli",.5,960,5,"kg","2106"),s("Motichoor Laddu",1.25,440,5,"kg","2106"),s("Aloo Bhujia Namkeen",.25,360,12,"kg","2106"),s("Gift Box (Large)",1,40,18,"pc","4819")]:[s("Basmati Rice 1kg",2,115,5),s("Sunflower Oil 1L",1,149,5),s("Tea Powder 500g",1,260,5)],i=d.reduce((v,m)=>v+m.price*m.qty,0),a=(i-20)/i,r=d.reduce((v,m)=>v+m.price*m.qty*a*m.gst/(100+m.gst),0),n=Math.round(i-20),o=Math.ceil(n/100)*100+(t==="sweets"?100:0);return{id:"sample",invoiceNo:"INV-00042",ts:Date.now(),lines:d,subTotal:i,itemDiscount:0,billDiscount:20,couponValue:0,taxable:i-20-r,gstAmount:+r.toFixed(2),roundOff:+(n-(i-20)).toFixed(2),total:n,profit:120,payMode:t==="sweets"?"cash":"upi",tendered:o,change:o-n,customerName:"Aarav Sharma",staffName:"Cashier 1",status:"completed",pointsEarned:6,channel:"counter",...t==="sweets"?{packagingCharge:0,meta:{token:42,boxType:"Gift box"}}:{}}}async function st(){const t=await L.templates.toArray().catch(()=>[]);return[...w,...t.map(s=>({id:s.id,name:s.name,paper:s.paper,group:"Custom",desc:s.desc??"Uploaded template",html:s.html,custom:!0}))]}async function G(t){const s=w.find(i=>i.id===t);if(s)return s;const d=await L.templates.get(t);return d?{id:d.id,name:d.name,paper:d.paper,group:"Custom",desc:d.desc??"",html:d.html,custom:!0}:w[0]}function D(t,s){if(s.status!=="void")return t;const d='<div style="border:4px solid #b91c1c;color:#b91c1c;font-weight:900;text-align:center;font-size:30px;letter-spacing:6px;padding:8px 4px;margin:8px 0;font-family:Arial,sans-serif">✕ VOID ✕</div>';return/<body[^>]*>/i.test(t)?t.replace(/<body[^>]*>/i,i=>i+d):d+t}function j(t){return t.meta?H(Q.getState().systemId).capture.filter(d=>d.printOnBill&&d.scope==="bill"&&t.meta[d.key]).map(d=>`${d.label}: ${t.meta[d.key]}`).join(" · "):""}async function B(t,s,d,i={}){const a=j(t);a&&(t={...t,note:[t.note,a].filter(Boolean).join(" · ")});const r=await G(d??s.defaultTemplate),n=i.upi??s.upiAccounts.find(c=>c.isDefault&&c.active)??s.upiAccounts.find(c=>c.active)??null;let o="";if(n&&s.showUpiQrOnBill)try{o=await V(K(n,t.total,t.invoiceNo,t.invoiceNo),260)}catch{o=""}const v=z(t,s,{upiQr:o,upiId:(n==null?void 0:n.vpa)??"",copyLabel:i.copyLabel,logo:s.logoDataUrl});let m=q(r.html,{...v,margin:s.printMargin});const l=s.printFontScale??1;return l!==1&&(m=m.replace("</style>",`body{font-size:calc(1em * ${l}) !important;zoom:${l}}</style>`)),D(m,t)}function et(t,s,d="80mm"){const i=d==="a4"?w.find(a=>a.id===s.a4Template)??w[12]:d==="58mm"?w.find(a=>a.paper==="58mm"):w.find(a=>a.id===s.defaultTemplate)??w[0];return D(q(i.html,{...z(t,s,{logo:s.logoDataUrl}),margin:s.printMargin}),t)}function F(t,s=1){const d=s>1?t.replace("</body>",Array.from({length:s-1},()=>'<div style="page-break-before:always"></div>').join("")+"</body>"):t,i=document.createElement("iframe");i.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0",document.body.appendChild(i);const a=i.contentDocument;a.open(),a.write(d),a.close(),setTimeout(()=>{var r,n;(r=i.contentWindow)==null||r.focus(),(n=i.contentWindow)==null||n.print(),setTimeout(()=>i.remove(),1500)},300)}async function at(t,s,d,i){F(await B(t,s,d,{copyLabel:i}),s.printCopies)}function dt(t,s){const d=o=>`• ${o.name} x${o.qty} = ${O(o.price*o.qty,s.currency)}`,i=t.lines.filter(o=>o.kind==="service"),a=t.lines.filter(o=>o.kind!=="service"),r=i.length&&a.length?["Products:",...a.map(d),"Services:",...i.map(d)].join(`
`):t.lines.map(d).join(`
`),n=s.upiAccounts.find(o=>o.isDefault&&o.active);return(t.status==="void"?`✕ VOID — ye bill radd ho gaya hai ✕
`:"")+(s.waBillTemplate||"Hi {customer}, bill {invoice} of {total} from {shop}.").replace("{customer}",t.customerName??"there").replace("{shop}",s.shopName).replace("{invoice}",t.invoiceNo).replace("{total}",O(t.total,s.currency)).replace("{footer}",s.footerNote)+`

${r}

${U(t.ts)}${n?`
UPI: ${n.vpa}`:""}`}const it=(t,s)=>`https://wa.me/${t.replace(/\D/g,"").replace(/^0+/,"")}?text=${encodeURIComponent(s)}`,mt=Object.freeze(Object.defineProperty({__proto__:null,TEMPLATES:w,allTemplates:st,getTemplate:G,metaText:j,printHTML:F,printSale:at,receiptHTML:et,renderReceipt:B,saleText:dt,waLink:it,withVoidStamp:D},Symbol.toStringTag,{value:"Module"}));export{w as T,st as a,B as b,Z as c,at as d,W as e,ct as f,q as g,z as h,lt as i,mt as j,F as p,et as r,dt as s,it as w};
