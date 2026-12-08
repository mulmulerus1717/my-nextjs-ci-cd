
import * as UserService from "./user.service";
import {
    createUserSchema,
    updateUserSchema
} from "./user.validation";

function handleError(error) {
    const status = error.message === "User not found" ? 404 : 400;

    return Response.json(
        {
            success: false,
            message: error.message
        },
        { status }
    );
}

export async function getUsersController() {
    try {
        const users = await UserService.getAllUsers();

        return Response.json({
            success: true,
            data: users
        });
    } catch (error) {
        return handleError(error);
    }
}

export async function getUserController(id) {
    try {
        const user = await UserService.getUserById(id);

        return Response.json({
            success: true,
            data: user
        });
    } catch (error) {
        return handleError(error);
    }
}

export async function createUserController(request) {
    try {
        const body = await request.json();

        const validation = createUserSchema.safeParse(body);

        if (!validation.success) {
            return Response.json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map(issue => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            }, { status: 400 });
        }

        const user = await UserService.createUser(validation.data);

        return Response.json({
            success: true,
            data: user
        }, { status: 201 });

    } catch (error) {
        return handleError(error);
    }
}



export async function updateUserController(request, id) {
    try {
        const body = await request.json();

        const validation = updateUserSchema.safeParse(body);

        if (!validation.success) {
            return Response.json({
                success: false,
                message: "Validation failed",
                errors: validation.error.issues.map(issue => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            }, { status: 400 });
        }

        const user = await UserService.updateUser(id, validation.data);

        return Response.json({
            success: true,
            data: user
        });

    } catch (error) {
        return handleError(error);
    }
}



export async function deleteUserController(id) {
    try {
        const result = await UserService.deleteUser(id);

        return Response.json({
            success: true,
            ...result
        });
    } catch (error) {
        return handleError(error);
    }
}
