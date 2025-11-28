import { USER_INFO_KEY } from '@shared/constants/storageKey.ts';

export class SessionStorage {
  static setUserInfo(userInfo: string): void {
    sessionStorage.setItem(USER_INFO_KEY, userInfo);
  }
  
  static getUserInfo(): string | null {
    return sessionStorage.getItem(USER_INFO_KEY);
  }
  
  static removeUserInfo(): void {
    sessionStorage.removeItem(USER_INFO_KEY);
  }
}

