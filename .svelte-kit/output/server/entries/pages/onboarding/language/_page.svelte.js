import { i as head, e as ensure_array_like, d as attr_class, m as attr_style, g as escape_html } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/root.js";
import "../../../../chunks/state.svelte.js";
import "../../../../chunks/settings.js";
import "../../../../chunks/toast.js";
import { B as Button } from "../../../../chunks/Button.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const languages = [
      { code: "en", name: "English", flag: "🇺🇸" },
      { code: "hi", name: "हिंदी", flag: "🇮🇳" },
      { code: "te", name: "తెలుగు", flag: "🇮🇳" },
      { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
      { code: "ml", name: "മലയാളം", flag: "🇮🇳" },
      { code: "bn", name: "বাংলা", flag: "🇮🇳" }
    ];
    let selectedLanguage = "en";
    head("1t5rqdv", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Choose Language - 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);"><div class="w-full max-w-2xl"><div class="text-center mb-8"><img src="/logo.svg" alt="2Do.AI" class="h-16 w-16 mx-auto mb-4"/> <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">Choose Your Language</h1> <p style="color: var(--text-secondary);">Select your preferred language for 2Do.AI</p></div> <div class="card p-6"><div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6"><!--[-->`);
    const each_array = ensure_array_like(languages);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let lang = each_array[$$index];
      $$renderer2.push(`<button type="button"${attr_class("card p-4 hover:shadow-md transition-all", void 0, { "ring-2": selectedLanguage === lang.code })}${attr_style(selectedLanguage === lang.code ? "border-color: var(--accent);" : "")}><div class="text-4xl mb-2">${escape_html(lang.flag)}</div> <p class="font-medium" style="color: var(--text-primary);">${escape_html(lang.name)}</p></button>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    Button($$renderer2, {
      variant: "primary",
      fullWidth: true,
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Continue`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----></div> <div class="text-center mt-4"><p class="text-sm" style="color: var(--text-tertiary);">Step 1 of 2</p></div></div></div>`);
  });
}
export {
  _page as default
};
