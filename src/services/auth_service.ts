import { API_URL, API_VERSION } from '../constants/app_settings';
import BaseService from './base_service';

export default class AuthService {
  static async login(email: string, password: string) {
    const url = `${API_URL}${API_VERSION}/auth/login`;
    const body = {
      'user[email]': email,
      'user[password]': password,
    };

    return BaseService.postFormData(url, body);
  }
}
