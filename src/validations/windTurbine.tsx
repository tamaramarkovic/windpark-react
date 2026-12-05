import z from 'zod';

export const WindTurbineValidate = z.object({
    installedPower: z.number().positive({message: 'Installed power value cannot be negative'})
});

export type WindTurbineError =
| {
    errors?:{
        installedPower?: string[]
    }
    message?: string
}
| undefined;
