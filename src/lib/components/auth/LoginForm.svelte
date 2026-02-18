  <script>
  import { authStore } from '$stores/auth';
  import { toastStore } from '$stores/toast';
  import { validateEmail, validatePhone, validatePassword } from '$utils/validation';
  import Input from '$components/ui/Input.svelte';
  import Button from '$components/ui/Button.svelte';
  
  let identifier = ''; // Email or Phone
  let password = '';
  
  let errors = {};
  let loading = false;
  
  async function handleSubmit() {
    errors = {};
    
    // Validate identifier (email or phone)
    const isEmail = identifier.includes('@');
    let validIdentifier;
    
    if (isEmail) {
      const emailValidation = validateEmail(identifier);
      if (!emailValidation.valid) {
        errors.identifier = emailValidation.error;
        return;
      }
      validIdentifier = emailValidation.email;
    } else {
      const phoneValidation = validatePhone(identifier);
      if (!phoneValidation.valid) {
        errors.identifier = phoneValidation.error;
        return;
      }
      validIdentifier = phoneValidation.phone;
    }
    
    // Validate password
    if (!password) {
      errors.password = 'Password is required';
      return;
    }
    
    loading = true;
    
    const result = await authStore.login(validIdentifier, password);
    
    loading = false;
    
    if (!result.success) {
      toastStore.error(result.error || 'Login failed');
    } else {
      if (result.warning && result.dev_otp) {
        toastStore.success(`OTP generated (${result.dev_otp}). Delivery providers unavailable.`);
      } else {
        toastStore.success('OTP sent! Check your WhatsApp and Email');
      }
    }
  }
</script>

<form on:submit|preventDefault={handleSubmit} class="space-y-4">
  <Input
    label="Email or Phone"
    bind:value={identifier}
    error={errors.identifier}
    placeholder="you@example.com or 9876543210"
    required
    autocomplete="username"
  />
  
  <Input
    type="password"
    label="Password"
    bind:value={password}
    error={errors.password}
    placeholder="••••••••"
    required
    autocomplete="current-password"
  />
  
  <div class="flex items-center justify-between">
    <label class="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" class="rounded" />
      <span class="text-sm" style="color: var(--text-secondary);">
        Remember me
      </span>
    </label>
    
    <a href="/auth/forgot-password" class="text-sm" style="color: var(--accent);">
      Forgot password?
    </a>
  </div>
  
  <Button type="submit" variant="primary" fullWidth {loading}>
    {loading ? 'Signing in...' : 'Sign in'}
  </Button>
  
  <p class="text-sm text-center" style="color: var(--text-secondary);">
    Don't have an account?
    <a href="/auth/signup" class="font-medium" style="color: var(--accent);">
      Sign up
    </a>
  </p>
</form>
