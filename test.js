async function register() {
  const response = await fetch("http://localhost:5000/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test Analyst",
      email: "analyst2@example.com",
      password: "password123",
      role: "analyst",
    }),
  });
  const data = await response.json();
  console.log("Register Response:", data);
}

async function login() {
  const response = await fetch("http://localhost:5000/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "analyst2@example.com",
      password: "password123",
    }),
  });
  const data = await response.json();
  console.log("Login Response:", data);
  if (data.token) {
    console.log("Your Token:", data.token);
  }
}

register()
  .then(() => login())
  .catch(console.error);
