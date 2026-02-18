<script>
  import { authStore } from '$stores/auth';
  import { settingsStore } from '$stores/settings';
  import { toastStore } from '$stores/toast';
  import Button from '$components/ui/Button.svelte';
  import Input from '$components/ui/Input.svelte';
  import { Sun, Moon, Zap, Bell, Globe, Sparkles } from 'lucide-svelte';
  
  let notificationsEnabled = $settingsStore.notifications;
  let soundEnabled = $settingsStore.sound;
  let aiEnabled = $settingsStore.aiEnabled;
  
  function handleThemeChange(theme) {
    settingsStore.setTheme(theme);
    toastStore.success(`Switched to ${theme} mode`);
  }
  
  function toggleNotifications() {
    settingsStore.toggleNotifications();
    notificationsEnabled = $settingsStore.notifications;
    toastStore.success(notificationsEnabled ? 'Notifications enabled' : 'Notifications disabled');
  }
  
  function toggleSound() {
    settingsStore.toggleSound();
    soundEnabled = $settingsStore.sound;
    toastStore.success(soundEnabled ? 'Sound enabled' : 'Sound disabled');
  }
  
  function toggleAI() {
    settingsStore.toggleAI();
    aiEnabled = $settingsStore.aiEnabled;
    toastStore.success(aiEnabled ? 'AI features enabled' : 'AI features disabled');
  }
</script>

<svelte:head>
  <title>Settings - 2Do.AI</title>
</svelte:head>

