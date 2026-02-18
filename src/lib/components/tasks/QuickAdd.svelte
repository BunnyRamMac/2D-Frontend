<script>
  import { tasksStore } from '$stores/tasks';
  import { toastStore } from '$stores/toast';
  import { Plus, Sparkles } from 'lucide-svelte';
  import Button from '$components/ui/Button.svelte';
  
  let input = '';
  let loading = false;
  let useAI = true;
  
  async function handleSubmit() {
    if (!input.trim()) return;
    
    loading = true;
    
    const result = await tasksStore.create({
      title: input.trim(),
      use_ai_scheduling: useAI
    });
    
    loading = false;
    
    if (result.success) {
      input = '';
      toastStore.success('Task created!');
      
      if (useAI && result.task.ai_scheduled) {
        toastStore.info('AI scheduled this task optimally', 3000);
      }
    } else {
      toastStore.error(result.error || 'Failed to create task');
    }
  }
  
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }
</script>

<div class="card p-4 mb-6">
  <form on:submit|preventDefault={handleSubmit}>
    <div class="flex gap-2">
      <input
        type="text"
        bind:value={input}
        on:keydown={handleKeyDown}
        placeholder="What do you need to do?"
        disabled={loading}
        class="input flex-1"
        autocomplete="off"
      />
      
      <Button type="submit" variant="primary" {loading} disabled={!input.trim()}>
        <Plus size={20} />
        Add
      </Button>
    </div>
    
    <label class="flex items-center gap-2 mt-3 cursor-pointer">
      <input 
        type="checkbox" 
        bind:checked={useAI}
        class="rounded"
        style="accent-color: var(--accent);"
      />
      <span class="text-sm flex items-center gap-1.5" style="color: var(--text-secondary);">
        <Sparkles size={14} />
        Use AI to schedule optimally
      </span>
    </label>
  </form>
</div>