<script>
  import { page } from '$app/stores';
  import Button from '$lib/components/ui/Button.svelte';
  
  $: errorCode = $page.status;
  $: errorMessage = $page.error?.message || 'Something went wrong';
  
  const errorInfo = {
    404: {
      emoji: '🔍',
      title: 'Page Not Found',
      description: 'The page you\'re looking for doesn\'t exist.'
    },
    500: {
      emoji: '⚠️',
      title: 'Server Error',
      description: 'Something went wrong on our end.'
    },
    403: {
      emoji: '🔒',
      title: 'Access Denied',
      description: 'You don\'t have permission to access this page.'
    }
  };
  
  $: info = errorInfo[errorCode] || {
    emoji: '❌',
    title: 'Error',
    description: errorMessage
  };
</script>

<svelte:head>
  <title>{errorCode} - {info.title} | 2Do.AI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4" style="background-color: var(--bg-primary);">
  <div class="text-center max-w-md">
    <p class="text-8xl mb-6">{info.emoji}</p>
    
    <h1 class="text-4xl font-bold mb-2" style="color: var(--text-primary);">
      {info.title}
    </h1>
    
    <p class="text-lg mb-2" style="color: var(--text-secondary);">
      {info.description}
    </p>
    
    {#if errorCode === 404}
      <p class="text-sm mb-8" style="color: var(--text-tertiary);">
        Error code: {errorCode}
      </p>
    {/if}
    
    <div class="flex flex-col sm:flex-row gap-3 justify-center">
      <Button variant="primary" on:click={() => window.history.back()}>
        Go Back
      </Button>
      <Button variant="secondary" on:click={() => window.location.href = '/'}>
        Go Home
      </Button>
    </div>
  </div>
</div>