import { apiRequest } from "./client.js";

export const staffApi = {
  async list() {
    const data = await apiRequest("/staff");
    return data.staff;
  },

  create(payload) {
    return apiRequest("/staff", {
      method: "POST",
      body: payload,
    });
  },

  remove(staffID) {
    return apiRequest(`/staff/${encodeURIComponent(staffID)}`, {
      method: "DELETE",
    });
  },
};
