<script>
  import { tasksStore } from '$stores/tasks';
  import TaskCard from '$components/tasks/TaskCard.svelte';
  import { ChevronLeft, ChevronRight } from 'lucide-svelte';
  
  let currentDate = new Date();
  let selectedDate = new Date();
  
  function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }
  
  function getFirstDayOfMonth(year, month) {
    return new Date(year, month, 1).getDay();
  }
  
  function previousMonth() {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1);
  }
  
  function nextMonth() {
    currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1);
  }
  
  function selectDate(day) {
    selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
  }
  
  function isToday(day) {
    const today = new Date();
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  }
  
  function isSelected(day) {
    return day === selectedDate.getDate() && 
           currentDate.getMonth() === selectedDate.getMonth() && 
           currentDate.getFullYear() === selectedDate.getFullYear();
  }
  
  function getTasksForDay(day) {
    const dayStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).getTime() / 1000;
    const dayEnd = dayStart + 86400;
    
    return $tasksStore.filter(task => {
      if (!task.due_date) return false;
      return task.due_date >= dayStart && task.due_date < dayEnd;
    });
  }
  
  $: year = currentDate.getFullYear();
  $: month = currentDate.getMonth();
  $: daysInMonth = getDaysInMonth(year, month);
  $: firstDay = getFirstDayOfMonth(year, month);
  $: monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  $: selectedDayTasks = getTasksForDay(selectedDate.getDate());
</script>

<svelte:head>
  <title>Calendar - 2Do.AI</title>
</svelte:head>

<div class="space-y-6">
  <h1 class="text-3xl font-bold" style="color: var(--text-primary);">
    Calendar
  </h1>
  
  <div class="grid lg:grid-cols-3 gap-6">
    <!-- Calendar -->
    <div class="lg:col-span-2">
      <div class="card p-6">
        <!-- Calendar Header -->
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold" style="color: var(--text-primary);">
            {monthName}
          </h2>
          <div class="flex gap-2">
            <button
              on:click={previousMonth}
              class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              on:click={nextMonth}
              class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        
        <!-- Calendar Grid -->
        <div class="grid grid-cols-7 gap-2">
          <!-- Day Headers -->
          {#each ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as day}
            <div class="text-center text-sm font-medium py-2" style="color: var(--text-tertiary);">
              {day}
            </div>
          {/each}
          
          <!-- Empty cells for days before month starts -->
          {#each Array(firstDay) as _}
            <div></div>
          {/each}
          
          <!-- Days -->
          {#each Array(daysInMonth) as _, i}
            {@const day = i + 1}
            {@const dayTasks = getTasksForDay(day)}
            <button
              on:click={() => selectDate(day)}
              class="aspect-square p-2 rounded-lg transition-all relative"
              class:font-bold={isToday(day)}
              style="
                background-color: {isSelected(day) ? 'var(--accent)' : isToday(day) ? 'var(--bg-tertiary)' : 'transparent'};
                color: {isSelected(day) ? 'white' : 'var(--text-primary)'};
              "
            >
              <span class="text-sm">{day}</span>
              {#if dayTasks.length > 0}
                <div class="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                  {#each dayTasks.slice(0, 3) as _}
                    <div class="w-1 h-1 rounded-full" style="background-color: {isSelected(day) ? 'white' : 'var(--accent)'};"></div>
                  {/each}
                </div>
              {/if}
            </button>
          {/each}
        </div>
      </div>
    </div>
    
    <!-- Selected Day Tasks -->
    <div class="lg:col-span-1">
      <div class="card p-6 sticky top-6">
        <h3 class="font-bold mb-4" style="color: var(--text-primary);">
          {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </h3>
        
        {#if selectedDayTasks.length === 0}
          <div class="text-center py-8">
            <p class="text-3xl mb-2">📅</p>
            <p class="text-sm" style="color: var(--text-tertiary);">
              No tasks for this day
            </p>
          </div>
        {:else}
          <div class="space-y-3">
            {#each selectedDayTasks as task}
              <TaskCard {task} />
            {/each}
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>