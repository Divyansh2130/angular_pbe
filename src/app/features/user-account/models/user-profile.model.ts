export interface UserProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  role: 'customer' | 'admin';
}