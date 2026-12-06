import {
    getUsersController,
    createUserController
} from "../../../modules/user/user.controller";

export async function GET() {
    return getUsersController();
}

export async function POST(request) {
    return createUserController(request);
}
