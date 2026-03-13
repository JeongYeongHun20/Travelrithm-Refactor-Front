'use client';
import {Box, Button, Typography, TextField} from "@mui/material"
import FavoriteIcon from '../../icons/Hearticons/hearts';
import InsertCommentOutlinedIcon from '../../icons/Commenticon/comment';
import ReviewerComment from "../../components/Comment/ReviewerComment"
import React, { Suspense, useEffect, useState } from 'react';
import PlanDetailContent from "@/components/PlanDetail/PlanDetailContent";
import PlanSubmit from "@/components/PlanDetail/PlanSubmit";
import { palnDataType } from '../../components/Community/PlanCommunity';
import api from '@/axios/api';
import { useSearchParams } from 'next/navigation'




const PlanDetailPage: React.FC = () => {
  const [comment, setComment] = useState('')
  const [plandetail, setPlanDetail] = useState<palnDataType | null>(null) 
  const [currentScrapCount, setCurrentScrapCount] = useState<number>(0)
  const [currentCommentCount, setcurrentCommentCount] = useState<number>(0)
  const [nickname, setNickname] = useState<string>('')
  
  const searchParams = useSearchParams()
  const postId = searchParams.get('postId')

  const getPlanDetail = async () => {
    if (!postId) return;
    try {
      const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/${postId}`)
      console.log('플랜 상세 ', res.data)
      setPlanDetail(res.data)
      setCurrentScrapCount(res.data.scrapCount) 
      setcurrentCommentCount(res.data.commentCount)
      setNickname(res.data.nickname)
    } catch (e) {
      console.error('플랜 상세 조회 실패', e)
    }
  }

  useEffect(() => {
    getPlanDetail()
  }, [])
    
    return (
        <Box sx={{ display: 'flex', backgroundColor: '#DFEFF3', flexDirection: 'column', width: '100%', height: '100%' }}>
            <Box sx={{ alignItems: 'center', marginTop:'9.3rem', display: 'flex', flexDirection:'column', width: '100%',minHeight: '100vh'}}>

                {/* 여기부터 플랜박스 내부 */}
                <Box sx={{ display: 'flex', alignItems:'center', flexDirection: 'column', width:'58%', minHeight:'100vh', background:'white', borderRadius:'30px 30px 0 0', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)'}}>
                    <Suspense>
                        <PlanDetailContent/>
                    </Suspense>
                </Box>

                {/* 댓글 공간 */}
                <Box sx={{ display: 'flex', flexDirection: 'column', width:'58%', height:'100%', background:'white', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)'}}>
                    <Box sx={{ marginTop:'1rem', marginLeft:'1rem', display:'flex', flexDirection:'row', justifyContent: 'space-between'}}>
                        <Box sx={{display:'flex', flexDirection:'row'}}>
                            <FavoriteIcon />
                            <Typography sx={{fontSize:'1rem', marginRight:'1rem', marginLeft:'0.5rem'}}>{currentScrapCount}</Typography>

                            <InsertCommentOutlinedIcon/>
                            <Typography sx={{fontSize:'1rem', marginLeft:'0.5rem'}}>{currentCommentCount}</Typography>
                        </Box>
                    </Box>
                    
                    <Box sx={{display:'flex', justifyContent:'center', marginTop:'2rem'}}>
                        <Box sx={{ borderRadius: '30px', width: '33rem', backgroundColor: 'rgb(224, 222, 222)', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                            <TextField multiline minRows={3} placeholder="댓글을 작성해보세요." value={comment} onChange={(e) => setComment(e.target.value)} variant="standard" 
                            InputProps={{ disableUnderline: true, style: { padding: '0.8rem 2rem', fontSize: '0.9rem'}}}
                            sx={{ width:'30rem' }}/>
                            <Box sx={{display:'flex', flexDirection:'column', justifyContent:'flex-end', height: '100%'}}>
                                <Suspense>
                                    <PlanSubmit comment={comment} />
                                </Suspense>
                            </Box>
                        </Box>
                    </Box>

                    <ReviewerComment/>
                    {/* <PlannerComment/> */}

                </Box>                        
            </Box>
            
        </Box>
    )
}

export default PlanDetailPage;