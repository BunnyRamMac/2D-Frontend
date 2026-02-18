<script>
  import { authStore } from '$lib/stores/auth';
  import { toastStore } from '$lib/stores/toast';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  import OTPInput from '$lib/components/auth/OTPInput.svelte';
  import Button from '$lib/components/ui/Button.svelte';
  
  let otp = '';
  let error = '';
  let loading = false;
  let resending = false;
  let countdown = 60;
  let canResend = false;
  
  onMount(() => {
    // Redirect if no pending verification
    if (!$authStore.pendingVerification) {
      goto('/auth/login');
      return;
    }
    
    // Start countdown
    const interval = setInterval(() => {
      countdown--;
      if (countdown <= 0) {
        canResend = true;
        clearInterval(interval);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  });
  
  async function handleVerify() {
    if (otp.length !== 6) {
      error = 'Please enter a 6-digit code';
      return;
    }
    
    error = '';
    loading = true;
    
    const result = await authStore.verifyOTP(otp);
    
    loading = false;
    
    if (!result.success) {
      error = result.error || 'Invalid OTP';
      otp = '';
    }
  }
  
  async function handleResend() {
    resending = true;
    
    const result = await authStore.resendOTP();
    
    resending = false;
    
    if (result.success) {
      if (result.warning && result.dev_otp) {
        toastStore.success(`OTP regenerated (${result.dev_otp}). Delivery providers unavailable.`);
      } else {
        toastStore.success('New OTP sent!');
      }
      countdown = 60;
      canResend = false;
      
      const interval = setInterval(() => {
        countdown--;
        if (countdown <= 0) {
          canResend = true;
          clearInterval(interval);
        }
      }, 1000);
    } else {
      toastStore.error(result.error || 'Failed to resend OTP');
    }
  }
  
  $: if (otp.length === 6 && !loading) {
    handleVerify();
  }
</script>

<svelte:head>
  <title>Verify OTP - 2Do.AI</title>
</svelte:head>

<div class="min-h-screen flex items-center justify-center p-4" style="background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <a href="/" class="inline-flex items-center gap-2 mb-4">
        <img src="/logo.svg" alt="2Do.AI" class="h-12 w-12" />
        <span class="text-3xl font-bold" style="color: var(--text-primary);">2Do.AI</span>
      </a>
      <h1 class="text-2xl font-bold mb-2" style="color: var(--text-primary);">
        Verify your account
      </h1>
      <p style="color: var(--text-secondary);">
        We sent a 6-digit code to your WhatsApp and Email
      </p>
    </div>
    
    <div class="card p-8">
      {#if $authStore.pendingVerification?.devOtp}
        <div
          class="mb-4 rounded-lg border px-3 py-2 text-sm"
          style="border-color: var(--accent); color: var(--text-primary); background-color: var(--bg-secondary);"
        >
          Dev OTP (delivery unavailable): <strong>{$authStore.pendingVerification.devOtp}</strong>
        </div>
      {/if}

      <OTPInput bind:value={otp} {error} disabled={loading} />
      
      <div class="mt-6 text-center">
        {#if canResend}
          <button
            on:click={handleResend}
            disabled={resending}
            class="text-sm font-medium"
            style="color: var(--accent);"
          >
            {resending ? 'Sending...' : 'Resend OTP'}
          </button>
        {:else}
          <p class="text-sm" style="color: var(--text-tertiary);">
            Resend available in {countdown}s
          </p>
        {/if}
      </div>
      
      <button
        on:click={() => goto('/auth/login')}
        class="w-full mt-4 text-sm"
        style="color: var(--text-secondary);"
      >
        ← Back to login
      </button>
    </div>
  </div>
</div>
