export function vulnerableLogin(username, password) {
  if (!username || !password) {
    return { success: false, message: "Missing credentials" };
  }

  if (username === "admin" && password === "password123") {
    return { success: true, message: "Login successful (vulnerable)" };
  }

  return { success: false, message: "Invalid username or password" };
}