import { w as writable } from "./index.js";
import "clsx";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils.js";
import "@sveltejs/kit/internal/server";
import "./root.js";
import "./state.svelte.js";
import { a as apiCall } from "./api.js";
function goto(url, opts = {}) {
  {
    throw new Error("Cannot call goto(...) on the server");
  }
}
function createAuthStore() {
  const { subscribe, set, update } = writable({
    user: null,
    isAuthenticated: false,
    loading: true,
    otpSent: false,
    pendingVerification: null
  });
  return {
    subscribe,
    async checkAuth() {
      try {
        const token = localStorage.getItem("auth_token");
        if (!token) {
          set({
            user: null,
            isAuthenticated: false,
            loading: false,
            otpSent: false,
            pendingVerification: null
          });
          return;
        }
        const user = await apiCall("/api/auth/me");
        set({
          user,
          isAuthenticated: true,
          loading: false,
          otpSent: false,
          pendingVerification: null
        });
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("auth_token");
        set({
          user: null,
          isAuthenticated: false,
          loading: false,
          otpSent: false,
          pendingVerification: null
        });
      }
    },
    async signup(email, phone, password, firstName, lastName) {
      try {
        const response = await apiCall("/api/auth/signup", {
          method: "POST",
          body: {
            email,
            phone,
            password,
            first_name: firstName,
            last_name: lastName
          }
        });
        update((s) => ({
          ...s,
          otpSent: true,
          pendingVerification: {
            email,
            phone,
            type: "signup",
            devOtp: response.dev_otp || null
          }
        }));
        goto("/auth/verify-otp");
        return { success: true, ...response };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    async login(identifier, password) {
      try {
        const response = await apiCall("/api/auth/login", {
          method: "POST",
          body: { identifier, password }
        });
        update((s) => ({
          ...s,
          otpSent: true,
          pendingVerification: {
            identifier,
            type: "login",
            devOtp: response.dev_otp || null
          }
        }));
        goto("/auth/verify-otp");
        return { success: true, ...response };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    async verifyOTP(otp) {
      try {
        const state = await new Promise((resolve) => {
          subscribe((value) => resolve(value))();
        });
        if (!state.pendingVerification) {
          throw new Error("No pending verification");
        }
        const response = await apiCall("/api/auth/verify-otp", {
          method: "POST",
          body: {
            identifier: state.pendingVerification.email || state.pendingVerification.identifier,
            otp,
            type: state.pendingVerification.type
          }
        });
        localStorage.setItem("auth_token", response.token);
        set({
          user: response.user,
          isAuthenticated: true,
          loading: false,
          otpSent: false,
          pendingVerification: null
        });
        if (state.pendingVerification.type === "signup") {
          goto("/onboarding/language");
        } else {
          goto("/app/dashboard");
        }
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    async resendOTP() {
      try {
        const state = await new Promise((resolve) => {
          subscribe((value) => resolve(value))();
        });
        if (!state.pendingVerification) {
          throw new Error("No pending verification");
        }
        const response = await apiCall("/api/auth/resend-otp", {
          method: "POST",
          body: {
            identifier: state.pendingVerification.email || state.pendingVerification.identifier,
            type: state.pendingVerification.type
          }
        });
        update((s) => ({
          ...s,
          pendingVerification: s.pendingVerification ? { ...s.pendingVerification, devOtp: response.dev_otp || null } : null
        }));
        return { success: true, ...response };
      } catch (error) {
        return { success: false, error: error.message };
      }
    },
    logout() {
      localStorage.removeItem("auth_token");
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        otpSent: false,
        pendingVerification: null
      });
      goto();
    }
  };
}
const authStore = createAuthStore();
export {
  authStore as a
};
