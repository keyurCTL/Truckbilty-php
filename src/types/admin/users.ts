import { QueryParams } from "../common";

export type User = {
    _id?: string;
    name: string;
}
export type UsersState = {
    users: User[],
}

// REDUX TOOLKIT RTK QUERY API SLICE PAYLOAD TYPES
export type GetAllUsersCredentials = QueryParams
export type GetOneUserCredentials = Pick<User, "_id">
export type CreateUserCredentials = User
export type UpdateUserCredentials = User
export type DeleteUserCredentials = Pick<User, "_id">

// ACTION PAYLOAD FROM API RESPONSE TYPES
export type GetAllUsersSuccessPayload = Pick<UsersState, "users">
export type GetOneUserSuccessPayload = User
export type CreateUserSuccessPayload = User
export type UpdateteUserSuccessPayload = User