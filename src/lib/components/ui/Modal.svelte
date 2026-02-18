<script>
  export let open = false;
  export let title = '';
  export let size = 'md'; // sm, md, lg, xl
  
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl'
  };
  
  function handleEscape(e) {
    if (e.key === 'Escape') {
      open = false;
    }
  }
</script>

<svelte:window on:keydown={handleEscape} />

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
    role="dialog"
    aria-modal="true"
  >
    <button
      type="button"
      class="absolute inset-0 cursor-default"
      aria-label="Close modal"
      on:click={() => (open = false)}
    ></button>
    <div class="card p-6 w-full {sizeClasses[size]} animate-slide-up relative z-10">
      {#if title}
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold" style="color: var(--text-primary);">
            {title}
          </h2>
          <button
            on:click={() => open = false}
            class="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
            aria-label="Close"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      {/if}
      
      <div>
        <slot />
      </div>
    </div>
  </div>
{/if}
