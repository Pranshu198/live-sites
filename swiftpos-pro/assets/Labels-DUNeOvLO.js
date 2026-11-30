import{c as fe,a as st,e as at,f as it,l as e,C as d,S as ce,v as w,aC as rt,al as ot,K as l,a0 as u,H as v,au as nt,A as m,T as lt,E as de,ak as me,B as ct,am as dt,aH as n,L as S,aL as mt,J as he,ao as pe}from"./index-BoMnePvU.js";import{r as a}from"./react-C1Texq47.js";import{c as xe,p as ue}from"./receipt-Y75OqDPk.js";import{b as D,d as ht}from"./kirana-DrGXvb5A.js";import{b as pt}from"./weight-C_sElDz-.js";import{P as ge}from"./printer-1ESQ7X_d.js";import{P as F}from"./plus-kyTZCQfE.js";import{T as be}from"./trash-2-CqbN5yTC.js";import{G as xt}from"./grid-3x3-ClBrvP1-.js";import{M as ut}from"./minus-Bsa7-IOv.js";import"./data-Cbd1dyuB.js";import"./media-ITMC7Ahv.js";import"./upi-CER-bl_L.js";/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=fe("Barcode",[["path",{d:"M3 5v14",key:"1nt18q"}],["path",{d:"M8 5v14",key:"1ybrkv"}],["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"M17 5v14",key:"ycjyhj"}],["path",{d:"M21 5v14",key:"nzette"}]]);/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=fe("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]),H=[{id:"a4-24",name:"A4 24-Up (3×8 Stickers)",paper:"A4",cols:3,rows:8,widthMm:64,heightMm:33.8,gapMm:2.5,marginTopMm:12,marginLeftMm:7,description:"Standard Avery 24-label sticker sheet"},{id:"a4-30",name:"A4 30-Up (3×10 Tags)",paper:"A4",cols:3,rows:10,widthMm:68,heightMm:28,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Most popular retail price tag sheets"},{id:"a4-40",name:"A4 40-Up (4×10 Barcodes)",paper:"A4",cols:4,rows:10,widthMm:48,heightMm:27,gapMm:2,marginTopMm:10,marginLeftMm:6,description:"Compact barcode stickers for small items"},{id:"a4-65",name:"A4 65-Up (5×13 Mini)",paper:"A4",cols:5,rows:13,widthMm:38,heightMm:21,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Mini barcode tags (pharmacy, cosmetics, stationary)"},{id:"a4-84",name:"A4 84-Up (6×14 Micro)",paper:"A4",cols:6,rows:14,widthMm:32,heightMm:18,gapMm:1.5,marginTopMm:6,marginLeftMm:4,description:"Micro jewelry / cosmetic price labels"},{id:"a4-12",name:"A4 12-Up (2×6 Shelf Talkers)",paper:"A4",cols:2,rows:6,widthMm:98,heightMm:46,gapMm:3,marginTopMm:10,marginLeftMm:7,description:"Large shelf talkers with big price & promo"},{id:"roll-50x25",name:'Thermal Roll 50×25 mm (2×1")',paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:25,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Standard 2-inch thermal roll sticker"},{id:"roll-38x25",name:'Thermal Roll 38×25 mm (1.5×1")',paper:"Roll",cols:1,rows:1,widthMm:38,heightMm:25,gapMm:2,marginTopMm:0,marginLeftMm:0,description:"Small pocket thermal barcode roll"},{id:"roll-50x30",name:"Thermal Roll 50×30 mm",paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:30,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Medium thermal roll with MRP & details"},{id:"roll-75x50",name:'Thermal Roll 75×50 mm (3×2")',paper:"Roll",cols:1,rows:1,widthMm:75,heightMm:50,gapMm:4,marginTopMm:0,marginLeftMm:0,description:"Garment / Box tag with full details"},{id:"roll-100x150",name:'Shipping Box Tag 100×150 mm (4×6")',paper:"Roll",cols:1,rows:1,widthMm:100,heightMm:150,gapMm:5,marginTopMm:0,marginLeftMm:0,description:"Large box shipping / warehouse tag"}];function Bt(){const{products:j}=st(),h=at(),{terms:ft}=it(),[y,E]=a.useState(""),[N,je]=a.useState("a4-30"),[c,g]=a.useState([]),[M,we]=a.useState("preview"),[C,ve]=a.useState(!0),[T,ye]=a.useState(h.shopName||""),[$,ke]=a.useState(!1),[P,Se]=a.useState(h.tagline||""),[I,Me]=a.useState(!0),[q,Ne]=a.useState(2),[O,Ce]=a.useState("md"),[Q,Te]=a.useState(!0),[K,$e]=a.useState(!1),[L,Pe]=a.useState("code128"),[z,Le]=a.useState(24),[V,ze]=a.useState(!0),[G,Be]=a.useState(!0),[_,Ae]=a.useState(!0),[W,Re]=a.useState(!0),[X,Ue]=a.useState(!1),[Y,De]=a.useState("Our Price"),[Fe,jt]=a.useState(!1),[J,He]=a.useState(!0),[Z,Ee]=a.useState(!0),[ee,Ie]=a.useState(!1),[te,qe]=a.useState(!1),[se,Oe]=a.useState(!0),[B,Qe]=a.useState(""),[k,Ke]=a.useState("dashed"),[b,Ve]=a.useState("sm"),[ae,Ge]=a.useState("left"),[A,_e]=a.useState("standard"),i=H.find(t=>t.id===N)||H[1],ie=a.useMemo(()=>{if(!y.trim())return[];const t=y.toLowerCase();return j.filter(s=>s.name.toLowerCase().includes(t)||(s.barcode??"").includes(y)||s.sku.toLowerCase().includes(t)||(s.brand??"").toLowerCase().includes(t)||s.category.toLowerCase().includes(t)).slice(0,12)},[y,j]),We=(t,s=1)=>{g(r=>{const o=r.findIndex(f=>f.p.id===t.id);return o>=0?r.map((f,tt)=>tt===o?{...f,count:f.count+s}:f):[...r,{p:t,count:s}]}),E(""),v(),he("light")},re=t=>{g(s=>s.filter(r=>r.p.id!==t)),v()},R=(t,s)=>{if(s<=0)return re(t);g(r=>r.map(o=>o.p.id===t?{...o,count:s}:o))},Xe=()=>{const t=j.filter(s=>s.active).slice(0,150);g(t.map(s=>({p:s,count:1}))),m(`Added ${t.length} products to label queue`),v()},Ye=()=>{const t=j.filter(s=>s.active&&s.stock>0).slice(0,150);g(t.map(s=>({p:s,count:Math.max(1,Math.min(100,Math.round(s.stock)))}))),m("Matched label counts to current stock quantities"),v()},p=c.reduce((t,s)=>t+s.count,0),U=i.cols*i.rows,oe=Math.ceil(p/(U||1))||1,ne=t=>{const s=t.barcode||t.sku||"000000",r=t.mrp&&t.mrp>t.price?Math.round((t.mrp-t.price)/t.mrp*100):0;t.mrp&&t.mrp>t.price&&t.mrp-t.price;const o=L==="code128"||L==="both"?xe(s,{height:z,scale:1.1,showText:V,fontSize:9}):"";return`
      <div class="label-item">
        ${C&&T?`<div class="shop-name">${T}${$&&P?` · <span class="tagline">${P}</span>`:""}</div>`:""}

        ${I?`<div class="product-name ${O} lines-${q}">
                ${Q&&t.brand?`<span class="brand">${t.brand} </span>`:""}${t.name}
              </div>`:""}

        ${K&&t.category?`<div class="meta-row category-tag">${t.category}</div>`:""}

        ${G?`<div class="price-box">
                <div class="selling-price">
                  <span class="price-label">${Y}</span>
                  <span class="price-val">${w(t.price,h.currency)}</span>
                </div>
                ${_&&t.mrp&&t.mrp>t.price?`<div class="mrp-box">
                        <span class="mrp-strike">MRP ${w(t.mrp,h.currency)}</span>
                        ${W?`<span class="discount-badge">${r}% OFF</span>`:""}
                      </div>`:""}
              </div>`:""}

        ${o?`<div class="barcode-container">${o}</div>`:""}

        <div class="meta-footer">
          ${Fe?`<span>SKU: ${t.sku}</span>`:""}
          ${J&&t.batch?`<span>B: ${t.batch}</span>`:""}
          ${Z&&t.expiry?`<span>EXP: ${t.expiry}</span>`:""}
          ${ee?`<span>PKD: ${new Date().toISOString().slice(0,7)}</span>`:""}
          ${te&&t.hsn?`<span>HSN: ${t.hsn}</span>`:""}
          ${se&&t.unit?`<span>Unit: 1 ${t.unit}</span>`:""}
        </div>

        ${B?`<div class="custom-footer">${B}</div>`:""}
        ${X?'<div class="tax-note">Incl. of all taxes</div>':""}
      </div>
    `},le=()=>{const t=c.flatMap(({p:o,count:f})=>Array.from({length:f},()=>ne(o))),s=i.paper==="Roll",r=s?`${i.widthMm}mm ${i.heightMm}mm`:i.paper;return`<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Print Barcode Labels — ${h.shopName}</title>
  <style>
    @page {
      size: ${r};
      margin: ${s?"0":`${i.marginTopMm}mm ${i.marginLeftMm}mm`};
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    body {
      margin: 0;
      padding: 0;
      background: #fff;
      color: #000;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    }
    .sheet-grid {
      display: grid;
      grid-template-columns: repeat(${i.cols}, ${i.widthMm}mm);
      grid-auto-rows: ${i.heightMm}mm;
      gap: ${i.gapMm}mm;
      justify-content: ${s?"center":"start"};
      page-break-after: always;
    }
    .label-item {
      width: ${i.widthMm}mm;
      height: ${i.heightMm}mm;
      padding: 1.5mm 2mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      text-align: ${ae};
      background: ${A==="yellow"?"#fef08a":"#ffffff"};
      border: ${k==="dashed"?"1px dashed #777":k==="solid"?"1px solid #000":"none"};
      border-radius: ${b==="none"?"0px":b==="sm"?"3px":b==="lg"?"6px":"999px"};
      page-break-inside: avoid;
    }
    .shop-name {
      font-size: 7.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #111;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.1;
      border-bottom: 0.5px solid #ddd;
      padding-bottom: 0.5mm;
    }
    .tagline {
      font-weight: normal;
      font-size: 6.5pt;
      color: #555;
    }
    .product-name {
      font-weight: 700;
      line-height: 1.15;
      color: #000;
      overflow: hidden;
      margin: 0.5mm 0;
    }
    .product-name.sm { font-size: 7.5pt; }
    .product-name.md { font-size: 8.5pt; }
    .product-name.lg { font-size: 10pt; }
    .product-name.lines-1 { white-space: nowrap; text-overflow: ellipsis; }
    .product-name.lines-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .product-name.lines-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }
    .brand { color: #333; font-weight: 800; }
    .category-tag { font-size: 6.5pt; color: #555; }
    
    .price-box {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 1mm;
      margin: 0.5mm 0;
    }
    .selling-price {
      display: flex;
      align-items: baseline;
      gap: 0.8mm;
    }
    .price-label {
      font-size: 6.5pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #333;
    }
    .price-val {
      font-size: 11pt;
      font-weight: 900;
      font-family: ui-monospace, monospace;
      color: #000;
    }
    .mrp-box {
      display: flex;
      align-items: center;
      gap: 1mm;
    }
    .mrp-strike {
      font-size: 7pt;
      text-decoration: line-through;
      color: #666;
    }
    .discount-badge {
      font-size: 6.5pt;
      font-weight: 800;
      background: #000;
      color: #fff;
      padding: 0.2mm 1mm;
      border-radius: 2px;
      line-height: 1;
    }
    .barcode-container {
      width: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 0.5mm 0;
    }
    .barcode-container svg {
      width: 100%;
      max-height: ${z}mm;
      display: block;
    }
    .meta-footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1mm;
      font-size: 6pt;
      font-family: ui-monospace, monospace;
      color: #444;
      line-height: 1;
    }
    .custom-footer {
      font-size: 6pt;
      text-align: center;
      color: #555;
      font-style: italic;
    }
    .tax-note {
      font-size: 5.5pt;
      text-align: right;
      color: #777;
    }
  </style>
</head>
<body>
  <div class="sheet-grid">
    ${t.join("")}
  </div>
</body>
</html>`},Je=()=>{if(!c.length)return m("Queue is empty. Add products first.","err");const t=le();ue(t,1),pe(),he("success"),m(`Sent ${p} barcode labels to printer`)},Ze=()=>{if(!c.length)return m("Queue is empty. Add products first.","err");const t=le(),s=new Blob([t],{type:"text/html"}),r=URL.createObjectURL(s),o=document.createElement("a");o.href=r,o.download=`barcode-labels-${N}-${Date.now()}.html`,o.click(),URL.revokeObjectURL(r),pe(),m("Label document downloaded! Open in browser to save as PDF or Print.")},x=j.filter(t=>t.active&&pt(t.unit)),et=()=>{if(!x.length)return m("Koi loose (kg/litre) item nahi hai","err");const t=s=>{const r=ht(D(s));return`<div style="border:1px dashed #999;padding:8px;text-align:center;page-break-inside:avoid">
        <div style="font-weight:700;font-size:13px">${s.name}</div>
        <div style="font-size:12px">${w(s.price,h.currency)} / ${s.unit}</div>
        ${xe(r,{height:34,scale:1.2,showText:!0,fontSize:10})}
        <div style="font-size:9px;color:#555">PLU ${D(s)} · counter par wazan hoga</div>
      </div>`};ue(`<html><head><meta charset="utf-8"><title>PLU labels</title></head><body style="font-family:system-ui,Arial">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${x.map(t).join("")}</div></body></html>`,1),m(`${x.length} PLU labels print ho rahe hain`)};return e.jsxs("div",{className:"space-y-4",children:[x.length>0&&e.jsxs(d,{children:[e.jsx(ce,{title:"Loose item PLU labels",sub:"Khule samaan (kg / litre) ke shelf label — barcode me PLU code hai; counter par scan karte hi wazan poochhega",right:e.jsxs("button",{className:"btn-primary text-xs",onClick:et,children:[e.jsx(ge,{size:14})," Print PLU labels (",x.length,")"]})}),e.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[x.slice(0,24).map(t=>e.jsxs("span",{className:"chip text-[11px]",children:[t.name," · PLU ",D(t)," · ",w(t.price,h.currency),"/",t.unit]},t.id)),x.length>24&&e.jsxs("span",{className:"text-[11px] text-ink3",children:["+",x.length-24," more"]})]})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsx(ce,{title:"Barcode & Sticker Sheet Studio",sub:"Design and print custom barcode sheets, price stickers, and shelf talkers for A4 sheets or Thermal Rolls",right:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{onClick:Ze,disabled:!c.length,className:"btn-soft text-xs",title:"Download printable HTML / PDF file",children:[e.jsx(rt,{size:15})," Download PDF/HTML"]}),e.jsxs("button",{onClick:Je,disabled:!c.length,className:"btn-primary text-xs",title:"Send directly to printer",children:[e.jsx(ge,{size:15})," Print ",p?`(${p} Labels)`:""]})]})}),e.jsxs("div",{className:"grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",children:[e.jsx("div",{className:"sm:col-span-2",children:e.jsx(ot,{value:y,onChange:E,placeholder:"Search products to add to label sheet (Name, barcode, SKU)…"})}),e.jsx(l,{label:"Label Sheet Template",children:e.jsx(u,{value:N,onChange:t=>{je(t.target.value),v()},children:H.map(t=>e.jsxs("option",{value:t.id,children:[t.name," (",t.widthMm,"×",t.heightMm,"mm)"]},t.id))})}),e.jsx(l,{label:"Label Theme",children:e.jsxs(u,{value:A,onChange:t=>_e(t.target.value),children:[e.jsx("option",{value:"standard",children:"Standard Clean (White)"}),e.jsx("option",{value:"yellow",children:"Yellow Promo Tag"}),e.jsx("option",{value:"minimal",children:"Minimal No-Border"}),e.jsx("option",{value:"modern",children:"Modern Rounded"})]})})]}),ie.length>0&&e.jsx("div",{className:"rounded-2xl border border-line bg-surface2/90 p-2 space-y-1 shadow-lg max-h-48 overflow-y-auto",children:ie.map(t=>e.jsxs("button",{className:"flex w-full items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface px-3 py-2 text-left text-xs hover:border-brand/60 hover:bg-surface2 transition",onClick:()=>We(t),children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-[10px] text-ink3 font-mono",children:[t.barcode||t.sku," · ",t.category," · Stock: ",t.stock]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-mono font-bold text-brand",children:w(t.price,h.currency)}),e.jsx("span",{className:"grid h-6 w-6 place-items-center rounded-lg bg-brand/15 text-brand",children:e.jsx(F,{size:13})})]})]},t.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-2 border-t border-line",children:[e.jsxs("button",{onClick:Xe,className:"chip font-bold",children:[e.jsx(F,{size:12,className:"mr-1 inline text-brand"})," Add All Products (150)"]}),e.jsxs("button",{onClick:Ye,className:"chip font-bold",children:[e.jsx(nt,{size:12,className:"mr-1 inline text-ok"})," Match In-Stock Quantities"]}),e.jsx("button",{onClick:()=>{const t=j.filter(s=>s.favorite);g(t.map(s=>({p:s,count:1}))),m(`Added ${t.length} favourite items`)},className:"chip font-bold",children:"★ Favourites"}),e.jsxs("button",{onClick:()=>{g([]),v(),m("Label queue cleared")},className:"chip text-bad border-bad/30 hover:border-bad/60 ml-auto",children:[e.jsx(be,{size:12,className:"mr-1 inline"})," Clear Queue"]})]}),e.jsx(lt,{active:M,onChange:t=>we(t),tabs:[{id:"preview",label:"Live Sheet Preview",count:p},{id:"customizer",label:"100+ Customization Controls"},{id:"selection",label:"Manage Queue & Copies",count:c.length}]})]}),M==="preview"&&e.jsx("div",{className:"space-y-3",children:c.length===0?e.jsx(de,{title:"No products in label queue",sub:"Search products above or tap 'Add All Products' to generate barcode sticker sheets.",icon:e.jsx(me,{size:28,className:"text-ink3"})}):e.jsxs(d,{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-extrabold text-ink",children:[i.name," · ",p," Labels (",oe," Page",oe>1?"s":"",")"]}),e.jsxs("p",{className:"text-xs text-ink3",children:["Sticker dimensions: ",i.widthMm,"mm × ",i.heightMm,"mm · Format: ",i.paper]})]}),e.jsx(ct,{tone:"ok",children:"Print Ready (100% Vector Barcodes)"})]}),e.jsx("div",{className:"overflow-x-auto p-4 rounded-2xl bg-surface2/60 flex justify-center border border-line",children:e.jsxs("div",{className:"bg-white text-black p-4 shadow-2xl rounded-sm transition-all",style:{width:i.paper==="A4"?"210mm":`${i.widthMm*i.cols+20}mm`,minHeight:i.paper==="A4"?"297mm":`${i.heightMm*i.rows+20}mm`,transformOrigin:"top center"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${i.cols}, ${i.widthMm}mm)`,gridAutoRows:`${i.heightMm}mm`,gap:`${i.gapMm}mm`,justifyContent:"center"},children:c.flatMap(({p:t,count:s})=>Array.from({length:s},()=>t)).slice(0,i.cols*i.rows).map((t,s)=>e.jsx("div",{dangerouslySetInnerHTML:{__html:ne(t)},style:{width:`${i.widthMm}mm`,height:`${i.heightMm}mm`,border:k==="dashed"?"1px dashed #777":k==="solid"?"1px solid #000":"none",borderRadius:b==="none"?"0px":b==="sm"?"3px":b==="lg"?"6px":"999px",background:A==="yellow"?"#fef08a":"#ffffff",padding:"1.5mm 2mm",display:"flex",flexDirection:"column",justifyContent:"space-between",overflow:"hidden",fontSize:"8pt",lineHeight:"1.15"}},s))}),p>U&&e.jsxs("div",{className:"mt-4 pt-2 border-t border-dashed border-gray-300 text-center text-xs text-gray-500",children:["+ ",p-U," more labels on next pages (All will print in PDF)."]})]})})]})}),M==="customizer"&&e.jsxs("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:[e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(dt,{size:14,className:"text-brand"})," 1. Shop & Brand Header"]}),e.jsx(n,{checked:C,onChange:ve,label:"Print Shop Name"}),C&&e.jsx(l,{label:"Shop Name Title",children:e.jsx(S,{value:T,onChange:t=>ye(t.target.value)})}),e.jsx(n,{checked:$,onChange:ke,label:"Print Tagline / City"}),$&&e.jsx(l,{label:"Tagline Text",children:e.jsx(S,{value:P,onChange:t=>Se(t.target.value)})})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(me,{size:14,className:"text-ok"})," 2. Product Name & Typography"]}),e.jsx(n,{checked:I,onChange:Me,label:"Print Product Name"}),e.jsx(l,{label:"Font Size",children:e.jsxs(u,{value:O,onChange:t=>Ce(t.target.value),children:[e.jsx("option",{value:"sm",children:"Small (7.5pt)"}),e.jsx("option",{value:"md",children:"Medium (8.5pt - Standard)"}),e.jsx("option",{value:"lg",children:"Large (10pt - Bold)"})]})}),e.jsx(l,{label:"Max Line Truncation",children:e.jsxs(u,{value:q,onChange:t=>Ne(+t.target.value),children:[e.jsx("option",{value:1,children:"1 Line (Single line cut)"}),e.jsx("option",{value:2,children:"2 Lines (Standard)"}),e.jsx("option",{value:3,children:"3 Lines (Full details)"})]})}),e.jsx(n,{checked:Q,onChange:Te,label:"Include Brand Prefix"}),e.jsx(n,{checked:K,onChange:$e,label:"Include Category Tag"})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(gt,{size:14,className:"text-warn"})," 3. Barcode & QR Code"]}),e.jsx(l,{label:"Symbology Type",children:e.jsxs(u,{value:L,onChange:t=>Pe(t.target.value),children:[e.jsx("option",{value:"code128",children:"Code 128 (Standard Barcode)"}),e.jsx("option",{value:"both",children:"Barcode + Numeric Value"})]})}),e.jsx(l,{label:"Barcode Bar Height (mm)",children:e.jsx(S,{inputMode:"numeric",value:z,onChange:t=>Le(Math.max(12,Math.min(50,+t.target.value||24)))})}),e.jsx(n,{checked:V,onChange:ze,label:"Show Numbers Below Barcode"})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(bt,{size:14,className:"text-brand"})," 4. Pricing & Discount Tags"]}),e.jsx(n,{checked:G,onChange:Be,label:"Show Selling Price (Big Font)"}),e.jsx(l,{label:"Price Label Title",children:e.jsx(S,{value:Y,onChange:t=>De(t.target.value),placeholder:"Our Price / Offer"})}),e.jsx(n,{checked:_,onChange:Ae,label:"Show Struck-Through MRP"}),e.jsx(n,{checked:W,onChange:Re,label:"Show Discount % Badge (e.g. 20% OFF)"}),e.jsx(n,{checked:X,onChange:Ue,label:"Print 'Incl. of all taxes'"})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(mt,{size:14,className:"text-ok"})," 5. Batch, Expiry & Compliance"]}),e.jsx(n,{checked:J,onChange:He,label:"Print Batch No (B: 104)"}),e.jsx(n,{checked:Z,onChange:Ee,label:"Print Expiry Date (EXP: 2027)"}),e.jsx(n,{checked:ee,onChange:Ie,label:"Print PKD Month/Year"}),e.jsx(n,{checked:te,onChange:qe,label:"Print HSN Code"}),e.jsx(n,{checked:se,onChange:Oe,label:"Print Unit Quantity (1 pc/kg)"}),e.jsx(l,{label:"Custom Footer Tagline",children:e.jsx(S,{value:B,onChange:t=>Qe(t.target.value),placeholder:"Scan & Pay / Store in dry place"})})]}),e.jsxs(d,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(xt,{size:14,className:"text-warn"})," 6. Border & Layout Style"]}),e.jsx(l,{label:"Sticker Cut Border",children:e.jsxs(u,{value:k,onChange:t=>Ke(t.target.value),children:[e.jsx("option",{value:"dashed",children:"Dashed (Guide for scissors / paper cutter)"}),e.jsx("option",{value:"solid",children:"Solid Black Border"}),e.jsx("option",{value:"none",children:"None (For pre-cut die-cut sticker sheets)"})]})}),e.jsx(l,{label:"Sticker Corner Radius",children:e.jsxs(u,{value:b,onChange:t=>Ve(t.target.value),children:[e.jsx("option",{value:"sm",children:"Slightly Rounded (3px)"}),e.jsx("option",{value:"lg",children:"Rounded (6px)"}),e.jsx("option",{value:"none",children:"Square (0px)"}),e.jsx("option",{value:"pill",children:"Pill Shape"})]})}),e.jsx(l,{label:"Text Alignment",children:e.jsxs(u,{value:ae,onChange:t=>Ge(t.target.value),children:[e.jsx("option",{value:"left",children:"Left Aligned (Modern)"}),e.jsx("option",{value:"center",children:"Center Aligned (Traditional Tag)"})]})})]})]}),M==="selection"&&e.jsxs(d,{pad:!1,children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-line p-3",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-bold text-ink",children:["Selected Product Queue (",c.length," Items)"]}),e.jsx("p",{className:"text-xs text-ink3",children:"Set exact number of stickers to print for each product"})]}),e.jsxs("span",{className:"font-mono text-sm font-bold text-brand",children:["Total: ",p," Stickers"]})]}),c.length===0?e.jsx("div",{className:"p-6",children:e.jsx(de,{title:"Queue is empty",sub:"Search products to add them to your sticker queue."})}):e.jsx("div",{className:"divide-y divide-line max-h-[60dvh] overflow-y-auto",children:c.map(({p:t,count:s})=>e.jsxs("div",{className:"flex items-center justify-between gap-3 p-3 hover:bg-surface2/50 transition",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-sm text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-xs text-ink3 font-mono",children:[t.barcode||t.sku," · ",w(t.price,h.currency)," · Stock: ",t.stock]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{onClick:()=>R(t.id,s-1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(ut,{size:13})}),e.jsx("input",{value:s,onChange:r=>R(t.id,parseInt(r.target.value)||0),inputMode:"numeric",className:"h-8 w-14 rounded-xl border border-line bg-surface text-center font-mono text-xs font-bold text-ink outline-none focus:border-brand"}),e.jsx("button",{onClick:()=>R(t.id,s+1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(F,{size:13})}),e.jsx("button",{onClick:()=>re(t.id),className:"rounded-xl p-2 text-ink3 hover:text-bad hover:bg-bad/10 transition",title:"Remove from queue",children:e.jsx(be,{size:16})})]})]},t.id))})]})]})}export{Bt as default};
