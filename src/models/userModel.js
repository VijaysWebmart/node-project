const fs = require('fs').promises;
const path = require('path');

const usersFilePath = path.join(__dirname, '../../data/users.json');

// Ensure data directory and users.json file exist
async function ensureStorageExists() {
  try {
    const dir = path.dirname(usersFilePath);
    await fs.mkdir(dir, { recursive: true });
    try {
      await fs.access(usersFilePath);
    } catch {
      await fs.writeFile(usersFilePath, JSON.stringify([], null, 2), 'utf-8');
    }
  } catch (error) {
    console.error('Error initializing user storage:', error);
  }
}

// Read all users
async function getUsers() {
  await ensureStorageExists();
  try {
    const data = await fs.readFile(usersFilePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading users file:', error);
    return [];
  }
}

// Save users array to file
async function saveUsers(users) {
  await ensureStorageExists();
  await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf-8');
}

// Find user by email
async function findUserByEmail(email) {
  const users = await getUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

// Find user by ID
async function findUserById(id) {
  const users = await getUsers();
  return users.find((user) => user.id === id);
}

// Create new user
async function createUser(userData) {
  const users = await getUsers();
  const newUser = {
    id: Date.now().toString(),
    name: userData.name,
    email: userData.email.toLowerCase(),
    password: userData.password,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  await saveUsers(users);
  return newUser;
}

module.exports = {
  getUsers,
  findUserByEmail,
  findUserById,
  createUser,
};
