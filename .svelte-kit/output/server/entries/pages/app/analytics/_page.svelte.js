import { s as sanitize_props, a as spread_props, b as slot, c as store_get, i as head, g as escape_html, e as ensure_array_like, m as attr_style, u as unsubscribe_stores, f as stringify } from "../../../../chunks/index2.js";
import { t as tasksStore } from "../../../../chunks/tasks.js";
import { T as Trending_up } from "../../../../chunks/trending-up.js";
import { C as Circle_check_big } from "../../../../chunks/circle-check-big.js";
import { I as Icon } from "../../../../chunks/Icon.js";
import { C as Clock } from "../../../../chunks/clock.js";
function Chart_column($$renderer, $$props) {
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
    ["path", { "d": "M3 3v16a2 2 0 0 0 2 2h16" }],
    ["path", { "d": "M18 17V9" }],
    ["path", { "d": "M13 17V5" }],
    ["path", { "d": "M8 17v-3" }]
  ];
  Icon($$renderer, spread_props([
    { name: "chart-column" },
    $$sanitized_props,
    {
      /**
       * @component @name ChartColumn
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyAzdjE2YTIgMiAwIDAgMCAyIDJoMTYiIC8+CiAgPHBhdGggZD0iTTE4IDE3VjkiIC8+CiAgPHBhdGggZD0iTTEzIDE3VjUiIC8+CiAgPHBhdGggZD0iTTggMTd2LTMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/chart-column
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
function Target($$renderer, $$props) {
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
    ["circle", { "cx": "12", "cy": "12", "r": "6" }],
    ["circle", { "cx": "12", "cy": "12", "r": "2" }]
  ];
  Icon($$renderer, spread_props([
    { name: "target" },
    $$sanitized_props,
    {
      /**
       * @component @name Target
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI2IiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjIiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/target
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
    let completedTasks, activeTasks, completionRate, categoryStats, priorityStats, weeklyCompleted, avgCompletionTime;
    const categoryIcons = {
      work: "💼",
      study: "📚",
      personal: "🏠",
      health: "💪",
      other: "📌"
    };
    completedTasks = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).filter((t) => t.status === "done");
    activeTasks = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).filter((t) => t.status !== "done");
    completionRate = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).length > 0 ? Math.round(completedTasks.length / store_get($$store_subs ??= {}, "$tasksStore", tasksStore).length * 100) : 0;
    categoryStats = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).reduce(
      (acc, task) => {
        const cat = task.category || "other";
        if (!acc[cat]) acc[cat] = { total: 0, completed: 0 };
        acc[cat].total++;
        if (task.status === "done") acc[cat].completed++;
        return acc;
      },
      {}
    );
    priorityStats = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).reduce(
      (acc, task) => {
        const priority = task.priority || "medium";
        if (!acc[priority]) acc[priority] = { total: 0, completed: 0 };
        acc[priority].total++;
        if (task.status === "done") acc[priority].completed++;
        return acc;
      },
      {}
    );
    weeklyCompleted = completedTasks.filter((t) => {
      if (!t.completed_at) return false;
      const weekAgo = Date.now() / 1e3 - 7 * 24 * 60 * 60;
      return t.completed_at >= weekAgo;
    }).length;
    avgCompletionTime = (() => {
      const tasksWithDuration = completedTasks.filter((t) => t.estimated_duration);
      if (tasksWithDuration.length === 0) return 0;
      const total = tasksWithDuration.reduce((sum, t) => sum + (t.estimated_duration || 0), 0);
      return Math.round(total / tasksWithDuration.length);
    })();
    head("15r5csf", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Analytics - 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="space-y-6"><div><h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">Analytics &amp; Insights</h1> <p style="color: var(--text-secondary);">Track your productivity and progress</p></div> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"><div class="card p-6"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Completion Rate</span> `);
    Trending_up($$renderer2, { size: 20, style: "color: var(--success);" });
    $$renderer2.push(`<!----></div> <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">${escape_html(completionRate)}%</p> <p class="text-xs" style="color: var(--text-tertiary);">${escape_html(completedTasks.length)} of ${escape_html(store_get($$store_subs ??= {}, "$tasksStore", tasksStore).length)} tasks</p></div> <div class="card p-6"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">This Week</span> `);
    Circle_check_big($$renderer2, { size: 20, style: "color: var(--accent);" });
    $$renderer2.push(`<!----></div> <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">${escape_html(weeklyCompleted)}</p> <p class="text-xs" style="color: var(--text-tertiary);">Tasks completed</p></div> <div class="card p-6"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Active Tasks</span> `);
    Target($$renderer2, { size: 20, style: "color: var(--warning);" });
    $$renderer2.push(`<!----></div> <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">${escape_html(activeTasks.length)}</p> <p class="text-xs" style="color: var(--text-tertiary);">In progress</p></div> <div class="card p-6"><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-secondary);">Avg. Duration</span> `);
    Clock($$renderer2, { size: 20, style: "color: var(--accent);" });
    $$renderer2.push(`<!----></div> <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">${escape_html(avgCompletionTime)}m</p> <p class="text-xs" style="color: var(--text-tertiary);">Per task</p></div></div> <div class="grid lg:grid-cols-2 gap-6"><div class="card p-6"><h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: var(--text-primary);">`);
    Chart_column($$renderer2, { size: 20 });
    $$renderer2.push(`<!----> By Category</h2> <div class="space-y-4"><!--[-->`);
    const each_array = ensure_array_like(Object.entries(categoryStats));
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let [category, stats] = each_array[$$index];
      const percentage = Math.round(stats.completed / stats.total * 100);
      $$renderer2.push(`<div><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium" style="color: var(--text-primary);">${escape_html(categoryIcons[category] || "📌")} ${escape_html(category)}</span> <span class="text-sm" style="color: var(--text-tertiary);">${escape_html(stats.completed)}/${escape_html(stats.total)}</span></div> <div class="w-full h-2 rounded-full" style="background-color: var(--bg-tertiary);"><div class="h-full rounded-full transition-all"${attr_style(`width: ${stringify(percentage)}%; background-color: var(--accent);`)}></div></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="card p-6"><h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: var(--text-primary);">`);
    Target($$renderer2, { size: 20 });
    $$renderer2.push(`<!----> By Priority</h2> <div class="space-y-4"><!--[-->`);
    const each_array_1 = ensure_array_like(Object.entries(priorityStats));
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let [priority, stats] = each_array_1[$$index_1];
      const percentage = Math.round(stats.completed / stats.total * 100);
      $$renderer2.push(`<div><div class="flex items-center justify-between mb-2"><span class="text-sm font-medium capitalize" style="color: var(--text-primary);">${escape_html(priority)}</span> <span class="text-sm" style="color: var(--text-tertiary);">${escape_html(stats.completed)}/${escape_html(stats.total)}</span></div> <div class="w-full h-2 rounded-full" style="background-color: var(--bg-tertiary);"><div class="h-full rounded-full transition-all"${attr_style(`width: ${stringify(percentage)}%; background-color: var(--accent);`)}></div></div></div>`);
    }
    $$renderer2.push(`<!--]--></div></div></div> `);
    if (store_get($$store_subs ??= {}, "$tasksStore", tasksStore).length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="card p-12 text-center"><p class="text-5xl mb-4">📊</p> <p class="text-lg font-medium mb-2" style="color: var(--text-primary);">No data yet</p> <p style="color: var(--text-tertiary);">Start adding tasks to see your analytics</p></div>`);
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
