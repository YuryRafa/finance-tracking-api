type LoginDto = {
    email: string;
    password: string;
}

type RegisterDto = {
    name: string;
    email: string;
    password: string;
}

export type { LoginDto, RegisterDto };