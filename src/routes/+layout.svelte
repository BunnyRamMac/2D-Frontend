<script>
  import '../app.css';
  import { onMount } from 'svelte';
  import { authStore } from '$lib/stores/auth';
  import { settingsStore } from '$lib/stores/settings';
  import Toast from '$lib/components/ui/Toast.svelte';
  
  onMount(() => {
    // Load saved settings
    settingsStore.loadSettings();
    
    // Check authentication
    authStore.checkAuth();
    
    // Keyboard shortcut for theme switching (Ctrl/Cmd + Shift + T)
    const handleKeyboard = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        settingsStore.cycleTheme();
      }
    };
    
    window.addEventListener('keydown', handleKeyboard);
    
    return () => {
      window.removeEventListener('keydown', handleKeyboard);
    };
  });
</script>

<Toast />
<slot />