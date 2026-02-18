<script>
  import { settingsStore } from '$stores/settings';
  import { Sun, Moon, Zap } from 'lucide-svelte';
  
  const themes = [
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'dark', icon: Moon, label: 'Dark' },
    { value: 'focus', icon: Zap, label: 'Focus' }
  ];
  
  let showMenu = false;
  
  function selectTheme(theme) {
    settingsStore.setTheme(theme);
    showMenu = false;
  }
  
  $: currentTheme = themes.find(t => t.value === $settingsStore.theme);
</script>

<div class="relative">
  <button
    on:click={() => showMenu = !showMenu}
    class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
    aria-label="Change theme"
    title="Theme: {currentTheme?.label}"
  >
    <svelte:component this={currentTheme?.icon || Sun} size={20} />
  </button>
  
  {#if showMenu}
    <div class="absolute right-0 mt-2 card p-2 shadow-lg z-50 w-36 animate-slide-down">
      {#each themes as theme}
        <button
          on:click={() => selectTheme(theme.value)}
          class="w-full flex items-center gap-2 px-3 py-2 text-sm rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          class:font-semibold={$settingsStore.theme === theme.value}
          style="color: {$settingsStore.theme === theme.value ? 'var(--accent)' : 'var(--text-primary)'};"
        >
          <svelte:component this={theme.icon} size={16} />
          {theme.label}
        </button>
      {/each}
    </div>
  {/if}
</div>

<svelte:window on:click={(e) => {
  if (!e.target.closest('[aria-label="Change theme"]')) {
    showMenu = false;
  }
}} />
