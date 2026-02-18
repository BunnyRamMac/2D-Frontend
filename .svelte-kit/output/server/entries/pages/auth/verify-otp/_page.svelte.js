import { j as fallback, e as ensure_array_like, l as attr, d as attr_class, m as attr_style, f as stringify, g as escape_html, k as bind_props, i as head, c as store_get, u as unsubscribe_stores } from "../../../../chunks/index2.js";
import { a as authStore } from "../../../../chunks/auth.js";
import "../../../../chunks/toast.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/root.js";
import "../../../../chunks/state.svelte.js";
function OTPInput($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let value = fallback($$props["value"], "");
    let length = fallback($$props["length"], 6);
    let error = fallback($$props["error"], "");
    let disabled = fallback($$props["disabled"], false);
    let values = Array(length).fill("");
    $$renderer2.push(`<div class="w-full"><p class="block text-sm font-medium mb-3 text-center" style="color: var(--text-primary);">Enter 6-digit OTP</p> <div class="flex gap-2 justify-center mb-2"><!--[-->`);
    const each_array = ensure_array_like(Array(length));
    for (let index = 0, $$length = each_array.length; index < $$length; index++) {
      each_array[index];
      $$renderer2.push(`<input type="text" inputmode="numeric" maxlength="1"${attr("disabled", disabled, true)}${attr_class("w-12 h-14 text-center text-2xl font-bold rounded-lg border-2 transition-all svelte-jmxr6o", void 0, {
        "border-error": error,
        "border-accent": values[index] && !error
      })}${attr_style(` background-color: var(--bg-primary); border-color: ${stringify(error ? "var(--error)" : values[index] ? "var(--accent)" : "var(--border)")}; color: var(--text-primary); `)}/>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    if (error) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="text-sm text-center" style="color: var(--error);">${escape_html(error)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <p class="text-xs text-center mt-2" style="color: var(--text-tertiary);">Check your WhatsApp and Email for the code</p></div>`);
    bind_props($$props, { value, length, error, disabled });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let otp = "";
    let error = "";
    let loading = false;
    let countdown = 60;
    async function handleVerify() {
      if (otp.length !== 6) {
        error = "Please enter a 6-digit code";
        return;
      }
      error = "";
      loading = true;
      const result = await authStore.verifyOTP(otp);
      loading = false;
      if (!result.success) {
        error = result.error || "Invalid OTP";
        otp = "";
      }
    }
    if (otp.length === 6 && !loading) {
      handleVerify();
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("s77c5p", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Verify OTP - 2Do.AI</title>`);
        });
      });
      $$renderer3.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);"><div class="w-full max-w-md"><div class="text-center mb-8"><a href="/" class="inline-flex items-center gap-2 mb-4"><img src="/logo.svg" alt="2Do.AI" class="h-12 w-12"/> <span class="text-3xl font-bold" style="color: var(--text-primary);">2Do.AI</span></a> <h1 class="text-2xl font-bold mb-2" style="color: var(--text-primary);">Verify your account</h1> <p style="color: var(--text-secondary);">We sent a 6-digit code to your WhatsApp and Email</p></div> <div class="card p-8">`);
      if (store_get($$store_subs ??= {}, "$authStore", authStore).pendingVerification?.devOtp) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div class="mb-4 rounded-lg border px-3 py-2 text-sm" style="border-color: var(--accent); color: var(--text-primary); background-color: var(--bg-secondary);">Dev OTP (delivery unavailable): <strong>${escape_html(store_get($$store_subs ??= {}, "$authStore", authStore).pendingVerification.devOtp)}</strong></div>`);
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      OTPInput($$renderer3, {
        error,
        disabled: loading,
        get value() {
          return otp;
        },
        set value($$value) {
          otp = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <div class="mt-6 text-center">`);
      {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push(`<p class="text-sm" style="color: var(--text-tertiary);">Resend available in ${escape_html(countdown)}s</p>`);
      }
      $$renderer3.push(`<!--]--></div> <button class="w-full mt-4 text-sm" style="color: var(--text-secondary);">← Back to login</button></div></div></div>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