<div class="space-y-6 max-w-3xl">
  <h1 class="text-3xl font-bold" style="color: var(--text-primary);">
    Settings
  </h1>
  
  <!-- Account Section -->
  <section class="card p-6">
    <h2 class="text-xl font-bold mb-4" style="color: var(--text-primary);">
      Account
    </h2>
    
    <div class="space-y-4">
      <div>
        <p class="block text-sm font-medium mb-1" style="color: var(--text-secondary);">
          Name
        </p>
        <p class="font-medium" style="color: var(--text-primary);">
          {$authStore.user?.full_name}
        </p>
      </div>
      
      <div>
        <p class="block text-sm font-medium mb-1" style="color: var(--text-secondary);">
          Email
        </p>
        <p class="font-medium" style="color: var(--text-primary);">
          {$authStore.user?.email}
        </p>
      </div>
      
      <div>
        <p class="block text-sm font-medium mb-1" style="color: var(--text-secondary);">
          Phone
        </p>
        <p class="font-medium" style="color: var(--text-primary);">
          {$authStore.user?.phone}
        </p>
      </div>
      
      <div>
        <p class="block text-sm font-medium mb-1" style="color: var(--text-secondary);">
          Plan
        </p>
        <div class="flex items-center gap-2">
          <span class="badge badge-primary">
            {$authStore.user?.plan || 'Free'}
          </span>
          {#if $authStore.user?.plan === 'free'}
            <a href="/pricing" class="text-sm" style="color: var(--accent);">
              Upgrade →
            </a>
          {/if}
        </div>
      </div>
    </div>
  </section>
  
  <!-- Appearance Section -->
  <section class="card p-6">
    <h2 class="text-xl font-bold mb-4" style="color: var(--text-primary);">
      Appearance
    </h2>
    
    <div class="space-y-4">
      <div>
        <p class="block text-sm font-medium mb-3" style="color: var(--text-secondary);">
          Theme
        </p>
        <div class="grid grid-cols-3 gap-3">
          <button
            on:click={() => handleThemeChange('light')}
            class="card p-4 flex flex-col items-center gap-2 hover:shadow-md transition"
            class:ring-2={$settingsStore.theme === 'light'}
            style={$settingsStore.theme === 'light' ? 'border-color: var(--accent);' : ''}
          >
            <Sun size={24} />
            <span class="text-sm font-medium">Light</span>
          </button>
          
          <button
            on:click={() => handleThemeChange('dark')}
            class="card p-4 flex flex-col items-center gap-2 hover:shadow-md transition"
            class:ring-2={$settingsStore.theme === 'dark'}
            style={$settingsStore.theme === 'dark' ? 'border-color: var(--accent);' : ''}
          >
            <Moon size={24} />
            <span class="text-sm font-medium">Dark</span>
          </button>
          
          <button
            on:click={() => handleThemeChange('focus')}
            class="card p-4 flex flex-col items-center gap-2 hover:shadow-md transition"
            class:ring-2={$settingsStore.theme === 'focus'}
            style={$settingsStore.theme === 'focus' ? 'border-color: var(--accent);' : ''}
          >
            <Zap size={24} />
            <span class="text-sm font-medium">Focus</span>
          </button>
        </div>
      </div>
    </div>
  </section>
  
  <!-- Preferences Section -->
  <section class="card p-6">
    <h2 class="text-xl font-bold mb-4" style="color: var(--text-primary);">
      Preferences
    </h2>
    
    <div class="space-y-4">
      <label class="flex items-center justify-between cursor-pointer">
        <div class="flex items-center gap-3">
          <Bell size={20} style="color: var(--text-secondary);" />
          <div>
            <p class="font-medium" style="color: var(--text-primary);">
              Notifications
            </p>
            <p class="text-sm" style="color: var(--text-tertiary);">
              Receive push notifications for due tasks
            </p>
          </div>
        </div>
        <input
          type="checkbox"
          checked={notificationsEnabled}
          on:change={toggleNotifications}
          class="w-12 h-6 rounded-full appearance-none cursor-pointer transition"
          style="
            background-color: {notificationsEnabled ? 'var(--accent)' : 'var(--border)'};
          "
        />
      </label>
      
      <label class="flex items-center justify-between cursor-pointer">
        <div class="flex items-center gap-3">
          <Globe size={20} style="color: var(--text-secondary);" />
          <div>
            <p class="font-medium" style="color: var(--text-primary);">
              Sound Effects
            </p>
            <p class="text-sm" style="color: var(--text-tertiary);">
              Play sounds for task completion
            </p>
          </div>
        </div>
        <input
          type="checkbox"
          checked={soundEnabled}
          on:change={toggleSound}
          class="w-12 h-6 rounded-full appearance-none cursor-pointer transition"
          style="
            background-color: {soundEnabled ? 'var(--accent)' : 'var(--border)'};
          "
        />
      </label>
      
      <label class="flex items-center justify-between cursor-pointer">
        <div class="flex items-center gap-3">
          <Sparkles size={20} style="color: var(--text-secondary);" />
          <div>
            <p class="font-medium" style="color: var(--text-primary);">
              AI Features
            </p>
            <p class="text-sm" style="color: var(--text-tertiary);">
              Enable smart scheduling and suggestions
            </p>
          </div>
        </div>
        <input
          type="checkbox"
          checked={aiEnabled}
          on:change={toggleAI}
          class="w-12 h-6 rounded-full appearance-none cursor-pointer transition"
          style="
            background-color: {aiEnabled ? 'var(--accent)' : 'var(--border)'};
          "
        />
      </label>
    </div>
  </section>
  
  <!-- Danger Zone -->
  <section class="card p-6 border-red-200 dark:border-red-800">
    <h2 class="text-xl font-bold mb-4" style="color: var(--error);">
      Danger Zone
    </h2>
    
    <div class="space-y-3">
      <Button variant="danger" on:click={authStore.logout} fullWidth>
        Sign Out
      </Button>
      
      <Button variant="secondary" fullWidth>
        Delete Account
      </Button>
    </div>
  </section>
</div>

<style>
  input[type="checkbox"] {
    position: relative;
  }
  
  input[type="checkbox"]::before {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: white;
    top: 2px;
    left: 2px;
    transition: transform 0.2s;
  }
  
  input[type="checkbox"]:checked::before {
    transform: translateX(24px);
  }
</style>
