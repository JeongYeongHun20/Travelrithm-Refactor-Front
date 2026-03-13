'use client';
import { useEffect } from "react";
import api from "@/axios/api";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";

export default function AuthCallback() {
  const router = useRouter();
    const { setUser } = useUserStore();
  useEffect(() => {
    const initUser = async () => {
      try {

        const res = await api.get('/auth/me');
        
        console.log("유저 정보 로드 성공:", res.data);

        setUser(res.data);
        
        router.push('/Main');
      } catch (err) {
        console.error("인증 실패:", err);
        router.push('/'); 
      }
    };

    initUser();
  }, []);

  return <div>로그인 중입니다. 잠시만 기다려주세요...</div>;
}