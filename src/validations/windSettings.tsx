import z from 'zod';

export const WindSettingsValidate = z.object({
    min: z.number().positive({message: 'Min value cannot be negative'}).
        max(100, {message: 'Min value cannot be more than 100 m/s'}),
    full: z.number().positive({message: 'Full value cannot be negative'}).
        max(100, {message: 'Full value cannot be more than 100 m/s'}),
    max: z.number().positive({message: 'Max value cannot be negative'}).
        max(100, {message: 'Min value cannot be more than 100 m/s'})
}).superRefine(({ min, full, max }, ctx) => {
    if(min > full || full > max) {
        ctx.addIssue({
            code: "custom",
            message: "Min < Full < Max",
            path: ['max']
        });
    }
});

export type WindSettingsError =
| {
    errors?:{
        min?: string[],
        full?: string[],
        max?: string[]
    }
    message?: string
}
| undefined;
