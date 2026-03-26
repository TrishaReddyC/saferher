/**
 * Mock API Service for SaferHer
 * Stores user data locally for verification purposes
 * In production, replace with actual backend API calls
 */

// Simulated database using localStorage
const USERS_STORAGE_KEY = "saferher_users";
const CURRENT_USER_KEY = "saferher_current_user";

// Initialize with some demo users
const initializeUsers = () => {
  const existingUsers = localStorage.getItem(USERS_STORAGE_KEY);
  if (!existingUsers) {
    const demoUsers = [
      {
        id: "demo_1",
        email: "demo@saferher.com",
        firstName: "Demo",
        lastName: "User",
        createdAt: new Date().toISOString(),
        emergencyContacts: [],
        savedRoutes: [],
      },
    ];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(demoUsers));
  }
};

// Initialize on module load
initializeUsers();

/**
 * Get all users from storage
 */
export const getAllUsers = () => {
  try {
    const users = localStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("Error getting users:", error);
    return [];
  }
};

/**
 * Get user by ID
 */
export const getUserById = (userId) => {
  const users = getAllUsers();
  return users.find((user) => user.id === userId) || null;
};

/**
 * Get user by email
 */
export const getUserByEmail = (email) => {
  const users = getAllUsers();
  return (
    users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ||
    null
  );
};

/**
 * Create or update user from Clerk data
 * Called when user signs in/up via Clerk
 */
export const syncUserFromClerk = (clerkUser) => {
  if (!clerkUser) return null;

  const users = getAllUsers();
  const existingUserIndex = users.findIndex((u) => u.id === clerkUser.id);

  const userData = {
    id: clerkUser.id,
    email:
      clerkUser.primaryEmailAddress?.emailAddress ||
      clerkUser.emailAddresses?.[0]?.emailAddress ||
      "",
    firstName: clerkUser.firstName || "",
    lastName: clerkUser.lastName || "",
    fullName:
      clerkUser.fullName ||
      `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim(),
    imageUrl: clerkUser.imageUrl || "",
    createdAt: clerkUser.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastSignInAt: new Date().toISOString(),
    // SaferHer specific data
    emergencyContacts:
      existingUserIndex >= 0 ? users[existingUserIndex].emergencyContacts : [],
    savedRoutes:
      existingUserIndex >= 0 ? users[existingUserIndex].savedRoutes : [],
    settings:
      existingUserIndex >= 0
        ? users[existingUserIndex].settings
        : {
            notifications: true,
            darkMode: false,
            autoShare: false,
          },
  };

  if (existingUserIndex >= 0) {
    // Update existing user
    users[existingUserIndex] = { ...users[existingUserIndex], ...userData };
  } else {
    // Add new user
    users.push(userData);
  }

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));

  return userData;
};

/**
 * Get current logged in user data
 */
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

/**
 * Clear current user (on sign out)
 */
export const clearCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

/**
 * Add emergency contact for user
 */
export const addEmergencyContact = (userId, contact) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) return null;

  const newContact = {
    id: `contact_${Date.now()}`,
    ...contact,
    createdAt: new Date().toISOString(),
  };

  users[userIndex].emergencyContacts = users[userIndex].emergencyContacts || [];
  users[userIndex].emergencyContacts.push(newContact);

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  // Update current user if it's the same user
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    currentUser.emergencyContacts = users[userIndex].emergencyContacts;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
  }

  return newContact;
};

/**
 * Remove emergency contact
 */
export const removeEmergencyContact = (userId, contactId) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) return false;

  users[userIndex].emergencyContacts = users[
    userIndex
  ].emergencyContacts.filter((c) => c.id !== contactId);

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  // Update current user if it's the same user
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    currentUser.emergencyContacts = users[userIndex].emergencyContacts;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
  }

  return true;
};

/**
 * Update an existing emergency contact
 */
export const updateEmergencyContact = (userId, contactId, updates) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) return null;

  const contacts = users[userIndex].emergencyContacts || [];
  const idx = contacts.findIndex((c) => c.id === contactId);
  if (idx === -1) return null;

  contacts[idx] = {
    ...contacts[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  users[userIndex].emergencyContacts = contacts;
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  // Sync current user cache
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    currentUser.emergencyContacts = contacts;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
  }

  return contacts[idx];
};

/**
 * Get emergency contacts for user
 */
export const getEmergencyContacts = (userId) => {
  const user = getUserById(userId);
  return user?.emergencyContacts || [];
};

/**
 * Save route for user
 */
export const saveRoute = (userId, route) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) return null;

  const newRoute = {
    id: `route_${Date.now()}`,
    ...route,
    savedAt: new Date().toISOString(),
  };

  users[userIndex].savedRoutes = users[userIndex].savedRoutes || [];
  users[userIndex].savedRoutes.push(newRoute);

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  return newRoute;
};

/**
 * Get saved routes for user
 */
export const getSavedRoutes = (userId) => {
  const user = getUserById(userId);
  return user?.savedRoutes || [];
};

/**
 * Update user settings
 */
export const updateUserSettings = (userId, settings) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) return null;

  users[userIndex].settings = {
    ...users[userIndex].settings,
    ...settings,
  };

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  // Update current user if it's the same user
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    currentUser.settings = users[userIndex].settings;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
  }

  return users[userIndex].settings;
};

/**
 * Update core user profile fields (name, phone, email, address, etc.)
 */
export const updateUserProfile = (userId, data) => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u) => u.id === userId);
  if (userIndex === -1) return null;

  const updated = {
    ...users[userIndex],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  users[userIndex] = updated;
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  if (getCurrentUser()?.id === userId) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
  }

  return updated;
};

/**
 * Check if user exists (for verification)
 */
export const verifyUserExists = (userId) => {
  const user = getUserById(userId);
  return !!user;
};

/**
 * Get user stats for dashboard
 */
export const getUserStats = (userId) => {
  const user = getUserById(userId);
  if (!user) return null;

  return {
    totalRoutes: user.savedRoutes?.length || 0,
    emergencyContacts: user.emergencyContacts?.length || 0,
    memberSince: user.createdAt,
    lastActive: user.lastSignInAt || user.updatedAt,
  };
};

export default {
  getAllUsers,
  getUserById,
  getUserByEmail,
  syncUserFromClerk,
  getCurrentUser,
  clearCurrentUser,
  addEmergencyContact,
  removeEmergencyContact,
  getEmergencyContacts,
  saveRoute,
  getSavedRoutes,
  updateUserSettings,
  updateUserProfile,
  updateEmergencyContact,
  verifyUserExists,
  getUserStats,
};
