import { z } from 'zod';

export const userRoleSchema = z.enum(['passenger', 'driver', 'admin']);
export type UserRole = z.infer<typeof userRoleSchema>;

export const userStatusSchema = z.enum(['pending', 'active', 'suspended']);
export type UserStatus = z.infer<typeof userStatusSchema>;

export const createUserSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(100, 'First name must be at most 100 characters'),
  lastName: z
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(100, 'Last name must be at most 100 characters'),
  nationalId: z
    .string()
    .trim()
    .min(5, 'National ID must be at least 5 characters')
    .max(30, 'National ID must be at most 30 characters'),
  email: z
    .email('Invalid email address')
    .max(320, 'Email must be at most 320 characters'),
  phone: z
    .string()
    .trim()
    .min(7, 'Phone must be at least 7 characters')
    .max(30, 'Phone must be at most 30 characters'),
  role: userRoleSchema,
});
export type UserFormValues = z.infer<typeof createUserSchema>;

export const userSchema = createUserSchema.extend({
  id: z.string(),
  status: userStatusSchema,
});
export type User = z.infer<typeof userSchema>;

export interface UserFilters {
  search: string;
  role: UserRole | 'all';
}
