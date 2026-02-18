<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { authStore } from '$stores/auth';
  import { tasksStore } from '$stores/tasks';
  import Navbar from '$components/layout/Navbar.svelte';
  import Sidebar from '$components/layout/Sidebar.svelte';
  import LoadingSpinner from '$components/ui/LoadingSpinner.svelte';
  
  let sidebarOpen = true;
  let loading = true;

  onMount(async () => {
    // Check authentication
    if (!$authStore.isAuthenticated) {
      if (!$authStore.loading) {
        goto('/auth/login');
        return;
      }
      // Wait for auth check
      const unsubscribe = authStore.subscribe(state => {
        if (!state.loading) {
          unsubscribe();
          if (!state.isAuthenticated) {
            goto('/auth/login');
          }
        }
      });
      
      // Timeout fallback
      setTimeout(() => {
        if (!$authStore.isAuthenticated) {
          goto('/auth/login');
        }
      }, 3000);
    }
    
    // Load user data
    await tasksStore.load();
    
    loading = false;
  });
</script>

{#if loading || $authStore.loading}
  <div class="min-h-screen flex items-center justify-center" style="background-color: var(--bg-primary);">
    <LoadingSpinner size="lg" message="Loading your workspace..." />
  </div>
{:else}
  <div class="min-h-screen flex flex-col" style="background-color: var(--bg-primary);">
    <Navbar bind:sidebarOpen />
    
    <div class="flex flex-1 overflow-hidden">
      <Sidebar bind:open={sidebarOpen} />
      
      <main class="flex-1 overflow-y-auto p-6">
        <div class="max-w-7xl mx-auto">
          <slot />
        </div>
      </main>
    </div>
  </div>
{/if}