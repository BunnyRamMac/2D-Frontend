<script>
  import { formatPhoneInput } from '$utils/phone';
  
  export let value = '';
  export let error = '';
  export let disabled = false;
  export let required = false;
  
  let displayValue = '';
  
  function handleInput(e) {
    const input = e.target.value;
    displayValue = formatPhoneInput(input);
    value = displayValue.replace(/\s/g, '');
  }
  
  $: if (value && !displayValue) {
    displayValue = formatPhoneInput(value);
  }
</script>

<div class="w-full">
  <label for="phone" class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">
    Phone Number
    {#if required}
      <span style="color: var(--error);">*</span>
    {/if}
  </label>
  
  <div class="flex gap-2">
    <div class="input flex items-center justify-center px-3 w-20 bg-opacity-50" style="background-color: var(--bg-secondary);">
      <span style="color: var(--text-primary);">+91</span>
    </div>
    
    <input
      id="phone"
      type="tel"
      bind:value={displayValue}
      on:input={handleInput}
      placeholder="98765 43210"
      {disabled}
      {required}
      maxlength="11"
      class="input flex-1"
      class:border-error={error}
    />
  </div>
  
  {#if error}
    <p class="text-sm mt-1" style="color: var(--error);">
      {error}
    </p>
  {/if}
  
  <p class="text-xs mt-1" style="color: var(--text-tertiary);">
    We'll send an OTP to this number via WhatsApp
  </p>
</div>

<style>
  .border-error {
    border-color: var(--error) !important;
  }
</style>