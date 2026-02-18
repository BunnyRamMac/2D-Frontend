import { j as fallback, g as escape_html, e as ensure_array_like, k as bind_props, d as attr_class, f as stringify, b as slot, l as attr, c as store_get, u as unsubscribe_stores, i as head, m as attr_style } from "../../../../chunks/index2.js";
import { t as tasksStore } from "../../../../chunks/tasks.js";
import { P as Plus, Q as QuickAdd } from "../../../../chunks/QuickAdd.js";
import { T as TaskCard } from "../../../../chunks/TaskCard.js";
import "../../../../chunks/toast.js";
import { I as Input } from "../../../../chunks/Input.js";
import { B as Button } from "../../../../chunks/Button.js";
function TaskList($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let tasks = fallback($$props["tasks"], () => [], true);
    let emptyMessage = fallback($$props["emptyMessage"], "No tasks yet");
    let emptyIcon = fallback($$props["emptyIcon"], "📝");
    if (tasks.length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="text-center py-12"><p class="text-5xl mb-3">${escape_html(emptyIcon)}</p> <p class="text-lg font-medium mb-2" style="color: var(--text-primary);">${escape_html(emptyMessage)}</p></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="space-y-3"><!--[-->`);
      const each_array = ensure_array_like(tasks);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let task = each_array[$$index];
        TaskCard($$renderer2, { task });
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { tasks, emptyMessage, emptyIcon });
  });
}
function Modal($$renderer, $$props) {
  let open = fallback($$props["open"], false);
  let title = fallback($$props["title"], "");
  let size = fallback(
    $$props["size"],
    "md"
    // sm, md, lg, xl
  );
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl"
  };
  if (open) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in" role="dialog" aria-modal="true"><button type="button" class="absolute inset-0 cursor-default" aria-label="Close modal"></button> <div${attr_class(`card p-6 w-full ${stringify(sizeClasses[size])} animate-slide-up relative z-10`)}>`);
    if (title) {
      $$renderer.push("<!--[-->");
      $$renderer.push(`<div class="flex items-center justify-between mb-4"><h2 class="text-xl font-bold" style="color: var(--text-primary);">${escape_html(title)}</h2> <button class="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition" aria-label="Close"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div>`);
    } else {
      $$renderer.push("<!--[!-->");
    }
    $$renderer.push(`<!--]--> <div><!--[-->`);
    slot($$renderer, $$props, "default", {});
    $$renderer.push(`<!--]--></div></div></div>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]-->`);
  bind_props($$props, { open, title, size });
}
function TaskModal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let open = fallback($$props["open"], false);
    let task = fallback(
      $$props["task"],
      null
      // null for create, object for edit
    );
    let title = "";
    let description = "";
    let category = "personal";
    let priority = "medium";
    let dueDate = "";
    let estimatedDuration = "";
    const descriptionId = "task-description";
    const categoryId = "task-category";
    const priorityId = "task-priority";
    let loading = false;
    if (task) {
      title = task.title || "";
      description = task.description || "";
      category = task.category || "personal";
      priority = task.priority || "medium";
      dueDate = task.due_date ? new Date(task.due_date * 1e3).toISOString().slice(0, 16) : "";
      estimatedDuration = task.estimated_duration || "";
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Modal($$renderer3, {
        title: task ? "Edit Task" : "New Task",
        size: "lg",
        get open() {
          return open;
        },
        set open($$value) {
          open = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<form class="space-y-4">`);
          Input($$renderer4, {
            label: "Title",
            placeholder: "What needs to be done?",
            required: true,
            get value() {
              return title;
            },
            set value($$value) {
              title = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> <div><label${attr("for", descriptionId)} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">Description</label> <textarea${attr("id", descriptionId)} placeholder="Add more details..." rows="3" class="input resize-none">`);
          const $$body = escape_html(description);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div class="grid grid-cols-2 gap-4"><div><label${attr("for", categoryId)} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">Category</label> `);
          $$renderer4.select({ id: categoryId, value: category, class: "input" }, ($$renderer5) => {
            $$renderer5.option({ value: "work" }, ($$renderer6) => {
              $$renderer6.push(`💼 Work`);
            });
            $$renderer5.option({ value: "study" }, ($$renderer6) => {
              $$renderer6.push(`📚 Study`);
            });
            $$renderer5.option({ value: "personal" }, ($$renderer6) => {
              $$renderer6.push(`🏠 Personal`);
            });
            $$renderer5.option({ value: "health" }, ($$renderer6) => {
              $$renderer6.push(`💪 Health`);
            });
            $$renderer5.option({ value: "other" }, ($$renderer6) => {
              $$renderer6.push(`📌 Other`);
            });
          });
          $$renderer4.push(`</div> <div><label${attr("for", priorityId)} class="block text-sm font-medium mb-1.5" style="color: var(--text-primary);">Priority</label> `);
          $$renderer4.select({ id: priorityId, value: priority, class: "input" }, ($$renderer5) => {
            $$renderer5.option({ value: "low" }, ($$renderer6) => {
              $$renderer6.push(`Low`);
            });
            $$renderer5.option({ value: "medium" }, ($$renderer6) => {
              $$renderer6.push(`Medium`);
            });
            $$renderer5.option({ value: "high" }, ($$renderer6) => {
              $$renderer6.push(`High`);
            });
            $$renderer5.option({ value: "urgent" }, ($$renderer6) => {
              $$renderer6.push(`Urgent`);
            });
          });
          $$renderer4.push(`</div></div> <div class="grid grid-cols-2 gap-4">`);
          Input($$renderer4, {
            type: "datetime-local",
            label: "Due Date",
            get value() {
              return dueDate;
            },
            set value($$value) {
              dueDate = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Input($$renderer4, {
            type: "number",
            label: "Duration (minutes)",
            placeholder: "30",
            get value() {
              return estimatedDuration;
            },
            set value($$value) {
              estimatedDuration = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----></div> <div class="flex gap-2 justify-end pt-4">`);
          Button($$renderer4, {
            type: "button",
            variant: "secondary",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Cancel`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            type: "submit",
            variant: "primary",
            loading,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->${escape_html(task ? "Update Task" : "Create Task")}`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----></div></form>`);
        },
        $$slots: { default: true }
      });
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { open, task });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let filteredTasks;
    let showModal = false;
    let filter = "all";
    let categoryFilter = "all";
    let priorityFilter = "all";
    filteredTasks = store_get($$store_subs ??= {}, "$tasksStore", tasksStore).filter((task) => {
      if (task.status === "done") return false;
      return true;
    });
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("6oaksx", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Tasks - 2Do.AI</title>`);
        });
      });
      $$renderer3.push(`<div class="space-y-6"><div class="flex items-center justify-between"><div><h1 class="text-3xl font-bold mb-2" style="color: var(--text-primary);">All Tasks</h1> <p style="color: var(--text-secondary);">${escape_html(filteredTasks.length)} ${escape_html(filteredTasks.length === 1 ? "task" : "tasks")}</p></div> `);
      Button($$renderer3, {
        variant: "primary",
        children: ($$renderer4) => {
          Plus($$renderer4, { size: 20 });
          $$renderer4.push(`<!----> New Task`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----></div> `);
      QuickAdd($$renderer3);
      $$renderer3.push(`<!----> <div class="card p-4"><div class="flex flex-wrap gap-4"><div class="flex gap-2"><button${attr_class("px-3 py-1.5 rounded-lg text-sm transition", void 0, { "font-semibold": filter === "all" })}${attr_style(` background-color: ${stringify("var(--accent)")}; color: ${stringify("white")}; `)}>All</button> <button${attr_class("px-3 py-1.5 rounded-lg text-sm transition", void 0, { "font-semibold": filter === "today" })}${attr_style(` background-color: ${stringify("var(--bg-secondary)")}; color: ${stringify("var(--text-primary)")}; `)}>Today</button> <button${attr_class("px-3 py-1.5 rounded-lg text-sm transition", void 0, { "font-semibold": filter === "upcoming" })}${attr_style(` background-color: ${stringify("var(--bg-secondary)")}; color: ${stringify("var(--text-primary)")}; `)}>Upcoming</button> <button${attr_class("px-3 py-1.5 rounded-lg text-sm transition", void 0, { "font-semibold": filter === "completed" })}${attr_style(` background-color: ${stringify("var(--bg-secondary)")}; color: ${stringify("var(--text-primary)")}; `)}>Completed</button></div> `);
      $$renderer3.select(
        {
          value: categoryFilter,
          class: "px-3 py-1.5 rounded-lg text-sm border",
          style: "background-color: var(--bg-secondary); border-color: var(--border); color: var(--text-primary);"
        },
        ($$renderer4) => {
          $$renderer4.option({ value: "all" }, ($$renderer5) => {
            $$renderer5.push(`All Categories`);
          });
          $$renderer4.option({ value: "work" }, ($$renderer5) => {
            $$renderer5.push(`💼 Work`);
          });
          $$renderer4.option({ value: "study" }, ($$renderer5) => {
            $$renderer5.push(`📚 Study`);
          });
          $$renderer4.option({ value: "personal" }, ($$renderer5) => {
            $$renderer5.push(`🏠 Personal`);
          });
          $$renderer4.option({ value: "health" }, ($$renderer5) => {
            $$renderer5.push(`💪 Health`);
          });
          $$renderer4.option({ value: "other" }, ($$renderer5) => {
            $$renderer5.push(`📌 Other`);
          });
        }
      );
      $$renderer3.push(` `);
      $$renderer3.select(
        {
          value: priorityFilter,
          class: "px-3 py-1.5 rounded-lg text-sm border",
          style: "background-color: var(--bg-secondary); border-color: var(--border); color: var(--text-primary);"
        },
        ($$renderer4) => {
          $$renderer4.option({ value: "all" }, ($$renderer5) => {
            $$renderer5.push(`All Priorities`);
          });
          $$renderer4.option({ value: "urgent" }, ($$renderer5) => {
            $$renderer5.push(`Urgent`);
          });
          $$renderer4.option({ value: "high" }, ($$renderer5) => {
            $$renderer5.push(`High`);
          });
          $$renderer4.option({ value: "medium" }, ($$renderer5) => {
            $$renderer5.push(`Medium`);
          });
          $$renderer4.option({ value: "low" }, ($$renderer5) => {
            $$renderer5.push(`Low`);
          });
        }
      );
      $$renderer3.push(`</div></div> `);
      TaskList($$renderer3, {
        tasks: filteredTasks,
        emptyMessage: "No tasks found",
        emptyIcon: "📝"
      });
      $$renderer3.push(`<!----></div> `);
      TaskModal($$renderer3, {
        get open() {
          return showModal;
        },
        set open($$value) {
          showModal = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _page as default
};
