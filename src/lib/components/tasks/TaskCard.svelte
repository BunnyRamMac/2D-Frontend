<script>
  import { tasksStore } from '$stores/tasks';
  import { toastStore } from '$stores/toast';
  import { formatDate, getRelativeTime, isOverdue } from '$utils/date';
  import { CheckCircle, Circle, Clock, Trash2, Edit } from 'lucide-svelte';
  
  export let task;
  
  let loading = false;
  
  const priorityColors = {
    low: 'text-blue-600 dark:text-blue-400',
    medium: 'text-yellow-600 dark:text-yellow-400',
    high: 'text-orange-600 dark:text-orange-400',
    urgent: 'text-red-600 dark:text-red-400'
  };
  
  const categoryIcons = {
    work: '💼',
    study: '📚',
    personal: '🏠',
    health: '💪',
    other: '📌'
  };
  
  async function toggleComplete() {
    loading = true;
    const result = await tasksStore.toggleComplete(task.id);
    loading = false;
    
    if (!result.success) {
      toastStore.error(result.error || 'Failed to update task');
    } else {
      toastStore.success(task.status === 'done' ? 'Task completed! 🎉' : 'Task reopened');
    }
  }
  
  async function deleteTask() {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    const result = await tasksStore.delete(task.id);
    if (!result.success) {
      toastStore.error(result.error || 'Failed to delete task');
    } else {
      toastStore.success('Task deleted');
    }
  }
  
  $: isDone = task.status === 'done';
  $: isLate = task.due_date && isOverdue(task.due_date) && !isDone;
</script>

<div 
  class="card p-4 hover:shadow-md transition-all"
  class:opacity-60={isDone}
  class:border-l-4={isLate}
  style={isLate ? 'border-left-color: var(--error);' : ''}
>
  <div class="flex items-start gap-3">
    <!-- Checkbox -->
    <button
      on:click={toggleComplete}
      disabled={loading}
      class="mt-0.5 transition-transform hover:scale-110"
      aria-label={isDone ? 'Mark as incomplete' : 'Mark as complete'}
    >
      {#if loading}
        <div class="animate-spin rounded-full h-5 w-5 border-b-2" style="border-color: var(--accent);"></div>
      {:else if isDone}
        <CheckCircle size={20} style="color: var(--success);" />
      {:else}
        <Circle size={20} style="color: var(--text-tertiary);" />
      {/if}
    </button>
    
    <!-- Content -->
    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-2 mb-1">
        <h3 
          class="font-medium"
          class:line-through={isDone}
          style="color: var(--text-primary);"
        >
          {task.title}
        </h3>
        
        <div class="flex items-center gap-1 flex-shrink-0">
          <button
            on:click={deleteTask}
            class="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition"
            aria-label="Delete task"
          >
            <Trash2 size={16} style="color: var(--error);" />
          </button>
        </div>
      </div>
      
      {#if task.description}
        <p 
          class="text-sm mb-2 line-clamp-2"
          style="color: var(--text-secondary);"
        >
          {task.description}
        </p>
      {/if}
      
      <!-- Metadata -->
      <div class="flex flex-wrap items-center gap-3 text-xs">
        {#if task.category}
          <span class="badge badge-secondary">
            {categoryIcons[task.category] || '📌'} {task.category}
          </span>
        {/if}
        
        {#if task.priority}
          <span class="badge badge-secondary {priorityColors[task.priority]}">
            {task.priority}
          </span>
        {/if}
        
        {#if task.due_date}
          <span 
            class="flex items-center gap-1"
            class:text-red-600={isLate}
            class:dark:text-red-400={isLate}
            style={!isLate ? 'color: var(--text-tertiary);' : ''}
          >
            <Clock size={12} />
            {getRelativeTime(task.due_date)}
          </span>
        {/if}
        
        {#if task.ai_scheduled}
          <span class="badge badge-primary text-xs">
            🤖 AI Scheduled
          </span>
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
</style>