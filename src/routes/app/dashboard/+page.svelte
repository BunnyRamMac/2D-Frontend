<script>
  import { onMount } from 'svelte';
  import { tasksStore, todayTasks, upcomingTasks, overdueTasks } from '$stores/tasks';
  import { authStore } from '$stores/auth';
  import QuickAdd from '$components/tasks/QuickAdd.svelte';
  import TaskCard from '$components/tasks/TaskCard.svelte';
  import AIInsight from '$components/ai/AIInsight.svelte';
  import { Calendar, CheckCircle, AlertCircle, TrendingUp } from 'lucide-svelte';
  
  let stats = {
    total: 0,
    completed: 0,
    today: 0,
    overdue: 0
  };
  
  $: {
    const allTasks = $tasksStore;
    stats = {
      total: allTasks.filter(t => t.status !== 'done').length,
      completed: allTasks.filter(t => t.status === 'done').length,
      today: $todayTasks.length,
      overdue: $overdueTasks.length
    };
  }
  
  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  }
</script>

<svelte:head>
  <title>Dashboard - 2Do.AI</title>
</svelte:head>

<div class="space-y-6">
  <!-- Header -->
  <div>
    <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">
      {getGreeting()}, {$authStore.user?.full_name?.split(' ')[0] || 'there'}!
    </h1>
    <p style="color: var(--text-secondary);">
      Here's what you have planned for today
    </p>
  </div>
  
  <!-- Stats Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="card p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Active Tasks
        </span>
        <CheckCircle size={20} style="color: var(--accent);" />
      </div>
      <p class="text-2xl font-bold" style="color: var(--text-primary);">
        {stats.total}
      </p>
    </div>
    
    <div class="card p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Due Today
        </span>
        <Calendar size={20} style="color: var(--warning);" />
      </div>
      <p class="text-2xl font-bold" style="color: var(--text-primary);">
        {stats.today}
      </p>
    </div>
    
    <div class="card p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Overdue
        </span>
        <AlertCircle size={20} style="color: var(--error);" />
      </div>
      <p class="text-2xl font-bold" style="color: var(--text-primary);">
        {stats.overdue}
      </p>
    </div>
    
    <div class="card p-4">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Completed
        </span>
        <TrendingUp size={20} style="color: var(--success);" />
      </div>
      <p class="text-2xl font-bold" style="color: var(--text-primary);">
        {stats.completed}
      </p>
    </div>
  </div>
  
  <!-- Quick Add -->
  <QuickAdd />
  
  <!-- Overdue Tasks -->
  {#if $overdueTasks.length > 0}
    <section>
      <h2 class="text-xl font-semibold mb-4 flex items-center gap-2" style="color: var(--error);">
        <AlertCircle size={20} />
        Overdue ({$overdueTasks.length})
      </h2>
      <div class="space-y-3">
        {#each $overdueTasks as task}
          <TaskCard {task} />
        {/each}
      </div>
    </section>
  {/if}
  
  <!-- Today's Tasks -->
  <section>
    <h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">
      Today ({$todayTasks.length})
    </h2>
    {#if $todayTasks.length === 0}
      <div class="card p-8 text-center">
        <p class="text-4xl mb-3">🎯</p>
        <p class="font-medium mb-1" style="color: var(--text-primary);">
          No tasks due today
        </p>
        <p class="text-sm" style="color: var(--text-tertiary);">
          Enjoy your free time or plan ahead!
        </p>
      </div>
    {:else}
      <div class="space-y-3">
        {#each $todayTasks as task}
          <TaskCard {task} />
        {/each}
      </div>
    {/if}
  </section>
  
  <!-- Upcoming Tasks -->
  {#if $upcomingTasks.length > 0}
    <section>
      <h2 class="text-xl font-semibold mb-4" style="color: var(--text-primary);">
        Upcoming ({$upcomingTasks.slice(0, 5).length})
      </h2>
      <div class="space-y-3">
        {#each $upcomingTasks.slice(0, 5) as task}
          <TaskCard {task} />
        {/each}
      </div>
      {#if $upcomingTasks.length > 5}
        <a href="/app/tasks" class="block text-center mt-4 text-sm font-medium" style="color: var(--accent);">
          View all {$upcomingTasks.length} upcoming tasks →
        </a>
      {/if}
    </section>
  {/if}
</div>