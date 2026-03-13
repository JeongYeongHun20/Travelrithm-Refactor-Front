'use client'
import { Box, Chip, Typography } from "@mui/material"
import PinDropOutlinedIcon from '@mui/icons-material/PinDropOutlined'
import blank from "../../../public/blank.webp"
import Image from "next/image"
import { Map, MapMarker, Polyline } from "react-kakao-maps-sdk"
import useKakaoLoader from "@/components/KakaoMap/UseKakaoMap"
import { useEffect, useState } from "react"
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { userType } from "../Buttons/ButtonAppbar"
import api from "@/axios/api"
import { LegInfo } from "../../../types/PlanType"
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun'



export interface Place {
    keyword: string
    locations:{
        x: number
        y: number
    }
    img: string
    description: string
    category : string
  }
  
  export interface PlanResultProps {
    places: Place[]
    linePath : {lat:number, lng:number}[]
    mapCenter : {lat:number, lng:number}
    times : number[]
    busRouteLines: {coordinates: { lat: number, lng: number }[], color: string}[]
    legInfos: LegInfo[]
  }

const ResultLeftSection = ({places, linePath, mapCenter, times, busRouteLines, legInfos} : PlanResultProps) => {
    useKakaoLoader()
    const [user, setUser] = useState<userType>()
    
    const cookieData = localStorage.getItem('travel_info');
    var travelInfo: any
    if (cookieData) {
        travelInfo = JSON.parse(cookieData)
    }

    useEffect(() => {
        getUser()
    },[])

    const formatTime = (timeInSeconds: number) => {
        const minutes = Math.floor(timeInSeconds / 60)
        const seconds = timeInSeconds % 60
        return `${minutes}분 ${seconds}초`
    };
    const getUser  = async() => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/users/myPage`)
        setUser(data.data)
    } 

    console.log("legInfos", legInfos)
    var count = 0

    return (
        <>
            <Box>
                <Typography sx={{fontWeight:600, fontSize:'20px'}}>{user?.nickname}님이 선택하신 여행 테마는</Typography>
            </Box>
            <Box sx={{display:'flex', gap:'40px', mt:'40px', mb:'40px'}}>
                <Chip size="small" sx={{backgroundColor:'#A7E2F8', fontWeight:500, fontSize:'17.5px', width:'95px'}} label={`#${travelInfo.purpose}`} variant="outlined" />
                <Chip size="small" sx={{backgroundColor:'#A7E2F8', fontWeight:500, fontSize:'17.5px', width:'95px'}} label={`#${travelInfo.category}`} variant="outlined" />
                <Chip size="small" sx={{backgroundColor:'#A7E2F8', fontWeight:500, fontSize:'17.5px', width:'95px'}} label={`#${travelInfo.taste}`} variant="outlined" />
            </Box>

            <Box sx={{ mb:'20px', borderRadius: '10px', width:'400px', height:'200px', display:'flex', justifyContent:'center', alignItems:'center', position:'relative', overflow:'hidden'}}>
                <Map center={mapCenter} style={{width:'100%', height:'100%',position:'absolute', top:0, left:0}} level={7}>
                    {linePath.length > 0 && (
                        <Polyline path={linePath} strokeWeight={5} strokeColor="blue" strokeOpacity={0.7} strokeStyle="solid" />
                    )}
                    {
                        busRouteLines.length > 0 && (
                            busRouteLines.map(({coordinates, color}, idx) => (
                                <Polyline key={idx} path={coordinates} strokeWeight={5} strokeColor={color} strokeOpacity={1} strokeStyle="solid" />
                            ))
                        )
                    }
                    {places && places.map((item, index) => (
                        <MapMarker key={`${item.keyword}-${index}`}  position={{ lat: item.locations.y, lng: item.locations.x }} title={item.keyword} />
                    ))}
                </Map>
            </Box>

            <Box sx={{display:'flex', flexDirection:'column', gap:'20px'}}>
                {travelInfo.movement === 'car' ? 
                     places && places.map((item, i) => (
                        <Box key={item.keyword + i} sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                            <Box sx={{display:'flex', gap: '10px'}}>
                                <PinDropOutlinedIcon />
                                <Typography>{item.keyword}</Typography>
                            </Box>

                            <Box>
                                {item.img == undefined ?
                                <Image alt="blank" src={blank}  width={440} height={220} style={{borderRadius:'10px'}}/>
                                :
                                <img alt={item.keyword} src={item.img} width={440} height={220} style={{borderRadius:'10px'}} />
                                }
                            </Box>

                            <Box sx={{width:'70%'}}>
                                <Typography>{item.description}</Typography>
                            </Box>

                            <Box>
                                {i == places.length  -1?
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
                                                <Typography>차량 {formatTime(times[i])}</Typography>
                                            </Box>
                                        </Box>
                                }   
                            </Box>
                        </Box>
                    ))
                :

                legInfos && legInfos.map((item, i) => {
                    return (

                        <Box key={item.start.name + i} sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                                {item.start.name == '출발지' ?
                                <>
                                    <Box sx={{display:'flex', gap: '10px'}}>
                                        <PinDropOutlinedIcon />
                                        <Typography>{places[count].keyword}</Typography>
                                    </Box>

                                    <Box>
                                        {places[count++].img == undefined ?
                                        <Image alt="blank" src={blank}  width={440} height={220} style={{borderRadius:'10px'}}/>
                                        :
                                        <img alt={places[count-1].img} src={places[count-1].img} width={440} height={220} style={{borderRadius:'10px'}} />
                                        }
                                    </Box>
                                </>
                                    :
                                <Box sx={{display:'flex', gap: '10px'}}>
                                    <PinDropOutlinedIcon />
                                    <Typography>{item.start.name}</Typography>
                                </Box>
                                }
    
                                <Box>
                                    {item.type === 'WALK'?
                                            <Box sx={{display:'flex', gap:'10px', }}>
                                                <Box sx={{ position: 'relative', width: '24px', height: '60px' , mt:'20px', mb:'20px'}}>
                                                    <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: 0, left: 0, fontSize: '24px'}} />
                                                    <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: '20px', left: 0, fontSize: '24px'}} />
                                                    <ArrowDropDownIcon sx={{ color: '#ccc', position: 'absolute', top: '35px', left: 0, fontSize: '24px'}} />
                                                </Box>
                                                <Box sx={{ display:'flex', justifyContent:'center', alignItems:'center', gap:'10px'}}>
                                                    <DirectionsRunIcon />
                                                    <Typography>도보 {formatTime(item.time)}</Typography>
                                                </Box>
                                            </Box>
                                        : 
                                            <Box sx={{display:'flex', gap:'10px', }}>
                                                <Box sx={{ position: 'relative', width: '24px', height: '60px' , mt:'20px', mb:'20px'}}>
                                                    <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: 0, left: 0, fontSize: '24px'}} />
                                                    <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: '20px', left: 0, fontSize: '24px'}} />
                                                    <ArrowDropDownIcon sx={{ color: '#ccc', position: 'absolute', top: '35px', left: 0, fontSize: '24px'}} />
                                                </Box>
                                                <Box sx={{ display:'flex', justifyContent:'center', alignItems:'center', gap:'10px'}}>
                                                    <DirectionsCarIcon />
                                                    <Typography>버스 {formatTime(item.time)}</Typography>
                                                </Box>
                                            </Box>
                                    }   
                                </Box>
                                    {i + 1 == legInfos.length ?
                                    <>
                                        <Box sx={{display:'flex', gap: '10px'}}>
                                            <PinDropOutlinedIcon />
                                            <Typography>{places[count].keyword}</Typography>
                                        </Box>

                                        <Box>
                                            {places[count++].img == undefined ?
                                            <Image alt="blank" src={blank}  width={440} height={220} style={{borderRadius:'10px'}}/>
                                            :
                                            <img alt={places[count-1].img} src={places[count-1].img} width={440} height={220} style={{borderRadius:'10px'}} />
                                            }
                                        </Box>
                                    </>
                                    :   <></>} 
                            </Box>
                        )
                    
                })}
            </Box>
        </>
    )
}

export default ResultLeftSection