export async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem("auth_token");

  const config = {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  if (options.body && typeof options.body === "object") {
    config.body = JSON.stringify(options.body);
  }

  const apiUrl = import.meta.env.PUBLIC_API_URL || "http://localhost:8787";
  const response = await fetch(`${apiUrl}${endpoint}`, config);

  if (!response.ok) {
    const error = await response.json().catch(async () => {
      const text = await response.text().catch(() => "");
      return { message: text || `HTTP ${response.status}` };
    });
    throw new Error(
      error.message ||
        error.error ||
        error.details ||
        `HTTP ${response.status}`,
    );
  }

  return response.json();
}
