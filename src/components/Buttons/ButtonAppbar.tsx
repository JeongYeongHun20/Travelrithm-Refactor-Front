'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import FavoriteIcon from '@mui/icons-material/Favorite'
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined'
import Avatar from '@mui/material/Avatar';
import api from '@/axios/api';
import { useRouter } from 'next/navigation';

export type userType = {
  createdAt: string,
  email: string,
  name: string,
  nickname: string,
  socialType: string,
  thumbnail_image_url: string,
  userId: number
}

const TopNavbar: React.FC = () => {
  const [user, setUser] = useState<userType>()
  const router = useRouter()

  useEffect(() => {
    getUser()
  },[])

  const logout = () => {
    localStorage.removeItem('token')
    router.replace('/')
  }

  const getUser  = async() => {
    const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/users/myPage`)
    setUser(data.data)
  } 
  
  return (
      <Box >

        {/* 메뉴바 */}
        <AppBar sx={{ position:'fixed',  width: '100%', backgroundColor: 'white', borderBottom: '1px solid #E0E0E0', zIndex: 100, boxShadow: 'none'}}>
          
          <Box sx={{display: 'flex', flexDirection:'row', justifyContent: 'space-between', alignItems:'center'}}>
            <Box sx={{width:'200px'}}></Box>

            {/* 메인로고 */}
            <Box  sx={{ }}>
              <Typography component={Link} href="/Main" variant="h3" align="center" sx={{ fontWeight: 'bold', textDecoration: 'none', color: 'black', paddingLeft: '2rem' }}>
                Travelrithm
              </Typography>
            </Box>

            {/* 상단 우측 목록 */}
            <Box  sx={{  backgroundColor: 'white', zIndex: 100, display: 'flex', flexDirection: 'row'}}>
              <Box sx={{ flexGrow: 1, height: '6.5rem', backgroundColor: 'white', display: 'flex', flexDirection: 'column', padding: '0.9rem 0 0 1rem'}}>
                <Box sx={{display:'flex', gap:'10px'}}>
                  <Avatar sx={{width:'20px', height:'20px'}}/>
                  <Typography sx={{ fontWeight: 'bold', fontSize: '0.8rem', textDecoration: 'none', color: 'black', marginBottom: '0.5rem', mr:'0.5rem'}}>
                    {user?.nickname}
                  </Typography>
                </Box>
                
                <Box sx={{display:'flex', justifyContent:'end', mr:'0.5rem' , cursor:'pointer'}} onClick={logout}>
                  <Typography sx={{ fontSize: '0.6rem', textDecoration: 'underline', color: 'black', display: 'inline-block' }}>
                    로그아웃
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ flexGrow: 1, width: '7rem', height: '4.5rem', backgroundColor: 'white', borderLeft: '1px solid #E0E0E0', display: 'flex', flexDirection: 'column', paddingTop:'1rem'}}>
                <Box sx={{display:'flex', flexDirection:'row'}}>
                  <FavoriteIcon sx={{color:'#C00F0C', fontSize:'1.2rem', marginLeft:'0.5rem'}}/>
                  <Typography component={Link} href="/Scrap" sx={{ fontSize: '0.75rem', textDecoration: 'none', color: 'black', paddingLeft: '0.25rem', marginBottom: '0.5rem' }}>
                    찜목록
                  </Typography>
                </Box>

                <Box sx={{display:'flex', flexDirection:'row'}}>
                  <AddShoppingCartIcon style={{color:'black', fontSize:'1.2rem', marginLeft:'0.5rem'}}/>
                  <Typography component={Link} href="/Bucket" sx={{ fontSize: '0.75rem', textDecoration: 'none', color: 'black',  paddingLeft: '0.25rem',marginBottom: '0.5rem' }}>
                    플랜바구니
                  </Typography>
      
                </Box>
              </Box>
            </Box>
          </Box>
          
          <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin:'0.5rem'}}>
            <Box sx={{ display: 'flex', flexGrow: 1, justifyContent: 'space-around', alignItems: 'center'}}>
              <Typography component={Link} href="/Planner" sx={{ textDecoration: 'none', color: 'black', fontSize: '0.9rem', marginBottom: 'none', '&:hover': { color: 'gray', transform: 'scale(1.2)', transition: 'transform 0.1s'}}}>
                여행 플래너
              </Typography>

              <Typography component={Link} href="/Path" sx={{ textDecoration: 'none', color: 'black', fontSize: '0.9rem', marginBottom: 'none', '&:hover': { color: 'gray', transform: 'scale(1.2)', transition: 'transform 0.2s ease-in'}}}>
                경로 검색
              </Typography>

              <Typography component={Link} href="/Festival" sx={{ textDecoration: 'none', color: 'black', fontSize: '0.9rem', marginBottom: 'none', '&:hover': { color: 'gray', transform: 'scale(1.2)', transition: 'transform 0.2s ease-in'}}}>
                축제 캘린더
              </Typography>

              <Typography component={Link} href="/BusReserveFirst" sx={{ textDecoration: 'none', color: 'black', fontSize: '0.9rem', marginBottom: 'none', '&:hover': { color: 'gray', transform: 'scale(1.2)', transition: 'transform 0.2s ease-in'}}}>
                교통 조회
              </Typography>

              <Typography component={Link} href="/Community" sx={{ textDecoration: 'none', color: 'black', fontSize: '0.9rem', marginBottom: 'none', '&:hover': { color: 'gray', transform: 'scale(1.2)', transition: 'transform 0.2s ease-in'}}}>
                커뮤니티
              </Typography>
            </Box>
          </Box>
        </AppBar>
      </Box>
  );
};

export default TopNavbar;
