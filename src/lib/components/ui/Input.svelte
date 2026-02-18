<script>
  export let type = 'text';
  export let value = '';
  export let placeholder = '';
  export let disabled = false;
  export let error = '';
  export let label = '';
  export let required = false;
  export let autocomplete = 'off';
  export let id = `input-${Math.random().toString(36).substr(2, 9)}`;
</script>

<div class="w-full">
  {#if label}
    <label for={id} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">
      {label}
      {#if required}
        <span style="color: var(--error);">*</span>
      {/if}
    </label>
  {/if}
  
  {#if type === 'text'}
    <input
      {id}
      type="text"
      bind:value
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'email'}
    <input
      {id}
      type="email"
      bind:value
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'tel'}
    <input
      {id}
      type="tel"
      bind:value
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'password'}
    <input
      {id}
      type="password"
      bind:value
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'number'}
    <input
      {id}
      type="number"
      bind:value
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else if type === 'datetime-local'}
    <input
      {id}
      type="datetime-local"
      bind:value
      {disabled}
      {required}
      class="input"
      class:border-error={error}
      on:input
      on:change
      on:focus
      on:blur
    />
  {:else}
    <input
      {id}
      type={type}
      value={value}
      {placeholder}
      {disabled}
      {required}
      {autocomplete}
      class="input"
      class:border-error={error}
      on:input={(e) => (value = e.currentTarget.value)}
      on:input
      on:change
      on:focus
      on:blur
    />
  {/if}
  
  {#if error}
    <p class="text-sm mt-1" style="color: var(--error);">
      {error}
    </p>
  {/if}
</div>

<style>
  .border-error {
    border-color: var(--error) !important;
  }
</style>
