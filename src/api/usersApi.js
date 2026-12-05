import { apiRequest } from "./client.js";

export const usersApi = {
  async list() {
    const data = await apiRequest("/users");
    return data.users;
  },
};
