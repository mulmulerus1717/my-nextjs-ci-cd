
import {
    getUserController,
    updateUserController,
    deleteUserController
} from "../../../../modules/user/user.controller";

export async function GET(request, { params }) {
    const { id } = await params;
    return getUserController(id);
}

export async function PUT(request, { params }) {
    const { id } = await params;
    return updateUserController(request, id);
}

export async function DELETE(request, { params }) {
    const { id } = await params;
    return deleteUserController(id);
}
