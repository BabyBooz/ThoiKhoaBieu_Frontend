export interface Student {
  id?: number;
  code: string;
  name: string;
  dob: string;
  gender: 'Nam' | 'Nữ' | 'Khác';
  email?: string;
  address?: string;
  phone?: string;
  createdAt?: string;
  updatedAt?: string;
}

