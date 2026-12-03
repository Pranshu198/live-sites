import{c}from"./index-yqA3_Ior.js";import{t as n}from"./main-DRBAA_fH.js";/**
 * @license lucide-react v0.436.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s=c("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);async function r(e){try{if(typeof navigator<"u"&&navigator.clipboard&&window.isSecureContext)return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.opacity="0",document.body.appendChild(t),t.select(),t.setSelectionRange(0,e.length);const o=document.execCommand("copy");return document.body.removeChild(t),!!o}catch{return!1}}async function d(e,t,o="Copy nahi ho paya — manually copy kijiye"){const a=await r(e);return n(a?t:o,a?"ok":"err"),a}export{s as C,d as a,r as c};
