import { s as sanitize_props, a as spread_props, b as slot, c as store_get, i as head, g as escape_html, e as ensure_array_like, u as unsubscribe_stores } from "../../../../chunks/index2.js";
import { t as tasksStore, o as overdueTasks, a as todayTasks, u as upcomingTasks } from "../../../../chunks/tasks.js";
import { a as authStore } from "../../../../chunks/auth.js";
import { Q as QuickAdd } from "../../../../chunks/QuickAdd.js";
import { T as TaskCard } from "../../../../chunks/TaskCard.js";
import { C as Circle_check_big } from "../../../../chunks/circle-check-big.js";
import { I as Icon } from "../../../../chunks/Icon.js";
import { T as Trending_up } from "../../../../chunks/trending-up.js";
function Calendar($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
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
   */
  const iconNode = [
    ["path", { "d": "M8 2v4" }],
    ["path", { "d": "M16 2v4" }],
    [
      "rect",
      { "width": "18", "height": "18", "x": "3", "y": "4", "rx": "2" }
    ],
    ["path", { "d": "M3 10h18" }]
  ];
  Icon($$renderer, spread_props([
    { name: "calendar" },
    $$sanitized_props,
    {
      /**
       * @component @name Calendar
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNOCAydjQiIC8+CiAgPHBhdGggZD0iTTE2IDJ2NCIgLz4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjQiIHJ4PSIyIiAvPgogIDxwYXRoIGQ9Ik0zIDEwaDE4IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/calendar
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Circle_alert($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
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
   */
  const iconNode = [
    ["circle", { "cx": "12", "cy": "12", "r": "10" }],
    ["line", { "x1": "12", "x2": "12", "y1": "8", "y2": "12" }],
    [
      "line",
      { "x1": "12", "x2": "12.01", "y1": "16", "y2": "16" }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "circle-alert" },
    $$sanitized_props,
    {
      /**
       * @component @name CircleAlert
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8bGluZSB4MT0iMTIiIHgyPSIxMiIgeTE9IjgiIHkyPSIxMiIgLz4KICA8bGluZSB4MT0iMTIiIHgyPSIxMi4wMSIgeTE9IjE2IiB5Mj0iMTYiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/circle-alert
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let stats = { total: 0, completed: 0, today: 0, overdue: 0 };
    function getGreeting() {
      const hour = (/* @__PURE__ */ new Date()).getHours();
      if (hour < 12) return "Good Morning";
      if (hour < 18) return "Good Afternoon";
      return "Good Evening";
    }
    {
      const allTasks = store_get($$store_subs ??= {}, "$tasksStore", tasksStore);
      stats = {
        total: allTasks.filter((t) => t.status !== "done").length,
        completed: allTasks.filter((t) => t.status === "done").length,
        today: store_get($$store_subs ??= {}, "$todayTasks", todayTasks).length,
        overdue: store_get($$store_subs ??= {}, "$overdueTasks", overdueTasks).length
      };
    }
    head("jrx8tb", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Dashboard - 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-6"><div><h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">${escape_html(getGreeting())}, ${escape_html(store_get($$store_subs ??= {}, "$authStore", authStore).user?.full_name?.split(" ")[0] || "there")}!</h1> <p style="color: var(--text-secondary);">Here's what you have planned for today</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"><div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Active Tasks</span> `);
    Circle_check_big($$renderer2, { size: 20, style: "color: var(--accent);" });
    $$renderer2.push(`<!----></div> <p class="text-2xl font-bold" style="color: var(--text-primary);">${escape_html(stats.total)}</p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Due Today</span> `);
    Calendar($$renderer2, { size: 20, style: "color: var(--warning);" });
    $$renderer2.push(`<!----></div> <p class="text-2xl font-bold" style="color: var(--text-primary);">${escape_html(stats.today)}</p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Overdue</span> `);
    Circle_alert($$renderer2, { size: 20, style: "color: var(--error);" });
    $$renderer2.push(`<!----></div> <p class="text-2xl font-bold" style="color: var(--text-primary);">${escape_html(stats.overdue)}</p></div> <div class="card p-4"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Completed</span> `);
    Trending_up($$renderer2, { size: 20, style: "color: var(--success);" });
    $$renderer2.push(`<!----></div> <p class="text-2xl font-bold" style="color: var(--text-primary);">${escape_html(stats.completed)}</p></div></div> `);
    QuickAdd($$renderer2);
    $$renderer2.push(`<!----> `);
    if (store_get($$store_subs ??= {}, "$overdueTasks", overdueTasks).length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section><h2 class="text-xl font-semibold mb-4 flex items-center gap-2" style="color: var(--error);">`);
      Circle_alert($$renderer2, { size: 20 });
      $$renderer2.push(`<!----> Overdue (${escape_html(store_get($$store_subs ??= {}, "$overdueTasks", overdueTasks).length)})</h2> <div class="space-y-3"><!--[-->`);
      const each_array = ensure_array_like(store_get($$store_subs ??= {}, "$overdueTasks", overdueTasks));
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let task = each_array[$$index];
        TaskCard($$renderer2, { task });
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <section><h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">Today (${escape_html(store_get($$store_subs ??= {}, "$todayTasks", todayTasks).length)})</h2> `);
    if (store_get($$store_subs ??= {}, "$todayTasks", todayTasks).length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="card p-8 text-center"><p class="text-4xl mb-3">🎯</p> <p class="font-medium mb-1" style="color: var(--text-primary);">No tasks due today</p> <p class="text-sm" style="color: var(--text-tertiary);">Enjoy your free time or plan ahead!</p></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="space-y-3"><!--[-->`);
      const each_array_1 = ensure_array_like(store_get($$store_subs ??= {}, "$todayTasks", todayTasks));
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let task = each_array_1[$$index_1];
        TaskCard($$renderer2, { task });
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]--></section> `);
    if (store_get($$store_subs ??= {}, "$upcomingTasks", upcomingTasks).length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section><h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">Upcoming (${escape_html(store_get($$store_subs ??= {}, "$upcomingTasks", upcomingTasks).slice(0, 5).length)})</h2> <div class="space-y-3"><!--[-->`);
      const each_array_2 = ensure_array_like(store_get($$store_subs ??= {}, "$upcomingTasks", upcomingTasks).slice(0, 5));
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let task = each_array_2[$$index_2];
        TaskCard($$renderer2, { task });
      }
      $$renderer2.push(`<!--]--></div> `);
      if (store_get($$store_subs ??= {}, "$upcomingTasks", upcomingTasks).length > 5) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<a href="/app/tasks" class="block text-center mt-4 text-sm font-medium" style="color: var(--accent);">View all ${escape_html(store_get($$store_subs ??= {}, "$upcomingTasks", upcomingTasks).length)} upcoming tasks →</a>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
