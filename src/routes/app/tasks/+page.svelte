<script>
  import { tasksStore } from '$stores/tasks';
  import QuickAdd from '$components/tasks/QuickAdd.svelte';
  import TaskList from '$components/tasks/TaskList.svelte';
  import TaskModal from '$components/tasks/TaskModal.svelte';
  import Button from '$components/ui/Button.svelte';
  import { Plus, Filter } from 'lucide-svelte';
  
  let showModal = false;
  let filter = 'all'; // all, today, upcoming, completed
  let categoryFilter = 'all';
  let priorityFilter = 'all';
  
  $: filteredTasks = $tasksStore.filter(task => {
    // Status filter
    if (filter === 'completed' && task.status !== 'done') return false;
    if (filter !== 'completed' && task.status === 'done') return false;
    
    // Time filter
    if (filter === 'today') {
      if (!task.due_date) return false;
      const today = new Date().setHours(0,0,0,0) / 1000;
      const dueDate = new Date(task.due_date * 1000).setHours(0,0,0,0) / 1000;
      if (dueDate !== today) return false;
    }
    
    if (filter === 'upcoming') {
      if (!task.due_date) return false;
      const today = new Date().setHours(0,0,0,0) / 1000;
      const dueDate = new Date(task.due_date * 1000).setHours(0,0,0,0) / 1000;
      if (dueDate <= today) return false;
    }
    
    // Category filter
    if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
    
    // Priority filter
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
    
    return true;
  });
</script>

<svelte:head>
  <title>Tasks - 2Do.AI</title>
</svelte:head>

<div class="space-y-6">
  <!-- Header -->
  <div class="flex items-center justify-between">
    <div>
      <h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">
        All Tasks
      </h1>
      <p style="color: var(--text-secondary);">
        {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
      </p>
    </div>
    
    <Button variant="primary" on:click={() => showModal = true}>
      <Plus size={20} />
      New Task
    </Button>
  </div>
  
  <!-- Quick Add -->
  <QuickAdd />
  
  <!-- Filters -->
  <div class="card p-4">
    <div class="flex flex-wrap gap-4">
      <!-- View Filter -->
      <div class="flex gap-2">
        <button
          on:click={() => filter = 'all'}
          class="px-3 py-1.5 rounded-lg text-sm transition"
          class:font-semibold={filter === 'all'}
          style="
            background-color: {filter === 'all' ? 'var(--accent)' : 'var(--bg-secondary)'};
            color: {filter === 'all' ? 'white' : 'var(--text-primary)'};
          "
        >
          All
        </button>
        <button
          on:click={() => filter = 'today'}
          class="px-3 py-1.5 rounded-lg text-sm transition"
          class:font-semibold={filter === 'today'}
          style="
            background-color: {filter === 'today' ? 'var(--accent)' : 'var(--bg-secondary)'};
            color: {filter === 'today' ? 'white' : 'var(--text-primary)'};
          "
        >
          Today
        </button>
        <button
          on:click={() => filter = 'upcoming'}
          class="px-3 py-1.5 rounded-lg text-sm transition"
          class:font-semibold={filter === 'upcoming'}
          style="
            background-color: {filter === 'upcoming' ? 'var(--accent)' : 'var(--bg-secondary)'};
            color: {filter === 'upcoming' ? 'white' : 'var(--text-primary)'};
          "
        >
          Upcoming
        </button>
        <button
          on:click={() => filter = 'completed'}
          class="px-3 py-1.5 rounded-lg text-sm transition"
          class:font-semibold={filter === 'completed'}
          style="
            background-color: {filter === 'completed' ? 'var(--accent)' : 'var(--bg-secondary)'};
            color: {filter === 'completed' ? 'white' : 'var(--text-primary)'};
          "
        >
          Completed
        </button>
      </div>
      
      <!-- Category Filter -->
      <select
        bind:value={categoryFilter}
        class="px-3 py-1.5 rounded-lg text-sm border"
        style="background-color: var(--bg-secondary); border-color: var(--border); color: var(--text-primary);"
      >
        <option value="all">All Categories</option>
        <option value="work">💼 Work</option>
        <option value="study">📚 Study</option>
        <option value="personal">🏠 Personal</option>
        <option value="health">💪 Health</option>
        <option value="other">📌 Other</option>
      </select>
      
      <!-- Priority Filter -->
      <select
        bind:value={priorityFilter}
        class="px-3 py-1.5 rounded-lg text-sm border"
        style="background-color: var(--bg-secondary); border-color: var(--border); color: var(--text-primary);"
      >
        <option value="all">All Priorities</option>
        <option value="urgent">Urgent</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  </div>
  
  <!-- Task List -->
  <TaskList 
    tasks={filteredTasks}
    emptyMessage={filter === 'completed' ? 'No completed tasks yet' : 'No tasks found'}
    emptyIcon={filter === 'completed' ? '🎉' : '📝'}
  />
</div>

<!-- New Task Modal -->
<TaskModal bind:open={showModal} />