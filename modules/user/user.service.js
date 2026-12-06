
import * as UserRepository from "./user.repository";

export async function getAllUsers() {
    return await UserRepository.findAll();
}

export async function getUserById(id) {
    const user = await UserRepository.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

export async function createUser(data) {
    if (!data.name || !data.email) {
        throw new Error("Name and email are required");
    }

    return await UserRepository.create(data);
}

export async function updateUser(id, data) {
    const user = await UserRepository.update(id, data);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
}

export async function deleteUser(id) {
    const deleted = await UserRepository.remove(id);

    if (!deleted) {
        throw new Error("User not found");
    }

    return { message: "User deleted successfully" };
}
