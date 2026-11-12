import { z } from 'zod';

const noNewlines = (val: string) => !/[\r\n]/.test(val);

export const contactBodySchema = z.object({
  name: z
    .string({ message: 'Name must be a string' })
    .trim()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(100, { message: 'Name cannot exceed 100 characters' })
    .refine(noNewlines, { message: 'Name cannot contain line breaks' }),
  email: z
    .email({ message: 'Please provide a valid email address' })
    .trim()
    .max(254, { message: 'Email cannot exceed 254 characters' })
    .refine(noNewlines, { message: 'Email cannot contain line breaks' }),
  subject: z
    .string({ message: 'Subject must be a string' })
    .trim()
    .min(3, { message: 'Subject must be at least 3 characters' })
    .max(150, { message: 'Subject cannot exceed 150 characters' })
    .refine(noNewlines, { message: 'Subject cannot contain line breaks' }),
  message: z
    .string({ message: 'Message must be a string' })
    .trim()
    .min(10, { message: 'Message must be at least 10 characters' })
    .max(2000, { message: 'Message cannot exceed 2000 characters' }),
});

export type ContactFormInput = z.infer<typeof contactBodySchema>;

