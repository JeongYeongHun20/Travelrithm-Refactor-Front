"use client"
import { Box, Typography, IconButton} from '@mui/material';
import React from 'react';
import AccountCircleIcon from '../../icons/Guesticon/guest';
import InsertCommentOutlinedIcon from '../../icons/Commenticon/comment';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Follow from '../Followbutton/BigFollow';
import api from '@/axios/api';
import { useState, useEffect } from "react"
import PlanCotent from './PlanContent';
import { formatKoreanDate } from "@/function/transformEvents"
import { useRouter } from 'next/navigation';
import { NormalPlanboxType } from '../../../types/PlanType';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';


const NormalBox: React.FC<NormalPlanboxType> = ({onRemove, nickname, places, postId, startDate, endDate, regionName, commentCount, scrapCount}) => {
    const router = useRouter()

    const [isScrapped, setIsScrapped] = useState<boolean>(true);
    const [currentScrapCount, setCurrentScrapCount] = useState<number>(scrapCount);
    const [visible, setVisible] = useState(true);

    const handleDeleteScrap = async (event: React.MouseEvent) => {
        event.stopPropagation(); 

        try {
            if (isScrapped) 
              {
                await api.delete(`/post/${postId}/scrap`);
                setIsScrapped(false); 
                setCurrentScrapCount(prev => Math.max(prev - 1, 0)); 
                onRemove(postId);
              }
            
        } 

        catch (error) {
            console.error("찜 해제 처리 실패:", error);
        }
    };

    useEffect(() => {
      if (!isScrapped) {
        setVisible(false);
      }
    }, [isScrapped]);

if (!visible) return null;

    const goDetail = (postId: string) => {
        var query = new URLSearchParams({ postId }).toString();
        router.push(`/PlanDetailPage?${query}`)
    }

  return (
    <Box sx={{display: 'flex', flexDirection:'row', margin: '2rem auto', justifyContent: 'center',}}>
    <Box sx={{ display: 'flex', flexDirection: 'row', ml:'3.7rem', width: '70%',border: '0.5px solid #DBDBDB', borderRadius: '30px', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)', height: '9.5rem', backgroundColor: '#DFEFF3' }}>
      {/* 팔로우 버튼 영역 */}
      <Box sx={{ width:'13rem', display: 'flex', flexDirection: 'column', justifyContent:'center', borderRadius: '30px 0 0 30px', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', flexDirection: 'row' }}>
          <AccountCircleIcon />
          <Typography sx={{ fontSize: '0.9rem' }}>{nickname}님의 플랜</Typography>
        </Box>
        {/* <Follow /> */}
      </Box>

      <Box onClick={() => goDetail(postId)} sx={{ cursor:'pointer', color: 'inherit', flexGrow: 3, display: 'flex', flexDirection: 'row' }}>
        <Box sx={{ width:'7rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{regionName}</Typography>
        </Box>
        <Box sx={{ flexDirection:'column', width:'28rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PlanCotent places={places} />
        </Box>
      </Box>
        <Box sx={{ justifyContent:'center', alignItems: "center",paddingTop:'2rem', width:'15rem', display: 'flex', flexDirection: 'column', borderRadius: '0 30px 30px 0' }}>
          <Box sx={{ flexDirection: 'column', display: 'flex', justifyContent:'center'}}>
              <Typography>{formatKoreanDate(startDate)}</Typography>
              <Typography sx={{textAlign:'center'}}>~</Typography>
              <Typography>{formatKoreanDate(endDate)}</Typography>
          </Box>

          <Box sx={{ paddingTop:'0.5rem', pl:'7rem', display: 'flex', justifyContent: 'flex-end', flexDirection: 'row'}}>
              {/* <IconButton
                  aria-label="찜하기"
                  onClick={handleFavoriteClick}sx={{ padding: 0}}>
                  {isScrapped ? <FavoriteIcon sx={{ color: 'red' }} /> : <FavoriteBorderIcon />}
              </IconButton> */}
              <FavoriteIcon sx = {{color: 'red', padding:0}}/>
              <Typography sx={{ fontSize: '0.9rem', marginRight: '0.8rem' }}>{currentScrapCount}</Typography>
            <InsertCommentOutlinedIcon />
            <Typography sx={{ fontSize: '0.9rem', marginRight: '0.8rem' }}>{commentCount}</Typography>
          </Box>
        </Box>
    </Box>
    <Box sx={{display:'flex', alignItems:'center', ml: '2rem'}}>
        <DeleteForeverIcon onClick={handleDeleteScrap} sx={{cursor:'pointer', fontSize: 30}}/>    
    </Box>
  </Box>
  );
};

export default NormalBox;