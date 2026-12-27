import { z } from 'zod';

export const userRoleSchema = z.enum(['passenger', 'driver', 'admin']);
export type UserRole = z.infer<typeof userRoleSchema>;

export const createUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email address'),
  phone: z.string().min(7, 'Phone must be at least 7 characters'),
  role: userRoleSchema,
});
export type UserFormValues = z.infer<typeof createUserSchema>;

export const userSchema = createUserSchema.extend({
  id: z.string(),
});
export type User = z.infer<typeof userSchema>;

export interface UserFilters {
  search: string;
  role: UserRole | 'all';
}
