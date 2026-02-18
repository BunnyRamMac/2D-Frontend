<script>
  import { tasksStore } from '$stores/tasks';
  import { toastStore } from '$stores/toast';
  import Modal from '$components/ui/Modal.svelte';
  import Input from '$components/ui/Input.svelte';
  import Button from '$components/ui/Button.svelte';
  
  export let open = false;
  export let task = null; // null for create, object for edit
  
  let title = '';
  let description = '';
  let category = 'personal';
  let priority = 'medium';
  let dueDate = '';
  let estimatedDuration = '';
  const descriptionId = 'task-description';
  const categoryId = 'task-category';
  const priorityId = 'task-priority';
  
  let loading = false;
  
  $: if (task) {
    title = task.title || '';
    description = task.description || '';
    category = task.category || 'personal';
    priority = task.priority || 'medium';
    dueDate = task.due_date ? new Date(task.due_date * 1000).toISOString().slice(0, 16) : '';
    estimatedDuration = task.estimated_duration || '';
  }
  
  async function handleSubmit() {
    if (!title.trim()) {
      toastStore.error('Title is required');
      return;
    }
    
    loading = true;
    
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      due_date: dueDate ? Math.floor(new Date(dueDate).getTime() / 1000) : null,
      estimated_duration: estimatedDuration ? parseInt(estimatedDuration) : null
    };
    
    let result;
    if (task) {
      result = await tasksStore.update(task.id, taskData);
    } else {
      result = await tasksStore.create(taskData);
    }
    
    loading = false;
    
    if (result.success) {
      open = false;
      toastStore.success(task ? 'Task updated!' : 'Task created!');
      resetForm();
    } else {
      toastStore.error(result.error || 'Operation failed');
    }
  }
  
  function resetForm() {
    title = '';
    description = '';
    category = 'personal';
    priority = 'medium';
    dueDate = '';
    estimatedDuration = '';
  }
</script>

<Modal bind:open title={task ? 'Edit Task' : 'New Task'} size="lg">
  <form on:submit|preventDefault={handleSubmit} class="space-y-4">
    <Input
      label="Title"
      bind:value={title}
      placeholder="What needs to be done?"
      required
    />
    
    <div>
      <label for={descriptionId} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">
        Description
      </label>
      <textarea
        id={descriptionId}
        bind:value={description}
        placeholder="Add more details..."
        rows="3"
        class="input resize-none"
      ></textarea>
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label for={categoryId} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">
          Category
        </label>
        <select id={categoryId} bind:value={category} class="input">
          <option value="work">💼 Work</option>
          <option value="study">📚 Study</option>
          <option value="personal">🏠 Personal</option>
          <option value="health">💪 Health</option>
          <option value="other">📌 Other</option>
        </select>
      </div>
      
      <div>
        <label for={priorityId} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">
          Priority
        </label>
        <select id={priorityId} bind:value={priority} class="input">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </div>
    </div>
    
    <div class="grid grid-cols-2 gap-4">
      <Input
        type="datetime-local"
        label="Due Date"
        bind:value={dueDate}
      />
      
      <Input
        type="number"
        label="Duration (minutes)"
        bind:value={estimatedDuration}
        placeholder="30"
      />
    </div>
    
    <div class="flex gap-2 justify-end pt-4">
      <Button type="button" variant="secondary" on:click={() => open = false}>
        Cancel
      </Button>
      <Button type="submit" variant="primary" {loading}>
        {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
      </Button>
    </div>
  </form>
</Modal>
