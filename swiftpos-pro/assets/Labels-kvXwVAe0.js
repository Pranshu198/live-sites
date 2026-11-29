import{c as he,a as Xe,e as Ye,f as We,l as e,C as m,S as Je,at as Ze,ae as et,G as l,_ as h,D as f,v as k,al as tt,L as p,T as st,E as ne,aN as le,B as at,af as ot,ax as n,H as y,aB as rt,F as ce,ah as de}from"./index-Da8Yp9Pn.js";import{r as a}from"./react-C1Texq47.js";import{c as it,p as nt}from"./receipt-BCXfkmX8.js";import{P as lt}from"./printer-CjvYyRBu.js";import{P as D}from"./plus-aomTAZFl.js";import{T as me}from"./trash-2-BhgHPnW_.js";import{G as ct}from"./grid-3x3-BlpNdYGT.js";import{M as dt}from"./minus-DErHLBbQ.js";import"./data-Cbd1dyuB.js";import"./media-D3ryj2TJ.js";import"./upi-B1K24UGj.js";/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=he("Barcode",[["path",{d:"M3 5v14",key:"1nt18q"}],["path",{d:"M8 5v14",key:"1ybrkv"}],["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"M17 5v14",key:"ycjyhj"}],["path",{d:"M21 5v14",key:"nzette"}]]);/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=he("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]),F=[{id:"a4-24",name:"A4 24-Up (3×8 Stickers)",paper:"A4",cols:3,rows:8,widthMm:64,heightMm:33.8,gapMm:2.5,marginTopMm:12,marginLeftMm:7,description:"Standard Avery 24-label sticker sheet"},{id:"a4-30",name:"A4 30-Up (3×10 Tags)",paper:"A4",cols:3,rows:10,widthMm:68,heightMm:28,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Most popular retail price tag sheets"},{id:"a4-40",name:"A4 40-Up (4×10 Barcodes)",paper:"A4",cols:4,rows:10,widthMm:48,heightMm:27,gapMm:2,marginTopMm:10,marginLeftMm:6,description:"Compact barcode stickers for small items"},{id:"a4-65",name:"A4 65-Up (5×13 Mini)",paper:"A4",cols:5,rows:13,widthMm:38,heightMm:21,gapMm:2,marginTopMm:8,marginLeftMm:5,description:"Mini barcode tags (pharmacy, cosmetics, stationary)"},{id:"a4-84",name:"A4 84-Up (6×14 Micro)",paper:"A4",cols:6,rows:14,widthMm:32,heightMm:18,gapMm:1.5,marginTopMm:6,marginLeftMm:4,description:"Micro jewelry / cosmetic price labels"},{id:"a4-12",name:"A4 12-Up (2×6 Shelf Talkers)",paper:"A4",cols:2,rows:6,widthMm:98,heightMm:46,gapMm:3,marginTopMm:10,marginLeftMm:7,description:"Large shelf talkers with big price & promo"},{id:"roll-50x25",name:'Thermal Roll 50×25 mm (2×1")',paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:25,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Standard 2-inch thermal roll sticker"},{id:"roll-38x25",name:'Thermal Roll 38×25 mm (1.5×1")',paper:"Roll",cols:1,rows:1,widthMm:38,heightMm:25,gapMm:2,marginTopMm:0,marginLeftMm:0,description:"Small pocket thermal barcode roll"},{id:"roll-50x30",name:"Thermal Roll 50×30 mm",paper:"Roll",cols:1,rows:1,widthMm:50,heightMm:30,gapMm:3,marginTopMm:0,marginLeftMm:0,description:"Medium thermal roll with MRP & details"},{id:"roll-75x50",name:'Thermal Roll 75×50 mm (3×2")',paper:"Roll",cols:1,rows:1,widthMm:75,heightMm:50,gapMm:4,marginTopMm:0,marginLeftMm:0,description:"Garment / Box tag with full details"},{id:"roll-100x150",name:'Shipping Box Tag 100×150 mm (4×6")',paper:"Roll",cols:1,rows:1,widthMm:100,heightMm:150,gapMm:5,marginTopMm:0,marginLeftMm:0,description:"Large box shipping / warehouse tag"}];function Mt(){const{products:w}=Xe(),x=Ye();We();const[j,H]=a.useState(""),[M,pe]=a.useState("a4-30"),[c,u]=a.useState([]),[S,xe]=a.useState("preview"),[N,ue]=a.useState(!0),[C,ge]=a.useState(x.shopName||""),[T,be]=a.useState(!1),[$,fe]=a.useState(x.tagline||""),[U,we]=a.useState(!0),[E,je]=a.useState(2),[I,ve]=a.useState("md"),[q,ye]=a.useState(!0),[O,Se]=a.useState(!1),[P,ke]=a.useState("code128"),[L,Me]=a.useState(24),[Q,Ne]=a.useState(!0),[G,Ce]=a.useState(!0),[V,Te]=a.useState(!0),[K,$e]=a.useState(!0),[_,Pe]=a.useState(!1),[X,Le]=a.useState("Our Price"),[Be,pt]=a.useState(!1),[Y,ze]=a.useState(!0),[W,Ae]=a.useState(!0),[J,Re]=a.useState(!1),[Z,De]=a.useState(!1),[ee,Fe]=a.useState(!0),[B,He]=a.useState(""),[v,Ue]=a.useState("dashed"),[g,Ee]=a.useState("sm"),[te,Ie]=a.useState("left"),[z,qe]=a.useState("standard"),o=F.find(t=>t.id===M)||F[1],se=a.useMemo(()=>{if(!j.trim())return[];const t=j.toLowerCase();return w.filter(s=>s.name.toLowerCase().includes(t)||(s.barcode??"").includes(j)||s.sku.toLowerCase().includes(t)||(s.brand??"").toLowerCase().includes(t)||s.category.toLowerCase().includes(t)).slice(0,12)},[j,w]),Oe=(t,s=1)=>{u(r=>{const i=r.findIndex(b=>b.p.id===t.id);return i>=0?r.map((b,_e)=>_e===i?{...b,count:b.count+s}:b):[...r,{p:t,count:s}]}),H(""),f(),ce("light")},ae=t=>{u(s=>s.filter(r=>r.p.id!==t)),f()},A=(t,s)=>{if(s<=0)return ae(t);u(r=>r.map(i=>i.p.id===t?{...i,count:s}:i))},Qe=()=>{const t=w.filter(s=>s.active).slice(0,150);u(t.map(s=>({p:s,count:1}))),p(`Added ${t.length} products to label queue`),f()},Ge=()=>{const t=w.filter(s=>s.active&&s.stock>0).slice(0,150);u(t.map(s=>({p:s,count:Math.max(1,Math.min(100,Math.round(s.stock)))}))),p("Matched label counts to current stock quantities"),f()},d=c.reduce((t,s)=>t+s.count,0),R=o.cols*o.rows,oe=Math.ceil(d/(R||1))||1,re=t=>{const s=t.barcode||t.sku||"000000",r=t.mrp&&t.mrp>t.price?Math.round((t.mrp-t.price)/t.mrp*100):0;t.mrp&&t.mrp>t.price&&t.mrp-t.price;const i=P==="code128"||P==="both"?it(s,{height:L,scale:1.1,showText:Q,fontSize:9}):"";return`
      <div class="label-item">
        ${N&&C?`<div class="shop-name">${C}${T&&$?` · <span class="tagline">${$}</span>`:""}</div>`:""}

        ${U?`<div class="product-name ${I} lines-${E}">
                ${q&&t.brand?`<span class="brand">${t.brand} </span>`:""}${t.name}
              </div>`:""}

        ${O&&t.category?`<div class="meta-row category-tag">${t.category}</div>`:""}

        ${G?`<div class="price-box">
                <div class="selling-price">
                  <span class="price-label">${X}</span>
                  <span class="price-val">${k(t.price,x.currency)}</span>
                </div>
                ${V&&t.mrp&&t.mrp>t.price?`<div class="mrp-box">
                        <span class="mrp-strike">MRP ${k(t.mrp,x.currency)}</span>
                        ${K?`<span class="discount-badge">${r}% OFF</span>`:""}
                      </div>`:""}
              </div>`:""}

        ${i?`<div class="barcode-container">${i}</div>`:""}

        <div class="meta-footer">
          ${Be?`<span>SKU: ${t.sku}</span>`:""}
          ${Y&&t.batch?`<span>B: ${t.batch}</span>`:""}
          ${W&&t.expiry?`<span>EXP: ${t.expiry}</span>`:""}
          ${J?`<span>PKD: ${new Date().toISOString().slice(0,7)}</span>`:""}
          ${Z&&t.hsn?`<span>HSN: ${t.hsn}</span>`:""}
          ${ee&&t.unit?`<span>Unit: 1 ${t.unit}</span>`:""}
        </div>

        ${B?`<div class="custom-footer">${B}</div>`:""}
        ${_?'<div class="tax-note">Incl. of all taxes</div>':""}
      </div>
    `},ie=()=>{const t=c.flatMap(({p:i,count:b})=>Array.from({length:b},()=>re(i))),s=o.paper==="Roll",r=s?`${o.widthMm}mm ${o.heightMm}mm`:o.paper;return`<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Print Barcode Labels — ${x.shopName}</title>
  <style>
    @page {
      size: ${r};
      margin: ${s?"0":`${o.marginTopMm}mm ${o.marginLeftMm}mm`};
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
      grid-template-columns: repeat(${o.cols}, ${o.widthMm}mm);
      grid-auto-rows: ${o.heightMm}mm;
      gap: ${o.gapMm}mm;
      justify-content: ${s?"center":"start"};
      page-break-after: always;
    }
    .label-item {
      width: ${o.widthMm}mm;
      height: ${o.heightMm}mm;
      padding: 1.5mm 2mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      text-align: ${te};
      background: ${z==="yellow"?"#fef08a":"#ffffff"};
      border: ${v==="dashed"?"1px dashed #777":v==="solid"?"1px solid #000":"none"};
      border-radius: ${g==="none"?"0px":g==="sm"?"3px":g==="lg"?"6px":"999px"};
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
      max-height: ${L}mm;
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
</html>`},Ve=()=>{if(!c.length)return p("Queue is empty. Add products first.","err");const t=ie();nt(t,1),de(),ce("success"),p(`Sent ${d} barcode labels to printer`)},Ke=()=>{if(!c.length)return p("Queue is empty. Add products first.","err");const t=ie(),s=new Blob([t],{type:"text/html"}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download=`barcode-labels-${M}-${Date.now()}.html`,i.click(),URL.revokeObjectURL(r),de(),p("Label document downloaded! Open in browser to save as PDF or Print.")};return e.jsxs("div",{className:"space-y-4",children:[e.jsxs(m,{className:"space-y-3",children:[e.jsx(Je,{title:"Barcode & Sticker Sheet Studio",sub:"Design and print custom barcode sheets, price stickers, and shelf talkers for A4 sheets or Thermal Rolls",right:e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{onClick:Ke,disabled:!c.length,className:"btn-soft text-xs",title:"Download printable HTML / PDF file",children:[e.jsx(Ze,{size:15})," Download PDF/HTML"]}),e.jsxs("button",{onClick:Ve,disabled:!c.length,className:"btn-primary text-xs",title:"Send directly to printer",children:[e.jsx(lt,{size:15})," Print ",d?`(${d} Labels)`:""]})]})}),e.jsxs("div",{className:"grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4",children:[e.jsx("div",{className:"sm:col-span-2",children:e.jsx(et,{value:j,onChange:H,placeholder:"Search products to add to label sheet (Name, barcode, SKU)…"})}),e.jsx(l,{label:"Label Sheet Template",children:e.jsx(h,{value:M,onChange:t=>{pe(t.target.value),f()},children:F.map(t=>e.jsxs("option",{value:t.id,children:[t.name," (",t.widthMm,"×",t.heightMm,"mm)"]},t.id))})}),e.jsx(l,{label:"Label Theme",children:e.jsxs(h,{value:z,onChange:t=>qe(t.target.value),children:[e.jsx("option",{value:"standard",children:"Standard Clean (White)"}),e.jsx("option",{value:"yellow",children:"Yellow Promo Tag"}),e.jsx("option",{value:"minimal",children:"Minimal No-Border"}),e.jsx("option",{value:"modern",children:"Modern Rounded"})]})})]}),se.length>0&&e.jsx("div",{className:"rounded-2xl border border-line bg-surface2/90 p-2 space-y-1 shadow-lg max-h-48 overflow-y-auto",children:se.map(t=>e.jsxs("button",{className:"flex w-full items-center justify-between gap-2 rounded-xl border border-line/60 bg-surface px-3 py-2 text-left text-xs hover:border-brand/60 hover:bg-surface2 transition",onClick:()=>Oe(t),children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-[10px] text-ink3 font-mono",children:[t.barcode||t.sku," · ",t.category," · Stock: ",t.stock]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-mono font-bold text-brand",children:k(t.price,x.currency)}),e.jsx("span",{className:"grid h-6 w-6 place-items-center rounded-lg bg-brand/15 text-brand",children:e.jsx(D,{size:13})})]})]},t.id))}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-2 border-t border-line",children:[e.jsxs("button",{onClick:Qe,className:"chip font-bold",children:[e.jsx(D,{size:12,className:"mr-1 inline text-brand"})," Add All Products (150)"]}),e.jsxs("button",{onClick:Ge,className:"chip font-bold",children:[e.jsx(tt,{size:12,className:"mr-1 inline text-ok"})," Match In-Stock Quantities"]}),e.jsx("button",{onClick:()=>{const t=w.filter(s=>s.favorite);u(t.map(s=>({p:s,count:1}))),p(`Added ${t.length} favourite items`)},className:"chip font-bold",children:"★ Favourites"}),e.jsxs("button",{onClick:()=>{u([]),f(),p("Label queue cleared")},className:"chip text-bad border-bad/30 hover:border-bad/60 ml-auto",children:[e.jsx(me,{size:12,className:"mr-1 inline"})," Clear Queue"]})]}),e.jsx(st,{active:S,onChange:t=>xe(t),tabs:[{id:"preview",label:"Live Sheet Preview",count:d},{id:"customizer",label:"100+ Customization Controls"},{id:"selection",label:"Manage Queue & Copies",count:c.length}]})]}),S==="preview"&&e.jsx("div",{className:"space-y-3",children:c.length===0?e.jsx(ne,{title:"No products in label queue",sub:"Search products above or tap 'Add All Products' to generate barcode sticker sheets.",icon:e.jsx(le,{size:28,className:"text-ink3"})}):e.jsxs(m,{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2",children:[e.jsxs("div",{children:[e.jsxs("h3",{className:"text-sm font-extrabold text-ink",children:[o.name," · ",d," Labels (",oe," Page",oe>1?"s":"",")"]}),e.jsxs("p",{className:"text-xs text-ink3",children:["Sticker dimensions: ",o.widthMm,"mm × ",o.heightMm,"mm · Format: ",o.paper]})]}),e.jsx(at,{tone:"ok",children:"Print Ready (100% Vector Barcodes)"})]}),e.jsx("div",{className:"overflow-x-auto p-4 rounded-2xl bg-surface2/60 flex justify-center border border-line",children:e.jsxs("div",{className:"bg-white text-black p-4 shadow-2xl rounded-sm transition-all",style:{width:o.paper==="A4"?"210mm":`${o.widthMm*o.cols+20}mm`,minHeight:o.paper==="A4"?"297mm":`${o.heightMm*o.rows+20}mm`,transformOrigin:"top center"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${o.cols}, ${o.widthMm}mm)`,gridAutoRows:`${o.heightMm}mm`,gap:`${o.gapMm}mm`,justifyContent:"center"},children:c.flatMap(({p:t,count:s})=>Array.from({length:s},()=>t)).slice(0,o.cols*o.rows).map((t,s)=>e.jsx("div",{dangerouslySetInnerHTML:{__html:re(t)},style:{width:`${o.widthMm}mm`,height:`${o.heightMm}mm`,border:v==="dashed"?"1px dashed #777":v==="solid"?"1px solid #000":"none",borderRadius:g==="none"?"0px":g==="sm"?"3px":g==="lg"?"6px":"999px",background:z==="yellow"?"#fef08a":"#ffffff",padding:"1.5mm 2mm",display:"flex",flexDirection:"column",justifyContent:"space-between",overflow:"hidden",fontSize:"8pt",lineHeight:"1.15"}},s))}),d>R&&e.jsxs("div",{className:"mt-4 pt-2 border-t border-dashed border-gray-300 text-center text-xs text-gray-500",children:["+ ",d-R," more labels on next pages (All will print in PDF)."]})]})})]})}),S==="customizer"&&e.jsxs("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:[e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(ot,{size:14,className:"text-brand"})," 1. Shop & Brand Header"]}),e.jsx(n,{checked:N,onChange:ue,label:"Print Shop Name"}),N&&e.jsx(l,{label:"Shop Name Title",children:e.jsx(y,{value:C,onChange:t=>ge(t.target.value)})}),e.jsx(n,{checked:T,onChange:be,label:"Print Tagline / City"}),T&&e.jsx(l,{label:"Tagline Text",children:e.jsx(y,{value:$,onChange:t=>fe(t.target.value)})})]}),e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(le,{size:14,className:"text-ok"})," 2. Product Name & Typography"]}),e.jsx(n,{checked:U,onChange:we,label:"Print Product Name"}),e.jsx(l,{label:"Font Size",children:e.jsxs(h,{value:I,onChange:t=>ve(t.target.value),children:[e.jsx("option",{value:"sm",children:"Small (7.5pt)"}),e.jsx("option",{value:"md",children:"Medium (8.5pt - Standard)"}),e.jsx("option",{value:"lg",children:"Large (10pt - Bold)"})]})}),e.jsx(l,{label:"Max Line Truncation",children:e.jsxs(h,{value:E,onChange:t=>je(+t.target.value),children:[e.jsx("option",{value:1,children:"1 Line (Single line cut)"}),e.jsx("option",{value:2,children:"2 Lines (Standard)"}),e.jsx("option",{value:3,children:"3 Lines (Full details)"})]})}),e.jsx(n,{checked:q,onChange:ye,label:"Include Brand Prefix"}),e.jsx(n,{checked:O,onChange:Se,label:"Include Category Tag"})]}),e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(mt,{size:14,className:"text-warn"})," 3. Barcode & QR Code"]}),e.jsx(l,{label:"Symbology Type",children:e.jsxs(h,{value:P,onChange:t=>ke(t.target.value),children:[e.jsx("option",{value:"code128",children:"Code 128 (Standard Barcode)"}),e.jsx("option",{value:"both",children:"Barcode + Numeric Value"})]})}),e.jsx(l,{label:"Barcode Bar Height (mm)",children:e.jsx(y,{inputMode:"numeric",value:L,onChange:t=>Me(Math.max(12,Math.min(50,+t.target.value||24)))})}),e.jsx(n,{checked:Q,onChange:Ne,label:"Show Numbers Below Barcode"})]}),e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(ht,{size:14,className:"text-brand"})," 4. Pricing & Discount Tags"]}),e.jsx(n,{checked:G,onChange:Ce,label:"Show Selling Price (Big Font)"}),e.jsx(l,{label:"Price Label Title",children:e.jsx(y,{value:X,onChange:t=>Le(t.target.value),placeholder:"Our Price / Offer"})}),e.jsx(n,{checked:V,onChange:Te,label:"Show Struck-Through MRP"}),e.jsx(n,{checked:K,onChange:$e,label:"Show Discount % Badge (e.g. 20% OFF)"}),e.jsx(n,{checked:_,onChange:Pe,label:"Print 'Incl. of all taxes'"})]}),e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(rt,{size:14,className:"text-ok"})," 5. Batch, Expiry & Compliance"]}),e.jsx(n,{checked:Y,onChange:ze,label:"Print Batch No (B: 104)"}),e.jsx(n,{checked:W,onChange:Ae,label:"Print Expiry Date (EXP: 2027)"}),e.jsx(n,{checked:J,onChange:Re,label:"Print PKD Month/Year"}),e.jsx(n,{checked:Z,onChange:De,label:"Print HSN Code"}),e.jsx(n,{checked:ee,onChange:Fe,label:"Print Unit Quantity (1 pc/kg)"}),e.jsx(l,{label:"Custom Footer Tagline",children:e.jsx(y,{value:B,onChange:t=>He(t.target.value),placeholder:"Scan & Pay / Store in dry place"})})]}),e.jsxs(m,{className:"space-y-3",children:[e.jsxs("h4",{className:"text-xs font-bold text-ink uppercase tracking-wider flex items-center gap-1.5 border-b border-line pb-2",children:[e.jsx(ct,{size:14,className:"text-warn"})," 6. Border & Layout Style"]}),e.jsx(l,{label:"Sticker Cut Border",children:e.jsxs(h,{value:v,onChange:t=>Ue(t.target.value),children:[e.jsx("option",{value:"dashed",children:"Dashed (Guide for scissors / paper cutter)"}),e.jsx("option",{value:"solid",children:"Solid Black Border"}),e.jsx("option",{value:"none",children:"None (For pre-cut die-cut sticker sheets)"})]})}),e.jsx(l,{label:"Sticker Corner Radius",children:e.jsxs(h,{value:g,onChange:t=>Ee(t.target.value),children:[e.jsx("option",{value:"sm",children:"Slightly Rounded (3px)"}),e.jsx("option",{value:"lg",children:"Rounded (6px)"}),e.jsx("option",{value:"none",children:"Square (0px)"}),e.jsx("option",{value:"pill",children:"Pill Shape"})]})}),e.jsx(l,{label:"Text Alignment",children:e.jsxs(h,{value:te,onChange:t=>Ie(t.target.value),children:[e.jsx("option",{value:"left",children:"Left Aligned (Modern)"}),e.jsx("option",{value:"center",children:"Center Aligned (Traditional Tag)"})]})})]})]}),S==="selection"&&e.jsxs(m,{pad:!1,children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-line p-3",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-bold text-ink",children:["Selected Product Queue (",c.length," Items)"]}),e.jsx("p",{className:"text-xs text-ink3",children:"Set exact number of stickers to print for each product"})]}),e.jsxs("span",{className:"font-mono text-sm font-bold text-brand",children:["Total: ",d," Stickers"]})]}),c.length===0?e.jsx("div",{className:"p-6",children:e.jsx(ne,{title:"Queue is empty",sub:"Search products to add them to your sticker queue."})}):e.jsx("div",{className:"divide-y divide-line max-h-[60dvh] overflow-y-auto",children:c.map(({p:t,count:s})=>e.jsxs("div",{className:"flex items-center justify-between gap-3 p-3 hover:bg-surface2/50 transition",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("p",{className:"font-bold text-sm text-ink truncate",children:t.name}),e.jsxs("p",{className:"text-xs text-ink3 font-mono",children:[t.barcode||t.sku," · ",k(t.price,x.currency)," · Stock: ",t.stock]})]}),e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("button",{onClick:()=>A(t.id,s-1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(dt,{size:13})}),e.jsx("input",{value:s,onChange:r=>A(t.id,parseInt(r.target.value)||0),inputMode:"numeric",className:"h-8 w-14 rounded-xl border border-line bg-surface text-center font-mono text-xs font-bold text-ink outline-none focus:border-brand"}),e.jsx("button",{onClick:()=>A(t.id,s+1),className:"grid h-8 w-8 place-items-center rounded-xl border border-line text-ink hover:border-brand/40 active:scale-95",children:e.jsx(D,{size:13})}),e.jsx("button",{onClick:()=>ae(t.id),className:"rounded-xl p-2 text-ink3 hover:text-bad hover:bg-bad/10 transition",title:"Remove from queue",children:e.jsx(me,{size:16})})]})]},t.id))})]})]})}export{Mt as default};
