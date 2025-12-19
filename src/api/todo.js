//Swagger categoriya
export const fetchPosts = async () => {
  const res = await fetch("https://to-dos-api.softclub.tj/api/categories");
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const getById = async (id) => {
  const res = await fetch(
    `https://to-dos-api.softclub.tj/api/categories/${id}`
  );
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const deletePost = async (id) => {
  await fetch(`https://to-dos-api.softclub.tj/api/categories?id=${id}`, {
    method: "DELETE",
  });
};

export const postTodo = async (name) => {
  await fetch(`https://to-dos-api.softclub.tj/api/categories`, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify({ name: name }),
  });
};

export const editTodo = async (obj) => {
  await fetch(`https://to-dos-api.softclub.tj/api/categories`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(obj),
  });
};

//swagger todos
export const getTodos = async () => {
  const res = await fetch("https://to-dos-api.softclub.tj/api/to-dos");
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const getTodosId = async (id) => {
  const res = await fetch(`https://to-dos-api.softclub.tj/api/to-dos/${id}`);
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  return res.json();
};

export const addTodo = async (formData) => {
  await fetch(`https://to-dos-api.softclub.tj/api/to-dos`, {
    method: "POST",
    body: formData,
  });
};

export const checkboxTodo = async (id) => {
  await fetch(`https://to-dos-api.softclub.tj/api/completed?id=${id}`, {
    method: "PUT",
  });
};

export const editsTodo = async (obj) => {
  await fetch(`https://to-dos-api.softclub.tj/api/completed?id=${id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(obj),
  });
};

export const deleteImage = async (id) => {
  await fetch(`https://to-dos-api.softclub.tj/api/to-dos/images/${id}`, {
    method: "DELETE",
  });
};

export const deleteTodo = async (id) => {
  await fetch(`https://to-dos-api.softclub.tj/api/to-dos?id=${id}`, {
    method: "DELETE",
  });
};

export const addTodoImg = async (obj) => {
  await fetch(`https://to-dos-api.softclub.tj/api/to-dos/${obj.id}/images`, {
    method: "POST",
    body: obj.formData,
  });
};
