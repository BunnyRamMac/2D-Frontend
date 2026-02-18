import{y as V,l as C,d as S,e as z,a as _,s as Y,f as L,c as Z,b as tt,g as rt}from"../chunks/BgVjOYzB.js";import{i as U,s as et}from"../chunks/CZNcFL2L.js";import{o as at}from"../chunks/ebBGfF-1.js";import{aB as st,E as ot,aL as nt,aM as it,o as ct,u as dt,aN as ft,aO as lt,v as ut,aP as b,aQ as W,j as x,p as X,b as H,r as E,c as F,g as w,e as P,t as vt}from"../chunks/B6Lsbrvy.js";import{s as k}from"../chunks/CacL310C.js";import{a as mt}from"../chunks/pzg4RELE.js";import{s as q}from"../chunks/DFNcrw_g.js";import{e as pt}from"../chunks/CC19m_ay.js";import{c as gt}from"../chunks/Dt7RLEP4.js";import{t as D}from"../chunks/BeZM_ShA.js";import{I as A}from"../chunks/BND1By2p.js";import{C as $t}from"../chunks/D67yExJO.js";const ht=()=>performance.now(),h={tick:r=>requestAnimationFrame(r),now:()=>ht(),tasks:new Set};function J(){const r=h.now();h.tasks.forEach(t=>{t.c(r)||(h.tasks.delete(t),t.f())}),h.tasks.size!==0&&h.tick(J)}function _t(r){let t;return h.tasks.size===0&&h.tick(J),{promise:new Promise(e=>{h.tasks.add(t={c:r,f:e})}),abort(){h.tasks.delete(t)}}}function T(r,t){W(()=>{r.dispatchEvent(new CustomEvent(t))})}function yt(r){if(r==="float")return"cssFloat";if(r==="offset")return"cssOffset";if(r.startsWith("--"))return r;const t=r.split("-");return t.length===1?t[0]:t[0]+t.slice(1).map(e=>e[0].toUpperCase()+e.slice(1)).join("")}function G(r){const t={},e=r.split(";");for(const s of e){const[n,c]=s.split(":");if(!n||c===void 0)break;const a=yt(n.trim());t[a]=c.trim()}return t}const bt=r=>r;function wt(r,t,e,s){var v;var n=(r&ft)!==0,c="both",a,f=t.inert,p=t.style.overflow,d,i;function l(){return W(()=>a??(a=e()(t,(s==null?void 0:s())??{},{direction:c})))}var g={is_global:n,in(){t.inert=f,d=I(t,l(),i,1,()=>{T(t,"introend"),d==null||d.abort(),d=a=void 0,t.style.overflow=p})},out($){t.inert=!0,i=I(t,l(),d,0,()=>{T(t,"outroend"),$==null||$()})},stop:()=>{d==null||d.abort(),i==null||i.abort()}},m=st;if(((v=m.nodes).t??(v.t=[])).push(g),V){var u=n;if(!u){for(var o=m.parent;o&&o.f&ot;)for(;(o=o.parent)&&!(o.f&nt););u=!o||(o.f&it)!==0}u&&ct(()=>{dt(()=>g.in())})}}function I(r,t,e,s,n){var c=s===1;if(lt(t)){var a,f=!1;return ut(()=>{if(!f){var v=t({direction:c?"in":"out"});a=I(r,v,e,s,n)}}),{abort:()=>{f=!0,a==null||a.abort()},deactivate:()=>a.deactivate(),reset:()=>a.reset(),t:()=>a.t()}}if(e==null||e.deactivate(),!(t!=null&&t.duration)&&!(t!=null&&t.delay))return T(r,c?"introstart":"outrostart"),n(),{abort:b,deactivate:b,reset:b,t:()=>s};const{delay:p=0,css:d,tick:i,easing:l=bt}=t;var g=[];if(c&&e===void 0&&(i&&i(0,1),d)){var m=G(d(0,1));g.push(m,m)}var u=()=>1-s,o=r.animate(g,{duration:p,fill:"forwards"});return o.onfinish=()=>{o.cancel(),T(r,c?"introstart":"outrostart");var v=(e==null?void 0:e.t())??1-s;e==null||e.abort();var $=s-v,y=t.duration*Math.abs($),O=[];if(y>0){var K=!1;if(d)for(var R=Math.ceil(y/16.666666666666668),M=0;M<=R;M+=1){var B=v+$*l(M/R),j=G(d(B,1-B));O.push(j),K||(K=j.overflow==="hidden")}K&&(r.style.overflow="hidden"),u=()=>{var N=o.currentTime;return v+$*l(N/y)},i&&_t(()=>{if(o.playState!=="running")return!1;var N=u();return i(N,1-N),!0})}o=r.animate(O,{duration:y,fill:"forwards"}),o.onfinish=()=>{u=()=>s,i==null||i(s,1-s),n()}},{abort:()=>{o&&(o.cancel(),o.effect=null,o.onfinish=b)},deactivate:()=>{n=b},reset:()=>{s===0&&(i==null||i(1,0))},t:()=>u()}}function xt(r){const t=r-1;return t*t*t+1}function Q(r){const t=typeof r=="string"&&r.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return t?[parseFloat(t[1]),t[2]||"px"]:[r,"px"]}function kt(r,{delay:t=0,duration:e=400,easing:s=xt,x:n=0,y:c=0,opacity:a=0}={}){const f=getComputedStyle(r),p=+f.opacity,d=f.transform==="none"?"":f.transform,i=p*(1-a),[l,g]=Q(n),[m,u]=Q(c);return{delay:t,duration:e,easing:s,css:(o,v)=>`
			transform: ${d} translate(${(1-o)*l}${g}, ${(1-o)*m}${u});
			opacity: ${p-i*v}`}}function Nt(r,t){const e=C(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const s=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m15 9-6 6"}],["path",{d:"m9 9 6 6"}]];A(r,S({name:"circle-x"},()=>e,{get iconNode(){return s},children:(n,c)=>{var a=z(),f=x(a);k(f,t,"default",{}),_(n,a)},$$slots:{default:!0}}))}function Et(r,t){const e=C(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const s=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];A(r,S({name:"info"},()=>e,{get iconNode(){return s},children:(n,c)=>{var a=z(),f=x(a);k(f,t,"default",{}),_(n,a)},$$slots:{default:!0}}))}function Tt(r,t){const e=C(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const s=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"}],["path",{d:"M12 9v4"}],["path",{d:"M12 17h.01"}]];A(r,S({name:"triangle-alert"},()=>e,{get iconNode(){return s},children:(n,c)=>{var a=z(),f=x(a);k(f,t,"default",{}),_(n,a)},$$slots:{default:!0}}))}function Ct(r,t){const e=C(t,["children","$$slots","$$events","$$legacy"]);/**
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
 */const s=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];A(r,S({name:"x"},()=>e,{get iconNode(){return s},children:(n,c)=>{var a=z(),f=x(a);k(f,t,"default",{}),_(n,a)},$$slots:{default:!0}}))}var St=L('<div><!> <p class="flex-1 text-sm" style="color: var(--text-primary);"> </p> <button class="p-0.5 hover:bg-black/5 rounded transition"><!></button></div>'),zt=L('<div class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm"></div>');function At(r,t){X(t,!1);const e=()=>Z(D,"$toastStore",s),[s,n]=Y(),c={success:$t,error:Nt,warning:Tt,info:Et},a={success:"bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",error:"bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",warning:"bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",info:"bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"},f={success:"text-green-600 dark:text-green-400",error:"text-red-600 dark:text-red-400",warning:"text-yellow-600 dark:text-yellow-400",info:"text-blue-600 dark:text-blue-400"};U();var p=zt();pt(p,5,e,d=>d.id,(d,i)=>{var l=St(),g=F(l);gt(g,()=>c[w(i).type],($,y)=>{y($,{size:20,get class(){return f[w(i).type]}})});var m=P(g,2),u=F(m,!0);E(m);var o=P(m,2),v=F(o);Ct(v,{size:16}),E(o),E(l),vt(()=>{et(l,1,`flex items-start gap-3 p-4 rounded-lg border shadow-lg ${a[w(i).type]??""}`),tt(u,w(i).message)}),rt("click",o,()=>D.dismiss(w(i).id)),wt(3,l,()=>kt,()=>({y:-20,duration:300})),_(d,l)}),E(p),_(r,p),H(),n()}var Mt=L("<!> <!>",1);function Qt(r,t){X(t,!1),at(()=>{q.loadSettings(),mt.checkAuth();const c=a=>{(a.ctrlKey||a.metaKey)&&a.shiftKey&&a.key==="T"&&(a.preventDefault(),q.cycleTheme())};return window.addEventListener("keydown",c),()=>{window.removeEventListener("keydown",c)}}),U();var e=Mt(),s=x(e);At(s,{});var n=P(s,2);k(n,t,"default",{}),_(r,e),H()}export{Qt as component};
