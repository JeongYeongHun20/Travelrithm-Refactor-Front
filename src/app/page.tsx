'use client';

import { Box, Button, TextField, Typography } from "@mui/material";
import Image from "next/image";
import naver from "../../public/naver.svg"
import kakao from "../../public/kakao.svg"
import i1 from "../../public/1_.webp"
import i2 from "../../public/2_.webp"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { useEffect, useState } from "react";
import api from "@/axios/api"
import { useRouter } from "next/navigation";
import Link from 'next/link';
import { useUserStore } from "@/store/useUserStore";


const ex = [
  {
    src : i1,
  },
  {
    src : i2
  }
]


export default function Home() {
  const router = useRouter()
  const {setUser} = useUserStore();
  
  
  const [id, setId] = useState('')
  const [pass, setPass] = useState('')

  const idChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setId(event.target.value)
  }

  const passChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPass(event.target.value)
  }
  const naverLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/auth/login/naver`;
  };
  const kakaoLogin = async () => {
    window.location.href = `${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/auth/login/kakao`;
    
  }

  const onLogin = async() => {
    const user = await api.post(`/auth/login`, {username: id, password: pass})
    setUser(user.data);
    router.push('/Main')
  }

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay : true,
    autoplaySpeed: 3000,
  }



  return (
     <div style={{ overflowX: 'hidden', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

      
      <Box sx={{display : "flex" , justifyContent: "center", gap:"160px"}}>  {/* paddingTop: '210px' 수정 */}
      <Box sx={{ width: "500px", height: "300px", position: "relative" }}>
        <Slider {...settings}>
          {ex.map((item, i) => (
            <div key={i}>
              <div style={{ position: "relative", width: "100%", height: "600px" }}>
                <Image src={item.src} alt={`slide-${i}`} fill style={{ objectFit: "cover", borderRadius: "12px" }}/>
              </div>
            </div>
          ))}
        </Slider>
      </Box>
    
        <Box sx={{display: 'flex', flexDirection : 'column'}}>
          <Typography sx={{fontSize: "80px", fontWeight: 'bold', textShadow: '4px 4px 4px rgba(0, 0, 0, 0.3)'}}>Travelrithm</Typography>

          <Box sx={{display: 'flex', flexDirection: 'column' , gap: "10px", marginTop:"80px"}}>
            <TextField label="아이디 또는 이메일" variant="outlined" onChange={idChange}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "20px",
                },
                }}/>

            <TextField label="비밀번호" variant="outlined" type="password" onChange={passChange}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "20px",
              },
              }}/>
          </Box>

          <Button sx={{color: 'white', backgroundColor:"#7AB7E9", borderRadius:"24px", marginTop:"35px"}} onClick={onLogin}>로그인</Button>
          
          <Box sx={{display: "flex" , justifyContent:"center", marginTop: "20px"}}>
            <Typography sx={{color:"#7C838A"}}>계정이 없으신가요?&ensp;</Typography>
            <Typography component={Link} href="/SignUp" sx={{ color: "black",  cursor: "pointer", textDecoration: 'none'}}>
              회원가입</Typography>
          </Box>

          <Box sx={{display: 'flex', gap:"30px", marginTop:"50px"}}>
            <Button disableRipple onClick={kakaoLogin}>
              <Image src={kakao} alt="kakao" width={200} height={45} style={{borderRadius:'10px'}} />
            </Button>

            <Button disableRipple>
              <Image src={naver} alt="naver" width={200} height={45} onClick={naverLogin} style={{borderRadius:'10px'}}/>
            </Button>
          </Box>
        </Box>

      </Box>
    </div>
  );
}
