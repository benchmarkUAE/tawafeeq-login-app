export interface User {
  id: number;
  name: string;
  email: string;
  whatsapp: string;
  role_text: string;
  status_text: string;
  avatar_url?: string;
  token?: string;
}
