import { create } from 'zustand';

export interface User{
    email: String,
    nickname: String
}
// 유저 데이터 타입 정의 (백엔드 DTO와 맞추세요)
interface UserState {
  user: User | null;
  setUser: (userData: any) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null, // 초기값은 텅 비어있음
  setUser: (userData) => set({ user: userData }), // 유저 정보 저장 함수
  clearUser: () => set({ user: null }), // 로그아웃 시 비우는 함수
}));