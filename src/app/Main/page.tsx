import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import MainClient from "./MainClient";

export default async function Main() {
    const cookieStore = await cookies();
    const token = cookieStore.get("accessToken");

    console.log("-----------------------------------------");
    console.log("🚀 [서버] Main 페이지 접속 시도");
    if (!token) {
        console.log("🚫 [서버] 토큰 없음 -> 로그인 페이지로 튕깁니다.");
        redirect("/"); 
    }

    try {
        console.log("📡 [서버] 백엔드에 유저 정보 요청 중...");
        const response = await fetch(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/auth/me`, {
            headers: { Cookie: `accessToken=${token.value}` },
            cache: 'no-store'
        });

        if (!response.ok) {
            console.log(`❌ [서버] 백엔드 응답 에러: ${response.status}`);
            throw new Error("인증 실패");
        }

        const userData = await response.json();
        console.log("✅ [서버] 데이터 획득 성공:", userData);
        return <MainClient initialUser={userData} />;
    } catch (error:any) {
        console.log("🚨 [서버] 인증 실패 혹은 서버 에러 -> 튕깁니다.");
        // redirect("/");
        return <div>에러 발생: {error.message|| "알수없는오류"}</div>
    }
}