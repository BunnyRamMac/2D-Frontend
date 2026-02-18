import { writable } from "svelte/store";

function createSettingsStore() {
  const { subscribe, set, update } = writable({
    theme: "light", // light, dark, focus
    language: "en",
    notifications: true,
    sound: true,
    aiEnabled: true,
  });

  return {
    subscribe,

    setTheme(theme) {
      if (!["light", "dark", "focus"].includes(theme)) {
        theme = "light";
      }

      update((s) => ({ ...s, theme }));
      localStorage.setItem("theme", theme);

      // Remove all theme classes
      document.documentElement.classList.remove("dark", "focus");

      // Add selected theme class
      if (theme !== "light") {
        document.documentElement.classList.add(theme);
      }
    },

    cycleTheme() {
      const themes = ["light", "dark", "focus"];
      let currentTheme;

      subscribe((s) => {
        currentTheme = s.theme;
      })();

      const currentIndex = themes.indexOf(currentTheme);
      const nextIndex = (currentIndex + 1) % themes.length;
      const nextTheme = themes[nextIndex];

      this.setTheme(nextTheme);
    },

    setLanguage(language) {
      update((s) => ({ ...s, language }));
      localStorage.setItem("language", language);
    },

    toggleNotifications() {
      update((s) => {
        const notifications = !s.notifications;
        localStorage.setItem("notifications", String(notifications));
        return { ...s, notifications };
      });
    },

    toggleSound() {
      update((s) => {
        const sound = !s.sound;
        localStorage.setItem("sound", String(sound));
        return { ...s, sound };
      });
    },

    toggleAI() {
      update((s) => {
        const aiEnabled = !s.aiEnabled;
        localStorage.setItem("aiEnabled", String(aiEnabled));
        return { ...s, aiEnabled };
      });
    },

    loadSettings() {
      const theme = localStorage.getItem("theme") || "light";
      const language = localStorage.getItem("language") || "en";
      const notifications = localStorage.getItem("notifications") !== "false";
      const sound = localStorage.getItem("sound") !== "false";
      const aiEnabled = localStorage.getItem("aiEnabled") !== "false";

      set({ theme, language, notifications, sound, aiEnabled });
      this.setTheme(theme);
    },
  };
}

export const settingsStore = createSettingsStore();
