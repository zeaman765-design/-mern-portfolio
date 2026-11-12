import { z } from 'zod';

export const projectSlugParamsSchema = z.object({
  slug: z
    .string({ message: 'Project slug is required' })
    .trim()
    .min(1, { message: 'Project slug cannot be empty' })
    .max(120, { message: 'Project slug cannot exceed 120 characters' })
    .regex(/^[a-z0-9-]+$/, {
      message: 'Project slug must contain only lowercase letters, numbers, and hyphens',
    }),
});

export type ProjectSlugParams = z.infer<typeof projectSlugParamsSchema>;

