import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(
      "smartSpendCurrentUser"
    );

    return savedUser
      ? JSON.parse(savedUser)
      : null;
  });

  /*
   * Get all registered users
   */
  function getUsers() {
    const savedUsers = localStorage.getItem(
      "smartSpendUsers"
    );

    return savedUsers
      ? JSON.parse(savedUsers)
      : [];
  }

  /*
   * Save all registered users
   */
  function saveUsers(users) {
    localStorage.setItem(
      "smartSpendUsers",
      JSON.stringify(users)
    );
  }

  /*
   * Register a new user
   */
  function signup(name, email, password) {
    const users = getUsers();

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const existingUser = users.find(
      (existingUser) =>
        existingUser.email === normalizedEmail
    );

    if (existingUser) {
      return {
        success: false,
        message:
          "An account with this email already exists.",
      };
    }

    if (!name.trim()) {
      return {
        success: false,
        message: "Please enter your name.",
      };
    }

    if (!normalizedEmail) {
      return {
        success: false,
        message: "Please enter your email.",
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message:
          "Password must be at least 6 characters.",
      };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
    };

    saveUsers([
      ...users,
      newUser,
    ]);

    return {
      success: true,
    };
  }

  /*
   * Login
   */
  function login(email, password) {
    const users = getUsers();

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    const foundUser = users.find(
      (user) =>
        user.email === normalizedEmail &&
        user.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    /*
     * Don't store the password
     * in the current logged-in user.
     */
    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
    };

    localStorage.setItem(
      "smartSpendCurrentUser",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return {
      success: true,
    };
  }

  /*
   * Logout
   */
  function logout() {
    localStorage.removeItem(
      "smartSpendCurrentUser"
    );

    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}