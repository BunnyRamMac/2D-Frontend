import{l as M,d as N,e as Q,a as b,g as A,f as P}from"./BgVjOYzB.js";import{i as j}from"./CZNcFL2L.js";import{j as w,p as q,t as E,g as t,b as F,c as l,e as h,n as I,r as n,s as d,x as T,m as g}from"./B6Lsbrvy.js";import{r as S}from"./C1eo-qL1.js";import{b as U,a as W,p as C}from"./BhRIkKJ8.js";import{t as G}from"./BwDknzid.js";import{t as y}from"./BeZM_ShA.js";import{B as H}from"./TpX7xb_x.js";import{S as J}from"./ChyI0nPA.js";import{s as L}from"./CacL310C.js";import{I as O}from"./BND1By2p.js";function R(m,c){const a=M(c,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.574.0 - ISC
 *
 * ISC License
 *
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2026 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2026.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 *
 * ---
 *
 * The MIT License (MIT) (for portions derived from Feather)
 *
 * Copyright (c) 2013-2026 Cole Bemis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 */const s=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];O(m,N({name:"plus"},()=>a,{get iconNode(){return s},children:(r,u)=>{var p=Q(),o=w(p);L(o,c,"default",{}),b(r,p)},$$slots:{default:!0}}))}var V=P("<!> Add",1),X=P('<div class="card p-4 mb-6"><form><div class="flex gap-2"><input type="text" placeholder="What do you need to do?" class="input flex-1" autocomplete="off"/> <!></div> <label class="flex items-center gap-2 mt-3 cursor-pointer"><input type="checkbox" class="rounded" style="accent-color: var(--accent);"/> <span class="text-sm flex items-center gap-1.5" style="color: var(--text-secondary);"><!> Use AI to schedule optimally</span></label></form></div>');function ce(m,c){q(c,!1);let a=g(""),s=g(!1),r=g(!0);async function u(){if(!t(a).trim())return;d(s,!0);const e=await G.create({title:t(a).trim(),use_ai_scheduling:t(r)});d(s,!1),e.success?(d(a,""),y.success("Task created!"),t(r)&&e.task.ai_scheduled&&y.info("AI scheduled this task optimally",3e3)):y.error(e.error||"Failed to create task")}function p(e){e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),u())}j();var o=X(),f=l(o),v=l(f),i=l(v);S(i);var z=h(i,2);{let e=T(()=>!t(a).trim());H(z,{type:"submit",variant:"primary",get loading(){return t(s)},get disabled(){return t(e)},children:(B,Y)=>{var x=V(),K=w(x);R(K,{size:20}),I(),b(B,x)},$$slots:{default:!0}})}n(v);var $=h(v,2),_=l($);S(_);var k=h(_,2),D=l(k);J(D,{size:14}),I(),n(k),n($),n(f),n(o),E(()=>i.disabled=t(s)),U(i,()=>t(a),e=>d(a,e)),A("keydown",i,p),W(_,()=>t(r),e=>d(r,e)),A("submit",f,C(u)),b(m,o),F()}export{R as P,ce as Q};
