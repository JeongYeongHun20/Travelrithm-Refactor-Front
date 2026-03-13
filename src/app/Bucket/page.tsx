'use client'
import { Box, Card, CardContent,  Typography } from "@mui/material"
import Image from "next/image"
import { useEffect, useState } from "react"
import api from "@/axios/api"
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { palnDataType } from "@/components/Community/PlanCommunity"
import { formatKoreanDate } from "@/function/transformEvents"
import PlanCotent from "@/components/Planbox/PlanContent"
import { useRouter } from "next/navigation"

type popularPlanType = {
    startDate : string,
    endDate : string
}

type postType = {
    postId : string,
    postContent: string,
    regionName: string,
    popularPlan : popularPlanType
    title : string
}

type userType = {
    nickname : string,
    userId : number
}

const Bucket = () => {
    const [user, setUser] = useState<userType>()
    const [scrap, setScrap] = useState([])
    const [plans, setPlans] = useState<palnDataType[]>([])
    const [posts, setPosts] = useState<postType[]>([])
    const router = useRouter()
     
    useEffect(() => {
        getUser()
        getMyPlan()
        getPost()
        getScrapPost()
    },[])

    const getUser = async() => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/users/myPage`)
        setUser(res.data)
    }

    const getMyPlan = async() => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/plan/myPlans`)
        console.log(res.data)
        setPlans(res.data)
    }

    const getPost = async () => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/myPlans`)
        setPosts(res.data)
    }

    const getScrapPost = async () => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/myScrap`)
        setScrap(res.data)
    }

    const goMakePlan = (planId: string) => {
        var query = new URLSearchParams({ planId }).toString();
        router.push(`/UserMakePlan?${query}`)
    }
    
    const goUploadPlan = (postId: string) => {
        var query = new URLSearchParams({ postId }).toString();
        router.push(`/UserUploadPlan?${query}`)
    }

    return (
        <>
            
            <Box sx={{ marginTop: "220px", display :'flex', justifyContent: 'center', flexDirection: 'column', alignItems:'center'}}>
                <Card sx={{width: '70%',backgroundColor: '#F5F5F5', }}>
                    <CardContent sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Box>
                            <Box sx={{display:'flex', flexDirection:'row', gap:'5px'}}>
                                <AccountCircleIcon/>
                                <Typography>{user?.nickname}</Typography>
                            </Box>

                            <Typography>안녕하세요 {user?.nickname}님</Typography>
                        </Box>

                        <Box sx={{display: 'flex', flexDirection: 'row', gap: '50px'}}>
                            <Box>
                                <Typography>만든 플랜 수</Typography>
                                <Typography>{plans.length}개</Typography>
                            </Box>

                            <Box>
                                <Typography>업로드한 플랜 수</Typography>
                                <Typography>{posts.length}개</Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </Box>

            {/* 내가 만든 플랜 */}
            <Box sx={{ mt:"80px", display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
                <Box sx={{width : '70%', display: 'flex', justifyContent: 'start'}}>
                    <Typography>내가 만든 플랜</Typography>
                </Box>

                <Box sx={{width: '70%', mt: '20px'}}>
                    <Box sx={{borderTop:'1px solid black',borderBottom: '0.5px solid black', backgroundColor: '#F2F2F2', display : 'flex', flexDirection :'row'}}>
                        <Typography sx={{width: '10%', textAlign : 'center'}}>지역</Typography>
                        <Typography sx={{width: '60%', textAlign : 'center'}}>경로</Typography>
                        <Typography sx={{width: '10%', textAlign : 'center'}}>인원 수</Typography>
                        <Typography sx={{width: '20%', textAlign : 'center'}}>여행 날짜</Typography>
                    </Box>

                    <Box sx={{display: 'flex', flexDirection:'column'}}>
                        {plans && plans.map((item, i) => (
                            <Box key={`${item.nickname}-${i}`} onClick={() => goMakePlan(item.planId)} sx={{cursor:'pointer', display: 'flex', flexDirection: 'row',borderBottom:'0.5px solid black',}}>
                                <Box style={{position: 'relative', width: '10%', height: '100px'}}>
                                    {/* 이곳을 카카오맵 지도가 나오도록,, + 옆에 지역이름까지 */}
                                    <img alt={`${item.planId}-${i}`} src={item.regionThumbnailUrl} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                                </Box>

                                <Box sx={{width: '60%', display : 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                                    <PlanCotent places={item.places}/>
                                </Box>

                                <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '10%'}}>
                                    <Typography sx={{}}>{item.companionCount}</Typography>
                                </Box>

                                <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '20%', flexDirection:'column'}}>
                                    <Typography>{formatKoreanDate(item.startDate)}</Typography>
                                    <Typography>~</Typography>
                                    <Typography>{formatKoreanDate(item.endDate)}</Typography>
                                </Box>
                            </Box>

                        ))}
                    </Box>
                </Box>
            </Box>


            {/* 내가 업로드한 플랜 */}
            <Box sx={{ mt:"100px", display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center', mb: '120px'}}>
                <Box sx={{width : '70%', display: 'flex', justifyContent: 'start'}}>
                    <Typography>내가 업로드한 플랜</Typography>
                </Box>

                <Box sx={{width: '70%', mt: '20px'}}>
                    <Box sx={{borderTop:'1px solid black',borderBottom: '0.5px solid black', backgroundColor: '#F2F2F2', display : 'flex', flexDirection :'row'}}>
                        <Typography sx={{width: '10%', textAlign : 'center'}}>번호</Typography>
                        <Typography sx={{width: '60%', textAlign : 'center'}}>리뷰</Typography>
                        <Typography sx={{width: '10%', textAlign : 'center'}}>지역</Typography>
                        <Typography sx={{width: '20%', textAlign : 'center'}}>여행 날짜</Typography>
                    </Box>

                    {posts && posts.map((item, i) => (
                        <Box key={item.postId ? `${item.postId}-${i}-${item.regionName}` : `post-index-${i}`} onClick={() => goUploadPlan(item.postId)} sx={{display: 'flex', flexDirection: 'row', borderBottom:'0.5px solid black', cursor:'pointer'}}>
                            <Box sx={{display: 'flex', width: '10%',  justifyContent:'center', alignItems:'center' }}>
                                <Typography>{i+1}</Typography>
                            </Box>

                            <Box sx={{width: '60%', display : 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                                <Typography>{item.title}</Typography>
                            </Box>

                            <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '10%'}}>
                                <Typography>{item.regionName}</Typography>
                            </Box>

                            <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '20%', flexDirection:'column'}}>
                                <Typography>{formatKoreanDate(item.popularPlan.startDate)}</Typography>
                                <Typography>~</Typography>
                                <Typography>{formatKoreanDate(item.popularPlan.endDate)}</Typography>
                            </Box>
                        </Box>
                    ) )}
                </Box>
            </Box>
        </>
    )
}

export default Bucket

