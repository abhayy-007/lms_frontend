import { apiRequest, setFallbackToken } from "./client.js";

export const authApi = {
  async loginUser(payload) {
    const data = await apiRequest("/auth/user/login", {
      method: "POST",
      body: payload,
    });
    setFallbackToken(data.token);
    return data.user;
  },

  async loginAdminOrStaff(payload) {
    const data = await apiRequest("/auth/admin-staff/login", {
      method: "POST",
      body: payload,
    });
    setFallbackToken(data.token);
    return data.user;
  },

  registerUser(payload) {
    return apiRequest("/auth/user/register", {
      method: "POST",
      body: payload,
    });
  },

  registerAdmin(payload) {
    return apiRequest("/auth/admin/register", {
      method: "POST",
      body: payload,
    });
  },

  async logout() {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } finally {
      setFallbackToken(null);
    }
  },

  async me() {
    const data = await apiRequest("/auth/me");
    return data.user;
  },
};
