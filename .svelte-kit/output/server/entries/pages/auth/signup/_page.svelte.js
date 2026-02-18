import { j as fallback, l as attr, d as attr_class, g as escape_html, k as bind_props, i as head } from "../../../../chunks/index2.js";
import "clsx";
import "../../../../chunks/auth.js";
import "../../../../chunks/toast.js";
import { I as Input } from "../../../../chunks/Input.js";
import { B as Button } from "../../../../chunks/Button.js";
function formatPhoneInput(value) {
  let cleaned = value.replace(/\D/g, "");
  if (cleaned.length > 10) {
    cleaned = cleaned.slice(0, 10);
  }
  if (cleaned.length > 5) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return cleaned;
}
function PhoneInput($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let value = fallback($$props["value"], "");
    let error = fallback($$props["error"], "");
    let disabled = fallback($$props["disabled"], false);
    let required = fallback($$props["required"], false);
    let displayValue = "";
    if (value && !displayValue) {
      displayValue = formatPhoneInput(value);
    }
    $$renderer2.push(`<div class="w-full"><label for="phone" class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">Phone Number `);
    if (required) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<span style="color: var(--error);">*</span>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></label> <div class="flex gap-2"><div class="input flex items-center justify-center px-3 w-20 bg-opacity-50" style="background-color: var(--bg-secondary);"><span style="color: var(--text-primary);">+91</span></div> <input id="phone" type="tel"${attr("value", displayValue)} placeholder="98765 43210"${attr("disabled", disabled, true)}${attr("required", required, true)} maxlength="11"${attr_class("input flex-1 svelte-1rsia6v", void 0, { "border-error": error })}/></div> `);
    if (error) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="text-sm mt-1" style="color: var(--error);">${escape_html(error)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> <p class="text-xs mt-1" style="color: var(--text-tertiary);">We'll send an OTP to this number via WhatsApp</p></div>`);
    bind_props($$props, { value, error, disabled, required });
  });
}
function SignupForm($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let firstName = "";
    let lastName = "";
    let email = "";
    let phone = "";
    let password = "";
    let confirmPassword = "";
    let errors = {};
    let loading = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<form class="space-y-4"><div class="grid grid-cols-2 gap-3">`);
      Input($$renderer3, {
        label: "First Name",
        error: errors.firstName,
        placeholder: "John",
        required: true,
        autocomplete: "given-name",
        get value() {
          return firstName;
        },
        set value($$value) {
          firstName = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> `);
      Input($$renderer3, {
        label: "Last Name",
        error: errors.lastName,
        placeholder: "Doe",
        required: true,
        autocomplete: "family-name",
        get value() {
          return lastName;
        },
        set value($$value) {
          lastName = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----></div> `);
      Input($$renderer3, {
        type: "email",
        label: "Email",
        error: errors.email,
        placeholder: "you@example.com",
        required: true,
        autocomplete: "email",
        get value() {
          return email;
        },
        set value($$value) {
          email = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> `);
      PhoneInput($$renderer3, {
        error: errors.phone,
        required: true,
        get value() {
          return phone;
        },
        set value($$value) {
          phone = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> `);
      Input($$renderer3, {
        type: "password",
        label: "Password",
        error: errors.password,
        placeholder: "••••••••",
        required: true,
        autocomplete: "new-password",
        get value() {
          return password;
        },
        set value($$value) {
          password = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> `);
      Input($$renderer3, {
        type: "password",
        label: "Confirm Password",
        error: errors.confirmPassword,
        placeholder: "••••••••",
        required: true,
        autocomplete: "new-password",
        get value() {
          return confirmPassword;
        },
        set value($$value) {
          confirmPassword = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <div class="text-xs" style="color: var(--text-tertiary);">Password must contain: <ul class="list-disc list-inside mt-1 space-y-0.5"><li>At least 8 characters</li> <li>One uppercase letter</li> <li>One lowercase letter</li> <li>One number</li></ul></div> `);
      Button($$renderer3, {
        type: "submit",
        variant: "primary",
        fullWidth: true,
        loading,
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->${escape_html("Create Account")}`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----> <p class="text-sm text-center" style="color: var(--text-secondary);">Already have an account? <a href="/auth/login" class="font-medium" style="color: var(--accent);">Sign in</a></p></form>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
function _page($$renderer) {
  head("ff5z5w", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Sign Up - 2Do.AI</title>`);
    });
  });
  $$renderer.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);"><div class="w-full max-w-md"><div class="text-center mb-8"><a href="/" class="inline-flex items-center gap-2 mb-4"><img src="/logo.svg" alt="2Do.AI" class="h-12 w-12"/> <span class="text-3xl font-bold" style="color: var(--text-primary);">2Do.AI</span></a> <h1 class="text-2xl font-bold mb-2" style="color: var(--text-primary);">Create your account</h1> <p style="color: var(--text-secondary);">Join thousands planning smarter with 2Do.AI</p></div> <div class="card p-8">`);
  SignupForm($$renderer);
  $$renderer.push(`<!----></div></div></div>`);
}
export {
  _page as default
};
