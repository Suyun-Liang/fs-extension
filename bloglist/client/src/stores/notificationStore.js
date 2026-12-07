import { create } from "zustand";

const useNotificationStore = create((set) => ({
  // type:"success"|"error"
  notification: null,
  actions: {
    showSuccess: (message) =>
      set(() => ({ notification: { type: "success", message } })),
    showError: (message) =>
      set(() => ({ notification: { type: "error", message } })),
    clearNotification: () => set(() => ({ notification: null })),
  },
}));

export const useNotification = () =>
  useNotificationStore((state) => state.notification);
export const useNotificationControls = () =>
  useNotificationStore((state) => state.actions);
