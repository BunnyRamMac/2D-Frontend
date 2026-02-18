<script>
  export let type = 'button';
  export let variant = 'primary'; // primary, secondary, danger
  export let size = 'md'; // sm, md, lg
  export let disabled = false;
  export let loading = false;
  export let fullWidth = false;
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
</script>

<button
  {type}
  {disabled}
  class="btn btn-{variant} {sizeClasses[size]} {fullWidth ? 'w-full' : ''}"
  class:opacity-50={loading}
  on:click
>
  {#if loading}
    <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
  {/if}
  <slot />
</button>