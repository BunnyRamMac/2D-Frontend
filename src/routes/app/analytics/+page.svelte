<script>
  import { tasksStore } from '$stores/tasks';
  import { BarChart3, TrendingUp, Clock, CheckCircle, Target } from 'lucide-svelte';
  
  $: completedTasks = $tasksStore.filter(t => t.status === 'done');
  $: activeTasks = $tasksStore.filter(t => t.status !== 'done');
  
  // Calculate completion rate
  $: completionRate = $tasksStore.length > 0 
    ? Math.round((completedTasks.length / $tasksStore.length) * 100)
    : 0;
  
  // Category breakdown
  $: categoryStats = $tasksStore.reduce((acc, task) => {
    const cat = task.category || 'other';
    if (!acc[cat]) acc[cat] = { total: 0, completed: 0 };
    acc[cat].total++;
    if (task.status === 'done') acc[cat].completed++;
    return acc;
  }, {});
  
  // Priority breakdown
  $: priorityStats = $tasksStore.reduce((acc, task) => {
    const priority = task.priority || 'medium';
    if (!acc[priority]) acc[priority] = { total: 0, completed: 0 };
    acc[priority].total++;
    if (task.status === 'done') acc[priority].completed++;
    return acc;
  }, {});
  
  // This week's completion
  $: weeklyCompleted = completedTasks.filter(t => {
    if (!t.completed_at) return false;
    const weekAgo = Date.now() / 1000 - (7 * 24 * 60 * 60);
    return t.completed_at >= weekAgo;
  }).length;
  
  // Average completion time (for tasks with estimated duration)
  $: avgCompletionTime = (() => {
    const tasksWithDuration = completedTasks.filter(t => t.estimated_duration);
    if (tasksWithDuration.length === 0) return 0;
    const total = tasksWithDuration.reduce((sum, t) => sum + (t.estimated_duration || 0), 0);
    return Math.round(total / tasksWithDuration.length);
  })();
  
  const categoryIcons = {
    work: '💼',
    study: '📚',
    personal: '🏠',
    health: '💪',
    other: '📌'
  };
</script>

<svelte:head>
  <title>Analytics - 2Do.AI</title>
</svelte:head>

<div class="space-y-6">
  <div>
    <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">
      Analytics & Insights
    </h1>
    <p style="color: var(--text-secondary);">
      Track your productivity and progress
    </p>
  </div>
  
  <!-- Overview Cards -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="card p-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Completion Rate
        </span>
        <TrendingUp size={20} style="color: var(--success);" />
      </div>
      <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">
        {completionRate}%
      </p>
      <p class="text-xs" style="color: var(--text-tertiary);">
        {completedTasks.length} of {$tasksStore.length} tasks
      </p>
    </div>
    
    <div class="card p-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          This Week
        </span>
        <CheckCircle size={20} style="color: var(--accent);" />
      </div>
      <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">
        {weeklyCompleted}
      </p>
      <p class="text-xs" style="color: var(--text-tertiary);">
        Tasks completed
      </p>
    </div>
    
    <div class="card p-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Active Tasks
        </span>
        <Target size={20} style="color: var(--warning);" />
      </div>
      <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">
        {activeTasks.length}
      </p>
      <p class="text-xs" style="color: var(--text-tertiary);">
        In progress
      </p>
    </div>
    
    <div class="card p-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm font-medium" style="color: var(--text-secondary);">
          Avg. Duration
        </span>
        <Clock size={20} style="color: var(--accent);" />
      </div>
      <p class="text-3xl font-bold mb-1" style="color: var(--text-primary);">
        {avgCompletionTime}m
      </p>
      <p class="text-xs" style="color: var(--text-tertiary);">
        Per task
      </p>
    </div>
  </div>
  
  <!-- Category Breakdown -->
  <div class="grid lg:grid-cols-2 gap-6">
    <div class="card p-6">
      <h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: var(--text-primary);">
        <BarChart3 size={20} />
        By Category
      </h2>
      
      <div class="space-y-4">
        {#each Object.entries(categoryStats) as [category, stats]}
          {@const percentage = Math.round((stats.completed / stats.total) * 100)}
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium" style="color: var(--text-primary);">
                {categoryIcons[category] || '📌'} {category}
              </span>
              <span class="text-sm" style="color: var(--text-tertiary);">
                {stats.completed}/{stats.total}
              </span>
            </div>
            <div class="w-full h-2 rounded-full" style="background-color: var(--bg-tertiary);">
              <div 
                class="h-full rounded-full transition-all"
                style="width: {percentage}%; background-color: var(--accent);"
              ></div>
            </div>
          </div>
        {/each}
      </div>
    </div>
    
    <!-- Priority Breakdown -->
    <div class="card p-6">
      <h2 class="text-xl font-bold mb-4 flex items-center gap-2" style="color: var(--text-primary);">
        <Target size={20} />
        By Priority
      </h2>
      
      <div class="space-y-4">
        {#each Object.entries(priorityStats) as [priority, stats]}
          {@const percentage = Math.round((stats.completed / stats.total) * 100)}
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium capitalize" style="color: var(--text-primary);">
                {priority}
              </span>
              <span class="text-sm" style="color: var(--text-tertiary);">
                {stats.completed}/{stats.total}
              </span>
            </div>
            <div class="w-full h-2 rounded-full" style="background-color: var(--bg-tertiary);">
              <div 
                class="h-full rounded-full transition-all"
                style="width: {percentage}%; background-color: var(--accent);"
              ></div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
  
  <!-- Empty State -->
  {#if $tasksStore.length === 0}
    <div class="card p-12 text-center">
      <p class="text-5xl mb-4">📊</p>
      <p class="text-lg font-medium mb-2" style="color: var(--text-primary);">
        No data yet
      </p>
      <p style="color: var(--text-tertiary);">
        Start adding tasks to see your analytics
      </p>
    </div>
  {/if}
</div>