<script>
  import { authStore } from '$stores/auth';
  import { toastStore } from '$stores/toast';
  import { validateEmail, validatePassword, validatePhone, validateName } from '$utils/validation';
  import Input from '$components/ui/Input.svelte';
  import PhoneInput from './PhoneInput.svelte';
  import Button from '$components/ui/Button.svelte';
  
  let firstName = '';
  let lastName = '';
  let email = '';
  let phone = '';
  let password = '';
  let confirmPassword = '';
  
  let errors = {};
  let loading = false;
  
  async function handleSubmit() {
    // Reset errors
    errors = {};
    
    // Validate all fields
    const firstNameValidation = validateName(firstName);
    if (!firstNameValidation.valid) {
      errors.firstName = firstNameValidation.error;
    }

    const lastNameValidation = validateName(lastName);
    if (!lastNameValidation.valid) {
      errors.lastName = lastNameValidation.error;
    }
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      errors.email = emailValidation.error;
    }
    
    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
      errors.phone = phoneValidation.error;
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      errors.password = passwordValidation.error;
    }
    
    if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    // Stop if errors
    if (Object.keys(errors).length > 0) {
      return;
    }
    
    loading = true;
    
    const result = await authStore.signup(
      emailValidation.email,
      phoneValidation.phone,
      password,
      firstNameValidation.name,
      lastNameValidation.name
    );
    
    loading = false;
    
    if (!result.success) {
      toastStore.error(result.error || 'Signup failed');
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
  <div class="grid grid-cols-2 gap-3">
    <Input
      label="First Name"
      bind:value={firstName}
      error={errors.firstName}
      placeholder="John"
      required
      autocomplete="given-name"
    />

    <Input
      label="Last Name"
      bind:value={lastName}
      error={errors.lastName}
      placeholder="Doe"
      required
      autocomplete="family-name"
    />
  </div>
  
  <Input
    type="email"
    label="Email"
    bind:value={email}
    error={errors.email}
    placeholder="you@example.com"
    required
    autocomplete="email"
  />
  
  <PhoneInput
    bind:value={phone}
    error={errors.phone}
    required
  />
  
  <Input
    type="password"
    label="Password"
    bind:value={password}
    error={errors.password}
    placeholder="••••••••"
    required
    autocomplete="new-password"
  />
  
  <Input
    type="password"
    label="Confirm Password"
    bind:value={confirmPassword}
    error={errors.confirmPassword}
    placeholder="••••••••"
    required
    autocomplete="new-password"
  />
  
  <div class="text-xs" style="color: var(--text-tertiary);">
    Password must contain:
    <ul class="list-disc list-inside mt-1 space-y-0.5">
      <li>At least 8 characters</li>
      <li>One uppercase letter</li>
      <li>One lowercase letter</li>
      <li>One number</li>
    </ul>
  </div>
  
  <Button type="submit" variant="primary" fullWidth {loading}>
    {loading ? 'Creating Account...' : 'Create Account'}
  </Button>
  
  <p class="text-sm text-center" style="color: var(--text-secondary);">
    Already have an account?
    <a href="/auth/login" class="font-medium" style="color: var(--accent);">
      Sign in
    </a>
  </p>
</form>
