import {Box, Typography, TextField, Button} from "@mui/material"
import RegionCard from "../../components/FamousRegion/RegionCard"
import { useEffect, useState } from "react"
import FamousPlanbox from "@/components/Planbox/FamousPlanbox";
import api from "@/axios/api";
import { cardtype } from "../Carousel/MainCarousel";
import { Place } from "../Planbox/PlanContent";

type plan = {
    travelPurpose: string,
    companionType: string,
    travelTaste: string
}

  export type palnDataType = {
    nickname: string,
    places : Place[],
    postId : string,
    postContent : string,
    title : string,
    regionName : string,
    ranking: number,
    commentCount : number,
    scrapCount : number,
    regionThumbnailUrl : string,
    isTravelPlan : boolean
    companionCount: number,
    startDate : string,
    endDate: string,
    planId: string,
    plan : plan
  }


const PlanCommunity = ({...props}) => {
    const [search, setSearch] = useState('')
    const [popRdgions, setPopRegions] = useState<cardtype[]>([])
    const [filterRegions, setFilterRegions] = useState<cardtype[]>([])
    const [popularPlans, setPopularPlans] = useState<palnDataType[]>([])
    const [selectedRegionId, setSelectedRegionId] = useState(1)
    const viewChange = () => {
        props.setView(false)
    }

    const searchChange = (event: React.ChangeEvent<HTMLInputElement> ) => {
        setSearch(event.target.value)
    }

    useEffect(() => {
        if (search.trim() === '') {
            setFilterRegions(popRdgions); // 검색어 없으면 전체 리스트
        } else {
            const filtered = popRdgions.filter((region) =>
                region.name.includes(search)
            );
            setFilterRegions(filtered);
        }
    }, [search]);

    useEffect(() => {
        getPlanPost()
        getPouplarPegions()
    }, [])

    const getPlanPost = async () => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/plan`)
        console.log(data.data)
        setPopularPlans(data.data)
    }

    const getPouplarPegions = async () => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/rank`)
        setPopRegions(data.data)
        setFilterRegions(data.data)
    }

    

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100vh' }}>
                <Box sx={{ display: 'flex', flexDirection: 'row', width: '100%', flexGrow: 1 }}>
                    {/* 왼쪽 스크롤 박스 */}
                    <Box sx={{display: 'flex', overflowY: 'auto', flexDirection: 'column', alignItems: 'center', marginTop:'8.9rem', position: 'fixed', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)', background: '#F8F8F8', width: '20rem', height: 'calc(100vh - 8.9rem)'}}>
                        <TextField variant="standard" onChange={searchChange} sx={{backgroundColor: 'white', borderRadius:'30px', width: '15rem', marginTop: '3rem', marginBottom:'2rem', border: '1px solid black', pl:1}} placeholder="지역을 검색하세요" InputProps={{disableUnderline: true}} />
                        
                        <Typography sx={{ fontWeight: 'bold', fontSize: '0.95rem', marginBottom:'1rem'}}>실시간 인기 여행지 Top 10</Typography>
                        
                        {filterRegions.map((region, index) => (
                        <RegionCard
                            key={index}
                            regionName = {region.name}
                            description={region.context}
                            imageUrl={region.thumbnailImageUrl}
                        />
                    ))}
                    </Box>

                    {/* 오른쪽 플랜박스 들어갈 곳 */}
                    <Box sx={{ display:'flex', marginLeft:'20rem', flexDirection: 'column', background: '#F8F8F8', width: '100%', height: '100%', paddingTop: '8.9rem'}}>
                        <Box sx={{ display:'flex', flexDirection: 'row', marginTop : '3rem', marginBottom: '1rem', justifyContent: 'space-between'}}>
                            <Box sx={{ marginLeft: '11%', display:'flex'}}>
                                <Typography sx={{ fontWeight: 'bold', fontSize: '1.25rem'}}>실시간 사용자 플랜 인기순위</Typography>
                            </Box>
                            
                            <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', mr:5, gap: '10px'}}>
                                <Button size="small" sx={{backgroundColor: '#1D83DC', color: 'white', height: '20px'}} >플랜게시판</Button>
                                <Button  sx={{color: 'black', backgroundColor: 'white', height: '20px'}} onClick={viewChange}>자유게시판</Button>
                                <Button sx={{color:'black', height:'20px'}} href="/Write">+글쓰기</Button>
                            </Box>
                        </Box>

                        {popularPlans.map((plan, index) => (
                            <FamousPlanbox {...plan} key={plan.postId} ranking={1}/>
                        ))}
                    </Box>
                </Box>
        </Box>
    )
}

export default PlanCommunity;