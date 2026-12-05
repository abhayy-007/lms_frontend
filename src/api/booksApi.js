import { apiRequest } from "./client.js";

export const booksApi = {
  async list() {
    const data = await apiRequest("/books");
    return data.books;
  },

  create(payload) {
    return apiRequest("/books", {
      method: "POST",
      body: payload,
    });
  },

  updateCopies(bookID, copies) {
    return apiRequest(`/books/${encodeURIComponent(bookID)}/copies`, {
      method: "PATCH",
      body: { copies },
    });
  },

  remove(bookID) {
    return apiRequest(`/books/${encodeURIComponent(bookID)}`, {
      method: "DELETE",
    });
  },
};
