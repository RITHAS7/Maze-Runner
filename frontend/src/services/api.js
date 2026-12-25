
const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000";

async function request(endpoint, payload) {
  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Cannot connect to the backend. Make sure FastAPI is running."
    );
  }

  const data = await response.json();

  if (!response.ok) {
    if (Array.isArray(data.detail)) {
      const message = data.detail
        .map((error) => error.msg)
        .join("; ");

      throw new Error(message);
    }

    throw new Error(
      data.detail || "Something went wrong."
    );
  }

  return data;
}

export function trainAgent(payload) {
  return request("/train", payload);
}

export function validateMaze(payload) {
  return request("/validate", payload);
}
