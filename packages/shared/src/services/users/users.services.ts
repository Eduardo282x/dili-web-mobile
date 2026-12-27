import { getApiClient } from '../../lib/api-client';
import type { User, UserFilters, UserFormValues } from './users.interfaces';

export async function getUsers(filters: UserFilters): Promise<User[]> {
  const { data } = await getApiClient().get<User[]>('/users', {
    params: {
      search: filters.search || undefined,
      role: filters.role === 'all' ? undefined : filters.role,
    },
  });
  return data;
}

export async function getUser(id: string): Promise<User> {
  const { data } = await getApiClient().get<User>(`/users/${id}`);
  return data;
}

export async function createUser(values: UserFormValues): Promise<User> {
  const { data } = await getApiClient().post<User>('/users', values);
  return data;
}

export async function updateUser(
  id: string,
  values: Partial<UserFormValues>,
): Promise<User> {
  const { data } = await getApiClient().patch<User>(`/users/${id}`, values);
  return data;
}

export async function deleteUser(id: string): Promise<void> {
  await getApiClient().delete(`/users/${id}`);
}
