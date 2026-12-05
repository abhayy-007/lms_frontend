import { apiRequest } from "./client.js";

export const rentalsApi = {
  async rentBook(payload) {
    const data = await apiRequest("/rentals", {
      method: "POST",
      body: payload,
    });
    return data.rental;
  },

  returnBook(rentID) {
    return apiRequest(`/rentals/${encodeURIComponent(rentID)}/return`, {
      method: "POST",
    });
  },

  async listAll({ activeOnly = false } = {}) {
    const query = activeOnly ? "?active=true" : "";
    const data = await apiRequest(`/rentals${query}`);
    return data.rentals;
  },

  async listMine() {
    const data = await apiRequest("/rentals/my");
    return data.rentals;
  },

  requestExtension(rentID) {
    return apiRequest(`/rentals/${encodeURIComponent(rentID)}/extension-request`, {
      method: "POST",
    });
  },

  async listPendingExtensions() {
    const data = await apiRequest("/extensions/pending");
    return data.requests;
  },

  handleExtension(rentID, action) {
    return apiRequest(`/extensions/${encodeURIComponent(rentID)}/action`, {
      method: "POST",
      body: { action },
    });
  },
};
