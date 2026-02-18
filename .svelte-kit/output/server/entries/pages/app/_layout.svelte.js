import "clsx";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/root.js";
import "../../../chunks/state.svelte.js";
import "../../../chunks/auth.js";
import "../../../chunks/tasks.js";
import "../../../chunks/settings.js";
import { j as fallback, d as attr_class, g as escape_html, k as bind_props, f as stringify } from "../../../chunks/index2.js";
function LoadingSpinner($$renderer, $$props) {
  let size = fallback(
    $$props["size"],
    "md"
    // sm, md, lg
  );
  let message = fallback($$props["message"], "");
  const sizeClasses = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };
  $$renderer.push(`<div class="flex flex-col items-center justify-center gap-3"><div${attr_class(`animate-spin rounded-full ${stringify(sizeClasses[size])} border-b-2`)} style="border-color: var(--accent);"></div> `);
  if (message) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<p class="text-sm" style="color: var(--text-secondary);">${escape_html(message)}</p>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--></div>`);
  bind_props($$props, { size, message });
}
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div class="min-h-screen flex items-center justify-center" style="background-color: var(--bg-primary);">`);
        LoadingSpinner($$renderer3, { size: "lg", message: "Loading your workspace..." });
        $$renderer3.push(`<!----></div>`);
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _layout as default
};
