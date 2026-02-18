<script>
  import { authStore } from '$stores/auth';
  import { settingsStore } from '$stores/settings';
  import ThemeSwitcher from './ThemeSwitcher.svelte';
  import { Menu, Bell, User } from 'lucide-svelte';
  
  export let sidebarOpen = true;
  
  let showUserMenu = false;
</script>

<nav class="h-16 border-b flex items-center justify-between px-4" style="background-color: var(--bg-primary); border-color: var(--border);">
  <!-- Left side -->
  <div class="flex items-center gap-4">
    <button
      on:click={() => sidebarOpen = !sidebarOpen}
      class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition lg:hidden"
      aria-label="Toggle sidebar"
    >
      <Menu size={20} />
    </button>
    
    <div class="flex items-center gap-2">
      <img src="/logo.svg" alt="2Do.AI" class="h-8 w-8" />
      <span class="text-xl font-bold hidden sm:block" style="color: var(--text-primary);">
        2Do.AI
      </span>
    </div>
  </div>
  
  <!-- Right side -->
  <div class="flex items-center gap-2">
    <ThemeSwitcher />
    
    <button
      class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition relative"
      aria-label="Notifications"
    >
      <Bell size={20} />
      <span class="absolute top-1 right-1 w-2 h-2 rounded-full" style="background-color: var(--error);"></span>
    </button>
    
    <div class="relative">
      <button
        on:click={() => showUserMenu = !showUserMenu}
        class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
        aria-label="User menu"
      >
        {#if $authStore.user?.avatar_url}
          <img src={$authStore.user.avatar_url} alt="Avatar" class="w-6 h-6 rounded-full" />
        {:else}
          <User size={20} />
        {/if}
      </button>
      
      {#if showUserMenu}
        <div 
          class="absolute right-0 mt-2 w-48 card p-2 shadow-lg z-50 animate-slide-down"
        >
          <div class="px-3 py-2 border-b" style="border-color: var(--border);">
            <p class="font-medium" style="color: var(--text-primary);">
              {$authStore.user?.full_name || 'User'}
            </p>
            <p class="text-sm" style="color: var(--text-tertiary);">
              {$authStore.user?.email}
            </p>
          </div>
          
          <a href="/app/settings" class="block px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition">
            Settings
          </a>
          <button
            on:click={authStore.logout}
            class="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
            style="color: var(--error);"
          >
            Sign out
          </button>
        </div>
      {/if}
    </div>
  </div>
</nav>

<svelte:window on:click={(e) => {
  if (!e.target.closest('[aria-label="User menu"]')) {
    showUserMenu = false;
  }
}} />
