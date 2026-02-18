<script>
  import TaskCard from './TaskCard.svelte';
  
  export let tasks = [];
  export let emptyMessage = 'No tasks yet';
  export let emptyIcon = '📝';
</script>

{#if tasks.length === 0}
  <div class="text-center py-12">
    <p class="text-5xl mb-3">{emptyIcon}</p>
    <p class="text-lg font-medium mb-2" style="color: var(--text-primary);">
      {emptyMessage}
    </p>
  </div>
{:else}
  <div class="space-y-3">
    {#each tasks as task (task.id)}
      <TaskCard {task} />
    {/each}
  </div>
{/if}