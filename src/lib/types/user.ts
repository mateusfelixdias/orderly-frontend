export type Role = 'ADMIN' | 'STAFF';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
  createdAt: string;
};
