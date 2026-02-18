<script>
  import { Sparkles, TrendingUp, Clock, Target } from 'lucide-svelte';
  import { onMount } from 'svelte';
  
  export let tasks = [];
  
  let insights = [];
  let loading = true;
  
  onMount(() => {
    generateInsights();
  });
  
  function generateInsights() {
    loading = true;
    insights = [];
    
    // Productivity score
    const completedToday = tasks.filter(t => {
      if (t.status !== 'done' || !t.completed_at) return false;
      const today = new Date().setHours(0,0,0,0) / 1000;
      return t.completed_at >= today;
    }).length;
    
    if (completedToday > 0) {
      insights.push({
        type: 'success',
        icon: TrendingUp,
        title: 'Great productivity!',
        message: `You completed ${completedToday} task${completedToday > 1 ? 's' : ''} today`
      });
    }
    
    // Overdue warning
    const overdue = tasks.filter(t => {
      if (!t.due_date || t.status === 'done') return false;
      return t.due_date < Math.floor(Date.now() / 1000);
    });
    
    if (overdue.length > 0) {
      insights.push({
        type: 'warning',
        icon: Clock,
        title: 'Action needed',
        message: `${overdue.length} task${overdue.length > 1 ? 's are' : ' is'} overdue`
      });
    }
    
    // Scheduling suggestion
    const unscheduled = tasks.filter(t => t.status !== 'done' && !t.due_date);
    
    if (unscheduled.length > 3) {
      insights.push({
        type: 'info',
        icon: Target,
        title: 'Schedule your tasks',
        message: `${unscheduled.length} tasks need a due date for better planning`
      });
    }
    
    // Best time to work
    const completionTimes = tasks
      .filter(t => t.status === 'done' && t.completed_at)
      .map(t => new Date(t.completed_at * 1000).getHours());
    
    if (completionTimes.length > 10) {
      const avgHour = Math.round(
        completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length
      );
      
      let timeOfDay;
      if (avgHour < 12) timeOfDay = 'morning';
      else if (avgHour < 17) timeOfDay = 'afternoon';
      else timeOfDay = 'evening';
      
      insights.push({
        type: 'info',
        icon: Sparkles,
        title: 'Peak productivity time',
        message: `You're most productive in the ${timeOfDay}`
      });
    }
    
    loading = false;
  }
  
  $: if (tasks.length > 0) {
    generateInsights();
  }
  
  const typeColors = {
    success: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-300',
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
  };
</script>

{#if insights.length > 0}
  <div class="space-y-3">
    <div class="flex items-center gap-2 mb-4">
      <Sparkles size={20} style="color: var(--accent);" />
      <h3 class="font-semibold" style="color: var(--text-primary);">
        AI Insights
      </h3>
    </div>
    
    {#each insights as insight}
      <div class="card p-4 border {typeColors[insight.type]}">
        <div class="flex items-start gap-3">
          <svelte:component this={insight.icon} size={20} />
          <div class="flex-1">
            <p class="font-medium mb-1">
              {insight.title}
            </p>
            <p class="text-sm opacity-90">
              {insight.message}
            </p>
          </div>
        </div>
      </div>
    {/each}
  </div>
{/if}