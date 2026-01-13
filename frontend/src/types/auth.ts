export interface CreateUserDto {
  name: string;
  email: string;
  password?: string; // Password is required for creation, but might not be present in other contexts
  address: string;
  role: 'NORMAL_USER' | 'STORE_OWNER' | 'SYSTEM_ADMIN';
}

export interface LoginDto {
  email: string;
  password?: string; // Make password optional here to satisfy the login function
}
