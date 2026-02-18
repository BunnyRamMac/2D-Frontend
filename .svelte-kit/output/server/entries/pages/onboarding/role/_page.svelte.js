import { i as head, e as ensure_array_like, d as attr_class, m as attr_style, g as escape_html } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/root.js";
import "../../../../chunks/state.svelte.js";
import "../../../../chunks/auth.js";
import "../../../../chunks/toast.js";
import { B as Button } from "../../../../chunks/Button.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const roles = [
      {
        value: "student",
        icon: "🎓",
        title: "Student",
        description: "Manage homework, exams, and study schedules"
      },
      {
        value: "personal",
        icon: "🏠",
        title: "Personal",
        description: "Organize daily life and personal goals"
      },
      {
        value: "professional",
        icon: "💼",
        title: "Professional",
        description: "Manage work projects and deadlines"
      },
      {
        value: "enterprise",
        icon: "🏢",
        title: "Enterprise",
        description: "Team collaboration and productivity"
      }
    ];
    let selectedRole = "";
    let loading = false;
    head("1dlsg0x", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Choose Role - 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);"><div class="w-full max-w-3xl"><div class="text-center mb-8"><img src="/logo.svg" alt="2Do.AI" class="h-16 w-16 mx-auto mb-4"/> <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">How will you use 2Do.AI?</h1> <p style="color: var(--text-secondary);">We'll customize your experience based on your role</p></div> <div class="card p-6"><div class="grid md:grid-cols-2 gap-4 mb-6"><!--[-->`);
    const each_array = ensure_array_like(roles);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let role = each_array[$$index];
      $$renderer2.push(`<button${attr_class("card p-6 hover:shadow-md transition-all text-left", void 0, { "ring-2": selectedRole === role.value })}${attr_style(selectedRole === role.value ? "border-color: var(--accent);" : "")}><div class="text-5xl mb-3">${escape_html(role.icon)}</div> <h3 class="text-lg font-bold mb-1" style="color: var(--text-primary);">${escape_html(role.title)}</h3> <p class="text-sm" style="color: var(--text-tertiary);">${escape_html(role.description)}</p></button>`);
    }
    $$renderer2.push(`<!--]--></div> `);
    Button($$renderer2, {
      variant: "primary",
      fullWidth: true,
      loading,
      disabled: !selectedRole,
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->${escape_html("Complete Setup")}`);
      },
      $$slots: { default: true }
    });
    $$renderer2.push(`<!----></div> <div class="text-center mt-4"><p class="text-sm" style="color: var(--text-tertiary);">Step 2 of 2</p></div></div></div>`);
  });
}
export {
  _page as default
};
