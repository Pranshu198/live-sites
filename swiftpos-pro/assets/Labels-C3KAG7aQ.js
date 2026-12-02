import{c as je,b as nt,f as it,u as rt,m as e,C as p,S as de,t as d,x as y,aH as lt,ao as ct,Q as m,a3 as b,N as k,aA as dt,F as u,T as mt,E as me,an as he,B as ht,ap as pt,aM as l,K as N,aR as ut,O as pe,ar as ue}from"./index-YKT9wgGX.js";import{r as o}from"./react-C1Texq47.js";import{G as xt,d as xe}from"./productFormFields-BUGXHcQE.js";import{e as ge,p as be}from"./receipt-CYVEndEx.js";import{b as H,d as gt}from"./kirana-DrGXvb5A.js";import{b as bt}from"./weight-C_sElDz-.js";import{P as fe}from"./printer-Dc1EJXkI.js";import{P as I}from"./plus-BlACjdyP.js";import{T as we}from"./trash-2-CakXe6lS.js";import{M as ft}from"./minus-Dh_HSpR3.js";import"./data-Cbd1dyuB.js";import"./media-ITMC7Ahv.js";import"./upi-DJ40XpRW.js";/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=je("Barcode",[["path",{d:"M3 5v14",key:"1nt18q"}],["path",{d:"M8 5v14",key:"1ybrkv"}],["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"M17 5v14",key:"ycjyhj"}],["path",{d:"M21 5v14",key:"nzette"}]]);/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=je("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]),E=[{id:"a4-24",name:"A4 24-Up (3×8 Stickers)",paper:"A4",cols:3,rows:8,widthMm:64,heightMm:33.8,gapMm:2.5,marginTopMm:12,marginLeftMm:7,description:"Standard Avery 24-label sticker sheet"},{id:"a4-30",name:"A4 30-Up (3×10 Tags)",paper:"A4",cols:3,rows:10,widthMm:68,heightMm:28,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Most popular retail price tag sheets"},{id:"a4-40",name:"A4 40-Up (4×10 Barcodes)",paper:"A4",cols:4,rows:10,widthMm:48,heightMm:27,gapMm:2,marginTopMm:10,marginLeftMm:6,description:"Compact barcode stickers for small items"},{id:"a4-65",name:"A4 65-Up (5×13 Mini)",paper:"A4",cols:5,rows:13,widthMm:38,heightMm:21,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Mini barcode tags (pharmacy, cosmetics, stationary)"},{id:"a4-84",name:"A4 84-Up (6×14 Micro)",paper:"A4",cols:6,rows:14,widthMm:32,heightMm:18,gapMm:1.5,marginTopMm:6,marginLeftMm:4,description:"Micro jewelry / cosmetic price labels"},{id:"a4-12",name:"A4 12-Up (2×6 Shelf Talkers)",paper:"A4",cols:2,rows:6,widthMm:98,heightMm:46,gapMm:3,marginTopMm:10,marginLeftMm:7,description:"Large shelf talkers with big price & promo"},{id:"roll-50x25",name:'Thermal Roll 50×25 mm (2×1")',paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:25,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Standard 2-inch thermal roll sticker"},{id:"roll-38x25",name:'Thermal Roll 38×25 mm (1.5×1")',paper:"Roll",cols:1,rows:1,widthMm:38,heightMm:25,gapMm:2,marginTopMm:0,marginLeftMm:0,description:"Small pocket thermal barcode roll"},{id:"roll-50x30",name:"Thermal Roll 50×30 mm",paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:30,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Medium thermal roll with MRP & details"},{id:"roll-75x50",name:'Thermal Roll 75×50 mm (3×2")',paper:"Roll",cols:1,rows:1,widthMm:75,heightMm:50,gapMm:4,marginTopMm:0,marginLeftMm:0,description:"Garment / Box tag with full details"},{id:"roll-100x150",name:'Shipping Box Tag 100×150 mm (4×6")',paper:"Roll",cols:1,rows:1,widthMm:100,heightMm:150,gapMm:5,marginTopMm:0,marginLeftMm:0,description:"Large box shipping / warehouse tag"}];function At(){const{products:v}=nt(),c=it(),s=rt(),[S,q]=o.useState(""),[T,ve]=o.useState("a4-30"),[h,f]=o.useState([]),[C,ye]=o.useState("preview"),[P,ke]=o.useState(!0),[$,Se]=o.useState(c.shopName||""),[L,Me]=o.useState(!1),[z,Ne]=o.useState(c.tagline||""),[O,Ce]=o.useState(!0),[Q,Te]=o.useState(2),[K,Pe]=o.useState("md"),[V,$e]=o.useState(!0),[G,Le]=o.useState(!1),[B,ze]=o.useState("code128"),[A,Be]=o.useState(24),[_,Ae]=o.useState(!0),[W,Re]=o.useState(!0),[X,Ue]=o.useState(!0),[Y,De]=o.useState(!0),[J,Fe]=o.useState(!1),[Z,He]=o.useState("Our Price"),[Ie]=o.useState(!1),[ee,Ee]=o.useState(!0),[te,qe]=o.useState(!0),[se,Oe]=o.useState(!1),[ae,Qe]=o.useState(!1),[oe,Ke]=o.useState(!0),[R,Ve]=o.useState(""),[M,Ge]=o.useState("dashed"),[w,_e]=o.useState("sm"),[ne,We]=o.useState("left"),[U,Xe]=o.useState("standard"),n=E.find(t=>t.id===T)||E[1],ie=o.useMemo(()=>{if(!S.trim())return[];const t=S.toLowerCase();return v.filter(a=>a.name.toLowerCase().includes(t)||(a.barcode??"").includes(S)||a.sku.toLowerCase().includes(t)||(a.brand??"").toLowerCase().includes(t)||a.category.toLowerCase().includes(t)).slice(0,12)},[S,v]),Ye=(t,a=1)=>{f(i=>{const r=i.findIndex(j=>j.p.id===t.id);return r>=0?i.map((j,ot)=>ot===r?{...j,count:j.count+a}:j):[...i,{p:t,count:a}]}),q(""),k(),pe("light")},re=t=>{f(a=>a.filter(i=>i.p.id!==t)),k()},D=(t,a)=>{if(a<=0)return re(t);f(i=>i.map(r=>r.p.id===t?{...r,count:a}:r))},Je=()=>{const t=v.filter(a=>a.active).slice(0,150);f(t.map(a=>({p:a,count:1}))),u(d("Added {count} products to label queue",{count:t.length})),k()},Ze=()=>{const t=v.filter(a=>a.active&&a.stock>0).slice(0,150);f(t.map(a=>({p:a,count:Math.max(1,Math.min(100,Math.round(a.stock)))}))),u(s("Matched label counts to current stock quantities")),k()},x=h.reduce((t,a)=>t+a.count,0),F=n.cols*n.rows,et=Math.ceil(x/(F||1))||1,le=t=>{const a=t.barcode||t.sku||"000000",i=t.mrp&&t.mrp>t.price?Math.round((t.mrp-t.price)/t.mrp*100):0,r=B==="code128"||B==="both"?ge(a,{height:A,scale:1.1,showText:_,fontSize:9}):"";return`
      <div class="label-item">
        ${P&&$?`<div class="shop-name">${$}${L&&z?` · <span class="tagline">${z}</span>`:""}</div>`:""}

        ${O?`<div class="product-name ${K} lines-${Q}">
                ${V&&xe(t,c.systemId,c.shopName)?`<span class="brand">${xe(t,c.systemId,c.shopName)} </span>`:""}${t.name}
              </div>`:""}

        ${G&&t.category?`<div class="meta-row category-tag">${t.category}</div>`:""}

        ${W?`<div class="price-box">
                <div class="selling-price">
                  <span class="price-label">${Z}</span>
                  <span class="price-val">${y(t.price,c.currency)}</span>
                </div>
                ${X&&t.mrp&&t.mrp>t.price?`<div class="mrp-box">
                        <span class="mrp-strike">MRP ${y(t.mrp,c.currency)}</span>
                        ${Y?`<span class="discount-badge">${i}% OFF</span>`:""}
                      </div>`:""}
              </div>`:""}

        ${r?`<div class="barcode-container">${r}</div>`:""}

        <div class="meta-footer">
          ${Ie?`<span>SKU: ${t.sku}</span>`:""}
          ${ee&&t.batch?`<span>B: ${t.batch}</span>`:""}
          ${te&&t.expiry?`<span>EXP: ${t.expiry}</span>`:""}
          ${se?`<span>PKD: ${new Date().toISOString().slice(0,7)}</span>`:""}
          ${ae&&t.hsn?`<span>HSN: ${t.hsn}</span>`:""}
          ${oe&&t.unit?`<span>Unit: 1 ${t.unit}</span>`:""}
        </div>

        ${R?`<div class="custom-footer">${R}</div>`:""}
        ${J?'<div class="tax-note">Incl. of all taxes</div>':""}
      </div>
    `},ce=()=>{const t=h.flatMap(({p:r,count:j})=>Array.from({length:j},()=>le(r))),a=n.paper==="Roll",i=a?`${n.widthMm}mm ${n.heightMm}mm`:n.paper;return`<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Print Barcode Labels — ${c.shopName}</title>
  <style>
    @page {
      size: ${i};
      margin: ${a?"0":`${n.marginTopMm}mm ${n.marginLeftMm}mm`};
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
      grid-template-columns: repeat(${n.cols}, ${n.widthMm}mm);
      grid-auto-rows: ${n.heightMm}mm;
      gap: ${n.gapMm}mm;
      justify-content: ${a?"center":"start"};
      page-break-after: always;
    }
    .label-item {
      width: ${n.widthMm}mm;
      height: ${n.heightMm}mm;
      padding: 1.5mm 2mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      text-align: ${ne};
      background: ${U==="yellow"?"#fef08a":"#ffffff"};
      border: ${M==="dashed"?"1px dashed #777":M==="solid"?"1px solid #000":"none"};
      border-radius: ${w==="none"?"0px":w==="sm"?"3px":w==="lg"?"6px":"999px"};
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
      max-height: ${A}mm;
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
</html>`},tt=()=>{if(!h.length)return u(s("Queue is empty. Add products first."),"err");const t=ce();be(t,1),ue(),pe("success"),u(d("Sent {count} barcode labels to printer",{count:x}))},st=()=>{if(!h.length)return u(s("Queue is empty. Add products first."),"err");const t=ce(),a=new Blob([t],{type:"text/html"}),i=URL.createObjectURL(a),r=document.createElement("a");r.href=i,r.download=`barcode-labels-${T}-${Date.now()}.html`,r.click(),URL.revokeObjectURL(i),ue(),u(s("Label document downloaded! Open in browser to save as PDF or Print."))},g=v.filter(t=>t.active&&bt(t.unit)),at=()=>{if(!g.length)return u("Koi loose (kg/litre) item nahi hai","err");const t=a=>{const i=gt(H(a));return`<div style="border:1px dashed #999;padding:8px;text-align:center;page-break-inside:avoid">
        <div style="font-weight:700;font-size:13px">${a.name}</div>
        <div style="font-size:12px">${y(a.price,c.currency)} / ${a.unit}</div>
        ${ge(i,{height:34,scale:1.2,showText:!0,fontSize:10})}
        <div style="font-size:9px;color:#555">PLU ${H(a)} · counter par wazan hoga</div>
      </div>`};be(`<html><head><meta charset="utf-8"><title>PLU labels</title></head><body style="font-family:system-ui,Arial">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${g.map(t).join("")}</div></body></html>`,1),u(`${g.length} PLU labels print ho rahe hain`)};return e.jsxs("div",{className:"space-y-4",children:[g.length>0&&e.jsxs(p,{children:[e.jsx(de,{title:s("Loose item PLU labels"),sub:"Khule samaan (kg / litre) ke shelf label — barcode me PLU code hai; counter par scan karte hi wazan poochhega",right:e.jsxs("button",{className:"btn-primary text-xs",onClick:at,children:[e.jsx(fe,{size:14})," ",d("Print PLU labels ({count})",{count:g.length})]})}),e.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[g.slice(0,24).map(t=>e.jsxs("span",{className:"chip text-[11px]",children:[t.name," · PLU ",H(t)," · ",y(t.price,c.currency),"/",t.unit]},t.id)),g.length>24&&e.jsx("span",{className:"text-[11px] text-ink3",children:d("+{count} more",{count:g.length-24})})]})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsx(de,{title:s("Barcode & Sticker Sheet Studio"),sub:s("Design and print custom barcode sheets, price stickers, and shelf talkers for A4 sheets or Thermal Rolls"),right:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{onClick:st,disabled:!h.length,className:"btn-soft text-xs",title:s("Download printable HTML / PDF file"),children:[e.jsx(lt,{size:15})," ",s("Download PDF/HTML")]}),e.jsxs("button",{onClick:tt,disabled:!h.length,className:"btn-primary text-xs",title:s("Send directly to printer"),children:[e.jsx(fe,{size:15})," ",x?d("Print ({count} Labels)",{count:x}):s("Print")]})]})}),e.jsxs("div",{className:"grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",children:[e.jsx("div",{className:"sm:col-span-2",children:e.jsx(ct,{value:S,onChange:q,placeholder:s("Search products to add to label sheet (Name, barcode, SKU)…")})}),e.jsx(m,{label:s("Label Sheet Template"),children:e.jsx(b,{value:T,onChange:t=>{ve(t.target.value),k()},children:E.map(t=>e.jsxs("option",{value:t.id,children:[t.name," (",t.widthMm,"×",t.heightMm,"mm)"]},t.id))})}),e.jsx(m,{label:s("Label Theme"),children:e.jsxs(b,{value:U,onChange:t=>Xe(t.target.value),children:[e.jsx("option",{value:"standard",children:s("Standard Clean (White)")}),e.jsx("option",{value:"yellow",children:s("Yellow Promo Tag")}),e.jsx("option",{value:"minimal",children:s("Minimal No-Border")}),e.jsx("option",{value:"modern",children:s("Modern Rounded")})]})})]}),ie.length>0&&e.jsx("div",{className:"rounded-2xl border border-line bg-surface2/90 p-2 space-y-1 shadow-lg max-h-48 overflow-y-auto",children:ie.map(t=>e.jsxs("button",{className:"flex w-full items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface px-3 py-2 text-left text-xs hover:border-brand/60 hover:bg-surface2 transition",onClick:()=>Ye(t),children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-[10px] text-ink3 font-mono",children:[t.barcode||t.sku," · ",t.category," · ",d("Stock: {count}",{count:t.stock})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-mono font-bold text-brand",children:y(t.price,c.currency)}),e.jsx("span",{className:"grid h-6 w-6 place-items-center rounded-lg bg-brand/15 text-brand",children:e.jsx(I,{size:13})})]})]},t.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-2 border-t border-line",children:[e.jsxs("button",{onClick:Je,className:"chip font-bold",children:[e.jsx(I,{size:12,className:"mr-1 inline text-brand"})," ",s("Add All Products (150)")]}),e.jsxs("button",{onClick:Ze,className:"chip font-bold",children:[e.jsx(dt,{size:12,className:"mr-1 inline text-ok"})," ",s("Match In-Stock Quantities")]}),e.jsxs("button",{onClick:()=>{const t=v.filter(a=>a.favorite);f(t.map(a=>({p:a,count:1}))),u(d("Added {count} favourite items",{count:t.length}))},className:"chip font-bold",children:["★ ",s("Favourites")]}),e.jsxs("button",{onClick:()=>{f([]),k(),u(s("Label queue cleared"))},className:"chip text-bad border-bad/30 hover:border-bad/60 ml-auto",children:[e.jsx(we,{size:12,className:"mr-1 inline"})," ",s("Clear Queue")]})]}),e.jsx(mt,{active:C,onChange:t=>ye(t),tabs:[{id:"preview",label:s("Live Sheet Preview"),count:x},{id:"customizer",label:s("100+ Customization Controls")},{id:"selection",label:s("Manage Queue & Copies"),count:h.length}]})]}),C==="preview"&&e.jsx("div",{className:"space-y-3",children:h.length===0?e.jsx(me,{title:s("No products in label queue"),sub:s("Search products above or tap 'Add All Products' to generate barcode sticker sheets."),icon:e.jsx(he,{size:28,className:"text-ink3"})}):e.jsxs(p,{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-extrabold text-ink",children:[n.name," · ",d("{count} Labels ({pages} Pages)",{count:x,pages:et})]}),e.jsx("p",{className:"text-xs text-ink3",children:d("Sticker dimensions: {w}mm × {h}mm · Format: {paper}",{w:n.widthMm,h:n.heightMm,paper:n.paper})})]}),e.jsx(ht,{tone:"ok",children:s("Print Ready (100% Vector Barcodes)")})]}),e.jsx("div",{className:"overflow-x-auto p-4 rounded-2xl bg-surface2/60 flex justify-center border border-line",children:e.jsxs("div",{className:"bg-white text-black p-4 shadow-2xl rounded-sm transition-all",style:{width:n.paper==="A4"?"210mm":`${n.widthMm*n.cols+20}mm`,minHeight:n.paper==="A4"?"297mm":`${n.heightMm*n.rows+20}mm`,transformOrigin:"top center"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${n.cols}, ${n.widthMm}mm)`,gridAutoRows:`${n.heightMm}mm`,gap:`${n.gapMm}mm`,justifyContent:"center"},children:h.flatMap(({p:t,count:a})=>Array.from({length:a},()=>t)).slice(0,n.cols*n.rows).map((t,a)=>e.jsx("div",{dangerouslySetInnerHTML:{__html:le(t)},style:{width:`${n.widthMm}mm`,height:`${n.heightMm}mm`,border:M==="dashed"?"1px dashed #777":M==="solid"?"1px solid #000":"none",borderRadius:w==="none"?"0px":w==="sm"?"3px":w==="lg"?"6px":"999px",background:U==="yellow"?"#fef08a":"#ffffff",padding:"1.5mm 2mm",display:"flex",flexDirection:"column",justifyContent:"space-between",overflow:"hidden",fontSize:"8pt",lineHeight:"1.15"}},a))}),x>F&&e.jsx("div",{className:"mt-4 pt-2 border-t border-dashed border-gray-300 text-center text-xs text-gray-500",children:d("+ {count} more labels on next pages (All will print in PDF).",{count:x-F})})]})})]})}),C==="customizer"&&e.jsxs("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:[e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(pt,{size:14,className:"text-brand"})," ",s("1. Shop & Brand Header")]}),e.jsx(l,{checked:P,onChange:ke,label:s("Print Shop Name")}),P&&e.jsx(m,{label:s("Shop Name Title"),children:e.jsx(N,{value:$,onChange:t=>Se(t.target.value)})}),e.jsx(l,{checked:L,onChange:Me,label:s("Print Tagline / City")}),L&&e.jsx(m,{label:s("Tagline Text"),children:e.jsx(N,{value:z,onChange:t=>Ne(t.target.value)})})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(he,{size:14,className:"text-ok"})," ",s("2. Product Name & Typography")]}),e.jsx(l,{checked:O,onChange:Ce,label:s("Print Product Name")}),e.jsx(m,{label:s("Font Size"),children:e.jsxs(b,{value:K,onChange:t=>Pe(t.target.value),children:[e.jsx("option",{value:"sm",children:s("Small (7.5pt)")}),e.jsx("option",{value:"md",children:s("Medium (8.5pt - Standard)")}),e.jsx("option",{value:"lg",children:s("Large (10pt - Bold)")})]})}),e.jsx(m,{label:s("Max Line Truncation"),children:e.jsxs(b,{value:Q,onChange:t=>Te(+t.target.value),children:[e.jsx("option",{value:1,children:s("1 Line (Single line cut)")}),e.jsx("option",{value:2,children:s("2 Lines (Standard)")}),e.jsx("option",{value:3,children:s("3 Lines (Full details)")})]})}),e.jsx(l,{checked:V,onChange:$e,label:s("Include Brand Prefix")}),e.jsx(l,{checked:G,onChange:Le,label:s("Include Category Tag")})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(wt,{size:14,className:"text-warn"})," ",s("3. Barcode & QR Code")]}),e.jsx(m,{label:s("Symbology Type"),children:e.jsxs(b,{value:B,onChange:t=>ze(t.target.value),children:[e.jsx("option",{value:"code128",children:s("Code 128 (Standard Barcode)")}),e.jsx("option",{value:"both",children:s("Barcode + Numeric Value")})]})}),e.jsx(m,{label:s("Barcode Bar Height (mm)"),children:e.jsx(N,{inputMode:"numeric",value:A,onChange:t=>Be(Math.max(12,Math.min(50,+t.target.value||24)))})}),e.jsx(l,{checked:_,onChange:Ae,label:s("Show Numbers Below Barcode")})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(jt,{size:14,className:"text-brand"})," ",s("4. Pricing & Discount Tags")]}),e.jsx(l,{checked:W,onChange:Re,label:s("Show Selling Price (Big Font)")}),e.jsx(m,{label:s("Price Label Title"),children:e.jsx(N,{value:Z,onChange:t=>He(t.target.value),placeholder:s("Our Price / Offer")})}),e.jsx(l,{checked:X,onChange:Ue,label:s("Show Struck-Through MRP")}),e.jsx(l,{checked:Y,onChange:De,label:s("Show Discount % Badge (e.g. 20% OFF)")}),e.jsx(l,{checked:J,onChange:Fe,label:s("Print 'Incl. of all taxes'")})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(ut,{size:14,className:"text-ok"})," ",s("5. Batch, Expiry & Compliance")]}),e.jsx(l,{checked:ee,onChange:Ee,label:s("Print Batch No (B: 104)")}),e.jsx(l,{checked:te,onChange:qe,label:s("Print Expiry Date (EXP: 2027)")}),e.jsx(l,{checked:se,onChange:Oe,label:s("Print PKD Month/Year")}),e.jsx(l,{checked:ae,onChange:Qe,label:s("Print HSN Code")}),e.jsx(l,{checked:oe,onChange:Ke,label:s("Print Unit Quantity (1 pc/kg)")}),e.jsx(m,{label:s("Custom Footer Tagline"),children:e.jsx(N,{value:R,onChange:t=>Ve(t.target.value),placeholder:s("Scan & Pay / Store in dry place")})})]}),e.jsxs(p,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(xt,{size:14,className:"text-warn"})," ",s("6. Border & Layout Style")]}),e.jsx(m,{label:s("Sticker Cut Border"),children:e.jsxs(b,{value:M,onChange:t=>Ge(t.target.value),children:[e.jsx("option",{value:"dashed",children:s("Dashed (Guide for scissors / paper cutter)")}),e.jsx("option",{value:"solid",children:s("Solid Black Border")}),e.jsx("option",{value:"none",children:s("None (For pre-cut die-cut sticker sheets)")})]})}),e.jsx(m,{label:s("Sticker Corner Radius"),children:e.jsxs(b,{value:w,onChange:t=>_e(t.target.value),children:[e.jsx("option",{value:"sm",children:s("Slightly Rounded (3px)")}),e.jsx("option",{value:"lg",children:s("Rounded (6px)")}),e.jsx("option",{value:"none",children:s("Square (0px)")}),e.jsx("option",{value:"pill",children:s("Pill Shape")})]})}),e.jsx(m,{label:s("Text Alignment"),children:e.jsxs(b,{value:ne,onChange:t=>We(t.target.value),children:[e.jsx("option",{value:"left",children:s("Left Aligned (Modern)")}),e.jsx("option",{value:"center",children:s("Center Aligned (Traditional Tag)")})]})})]})]}),C==="selection"&&e.jsxs(p,{pad:!1,children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-line p-3",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-bold text-ink",children:d("Selected Product Queue ({count} Items)",{count:h.length})}),e.jsx("p",{className:"text-xs text-ink3",children:s("Set exact number of stickers to print for each product")})]}),e.jsx("span",{className:"font-mono text-sm font-bold text-brand",children:d("Total: {count} Stickers",{count:x})})]}),h.length===0?e.jsx("div",{className:"p-6",children:e.jsx(me,{title:s("Queue is empty"),sub:s("Search products to add them to your sticker queue.")})}):e.jsx("div",{className:"divide-y divide-line max-h-[60dvh] overflow-y-auto",children:h.map(({p:t,count:a})=>e.jsxs("div",{className:"flex items-center justify-between gap-3 p-3 hover:bg-surface2/50 transition",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-sm text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-xs text-ink3 font-mono",children:[t.barcode||t.sku," · ",y(t.price,c.currency)," · ",d("Stock: {count}",{count:t.stock})]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{onClick:()=>D(t.id,a-1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(ft,{size:13})}),e.jsx("input",{value:a,onChange:i=>D(t.id,parseInt(i.target.value)||0),inputMode:"numeric",className:"h-8 w-14 rounded-xl border border-line bg-surface text-center font-mono text-xs font-bold text-ink outline-none focus:border-brand"}),e.jsx("button",{onClick:()=>D(t.id,a+1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(I,{size:13})}),e.jsx("button",{onClick:()=>re(t.id),className:"rounded-xl p-2 text-ink3 hover:text-bad hover:bg-bad/10 transition",title:s("Remove from queue"),children:e.jsx(we,{size:16})})]})]},t.id))})]})]})}export{At as default};
