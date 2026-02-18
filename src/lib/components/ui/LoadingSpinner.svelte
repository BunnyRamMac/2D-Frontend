<script>
  export let size = 'md'; // sm, md, lg
  export let message = '';
  
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };
</script>

<div class="flex flex-col items-center justify-center gap-3">
  <div class="animate-spin rounded-full {sizeClasses[size]} border-b-2" style="border-color: var(--accent);"></div>
  {#if message}
    <p class="text-sm" style="color: var(--text-secondary);">
      {message}
    </p>
  {/if}
</div>