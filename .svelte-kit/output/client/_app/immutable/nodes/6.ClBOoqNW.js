import{l as yt,d as gt,e as ht,a as _,s as $t,b as p,f as x,c as h}from"../chunks/BgVjOYzB.js";import{i as bt}from"../chunks/CZNcFL2L.js";import{j as kt,p as Tt,l as wt,a as jt,t as T,b as Ct,o as zt,e as r,c as a,u as o,g as i,s as St,$ as At,r as e,n as Dt,m as Gt}from"../chunks/B6Lsbrvy.js";import{i as w}from"../chunks/BDkbW3Et.js";import{e as U,i as V}from"../chunks/CC19m_ay.js";import{h as It}from"../chunks/Swk5WSIj.js";import{t as Nt,a as Et,o as Ht,u as Ot}from"../chunks/BwDknzid.js";import{a as Qt}from"../chunks/pzg4RELE.js";import{Q as Mt}from"../chunks/V3vqU1ZH.js";import{T as q}from"../chunks/Z5AzjdF-.js";import{C as Pt}from"../chunks/D67yExJO.js";import{C as Ut}from"../chunks/Du8llggy.js";import{s as Vt}from"../chunks/CacL310C.js";import{I as qt}from"../chunks/BND1By2p.js";import{T as Bt}from"../chunks/C2wBfbb3.js";function Y(j,$){const b=yt($,["children","$$slots","$$events","$$legacy"]);/**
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
 */const c=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];qt(j,gt({name:"circle-alert"},()=>b,{get iconNode(){return c},children:(n,C)=>{var l=ht(),f=kt(l);Vt(f,$,"default",{}),_(n,l)},$$slots:{default:!0}}))}var Ft=x('<section><h2 class="text-xl font-semibold mb-4 flex items-center gap-2" style="color: var(--error);"><!> </h2> <div class="space-y-3"></div></section>'),Jt=x('<div class="card p-8 text-center"><p class="text-4xl mb-3">🎯</p> <p class="font-medium mb-1" style="color: var(--text-primary);">No tasks due today</p> <p class="text-sm" style="color: var(--text-tertiary);">Enjoy your free time or plan ahead!</p></div>'),Kt=x('<div class="space-y-3"></div>'),Lt=x('<a href="/app/tasks" class="block text-center mt-4 text-sm font-medium" style="color: var(--accent);"> </a>'),Rt=x('<section><h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);"> </h2> <div class="space-y-3"></div> <!></section>'),Wt=x(`<div class="space-y-6"><div><h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);"> </h1> <p style="color: var(--text-secondary);">Here's what you have planned for today</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"><div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Active Tasks</span> <!></div> <p class="text-2xl font-bold" style="color: var(--text-primary);"> </p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Due Today</span> <!></div> <p class="text-2xl font-bold" style="color: var(--text-primary);"> </p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Overdue</span> <!></div> <p class="text-2xl font-bold" style="color: var(--text-primary);"> </p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Completed</span> <!></div> <p class="text-2xl font-bold" style="color: var(--text-primary);"> </p></div></div> <!> <!> <section><h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);"> </h2> <!></section> <!></div>`);function me(j,$){Tt($,!1);const b=()=>h(Nt,"$tasksStore",f),c=()=>h(Et,"$todayTasks",f),n=()=>h(Ht,"$overdueTasks",f),C=()=>h(Qt,"$authStore",f),l=()=>h(Ot,"$upcomingTasks",f),[f,Z]=$t();let v=Gt({total:0,completed:0,today:0,overdue:0});function tt(){const t=new Date().getHours();return t<12?"Good Morning":t<18?"Good Afternoon":"Good Evening"}wt(()=>(b(),c(),n()),()=>{const t=b();St(v,{total:t.filter(s=>s.status!=="done").length,completed:t.filter(s=>s.status==="done").length,today:c().length,overdue:n().length})}),jt(),bt();var z=Wt();It("jrx8tb",t=>{zt(()=>{At.title="Dashboard - 2Do.AI"})});var S=a(z),B=a(S),et=a(B);e(B),Dt(2),e(S);var A=r(S,2),D=a(A),G=a(D),at=r(a(G),2);Pt(at,{size:20,style:"color: var(--accent);"}),e(G);var F=r(G,2),st=a(F,!0);e(F),e(D);var I=r(D,2),N=a(I),rt=r(a(N),2);Ut(rt,{size:20,style:"color: var(--warning);"}),e(N);var J=r(N,2),ot=a(J,!0);e(J),e(I);var E=r(I,2),H=a(E),lt=r(a(H),2);Y(lt,{size:20,style:"color: var(--error);"}),e(H);var K=r(H,2),it=a(K,!0);e(K),e(E);var L=r(E,2),O=a(L),ct=r(a(O),2);Bt(ct,{size:20,style:"color: var(--success);"}),e(O);var R=r(O,2),nt=a(R,!0);e(R),e(L),e(A);var W=r(A,2);Mt(W,{});var X=r(W,2);{var vt=t=>{var s=Ft(),d=a(s),u=a(d);Y(u,{size:20});var y=r(u);e(d);var k=r(d,2);U(k,5,n,V,(P,m)=>{q(P,{get task(){return i(m)}})}),e(k),e(s),T(()=>p(y,` Overdue (${n(),o(()=>n().length)??""})`)),_(t,s)};w(X,t=>{n(),o(()=>n().length>0)&&t(vt)})}var Q=r(X,2),M=a(Q),dt=a(M);e(M);var mt=r(M,2);{var pt=t=>{var s=Jt();_(t,s)},ft=t=>{var s=Kt();U(s,5,c,V,(d,u)=>{q(d,{get task(){return i(u)}})}),e(s),_(t,s)};w(mt,t=>{c(),o(()=>c().length===0)?t(pt):t(ft,!1)})}e(Q);var _t=r(Q,2);{var ut=t=>{var s=Rt(),d=a(s),u=a(d);e(d);var y=r(d,2);U(y,5,()=>(l(),o(()=>l().slice(0,5))),V,(m,g)=>{q(m,{get task(){return i(g)}})}),e(y);var k=r(y,2);{var P=m=>{var g=Lt(),xt=a(g);e(g),T(()=>p(xt,`View all ${l(),o(()=>l().length)??""} upcoming tasks →`)),_(m,g)};w(k,m=>{l(),o(()=>l().length>5)&&m(P)})}e(s),T(m=>p(u,`Upcoming (${m??""})`),[()=>(l(),o(()=>l().slice(0,5).length))]),_(t,s)};w(_t,t=>{l(),o(()=>l().length>0)&&t(ut)})}e(z),T((t,s)=>{p(et,`${t??""}, ${s??""}!`),p(st,(i(v),o(()=>i(v).total))),p(ot,(i(v),o(()=>i(v).today))),p(it,(i(v),o(()=>i(v).overdue))),p(nt,(i(v),o(()=>i(v).completed))),p(dt,`Today (${c(),o(()=>c().length)??""})`)},[()=>o(tt),()=>(C(),o(()=>{var t,s;return((s=(t=C().user)==null?void 0:t.full_name)==null?void 0:s.split(" ")[0])||"there"}))]),_(j,z),Ct(),Z()}export{me as component};
