'use client'
import { Box, Button, Typography } from "@mui/material"
import ContextDetail from "../ContextDetail/ContextDetail"
import { Map, MapMarker, Polyline } from "react-kakao-maps-sdk"
import PlanDetail from "../PlanDetailBox/PlanDetail"
import { useEffect, useState } from "react"
import useKakaoLoader from "../KakaoMap/UseKakaoMap"
import { useSearchParams } from "next/navigation"
import { palnDataType } from "../Community/PlanCommunity"
import api from "@/axios/api"
import PinDropIcon from '@mui/icons-material/PinDrop';
import { PathType } from "./MakePlanDetailContent"

const PlanDetailContent = () => {
    useKakaoLoader()
    const searchParam = useSearchParams()
    const postId = searchParam.get('postId')
    const planId = searchParam.get('planId')
    const [linePath, setLinePath] = useState<{ lat: number; lng: number }[]>([])
    const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 })
    const [data, setData] = useState<palnDataType>()
    const [pathData, setPathData] = useState<PathType>()
    const [times, setTimes] = useState<number[]>([])
    const [number, setNumber] = useState(1)

    useEffect(() => {
        getPostDetail()
        getPlanPath()
        postCountUp()
    },[])
    
    // useEffect(() => {
    // },[data])

    useEffect(() => {
        if ( !pathData?.wayPointResponseDtos) return
        console.log("pathData", pathData)
        try{

            const sections = pathData?.wayPointResponseDtos[number-1].routes[0].sections
            const linePathRes:{ lat: number; lng: number }[] = []
    
            for (const section of sections) {
                const roads = section.roads;
                for (const road of roads) {
                    const vertexes: number[] = road.vertexes;
                    for (let i = 0; i < vertexes.length; i += 2) {
                        linePathRes.push({
                            lng: vertexes[i],
                            lat: vertexes[i + 1],
                        });
                    }
                }
            }
            setLinePath(linePathRes)
    
            const times: number[] = [];
    
            const time = pathData?.wayPointResponseDtos;
    
            time?.forEach((item) => {
                item.routes?.forEach((route) => {
                    route.sections?.forEach((section) => {
                        if (typeof section.duration === 'number') {
                            times.push(section.duration);
                        }
                    });
                });
            });
    
            setTimes(times);
    
            const midLat = (pathData.wayPointResponseDtos[number-1].routes[0].summary.bound.max_x + pathData.wayPointResponseDtos[number-1].routes[0].summary.bound.min_x) / 2
            const midLng = (pathData.wayPointResponseDtos[number-1].routes[0].summary.bound.max_y + pathData.wayPointResponseDtos[number-1].routes[0].summary.bound.min_y) / 2
            setMapCenter({ lat: midLng, lng: midLat })
        }catch(e: unknown) {
            console.log(e)
        }finally{
            if ( !data?.places || data?.places.length < 2) return
            const midLat = (data.places[0].lat + data.places[data.places.length - 1].lat) / 2;
            const midLng = (data.places[0].lng + data.places[data.places.length - 1].lng) / 2;
            setMapCenter({ lat: midLat, lng: midLng });
        }

    },[data, pathData, number])


    const getPostDetail = async() => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/${postId}`)
        setData(res.data)
    }

    const postCountUp = async() => {
        const res = await api.patch(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/view/${postId}`)
    }

    const getPlanPath = async() => {
        const res = await api.get(`/plan/${planId}/path`)
        console.log(res.data)
        setPathData(res.data)
    }

    const changeNumber = (i: number) => {
        setNumber(i)
    }

    return (
        <>
            <Box sx={{display:'flex', justifyContent:'center', marginTop:'3rem'}}>
                <Typography sx={{fontWeight:'bold', fontSize:'1.5rem'}}>{data?.nickname}님의 플랜</Typography>
            </Box>
            <Box sx={{display:'flex', flexDirection: 'column', justifyContent:'center', alignContent:'center', background: '#F8F8F8', marginTop:'3rem'}}>
                <Typography sx={{paddingTop:'1rem', textAlign:'center', fontSize:'1.3rem', fontWeight:'bold', fontStyle: 'italic', textDecoration: 'underline'}}>{data?.title}</Typography>
                <Box sx={{lineHeight: 1.2, paddingTop:'1.5rem', paddingLeft:'2rem', paddingRight:'2rem', paddingBottom:'1rem' , textAlign:'center', fontSize:'1.2rem'}}>
                    {data && data.postContent ?
                    <ContextDetail content={data?.postContent}/>
                    :<></>}
                </Box>
            </Box>

            {data && data.isTravelPlan?
                <>
                <Box sx={{display:'flex', flexDirection:'row'}}>
                    <PinDropIcon sx={{marginTop:'7rem', width:'2rem', height:'2rem'}}/>
                    <Typography sx={{marginTop:'7rem', fontSize:'1.3rem', fontWeight:'bold'}}>{data.regionName}</Typography>
                </Box>
                <Box sx={{display:'flex'}}>
                    {Object.entries(pathData?.placesByDay || {}).map(([day, places], index) => (
                        <Button onClick={()=>changeNumber(index+1)}>{index+1}일차</Button>
                    ))}
                </Box>

                <Box sx={{ mb:'20px', borderRadius: '10px', width:'40rem', height:'15rem', display:'flex', justifyContent:'center', alignItems:'center', position:'relative', overflow:'hidden'}}>
                    {mapCenter.lat !== 0 && mapCenter.lng !== 0 &&(
                        <Map center={mapCenter} style={{width:'100%', height:'100%',position:'absolute', top:0, left:0}} level={10}>
                            {linePath.length > 0 && (
                                <Polyline path={linePath} strokeWeight={5} strokeColor="blue" strokeOpacity={0.7} strokeStyle="solid" />
                            )}
                            {pathData?.placesByDay && pathData.placesByDay[number].map((item, index) => (
                                <MapMarker key={`${item.keyword}-${index}`}  position={{ lat: item.lat, lng: item.lng }} title={item.keyword} />
                            ))}
                        </Map>

                    )}
                </Box>

                <PlanDetail places={data.places} times={times}/>


                <Box component="hr" sx={{ borderBottom: '1px solid lightgray',  width: '100%',  marginTop: '8rem'}}/>
                </>
                :
                <></>
                }
        </>
    )
}

export default PlanDetailContent