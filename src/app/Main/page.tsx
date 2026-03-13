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

    return <MainClient />;

}