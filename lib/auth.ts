
export type UserAccount = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
};

const USERS_KEY = "ta-notes-users";
const SESSION_KEY = "ta-notes-session";

export function getUsers(): UserAccount[] {
  if (typeof window === "undefined") return [];

  const data = localStorage.getItem(USERS_KEY);

  return data ? JSON.parse(data) : [];
}

export function registerUser(
  name: string,
  email: string,
  password: string
) {
  const users = getUsers();

  const existingUser = users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (existingUser) {
    return {
      success: false,
      message: "Email sudah terdaftar. Silakan gunakan email lain.",
    };
  }

  const newUser: UserAccount = {
    id: crypto.randomUUID(),
    name,
    email: email.toLowerCase(),
    password,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(
    USERS_KEY,
    JSON.stringify([...users, newUser])
  );

  return {
    success: true,
    message: "Akun berhasil dibuat.",
  };
}

export function loginUser(email: string, password: string) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Email atau password tidak sesuai.",
    };
  }

  const session = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return {
    success: true,
    message: "Login berhasil.",
  };
}

export function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
