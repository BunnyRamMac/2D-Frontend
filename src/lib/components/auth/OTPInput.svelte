<script>
  export let value = '';
  export let length = 6;
  export let error = '';
  export let disabled = false;
  
  let inputs = [];
  let values = Array(length).fill('');
  
  function handleInput(index, e) {
    const val = e.target.value;
    
    // Only allow numbers
    if (val && !/^\d$/.test(val)) {
      e.target.value = '';
      return;
    }
    
    values[index] = val;
    value = values.join('');
    
    // Auto-focus next input
    if (val && index < length - 1) {
      inputs[index + 1]?.focus();
    }
  }
  
  function handleKeyDown(index, e) {
    // Backspace: move to previous input
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputs[index - 1]?.focus();
    }
    
    // Arrow keys navigation
    if (e.key === 'ArrowLeft' && index > 0) {
      inputs[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputs[index + 1]?.focus();
    }
  }
  
  function handlePaste(e) {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    
    if (!/^\d+$/.test(pastedData)) return;
    
    const digits = pastedData.split('');
    digits.forEach((digit, i) => {
      if (i < length) {
        values[i] = digit;
        if (inputs[i]) {
          inputs[i].value = digit;
        }
      }
    });
    
    value = values.join('');
    
    // Focus last filled input or first empty
    const lastIndex = Math.min(digits.length, length - 1);
    inputs[lastIndex]?.focus();
  }
</script>

<div class="w-full">
  <p class="block text-sm font-medium mb-3 text-center" style="color: var(--text-primary);">
    Enter 6-digit OTP
  </p>
  
  <div class="flex gap-2 justify-center mb-2">
    {#each Array(length) as _, index}
      <input
        bind:this={inputs[index]}
        type="text"
        inputmode="numeric"
        maxlength="1"
        {disabled}
        on:input={(e) => handleInput(index, e)}
        on:keydown={(e) => handleKeyDown(index, e)}
        on:paste={handlePaste}
        class="w-12 h-14 text-center text-2xl font-bold rounded-lg border-2 transition-all"
        class:border-error={error}
        class:border-accent={values[index] && !error}
        style="
          background-color: var(--bg-primary);
          border-color: {error ? 'var(--error)' : values[index] ? 'var(--accent)' : 'var(--border)'};
          color: var(--text-primary);
        "
      />
    {/each}
  </div>
  
  {#if error}
    <p class="text-sm text-center" style="color: var(--error);">
      {error}
    </p>
  {/if}
  
  <p class="text-xs text-center mt-2" style="color: var(--text-tertiary);">
    Check your WhatsApp and Email for the code
  </p>
</div>

<style>
  input:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
  }
  
  .border-error {
    border-color: var(--error) !important;
  }
  
  .border-accent {
    border-color: var(--accent) !important;
  }
</style>
