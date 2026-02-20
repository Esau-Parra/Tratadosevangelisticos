import { defineStore } from "pinia";
import { ref } from "vue";

export const useModeStore = defineStore("mode", () => {
  const mode = ref<"CO" | "INT">("CO");
  const initialized = ref(false);

  const initMode = async () => {
    if (initialized.value) return;

    // 1. Revisar si ya eligió antes
    const saved = localStorage.getItem("mode");
    if (saved === "CO" || saved === "INT") {
      mode.value = saved as "CO" | "INT";
      initialized.value = true;
      return;
    }

    // 2. Detectar país por IP
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();

      mode.value = data.country === "CO" ? "CO" : "INT";
    } catch {
      mode.value = "CO";
    }

    initialized.value = true;
  };

  const setMode = (newMode: "CO" | "INT") => {
    mode.value = newMode;
    localStorage.setItem("mode", newMode);
  };

  return {
    mode,
    initMode,
    setMode,
  };
});

