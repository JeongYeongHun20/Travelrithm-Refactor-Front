"use client"
import { Box, Typography, Button } from '@mui/material';
import React, { useState } from 'react'; 

const SmallFollow = () => {
  const [isFollowing, setIsFollowing] = useState(false); 

  const handleClick = () => {
    setIsFollowing(!isFollowing); // 클릭 시 상태 반전
    // 여기에 팔로우/언팔로우 API 호출 로직 추가
    console.log("클릭")
  };

  return (
    <Box sx={{width: '2.5rem', marginLeft: '0.7rem', marginTop:'0.1rem', height: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: isFollowing ? '#007bff' : '#383535',  
        borderRadius: '8px',
        cursor: 'pointer'}}>
        <Button onClick={handleClick}>
            <Typography sx={{ fontSize: '0.7rem', color: 'white' }}>
                {isFollowing ? '팔로잉' : '팔로우'} 
            </Typography>
        </Button>
    </Box>
  );
};

export default SmallFollow;