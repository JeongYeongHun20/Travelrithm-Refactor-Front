'use client';
import {Box, Typography, Button, TextField } from "@mui/material"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import React, { useEffect, useState } from 'react';
import api from "@/axios/api";
import { useSearchParams } from "next/navigation";

type CommentType = {
    commentContent : string,
    nickname: string
}

type userType = {
    name: string
}

const ReviewerComment = () => {
    const searchParam = useSearchParams()
    const [isReplyVisible, setIsReplyVisible] = useState(false);
    const [replyComment, setReplyComment] = useState('');
    const [comment , setComment] = useState<CommentType[]>([])
    const postId = searchParam.get('postId')
    const [user, setUser] = useState<userType>()

    useEffect(() => {
        getPostComment()
        getUser()
    },[postId])
  
    const handleReplyButtonClick = () => {
      setIsReplyVisible(!isReplyVisible); // 버튼 클릭 시 상태를 토글
    };
  
    const handleReplySubmit = () => {
      console.log('답글 내용:', replyComment);
      setReplyComment('');
      setIsReplyVisible(false);
    };

    const getPostComment = async() => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/comment/post/${postId}`)
        setComment(res.data)
    }

    const getUser = async() =>{
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/users/myPage`)
        console.log("user",res.data)
        setUser(res.data)
    }

    return (
        <Box sx={{display:'flex', flexDirection:'column', mb : '120px'}}>
                
            {comment.slice().reverse().map((item, i) => (
                <Box key={`${item.commentContent}-${i}`} sx={{display:'flex', flexDirection:'row', marginLeft:'2.1rem', marginTop:'3rem'}}>
                    <Box sx={{display:'flex', flexDirection:'row', marginTop:'1rem'}}>
                        <AccountCircleIcon/>
                        <Typography sx={{ paddingLeft:'0.2rem', paddingRight:'0.8rem'}}>{item.nickname}</Typography>
                    </Box>

                    <Box sx={{display:'flex', borderRadius:'30px', width:'33rem', background:'rgb(224, 222, 222)', alignContent:'center', justifyContent:'center'}}>
                        <Typography sx={{textAlign:'center', fontSize:'0.9rem', padding:'0.8rem 2rem'}}>    
                            {item.commentContent}
                        </Typography>
                    </Box>

                    {user && user.name == 'admin' ?
                        <Typography sx={{marginTop:'1.2rem'}}>
                            <Button size="small" onClick={handleReplyButtonClick} sx={{color:'black'}}>
                            답글 작성
                            </Button>
                        </Typography>
                    :<></>}
                </Box>
            ))}


            {/* 답글 작성 버튼 */}
            <Box sx={{ display: 'flex', marginLeft:'15rem'}}>
                {isReplyVisible && (
                <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
                    <Box sx={{ borderRadius: '30px', width: '33rem', backgroundColor: 'rgb(163, 184, 247)', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
                        <TextField
                        multiline minRows={3} placeholder="답글을 작성해보세요." value={replyComment} onChange={(e) => setReplyComment(e.target.value)} variant="standard"
                        InputProps={{ disableUnderline: true, style: { padding: '0.8rem 2rem', fontSize: '0.9rem'}}}
                        sx={{ width: '30rem' }}/>
                        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                            <Button onClick={handleReplySubmit} variant="contained" size="small" sx={{ color:'white', marginRight:'1rem', marginBottom:'1rem', width:'1.3rem', height:'1.3rem', borderRadius: '30px' }}>
                            업로드
                            </Button>
                        </Box>
                    </Box>
                </Box>)}
            </Box>
        </Box>
    )
}

export default ReviewerComment;