"use client"

import NormalBox from '@/components/Planbox/NormalBox';
import { Box, Typography } from '@mui/material';
import { useState, useEffect} from 'react';
import api from "@/axios/api";
import { NormalPlanboxType } from '../../../types/PlanType';


type ScrapSummary = { postId: string }

type ScrapDetail = NormalPlanboxType 

const Scrap = () => {
  
  const [scrapSummaries, setScrapSummaries] = useState<ScrapSummary[]>([])
  const [scrapDetails, setScrapDetails] = useState<ScrapDetail[]>([])


  const getScrapPost = async () => {
    try {
        const res = await api.get(`/post/myScrap`)
        const summaries = res.data; 

        setScrapSummaries(summaries)
        
        const detailPromises = summaries.map(async (item: { postId: string }) => {

        const detailRes = await api.get(`/post/${item.postId}`)

        return detailRes.data 
      })

      const detailResults = await Promise.all(detailPromises)
      setScrapDetails(detailResults)

    } catch (err) {
      console.error("찜 목록 불러오기 실패", err)
    }
  }
  console.log("hihi")
  const handleRemoveScrap = (postIdToRemove: string) => {
    setScrapDetails(prevDetails => prevDetails.filter(detail => detail.postId !== postIdToRemove));
  };

  useEffect(() => {
    getScrapPost()

  }, [])

  return (
    <Box sx={{ display: 'flex', width: '100%', height: '100vh' }}>
      <Box sx={{marginTop: '8.9rem', flexGrow: 1 }}>
        <Box sx={{height: 'calc(100vh - 8.9rem)', backgroundColor: '#F8F8F8'}}>
          <Box sx={{display: 'flex', justifyContent: 'center'}}>
            <Box sx={{ marginTop: "7rem", backgroundColor: 'white', width: '70%', height: '2rem', borderTop: '1px solid black', borderBottom: '1px solid black', display: 'flex', flexDirection: 'row', alignItems: 'center'}}>
              <Box sx={{display: 'flex', width:'13rem', alignItems: 'center', justifyContent: 'center'}}>
                <Typography sx={{ fontSize: '0.8rem'}}>플래너</Typography>
              </Box>
              
              <Box sx={{display: 'flex', width:'7rem', alignItems: 'center', justifyContent: 'center'}}>
                <Typography sx={{ fontSize: '0.8rem'}}>지역</Typography>
              </Box>
              
              <Box sx={{display: 'flex', width:'28rem', alignItems: 'center', justifyContent: 'center'}}>
                <Typography sx={{ fontSize: '0.8rem'}}>경로</Typography>
              </Box>
              
              <Box sx={{display: 'flex', width:'15rem', alignItems: 'center', justifyContent: 'center'}}>
                <Typography sx={{ fontSize: '0.8rem'}}>여행 일자</Typography>
              </Box>
            </Box>
          </Box>
          {scrapDetails.map((plan, index) => (
            <NormalBox onRemove = {handleRemoveScrap} plan={plan.plan} endDate={plan.plan.endDate} startDate={plan.plan.startDate} places={plan.places} postId={plan.postId} regionName={plan.regionName} key={index} nickname={plan.nickname} commentCount={plan.commentCount} scrapCount={plan.scrapCount}/>
          ))}
      </Box>

      </Box>
    </Box>
  );
};

export default Scrap;