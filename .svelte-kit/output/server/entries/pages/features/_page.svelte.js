import { i as head, e as ensure_array_like, l as attr, m as attr_style, g as escape_html } from "../../../chunks/index2.js";
import { f as featurePages } from "../../../chunks/feature-pages.js";
import { S as Sparkles } from "../../../chunks/sparkles.js";
function _page($$renderer) {
  head("1d0dgro", $$renderer, ($$renderer2) => {
    $$renderer2.title(($$renderer3) => {
      $$renderer3.push(`<title>2Do.AI Features</title>`);
    });
  });
  $$renderer.push(`<div class="wrap svelte-1d0dgro"><header class="head svelte-1d0dgro"><a class="back svelte-1d0dgro" href="/">← Home</a> <p class="svelte-1d0dgro">`);
  Sparkles($$renderer, { size: 14 });
  $$renderer.push(`<!----> Feature Constellation</p> <h1 class="svelte-1d0dgro">Explore all 2Do.AI capabilities</h1></header> <section class="grid svelte-1d0dgro"><!--[-->`);
  const each_array = ensure_array_like(featurePages);
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let feature = each_array[$$index];
    $$renderer.push(`<a class="card svelte-1d0dgro"${attr("href", `/features/${feature.slug}`)}><div class="orb svelte-1d0dgro"${attr_style(`background:${feature.gradient};`)}></div> <h2 class="svelte-1d0dgro">${escape_html(feature.title)}</h2> <p class="svelte-1d0dgro">${escape_html(feature.subtitle)}</p> <span class="svelte-1d0dgro">Open detail page →</span></a>`);
  }
  $$renderer.push(`<!--]--></section></div>`);
}
export {
  _page as default
};
