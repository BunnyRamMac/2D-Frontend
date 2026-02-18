import { j as fallback, l as attr, g as escape_html, d as attr_class, k as bind_props } from "./index2.js";
/* empty css                                    */
function Input($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let type = fallback($$props["type"], "text");
    let value = fallback($$props["value"], "");
    let placeholder = fallback($$props["placeholder"], "");
    let disabled = fallback($$props["disabled"], false);
    let error = fallback($$props["error"], "");
    let label = fallback($$props["label"], "");
    let required = fallback($$props["required"], false);
    let autocomplete = fallback($$props["autocomplete"], "off");
    let id = fallback($$props["id"], () => `input-${Math.random().toString(36).substr(2, 9)}`, true);
    $$renderer2.push(`<div class="w-full">`);
    if (label) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<label${attr("for", id)} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">${escape_html(label)} `);
      if (required) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<span style="color: var(--error);">*</span>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></label>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (type === "text") {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<input${attr("id", id)} type="text"${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else if (type === "email") {
      $$renderer2.push("<!--[1-->");
      $$renderer2.push(`<input${attr("id", id)} type="email"${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else if (type === "tel") {
      $$renderer2.push("<!--[2-->");
      $$renderer2.push(`<input${attr("id", id)} type="tel"${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else if (type === "password") {
      $$renderer2.push("<!--[3-->");
      $$renderer2.push(`<input${attr("id", id)} type="password"${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else if (type === "number") {
      $$renderer2.push("<!--[4-->");
      $$renderer2.push(`<input${attr("id", id)} type="number"${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else if (type === "datetime-local") {
      $$renderer2.push("<!--[5-->");
      $$renderer2.push(`<input${attr("id", id)} type="datetime-local"${attr("value", value)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<input${attr("id", id)}${attr("type", type)}${attr("value", value)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("autocomplete", autocomplete)}${attr_class("input svelte-138axrz", void 0, { "border-error": error })}/>`);
    }
    $$renderer2.push(`<!--]--> `);
    if (error) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="text-sm mt-1" style="color: var(--error);">${escape_html(error)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, {
      type,
      value,
      placeholder,
      disabled,
      error,
      label,
      required,
      autocomplete,
      id
    });
  });
}
export {
  Input as I
};
