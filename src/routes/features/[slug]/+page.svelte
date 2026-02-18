<script>
  import { error } from "@sveltejs/kit";
  import { featureBySlug, featurePages } from "$lib/data/feature-pages";

  export let params;
  const feature = featureBySlug[params.slug];

  if (!feature) {
    throw error(404, "Feature page not found");
  }
</script>

<svelte:head>
  <title>{feature.title} - 2Do.AI</title>
</svelte:head>

<div class="page">
  <div class="bg" style={`background:${feature.gradient};`}></div>
  <div class="wrap">
    <header class="top">
      <a href="/features">← All Features</a>
      <a href="/auth/signup">Try 2Do.AI</a>
    </header>

    <section class="hero">
      <p>Feature Deep Dive</p>
      <h1>{feature.title}</h1>
      <p class="sub">{feature.subtitle}</p>
    </section>

    <section class="flow card">
      <h2>How the AI works</h2>
      <div class="steps">
        {#each feature.flow as step, idx}
          <div class="step">
            <span>{idx + 1}</span>
            <p>{step}</p>
          </div>
        {/each}
      </div>
    </section>

    <section class="caps">
      {#each feature.capabilities as capability}
        <article class="card cap">{capability}</article>
      {/each}
    </section>

    <section class="more">
      <h3>More feature pages</h3>
      <div class="list">
        {#each featurePages as item}
          <a class:active={item.slug === feature.slug} href={`/features/${item.slug}`}>{item.title}</a>
        {/each}
      </div>
    </section>
  </div>
</div>

<style>
  .page {
    min-height: 100vh;
    position: relative;
    overflow: hidden;
    color: #e6edf5;
    font-family: var(--font-apple);
    background: linear-gradient(180deg, #0f1723 0%, #151f2d 100%);
  }

  .bg {
    position: absolute;
    inset: -30% -20% auto auto;
    width: 700px;
    height: 700px;
    opacity: 0.18;
    filter: blur(120px);
    pointer-events: none;
  }

  .wrap {
    position: relative;
    z-index: 1;
    max-width: 980px;
    margin: 0 auto;
    padding: 24px 18px 80px;
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 1px solid rgba(115, 134, 160, 0.34);
    border-radius: 12px;
    background: rgba(16, 25, 38, 0.82);
    padding: 10px 12px;
  }

  .top a {
    color: #b7c8da;
    text-decoration: none;
    font-size: 0.94rem;
  }

  .hero {
    margin-top: 24px;
    border: 1px solid rgba(115, 134, 160, 0.32);
    border-radius: 14px;
    background: rgba(16, 25, 38, 0.82);
    padding: 20px;
  }

  .hero p {
    margin: 0;
    font-size: 0.8rem;
    font-family: var(--font-spacex);
    text-transform: uppercase;
    letter-spacing: 0.45px;
    color: #aabccf;
    font-weight: 700;
  }

  .hero h1 {
    margin: 8px 0 0;
    font-size: clamp(1.6rem, 4vw, 2.6rem);
    line-height: 1.12;
    font-family: var(--font-blackrock);
  }

  .hero .sub {
    margin-top: 12px;
    text-transform: none;
    letter-spacing: normal;
    color: #a7b7c8;
    font-size: 1rem;
    font-weight: 500;
    font-family: var(--font-apple);
  }

  .card {
    border: 1px solid rgba(115, 134, 160, 0.32);
    border-radius: 14px;
    background: rgba(17, 25, 38, 0.82);
  }

  .flow {
    margin-top: 14px;
    padding: 16px;
  }

  .flow h2 {
    margin: 0;
    font-size: 1.06rem;
    font-family: var(--font-blackrock);
  }

  .steps {
    margin-top: 12px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }

  .step {
    border: 1px solid rgba(115, 134, 160, 0.28);
    border-radius: 10px;
    padding: 10px;
    background: rgba(13, 21, 33, 0.82);
  }

  .step span {
    display: inline-flex;
    width: 24px;
    height: 24px;
    align-items: center;
    justify-content: center;
    border-radius: 999px;
    background: rgba(126, 152, 184, 0.28);
    color: #c8d7e7;
    font-size: 0.8rem;
    font-weight: 700;
  }

  .step p {
    margin: 8px 0 0;
    color: #a7b7c8;
    font-size: 0.9rem;
    line-height: 1.35;
    font-family: var(--font-apple);
  }

  .caps {
    margin-top: 12px;
    display: grid;
    gap: 8px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cap {
    padding: 14px;
    color: #e3ebf4;
    font-size: 0.95rem;
    line-height: 1.4;
  }

  .more {
    margin-top: 16px;
  }

  .more h3 {
    margin: 0 0 8px;
    font-size: 0.98rem;
    color: #a8bacd;
    font-family: var(--font-blackrock);
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .list a {
    border: 1px solid rgba(115, 134, 160, 0.34);
    border-radius: 9px;
    padding: 7px 10px;
    text-decoration: none;
    color: #b7c9db;
    font-size: 0.86rem;
  }

  .list a.active {
    border-color: rgba(141, 164, 190, 0.75);
    color: #d4e1ee;
  }

  @media (max-width: 820px) {
    .steps {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .caps {
      grid-template-columns: 1fr;
    }
  }
</style>
