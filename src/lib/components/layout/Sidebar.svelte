<script>
  import { page } from '$app/stores';
  import { Home, CheckSquare, Calendar, Settings, BarChart3 } from 'lucide-svelte';
  
  export let open = true;
  
  const navItems = [
    { href: '/app/dashboard', label: 'Dashboard', icon: Home },
    { href: '/app/tasks', label: 'Tasks', icon: CheckSquare },
    { href: '/app/calendar', label: 'Calendar', icon: Calendar },
    { href: '/app/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/app/settings', label: 'Settings', icon: Settings }
  ];
  
  $: currentPath = $page.url.pathname;
</script>

<aside 
  class="border-r h-full transition-all duration-300 flex flex-col"
  class:w-64={open}
  class:w-0={!open}
  class:lg:w-64={!open}
  style="background-color: var(--bg-primary); border-color: var(--border);"
>
  <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
    {#each navItems as item}
      <a
        href={item.href}
        class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
        class:active={currentPath === item.href}
        style="
          color: {currentPath === item.href ? 'var(--accent)' : 'var(--text-primary)'};
          background-color: {currentPath === item.href ? 'var(--bg-secondary)' : 'transparent'};
        "
      >
        <svelte:component this={item.icon} size={20} />
        <span class="font-medium">{item.label}</span>
      </a>
    {/each}
  </nav>
  
  <div class="p-4 border-t" style="border-color: var(--border);">
    <div class="card p-3">
      <p class="text-xs font-medium mb-1" style="color: var(--text-primary);">
        Free Plan
      </p>
      <p class="text-xs mb-2" style="color: var(--text-tertiary);">
        5 tasks remaining this month
      </p>
      <a href="/pricing" class="text-xs font-medium" style="color: var(--accent);">
        Upgrade to Pro →
      </a>
    </div>
  </div>
</aside>

<style>
  .active {
    font-weight: 600;
  }
</style>
