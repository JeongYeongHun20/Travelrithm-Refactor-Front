'use client'
import { Box, Button, Typography } from "@mui/material"
import ContextDetail from "../ContextDetail/ContextDetail"
import { Map, MapMarker, Polyline } from "react-kakao-maps-sdk"
import PlanDetail from "../PlanDetailBox/PlanDetail"
import { useEffect, useState } from "react"
import useKakaoLoader from "../KakaoMap/UseKakaoMap"
import { useSearchParams } from "next/navigation"
import api from "@/axios/api"
import PinDropIcon from '@mui/icons-material/PinDrop';
import { Place } from "../Planbox/PlanContent";

  export type MakepalnDataType = {
    nickname: string,
    places : Place[],
    postId : string,
    postContent : string,
    title : string,
    RegionName : string,
    ranking: number,
    commentCount : number,
    scrapCount : number,
    regionThumbnailUrl : string,
    isTravelPlan : boolean
    companionCount: number,
    startDate : string,
    endDate: string,
    planId: string
  }

type PlacesByDay = {
    keyword: string
    lng: number
    lat: number
    img: string
    category : string
  }

type WayPointResponseDtos = {
    routes: Route[];
}

type Route = {
  result_code: number
  sections: Section[]
  summary : Summary
}

type Section = {
  distance: number
  duration: number
  roads: Road[]
}

type Road = {
  name: string;
  distance: number;
  duration: number;
  traffic_speed: number;
  traffic_state: number;
  vertexes: number[];
}

type Summary = {
    bound: {
        max_x : number,
        max_y : number,
        min_x : number,
        min_y : number
    }
}

export type PathType = {
    placesByDay : {
        [key : string] :PlacesByDay[]
    },
    wayPointResponseDtos : WayPointResponseDtos[]
}

const MakePlanDetailContent = () => {
    useKakaoLoader()
    const searchParam = useSearchParams()
    const planId = searchParam.get('planId')
    const [linePath, setLinePath] = useState<{ lat: number; lng: number }[]>([])
    const [mapCenter, setMapCenter] = useState({ lat: 0, lng: 0 })
    const [data, setData] = useState<MakepalnDataType>()
    const [pathData, setPathData] = useState<PathType>()
    const [times, setTimes] = useState<number[]>([])
    const [number, setNumber] = useState(1)
    

    useEffect(() => {
        getPlanDetail()
        getPlanPath()
    },[])


    useEffect(() => {
        if ( !pathData?.wayPointResponseDtos) return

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
    

    },[pathData, data, number])


    const getPlanDetail = async () => {
        if (!planId) return;
        try {
            const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/plan/${planId}`);
            setData(res.data)
        } catch (e) {
            console.error("플랜 조회 실패", e)
        }
    }

    const getPlanPath = async() => {
        const res = await api.get(`/plan/${planId}/path`)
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

            {data && data.places?
                <>
                <Box sx={{display:'flex', flexDirection:'row'}}>
                    <PinDropIcon sx={{marginTop:'7rem', width:'2rem', height:'2rem'}}/>
                    <Typography sx={{marginTop:'7rem', fontSize:'1.3rem', fontWeight:'bold'}}>{data.RegionName}</Typography>
                </Box>
                <Box sx={{display:'flex'}}>
                    {Object.entries(pathData?.placesByDay || {}).map(([day, places], index) => (
                        <Button onClick={()=>changeNumber(index+1)}>{index+1}일차</Button>
                    ))}
                </Box>
                <Box sx={{ mb:'20px', borderRadius: '10px', width:'40rem', height:'15rem', display:'flex', justifyContent:'center', alignItems:'center', position:'relative', overflow:'hidden'}}>
                    {mapCenter.lat !== 0 && mapCenter.lng !== 0 &&(
                        <Map center={mapCenter} style={{width:'100%', height:'100%',position:'absolute', top:0, left:0}} level={7}>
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

export default MakePlanDetailContent