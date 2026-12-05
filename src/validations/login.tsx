import z from 'zod';

export const LoginValidate = z.object({
    username: z.string().min(6, {message: 'Username must have at least 6 characters.'}).trim(),
    password: z.string().min(6, {message: 'Password must have at least 6 characters.'}).trim()
})

export type LoginError =
| {
    errors?:{
        username?: string[],
        password?: string[]
    }
    message?: string
}
| undefined;