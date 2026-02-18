<script>
  import { goto } from "$app/navigation";
  import { onMount } from "svelte";
  import { authStore } from "$lib/stores/auth";
  import { featurePages } from "$lib/data/feature-pages";
  import { Brain, Cpu, Sparkles } from "lucide-svelte";

  let cursorX = 0;
  let cursorY = 0;
  let ringX = 0;
  let ringY = 0;
  let hover = false;
  let showCursor = false;

  onMount(() => {
    if ($authStore.isAuthenticated) {
      goto("/app/dashboard");
    }

    const canvas = document.getElementById("neural");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const count = Math.max(24, Math.floor(window.innerWidth / 65));
    const nodes = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }));

    const onMove = (e) => {
      showCursor = true;
      cursorX = e.clientX;
      cursorY = e.clientY;
    };

    const onOver = (e) => {
      hover = !!e.target.closest("a, button");
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(84, 203, 255, 0.85)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(102, 178, 255, ${0.18 - d / 900})`;
            ctx.stroke();
          }
        }
      }

      ringX += (cursorX - ringX) * 0.13;
      ringY += (cursorY - ringY) * 0.13;
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("resize", setSize);
    };
  });

  const cards = featurePages.map((feature, idx) => ({ ...feature, idx }));

  function tilt(event) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 9;
    const rotateY = (x - 0.5) * 11;
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  }

  function resetTilt(event) {
    event.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }
</script>

<svelte:head>
  <title>2Do.AI - Grand Agentic Productivity Platform</title>
  <meta
    name="description"
    content="2Do.AI is an AI-native productivity platform with intelligent scheduling, instant capture, focus loops, and analytics."
  />
</svelte:head>

<canvas id="neural" class="neural" aria-hidden="true"></canvas>

{#if showCursor}
  <div class="cursor-dot" style={`left:${cursorX}px;top:${cursorY}px;`}></div>
  <div class:cursor-hover={hover} class="cursor-ring" style={`left:${ringX}px;top:${ringY}px;`}></div>
{/if}

<div class="page">
  <header class="top">
    <a class="brand" href="/">
      <img alt="2Do.AI" class="h-8 w-8" src="/logo.svg" />
      <span>2Do.AI</span>
    </a>
    <nav class="nav">
      <a href="/features">Features</a>
      <a href="/auth/login">Sign In</a>
      <a class="cta" href="/auth/signup">Launch</a>
    </nav>
  </header>

  <section class="hero">
    <p class="badge"><Sparkles size={13} /> Neural Productivity Suite</p>
    <h1>Build, plan, and execute with an AI operating layer.</h1>
    <p class="sub">
      A multi-page experience designed for people shipping fast: adaptive scheduling, smart capture, focus loops,
      and signal-rich analytics.
    </p>
    <div class="actions">
      <a class="btn-primary" href="/auth/signup">Create Workspace</a>
      <a class="btn-outline" href="/features">Explore Feature Pages</a>
    </div>
    <div class="statline">
      <span><Brain size={14} /> AI Reasoning</span>
      <span><Cpu size={14} /> Real-Time Sync</span>
      <span><Sparkles size={14} /> Agentic Flows</span>
    </div>
  </section>

  <section class="grid">
    {#each cards as card}
      <a
        class="feature-card"
        href={`/features/${card.slug}`}
        on:mousemove={tilt}
        on:mouseleave={resetTilt}
      >
        <div class="glow" style={`background:${card.gradient};`}></div>
        <h2>{card.title}</h2>
        <p>{card.subtitle}</p>
        <span>Open Feature Page →</span>
      </a>
    {/each}
  </section>
</div>

<style>
  :global(body) {
    margin: 0;
    cursor: none;
    background: #0f1723;
    color: #e6edf5;
    font-family: var(--font-apple);
  }

  .neural {
    position: fixed;
    inset: 0;
    z-index: 0;
  }

  .cursor-dot,
  .cursor-ring {
    position: fixed;
    pointer-events: none;
    z-index: 60;
    transform: translate(-50%, -50%);
  }

  .cursor-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #7faad6;
    box-shadow: 0 0 16px rgba(127, 170, 214, 0.55);
  }

  .cursor-ring {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    border: 1px solid rgba(143, 171, 204, 0.6);
    transition: border-color 0.18s ease, width 0.18s ease, height 0.18s ease;
  }

  .cursor-hover {
    width: 38px;
    height: 38px;
    border-color: rgba(170, 191, 216, 0.9);
  }

  .page {
    position: relative;
    z-index: 2;
    max-width: 1120px;
    margin: 0 auto;
    padding: 22px 18px 90px;
  }

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
    border: 1px solid rgba(115, 134, 160, 0.34);
    border-radius: 14px;
    backdrop-filter: blur(9px);
    background: rgba(15, 23, 36, 0.75);
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: #e5edf6;
    text-decoration: none;
    font-weight: 700;
    font-family: var(--font-blackrock);
  }

  .nav {
    display: inline-flex;
    gap: 8px;
    align-items: center;
  }

  .nav a {
    color: #b8c8d8;
    text-decoration: none;
    padding: 8px 10px;
    border-radius: 8px;
  }

  .nav .cta {
    background: linear-gradient(90deg, #4a6c93, #607d9f);
    color: #f1f5f9;
    font-weight: 700;
  }

  .hero {
    margin-top: 34px;
    padding: 34px 20px;
    border: 1px solid rgba(115, 134, 160, 0.3);
    border-radius: 16px;
    background: linear-gradient(140deg, rgba(17, 26, 39, 0.95), rgba(12, 18, 29, 0.95));
  }

  .badge {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    font-size: 0.74rem;
    color: #a9bfd7;
    margin: 0;
    font-family: var(--font-spacex);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-weight: 700;
  }

  .hero h1 {
    margin: 10px 0 0;
    font-size: clamp(2rem, 6vw, 3.6rem);
    line-height: 1.05;
    max-width: 820px;
    font-family: var(--font-blackrock);
  }

  .sub {
    margin: 14px 0 0;
    max-width: 760px;
    color: #aab8c6;
    font-size: 1.04rem;
    line-height: 1.6;
    font-family: var(--font-apple);
  }

  .actions {
    margin-top: 24px;
    display: flex;
    gap: 11px;
    flex-wrap: wrap;
  }

  .btn-primary,
  .btn-outline {
    text-decoration: none;
    border-radius: 10px;
    padding: 11px 14px;
    font-weight: 700;
    font-size: 0.95rem;
    font-family: var(--font-blackrock);
  }

  .btn-primary {
    background: linear-gradient(90deg, #4a6c93, #607d9f);
    color: #f3f7fc;
  }

  .btn-outline {
    border: 1px solid rgba(115, 134, 160, 0.42);
    color: #d3dde8;
    background: rgba(17, 25, 37, 0.68);
  }

  .statline {
    margin-top: 18px;
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    color: #9bafc5;
    font-size: 0.88rem;
    font-family: var(--font-spacex);
  }

  .statline span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .grid {
    margin-top: 16px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }

  .feature-card {
    display: block;
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(115, 134, 160, 0.32);
    border-radius: 15px;
    background: rgba(15, 23, 36, 0.82);
    text-decoration: none;
    color: inherit;
    padding: 17px;
    transition: transform 0.14s ease;
    transform-style: preserve-3d;
  }

  .feature-card .glow {
    position: absolute;
    inset: -90px -70px auto auto;
    width: 180px;
    height: 180px;
    opacity: 0.22;
    filter: blur(46px);
    pointer-events: none;
  }

  .feature-card h2 {
    margin: 0;
    font-size: 1.03rem;
    line-height: 1.3;
    font-family: var(--font-blackrock);
  }

  .feature-card p {
    margin: 8px 0 12px;
    color: #a4b3c4;
    font-size: 0.9rem;
    line-height: 1.52;
    font-family: var(--font-apple);
  }

  .feature-card span {
    color: #b3c8de;
    font-size: 0.84rem;
    font-weight: 700;
  }

  @media (max-width: 980px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 640px) {
    :global(body) {
      cursor: auto;
    }

    .cursor-dot,
    .cursor-ring {
      display: none;
    }

    .top {
      flex-wrap: wrap;
      gap: 10px;
    }

    .hero {
      padding: 24px 14px;
    }

    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
