import type { UserDTO } from './UserDTO'

export interface LogginResponse {
    isError: boolean;
    user: UserDTO | null;
    message: string
}

export interface AuthResponse {
    token: string,
    data: LogginResponse
}

export interface RegisterResponse {
    isError: boolean;
    message: string
}

export interface JWTResponse {
    token: boolean;
    message: string;
    user: UserDTO | null;
}

export interface BasicResponse {
    code: number;
    message: string;
}
