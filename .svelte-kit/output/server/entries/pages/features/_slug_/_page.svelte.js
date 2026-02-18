import { i as head, m as attr_style, g as escape_html, e as ensure_array_like, l as attr, d as attr_class, k as bind_props } from "../../../../chunks/index2.js";
import { error } from "@sveltejs/kit";
import { a as featureBySlug, f as featurePages } from "../../../../chunks/feature-pages.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let params = $$props["params"];
    const feature = featureBySlug[params.slug];
    if (!feature) {
      throw error(404, "Feature page not found");
    }
    head("1okbjmi", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(feature.title)} - 2Do.AI</title>`);
      });
    });
    $$renderer2.push(`<div class="page svelte-1okbjmi"><div class="bg svelte-1okbjmi"${attr_style(`background:${feature.gradient};`)}></div> <div class="wrap svelte-1okbjmi"><header class="top svelte-1okbjmi"><a href="/features" class="svelte-1okbjmi">← All Features</a> <a href="/auth/signup" class="svelte-1okbjmi">Try 2Do.AI</a></header> <section class="hero svelte-1okbjmi"><p class="svelte-1okbjmi">Feature Deep Dive</p> <h1 class="svelte-1okbjmi">${escape_html(feature.title)}</h1> <p class="sub svelte-1okbjmi">${escape_html(feature.subtitle)}</p></section> <section class="flow card svelte-1okbjmi"><h2 class="svelte-1okbjmi">How the AI works</h2> <div class="steps svelte-1okbjmi"><!--[-->`);
    const each_array = ensure_array_like(feature.flow);
    for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
      let step = each_array[idx];
      $$renderer2.push(`<div class="step svelte-1okbjmi"><span class="svelte-1okbjmi">${escape_html(idx + 1)}</span> <p class="svelte-1okbjmi">${escape_html(step)}</p></div>`);
    }
    $$renderer2.push(`<!--]--></div></section> <section class="caps svelte-1okbjmi"><!--[-->`);
    const each_array_1 = ensure_array_like(feature.capabilities);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let capability = each_array_1[$$index_1];
      $$renderer2.push(`<article class="card cap svelte-1okbjmi">${escape_html(capability)}</article>`);
    }
    $$renderer2.push(`<!--]--></section> <section class="more svelte-1okbjmi"><h3 class="svelte-1okbjmi">More feature pages</h3> <div class="list svelte-1okbjmi"><!--[-->`);
    const each_array_2 = ensure_array_like(featurePages);
    for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
      let item = each_array_2[$$index_2];
      $$renderer2.push(`<a${attr("href", `/features/${item.slug}`)}${attr_class("svelte-1okbjmi", void 0, { "active": item.slug === feature.slug })}>${escape_html(item.title)}</a>`);
    }
    $$renderer2.push(`<!--]--></div></section></div></div>`);
    bind_props($$props, { params });
  });
}
export {
  _page as default
};
