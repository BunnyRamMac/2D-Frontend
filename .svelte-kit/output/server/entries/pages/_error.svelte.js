import { h as getContext, c as store_get, i as head, g as escape_html, u as unsubscribe_stores } from "../../chunks/index2.js";
import "clsx";
import "@sveltejs/kit/internal";
import "../../chunks/exports.js";
import "../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/root.js";
import "../../chunks/state.svelte.js";
import { B as Button } from "../../chunks/Button.js";
const getStores = () => {
  const stores = getContext("__svelte__");
  return {
    /** @type {typeof page} */
    page: {
      subscribe: stores.page.subscribe
    },
    /** @type {typeof navigating} */
    navigating: {
      subscribe: stores.navigating.subscribe
    },
    /** @type {typeof updated} */
    updated: stores.updated
  };
};
const page = {
  subscribe(fn) {
    const store = getStores().page;
    return store.subscribe(fn);
  }
};
function _error($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let errorCode, errorMessage, info;
    const errorInfo = {
      404: {
        emoji: "🔍",
        title: "Page Not Found",
        description: "The page you're looking for doesn't exist."
      },
      500: {
        emoji: "⚠️",
        title: "Server Error",
        description: "Something went wrong on our end."
      },
      403: {
        emoji: "🔒",
        title: "Access Denied",
        description: "You don't have permission to access this page."
      }
    };
    errorCode = store_get($$store_subs ??= {}, "$page", page).status;
    errorMessage = store_get($$store_subs ??= {}, "$page", page).error?.message || "Something went wrong";
    info = errorInfo[errorCode] || { emoji: "❌", title: "Error", description: errorMessage };
    head("1j96wlh", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(errorCode)} - ${escape_html(info.title)} | 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background-color: var(--bg-primary);"><div class="text-center max-w-md"><p class="text-8xl mb-6">${escape_html(info.emoji)}</p> <h1 class="text-4xl font-bold mb-2" style="color: var(--text-primary);">${escape_html(info.title)}</h1> <p class="text-lg mb-2" style="color: var(--text-secondary);">${escape_html(info.description)}</p> `);
    if (errorCode === 404) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="text-sm mb-8" style="color: var(--text-tertiary);">Error code: ${escape_html(errorCode)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <div class="flex flex-col sm:flex-row gap-3 justify-center">`);
    Button($$renderer2, {
      variant: "primary",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Go Back`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----> `);
    Button($$renderer2, {
      variant: "secondary",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Go Home`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----></div></div></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _error as default
};
