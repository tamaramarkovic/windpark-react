import z from 'zod';

export const RegisterValidate = z.object({
    username: z.string().min(6, {message: 'Username must have at least 6 characters.'}).trim(),
    password: z.string().min(6, {message: 'Password must have at least 6 characters.'}).trim(),
    confirmPassword: z.string().min(6, {message: 'Password must have at least 6 characters.'}).trim()
}).superRefine(({ confirmPassword, password }, ctx) => {
    if(confirmPassword !== password) {
        ctx.addIssue({
            code: "custom",
            message: "Password does not match",
            path: ['confirmPassword']
        });
    }
});

export type RegisterError =
| {
    errors?:{
        username?: string[],
        password?: string[],
        confirmPassword?: string[]
    }
    message?: string
}
| undefined;