'use client';
import Image from 'next/image';
import {Box, Typography} from "@mui/material"
import PinDropIcon from '@mui/icons-material/PinDrop';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import images from "../../../public/1.webp";
import { useEffect, useState } from "react"
import { Place } from '../Planbox/PlanContent';
import axios from 'axios';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const PlanDetail = ({ places , times}: { places: Place[] , times: number[]}) => {
    const [imageUrls, setImageUrls] = useState<Record<number, string>>({})

    const fetchImageUrl = async (placeId: number, keyword: string) => {
        try {
            const cleanKeyword = keyword.replace(/\s/g, '')
            const res = await axios.get(
                `https://apis.data.go.kr/B551011/KorService2/searchKeyword2`,
                {
                params: {
                    numOfRows: 1,
                    MobileOS: 'WIN',
                    MobileApp: 'trip',
                    keyword :cleanKeyword,
                    serviceKey: process.env.NEXT_PUBLIC_TRIP_API_KEY,
                    _type: 'json',
                    arrange: 'Q',
                },
                }
            )

            const url = res.data.response.body.items.item?.[0]?.firstimage 
            setImageUrls(prev => ({ ...prev, [placeId]: url }))
        } catch (err) {
            console.error(`이미지 요청 실패: ${keyword}`, err)
            setImageUrls(prev => ({ ...prev, [placeId]: '' }))
        }
    }

    useEffect(() => {
        places.forEach(place => {
        // 중복 요청 방지
        if (!imageUrls[place.placeId]) {
            fetchImageUrl(place.placeId, place.placeName)
        }
        })

    }, [places])
    const grouped = places.reduce((acc, place) => {
        if (!acc[place.day]) acc[place.day] = []
        acc[place.day].push(place)
        return acc
      }, {} as Record<number, Place[]>)
    const formatTime = (timeInSeconds: number) => {
        const minutes = Math.floor(timeInSeconds / 60)
        const seconds = timeInSeconds % 60
        return `${minutes}분 ${seconds}초`
    };
    var count = 0
    return (
        <>
            {Object.entries(grouped).map(([day, dayPlaces]) => (
                <Box key={day} sx={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                    <Typography sx={{marginTop:'7rem', fontSize:'1.2rem', fontWeight:'bold'}}>-{day}일차-</Typography>

                    {dayPlaces.map((item , i) => (
                        <Box key={`${item.placeId}-${i}`} sx={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                            <Box sx={{display:'flex', flexDirection:'row'}}>
                                <PinDropIcon sx={{marginTop:'6rem', width:'2rem', height:'2rem'}}/>
                                <Typography sx={{marginTop:'6rem', fontSize:'1.2rem'}}>{item.placeName}</Typography>
                            </Box>

                            <Box sx={{display:'flex', flexDirection:'row', paddingTop:'1.8rem'}}>
                                {imageUrls[item.placeId] ?
                                <Box sx={{position: 'relative', width:'27rem', height:'15rem', background:'red', borderRadius: '15px'}}>
                                    <img src={imageUrls[item.placeId]} alt={item.placeAddress} style={{ width: '27rem', height: '15rem', borderRadius: '15px', objectFit: 'cover' }} />
                                </Box>
                                : <></>}
                            </Box>

                            {i == dayPlaces.length  -1?
                                        <></>
                                    : 
                                        <Box sx={{display:'flex', gap:'10px', }}>
                                            <Box sx={{ position: 'relative', width: '24px', height: '60px' , mt:'20px', mb:'20px'}}>
                                                <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: 0, left: 0, fontSize: '24px'}} />
                                                <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: '20px', left: 0, fontSize: '24px'}} />
                                                <ArrowDropDownIcon sx={{ color: '#ccc', position: 'absolute', top: '35px', left: 0, fontSize: '24px'}} />
                                            </Box>
                                            <Box sx={{ display:'flex', justifyContent:'center', alignItems:'center', gap:'10px'}}>
                                                <DirectionsCarIcon />
                                                <Typography>차량 {formatTime(times[count++])}</Typography>
                                            </Box>
                                        </Box>
                                } 
                        </Box>
                    ))}
                </Box>  
            ))}
        </>

    )
}

export default PlanDetail;