'use client'

import { Box, TextField, Typography } from "@mui/material"
import Image from "next/image"
import mainImg from "../../../public/main2.webp"
import emotion1 from "../../../public/emotion1.webp"
import emotion2 from "../../../public/emotion2.webp"
import emotion3 from "../../../public/emotion3.webp"
import { useState } from "react" 
import MainCarousel from "@/components/Carousel/MainCarousel"
import TripCarousel from "@/components/Carousel/TripCarousel"
import SearchIcon from '@mui/icons-material/Search'
import { useRouter } from "next/navigation"
import { useUserStore } from "@/store/useUserStore";


export default function MainClient() {
    const [search, setSearch] = useState('');
    const router = useRouter();
   
    const user = useUserStore((state) => state.user);
    if (!user) {
        return <div>로그인 정보가 없습니다. 다시 로그인해 주세요.</div>;
    }
    const searchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value)
    }

    const searchPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key == 'Enter' && search.trim()) {
            const query = new URLSearchParams({ search }).toString();
            router.push(`/SearchResult?${query}`)
        }
    }

    return (
        <Box>
            <Box sx={{ height: '216px', overflow: 'hidden', position: 'relative', marginTop: "8.9rem" }}>
                <Typography sx={{ position: 'absolute', top: "17%", left: "37%", color: 'white', fontSize: '25px', fontWeight: 700 }}>
                    {user?.nickname}님, 혹시 지금 여행을 계획하고 있다면?
                </Typography>
                
                <Image src={mainImg} alt="main" style={{ width: "100%", height: "100%", objectFit: "cover" }} />

                <TextField 
                    onKeyDown={searchPress} 
                    variant="standard" 
                    onChange={searchChange} 
                    sx={{ 
                        backgroundColor: 'white', borderRadius: '30px', width: '470px', position: 'absolute', top: "50%", left: "34%",
                        "& .MuiInput-root": { paddingLeft: 2, height: '45px' }
                    }} 
                    placeholder="떠나고 싶은 지역을 검색하세요" 
                    InputProps={{ 
                        disableUnderline: true, 
                        startAdornment: (
                            <Box sx={{ width: "20px", height: "20px", mr: 1 }}>
                                <SearchIcon />
                            </Box>
                        ) 
                    }} 
                />
            </Box>

            {/* 나머지 기존 UI 코드 (비디오, 이모션, 카루셀 등) 동일하게 유지 */}
            <Box sx={{ padding: 5, textAlign: 'center' }}>
                <Typography variant="h5" sx={{ mt: 10 }}>요즘 뜨는 여행지 TOP 10</Typography>
                <MainCarousel />
                <Typography variant="h5" sx={{ mt: 10 }}>실시간 지역 Traveler 명예의 전당</Typography>
                <TripCarousel />
            </Box>
        </Box>
    )
}