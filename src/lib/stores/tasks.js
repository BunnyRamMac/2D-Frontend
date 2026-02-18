import { writable, derived } from "svelte/store";
import { apiCall } from "$utils/api";

function createTasksStore() {
  const { subscribe, set, update } = writable([]);

  return {
    subscribe,

    async load() {
      try {
        const response = await apiCall("/api/tasks");
        set(response.tasks || []);
      } catch (error) {
        console.error("Failed to load tasks:", error);
        set([]);
      }
    },

    async create(taskData) {
      try {
        const response = await apiCall("/api/tasks", {
          method: "POST",
          body: taskData,
        });

        update((tasks) => [...tasks, response.task]);
        return { success: true, task: response.task };
      } catch (error) {
        console.error("Failed to create task:", error);
        return { success: false, error: error.message };
      }
    },

    async update(taskId, updates) {
      try {
        const response = await apiCall(`/api/tasks/${taskId}`, {
          method: "PATCH",
          body: updates,
        });

        update((tasks) =>
          tasks.map((t) => (t.id === taskId ? response.task : t)),
        );
        return { success: true, task: response.task };
      } catch (error) {
        console.error("Failed to update task:", error);
        return { success: false, error: error.message };
      }
    },

    async delete(taskId) {
      try {
        await apiCall(`/api/tasks/${taskId}`, { method: "DELETE" });
        update((tasks) => tasks.filter((t) => t.id !== taskId));
        return { success: true };
      } catch (error) {
        console.error("Failed to delete task:", error);
        return { success: false, error: error.message };
      }
    },

    async toggleComplete(taskId) {
      let currentTask;
      update((tasks) => {
        currentTask = tasks.find((t) => t.id === taskId);
        return tasks;
      });

      if (!currentTask) return { success: false, error: "Task not found" };

      const newStatus = currentTask.status === "done" ? "todo" : "done";
      return this.update(taskId, {
        status: newStatus,
        completed_at:
          newStatus === "done" ? Math.floor(Date.now() / 1000) : null,
      });
    },
  };
}

export const tasksStore = createTasksStore();

// Derived stores
export const todayTasks = derived(tasksStore, ($tasks) => {
  const today = new Date().setHours(0, 0, 0, 0) / 1000;
  return $tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    const dueDate = new Date(t.due_date * 1000).setHours(0, 0, 0, 0) / 1000;
    return dueDate === today;
  });
});

export const upcomingTasks = derived(tasksStore, ($tasks) => {
  const today = new Date().setHours(0, 0, 0, 0) / 1000;
  return $tasks
    .filter((t) => {
      if (!t.due_date || t.status === "done") return false;
      const dueDate = new Date(t.due_date * 1000).setHours(0, 0, 0, 0) / 1000;
      return dueDate > today;
    })
    .sort((a, b) => a.due_date - b.due_date);
});

export const overdueTasks = derived(tasksStore, ($tasks) => {
  const now = Math.floor(Date.now() / 1000);
  return $tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    return t.due_date < now;
  });
});

export const completedTasks = derived(tasksStore, ($tasks) => {
  return $tasks
    .filter((t) => t.status === "done")
    .sort((a, b) => (b.completed_at || 0) - (a.completed_at || 0));
});
