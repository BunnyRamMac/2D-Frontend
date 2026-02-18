<script>
  import { goto } from '$app/navigation';
  import { authStore } from '$stores/auth';
  import { toastStore } from '$stores/toast';
  import { apiCall } from '$utils/api';
  import Button from '$components/ui/Button.svelte';
  
  const roles = [
    { 
      value: 'student', 
      icon: '🎓', 
      title: 'Student',
      description: 'Manage homework, exams, and study schedules'
    },
    { 
      value: 'personal', 
      icon: '🏠', 
      title: 'Personal',
      description: 'Organize daily life and personal goals'
    },
    { 
      value: 'professional', 
      icon: '💼', 
      title: 'Professional',
      description: 'Manage work projects and deadlines'
    },
    { 
      value: 'enterprise', 
      icon: '🏢', 
      title: 'Enterprise',
      description: 'Team collaboration and productivity'
    }
  ];
  
  let selectedRole = '';
  let loading = false;
  
  async function handleComplete() {
    if (!selectedRole) {
      toastStore.error('Please select a role');
      return;
    }
    
    loading = true;
    
    try {
      await apiCall('/api/users/profile', {
        method: 'PATCH',
        body: { role: selectedRole }
      });
      
      toastStore.success('Welcome to 2Do.AI! 🎉');
      goto('/app/dashboard');
    } catch (error) {
      toastStore.error('Failed to save preferences');
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>Choose Role - 2Do.AI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);">
  <div class="w-full max-w-3xl">
    <div class="text-center mb-8">
      <img src="/logo.svg" alt="2Do.AI" class="h-16 w-16 mx-auto mb-4" />
      <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">
        How will you use 2Do.AI?
      </h1>
      <p style="color: var(--text-secondary);">
        We'll customize your experience based on your role
      </p>
    </div>
    
    <div class="card p-6">
      <div class="grid md:grid-cols-2 gap-4 mb-6">
        {#each roles as role}
          <button
            on:click={() => selectedRole = role.value}
            class="card p-6 hover:shadow-md transition-all text-left"
            class:ring-2={selectedRole === role.value}
            style={selectedRole === role.value ? 'border-color: var(--accent);' : ''}
          >
            <div class="text-5xl mb-3">{role.icon}</div>
            <h3 class="text-lg font-bold mb-1" style="color: var(--text-primary);">
              {role.title}
            </h3>
            <p class="text-sm" style="color: var(--text-tertiary);">
              {role.description}
            </p>
          </button>
        {/each}
      </div>
      
      <Button 
        variant="primary" 
        fullWidth 
        on:click={handleComplete}
        {loading}
        disabled={!selectedRole}
      >
        {loading ? 'Setting up...' : 'Complete Setup'}
      </Button>
    </div>
    
    <div class="text-center mt-4">
      <p class="text-sm" style="color: var(--text-tertiary);">
        Step 2 of 2
      </p>
    </div>
  </div>
</div>