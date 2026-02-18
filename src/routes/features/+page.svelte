<script>
  import { featurePages } from "$lib/data/feature-pages";
  import { Sparkles } from "lucide-svelte";
</script>

<svelte:head>
  <title>2Do.AI Features</title>
</svelte:head>

<div class="wrap">
  <header class="head">
    <a class="back" href="/">← Home</a>
    <p><Sparkles size={14} /> Feature Constellation</p>
    <h1>Explore all 2Do.AI capabilities</h1>
  </header>

  <section class="grid">
    {#each featurePages as feature}
      <a class="card" href={`/features/${feature.slug}`}>
        <div class="orb" style={`background:${feature.gradient};`}></div>
        <h2>{feature.title}</h2>
        <p>{feature.subtitle}</p>
        <span>Open detail page →</span>
      </a>
    {/each}
  </section>
</div>

<style>
  .wrap {
    min-height: 100vh;
    padding: 32px 18px 80px;
    background:
      radial-gradient(900px 500px at 90% 0%, rgba(93, 123, 161, 0.24), transparent 60%),
      linear-gradient(180deg, #0f1723 0%, #151f2d 100%);
    color: #e6edf5;
    font-family: var(--font-apple);
  }

  .head {
    max-width: 1060px;
    margin: 0 auto 24px;
  }

  .back {
    color: #b4c5d8;
    text-decoration: none;
    font-size: 0.95rem;
  }

  .head p {
    margin: 12px 0 0;
    color: #aebfd1;
    display: inline-flex;
    gap: 8px;
    align-items: center;
    font-size: 0.8rem;
    font-family: var(--font-spacex);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
  }

  .head h1 {
    margin: 10px 0 0;
    font-size: clamp(1.8rem, 5vw, 3rem);
    line-height: 1.12;
    font-family: var(--font-blackrock);
  }

  .grid {
    max-width: 1060px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }

  .card {
    position: relative;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    border: 1px solid rgba(115, 134, 160, 0.34);
    border-radius: 14px;
    background: rgba(16, 25, 38, 0.84);
    padding: 16px;
  }

  .orb {
    position: absolute;
    width: 140px;
    height: 140px;
    right: -52px;
    top: -52px;
    opacity: 0.3;
    filter: blur(40px);
  }

  .card h2 {
    margin: 0;
    font-size: 1.02rem;
    font-family: var(--font-blackrock);
  }

  .card p {
    margin: 8px 0 12px;
    color: #a4b3c4;
    font-size: 0.9rem;
    line-height: 1.45;
  }

  .card span {
    color: #b4c8de;
    font-weight: 700;
    font-size: 0.84rem;
  }

  @media (max-width: 920px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
