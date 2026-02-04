const API_URL = "http://localhost:5000/api/tasks";

const getToken = () => {
  const token = localStorage.getItem("token");
  return token ? token : null;
};

export const fetchTasks = async () => {
  const token = getToken();

  if (!token) return [];

  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
};

export const createTask = async (title, description) => {
  const token = localStorage.getItem("token");

  const res = await fetch("http://localhost:5000/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, description }),
  });

  return res.json();
};

export const updateTaskStatus = async (id, status) => {
  const token = getToken();

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });

  return res.json();
};

export const deleteTask = async (id) => {
  const token = getToken();

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
