import { j as fallback, l as attr, d as attr_class, b as slot, k as bind_props, f as stringify } from "./index2.js";
function Button($$renderer, $$props) {
  let type = fallback($$props["type"], "button");
  let variant = fallback(
    $$props["variant"],
    "primary"
    // primary, secondary, danger
  );
  let size = fallback(
    $$props["size"],
    "md"
    // sm, md, lg
  );
  let disabled = fallback($$props["disabled"], false);
  let loading = fallback($$props["loading"], false);
  let fullWidth = fallback($$props["fullWidth"], false);
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg"
  };
  $$renderer.push(`<button${attr("type", type)}${attr("disabled", disabled, true)}${attr_class(`btn btn-${stringify(variant)} ${stringify(sizeClasses[size])} ${stringify(fullWidth ? "w-full" : "")}`, void 0, { "opacity-50": loading })}>`);
  if (loading) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--> <!--[-->`);
  slot($$renderer, $$props, "default", {});
  $$renderer.push(`<!--]--></button>`);
  bind_props($$props, { type, variant, size, disabled, loading, fullWidth });
}
export {
  Button as B
};
