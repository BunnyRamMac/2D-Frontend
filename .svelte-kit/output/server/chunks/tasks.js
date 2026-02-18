import { d as derived, w as writable } from "./index.js";
import { a as apiCall } from "./api.js";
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
          body: taskData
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
          body: updates
        });
        update(
          (tasks) => tasks.map((t) => t.id === taskId ? response.task : t)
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
        completed_at: newStatus === "done" ? Math.floor(Date.now() / 1e3) : null
      });
    }
  };
}
const tasksStore = createTasksStore();
const todayTasks = derived(tasksStore, ($tasks) => {
  const today = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0) / 1e3;
  return $tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    const dueDate = new Date(t.due_date * 1e3).setHours(0, 0, 0, 0) / 1e3;
    return dueDate === today;
  });
});
const upcomingTasks = derived(tasksStore, ($tasks) => {
  const today = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0) / 1e3;
  return $tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    const dueDate = new Date(t.due_date * 1e3).setHours(0, 0, 0, 0) / 1e3;
    return dueDate > today;
  }).sort((a, b) => a.due_date - b.due_date);
});
const overdueTasks = derived(tasksStore, ($tasks) => {
  const now = Math.floor(Date.now() / 1e3);
  return $tasks.filter((t) => {
    if (!t.due_date || t.status === "done") return false;
    return t.due_date < now;
  });
});
derived(tasksStore, ($tasks) => {
  return $tasks.filter((t) => t.status === "done").sort((a, b) => (b.completed_at || 0) - (a.completed_at || 0));
});
export {
  todayTasks as a,
  overdueTasks as o,
  tasksStore as t,
  upcomingTasks as u
};
