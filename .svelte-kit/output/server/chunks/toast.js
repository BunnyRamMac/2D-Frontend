import { w as writable } from "./index.js";
function createToastStore() {
  const { subscribe, update } = writable([]);
  return {
    subscribe,
    show(message, type = "info", duration = 3e3) {
      const id = Date.now();
      const toast = { id, message, type, duration };
      update((toasts) => [...toasts, toast]);
      if (duration > 0) {
        setTimeout(() => {
          this.dismiss(id);
        }, duration);
      }
      return id;
    },
    success(message, duration = 3e3) {
      return this.show(message, "success", duration);
    },
    error(message, duration = 5e3) {
      return this.show(message, "error", duration);
    },
    warning(message, duration = 4e3) {
      return this.show(message, "warning", duration);
    },
    info(message, duration = 3e3) {
      return this.show(message, "info", duration);
    },
    dismiss(id) {
      update((toasts) => toasts.filter((t) => t.id !== id));
    },
    clear() {
      update(() => []);
    }
  };
}
const toastStore = createToastStore();
export {
  toastStore as t
};
