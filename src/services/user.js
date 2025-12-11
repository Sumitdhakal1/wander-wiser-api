import User from "../models/user.js";

const createUser = async (userData) => {
  const user = await User.create(userData);
  if (!user) {
    throw new Error("user not found ");
  }
  const { password, ...userWithoutPassword } = user.toObject();
  return userWithoutPassword;
};

const getAllUsers = async () => {
  const users = User.find();
  return users;
};

const getUserbyId = async () => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("user not found ");
  }
  return user;
};

const updateUser = async (userId, userData) => {
  const user = await User.findByIdAndUpdate(
    userId,
    ...(userData.name && { name: userData.name }),
    ...(userData.email && { name: userData.email }),
    ...(userData.password && { name: userData.password }),
    {
      new: true,
      runValidators: true,
    }
  );
  if (!user) {
    throw new Error("user not found ");
  }
  const { password, ...userWithoutPassowrd } = user.toObject();
  return userWithoutPassowrd;
};

const deleteUserById = async (userId) => {
  await User.findByIdAndDelete(userId);
  if (!user) {
    throw new Error("user not found ");
  }
  return { message: "User deleted successfully" };
};

export { createUser, getAllUsers, getUserbyId, updateUser, deleteUserById };
