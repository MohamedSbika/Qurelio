// src/types/user.ts
export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  verified: boolean;
  isActive: boolean;
  // Add other fields from your schema as needed
}