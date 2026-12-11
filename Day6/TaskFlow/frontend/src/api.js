const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`/api${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

// Register
export const registerUser = (userData) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

// Login
export const loginUser = (credentials) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

// Get Tasks
export const getTasks = () => apiRequest("/tasks");

// Create Task
export const createTask = (taskData) =>
  apiRequest("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });

// Update Task
export const updateTask = (id, taskData) =>
  apiRequest(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(taskData),
  });

// Delete Task
export const deleteTask = (id) =>
  apiRequest(`/tasks/${id}`, {
    method: "DELETE",
  });