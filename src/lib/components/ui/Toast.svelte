<script>
  import { toastStore } from '$stores/toast';
  import { fade, fly } from 'svelte/transition';
  import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-svelte';
  
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertTriangle,
    info: Info
  };
  
  const colors = {
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
  };
  
  const iconColors = {
    success: 'text-green-600 dark:text-green-400',
    error: 'text-red-600 dark:text-red-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    info: 'text-blue-600 dark:text-blue-400'
  };
</script>

<div class="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
  {#each $toastStore as toast (toast.id)}
    <div
      transition:fly={{ y: -20, duration: 300 }}
      class="flex items-start gap-3 p-4 rounded-lg border shadow-lg {colors[toast.type]}"
    >
      <svelte:component 
        this={icons[toast.type]} 
        size={20} 
        class={iconColors[toast.type]}
      />
      <p class="flex-1 text-sm" style="color: var(--text-primary);">
        {toast.message}
      </p>
      <button
        on:click={() => toastStore.dismiss(toast.id)}
        class="p-0.5 hover:bg-black/5 rounded transition"
      >
        <X size={16} />
      </button>
    </div>
  {/each}
</div>