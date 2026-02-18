import { g as escape_html, i as head } from "../../../../chunks/index2.js";
import "clsx";
import "../../../../chunks/auth.js";
import "../../../../chunks/toast.js";
import { I as Input } from "../../../../chunks/Input.js";
import { B as Button } from "../../../../chunks/Button.js";
function LoginForm($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let identifier = "";
    let password = "";
    let errors = {};
    let loading = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<form class="space-y-4">`);
      Input($$renderer3, {
        label: "Email or Phone",
        error: errors.identifier,
        placeholder: "you@example.com or 9876543210",
        required: true,
        autocomplete: "username",
        get value() {
          return identifier;
        },
        set value($$value) {
          identifier = $$value;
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
        autocomplete: "current-password",
        get value() {
          return password;
        },
        set value($$value) {
          password = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----> <div class="flex items-center justify-between"><label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="rounded"/> <span class="text-sm" style="color: var(--text-secondary);">Remember me</span></label> <a href="/auth/forgot-password" class="text-sm" style="color: var(--accent);">Forgot password?</a></div> `);
      Button($$renderer3, {
        type: "submit",
        variant: "primary",
        fullWidth: true,
        loading,
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->${escape_html("Sign in")}`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----> <p class="text-sm text-center" style="color: var(--text-secondary);">Don't have an account? <a href="/auth/signup" class="font-medium" style="color: var(--accent);">Sign up</a></p></form>`);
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
  head("1i2smtp", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>Sign In - 2Do.AI</title>`);
    });
  });
  $$renderer.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);"><div class="w-full max-w-md"><div class="text-center mb-8"><a href="/" class="inline-flex items-center gap-2 mb-4"><img src="/logo.svg" alt="2Do.AI" class="h-12 w-12"/> <span class="text-3xl font-bold" style="color: var(--text-primary);">2Do.AI</span></a> <h1 class="text-2xl font-bold mb-2" style="color: var(--text-primary);">Welcome back</h1> <p style="color: var(--text-secondary);">Sign in to continue planning</p></div> <div class="card p-8">`);
  LoginForm($$renderer);
  $$renderer.push(`<!----></div></div></div>`);
}
export {
  _page as default
};
