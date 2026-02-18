<script>
  import LoginForm from '$lib/components/auth/LoginForm.svelte';
</script>

<svelte:head>
  <title>Sign In - 2Do.AI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <a href="/" class="inline-flex items-center gap-2 mb-4">
        <img src="/logo.svg" alt="2Do.AI" class="h-12 w-12" />
        <span class="text-3xl font-bold" style="color: var(--text-primary);">2Do.AI</span>
      </a>
      <h1 class="text-2xl font-bold mb-2" style="color: var(--text-primary);">
        Welcome back
      </h1>
      <p style="color: var(--text-secondary);">
        Sign in to continue planning
      </p>
    </div>
    
    <div class="card p-8">
      <LoginForm />
    </div>
  </div>
</div>