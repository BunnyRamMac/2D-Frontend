<script>
  import { goto } from '$app/navigation';
  import { settingsStore } from '$stores/settings';
  import { toastStore } from '$stores/toast';
  import Button from '$components/ui/Button.svelte';
  
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা', flag: '🇮🇳' }
  ];
  
  let selectedLanguage = 'en';
  
  function handleContinue() {
    settingsStore.setLanguage(selectedLanguage);
    toastStore.success('Language preference saved');
    goto('/onboarding/role');
  }
</script>

<svelte:head>
  <title>Choose Language - 2Do.AI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);">
  <div class="w-full max-w-2xl">
    <div class="text-center mb-8">
      <img src="/logo.svg" alt="2Do.AI" class="h-16 w-16 mx-auto mb-4" />
      <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">
        Choose Your Language
      </h1>
      <p style="color: var(--text-secondary);">
        Select your preferred language for 2Do.AI
      </p>
    </div>
    
    <div class="card p-6">
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {#each languages as lang}
          <button
            type="button"
            on:click={() => selectedLanguage = lang.code}
            class="card p-4 hover:shadow-md transition-all"
            class:ring-2={selectedLanguage === lang.code}
            style={selectedLanguage === lang.code ? 'border-color: var(--accent);' : ''}
          >
            <div class="text-4xl mb-2">{lang.flag}</div>
            <p class="font-medium" style="color: var(--text-primary);">
              {lang.name}
            </p>
          </button>
        {/each}
      </div>
      
      <Button variant="primary" fullWidth on:click={handleContinue}>
        Continue
      </Button>
    </div>
    
    <div class="text-center mt-4">
      <p class="text-sm" style="color: var(--text-tertiary);">
        Step 1 of 2
      </p>
    </div>
  </div>
</div>