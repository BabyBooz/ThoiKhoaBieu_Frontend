export interface Teacher {
  id?: number;
  code: string;
  name: string;
  email?: string;
  phone?: string;
  dob?: string;
  gender?: 'Nam' | 'Nữ' | 'Khác';
  address?: string;
  createdAt?: string;
  updatedAt?: string;
}
