"use client"
import { Box, Typography, Button } from '@mui/material';
import React, { useState } from 'react'; 

const Follow = () => {
  const [isFollowing, setIsFollowing] = useState(false); 

  const handleClick = () => {
    setIsFollowing(!isFollowing); // 클릭 시 상태 반전
    // 여기에 팔로우/언팔로우 API 호출 로직 추가
    console.log("클릭")
  };

  return (
    <Box
      sx={{width: '3rem',marginTop: '0.4rem',height: '1.3rem', display: 'flex',alignItems: 'center',justifyContent: 'center',
        backgroundColor: isFollowing ? '#007bff' : '#383535',  
        borderRadius: '8px',
        cursor: 'pointer', 
      }}>
        <Button onClick={handleClick}>
            <Typography sx={{ fontSize: '0.75rem', color: 'white' }}>
                {isFollowing ? '팔로잉' : '팔로우'} 
            </Typography>
        </Button>
    </Box>
  );
};

export default Follow;