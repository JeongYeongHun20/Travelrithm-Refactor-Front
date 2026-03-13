"use client"
import { Box, Typography, IconButton } from '@mui/material';
import React from 'react';
import InsertCommentOutlinedIcon from '../../icons/Commenticon/comment';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useState, useEffect } from "react"
import Image from 'next/image';
import { palnDataType } from '../Community/PlanCommunity';
import PlanCotent from './PlanContent';
import { useRouter } from 'next/navigation';
import api from '@/axios/api';
import { NormalPlanboxType } from '../../../types/PlanType';
    

const FamousPlanbox: React.FC<palnDataType> = ({plan, nickname, places, postId, postContent, title, regionName, ranking, commentCount, scrapCount, regionThumbnailUrl, planId }) => {
    
    const router = useRouter()

    const goDetail = () =>{
        var query = new URLSearchParams({ postId, planId }).toString();
        router.push(`/PlanDetailPage?${query}`)
    }

    const [scrap, setScrap] = useState([])
    
    const getScrapPost = async () => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/myScrap`)
        setScrap(data.data)
    }

    const [isScrapped, setIsScrapped] = useState<boolean>(false);
    const [currentScrapCount, setCurrentScrapCount] = useState<number>(scrapCount);

    useEffect(() => {
        getScrapPost()
    }, [])

    useEffect(() => {
      const checkScrapStatus = async () => {
        try {
          const response = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/myScrap`);
          const myScraps = response.data;
          const found = myScraps.some((item: { postId: string }) => String(item.postId) === postId);
          setIsScrapped(found);
        } catch (error) {
          console.error("초기 찜 상태 확인 실패:", error);
        }
      };

      if (postId) {
        checkScrapStatus();
      }
    }, [postId]);

    const handleFavoriteClick = async (event: React.MouseEvent) => {
      event.stopPropagation();

      try {
        if (isScrapped) {
          await api.delete(`/post/${postId}/scrap`);
          setIsScrapped(false);
          setCurrentScrapCount(prev => Math.max(prev - 1, 0));  // 음수 방지
        } else {
          // 찜 추가 요청
          await api.get(`/post/${postId}/scrap`);
          setIsScrapped(true);
          setCurrentScrapCount(prev => prev + 1);
        }
      } catch (error) {
        console.error("찜 처리 실패", error);
      }
    };      

    const travelPurposeMap: { [key: string]: string } = {
        date: "데이트",
        solo_trip: "솔로여행",
        family_trip: "가족여행",
        friendship_trip: "우정여행",
    };

    const displayedTravelPurpose = travelPurposeMap[plan.travelPurpose] || plan.travelPurpose;

    const travelTasteMap: { [key: string]: string } = {
        sightseeing: "관광",
        activity: "액티비티",
        nature: "자연구경",
        culture: "문화체험"
    };

    const displayedTravelTaste = travelTasteMap[plan.travelTaste] || plan.travelTaste;

        const companionTypeMap: { [key: string]: string } = {
        couple: "연인과",
        friend: "친구와",
        family: "가족과",
        none: "나 홀로",
    };

    const displayedCompanionType = companionTypeMap[plan.companionType] || plan.companionType;




  return (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems:'center'}}>

        <Box sx={{ display: 'flex', justifyContent:'center', padding:'0.5rem'}}>
            <Typography sx={{width:'8rem', whiteSpace: 'pre-line', textAlign:'center', fontWeight: 'bold', fontSize: '1.3rem'}}>
            {`${ranking}등\n${regionName}`}
            </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'row', marginTop: '2rem', marginBottom:'2rem', width: '80%', border: '0.5px solid #DBDBDB', borderRadius: '30px', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)', height: '9.5rem', backgroundColor: '#DFEFF3' }}>
            <Box sx={{position: 'relative', borderRadius: '30px 0 0 30px' }}>
                <img  src={regionThumbnailUrl} alt={regionThumbnailUrl}  style={{width:'10rem', height:'100%', borderRadius: '30px 0 0 30px', objectFit: "cover"}}/>
            </Box>
            
            <Box onClick={goDetail} sx={{textDecoration: 'none', flexDirection: 'column', color: 'inherit', flexGrow:'1', display: 'flex', cursor:'pointer'}}>
                <Box sx={{  display: 'flex', flexDirection: 'column', whiteSpace: 'nowrap',  textOverflow: 'ellipsis'}}>
                    <Box sx={{display:'flex', flexDirection:'row', paddingLeft: '1rem', paddingTop:'1rem'}}>
                        <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', background:'white', width:'5rem', height:'1.3rem', border: '1px solid black', borderRadius: '20px', marginRight:'1rem'}}>
                            <Typography sx={{ fontSize: '0.8rem', fontWeight: 'bold'}}>
                                {displayedCompanionType}</Typography>
                        </Box>
                        <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', background:'white', width:'5rem', height:'1.3rem', border: '1px solid black', borderRadius: '20px', marginRight:'1rem'}}>
                            <Typography sx={{ fontSize: '0.8rem', fontWeight: 'bold'}}>
                                {displayedTravelPurpose}</Typography>
                        </Box>
                        <Box sx={{display:'flex', alignItems:'center', justifyContent:'center', background:'white', width:'5rem', height:'1.3rem', border: '1px solid black', borderRadius: '20px', marginRight:'1rem'}}>
                            <Typography sx={{ fontSize: '0.8rem', fontWeight: 'bold'}}>
                                {displayedTravelTaste}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{display:'flex', flexDirection:'column', paddingTop:'1rem', paddingLeft: '1rem'}}>
                        <PlanCotent places={places}/>
                    </Box>
                </Box>
            </Box>

            <Box sx={{display: 'flex', justifyContent:'end'}}>
              <Box sx={{flexGrow: 0.1, display: 'flex', flexDirection: 'column', borderRadius: '0 30px 30px 0', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{display : 'flex', flexDirection: 'row', paddingTop:'1rem'}}>
                      <Typography sx={{ fontSize: '0.9rem' }}>여행객 : {nickname}</Typography>
                  </Box>

                  <Box sx={{ paddingLeft:'3rem', paddingBottom: '0.5rem', display: 'flex', flexDirection: 'row'}}>
                          <IconButton
                              aria-label="찜하기"
                              onClick={handleFavoriteClick}
                              sx={{ padding: 0}}
                              >
                              {isScrapped ? <FavoriteIcon sx={{ color: 'red' }} /> : <FavoriteBorderIcon />}
                          </IconButton>
                      <Typography sx={{ fontSize: '0.9rem', marginRight: '0.8rem' }}>{currentScrapCount}</Typography>
                      <InsertCommentOutlinedIcon />
                      <Typography sx={{ fontSize: '0.9rem', marginRight: '0.8rem' }}>{commentCount}</Typography>
                  </Box>
                </Box>
            </Box>
        </Box>
    </Box>
  );
};

export default React.memo(FamousPlanbox);