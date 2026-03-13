'use client'
import { Box, Card, CardContent } from "@mui/material"
import  { Place } from "@/components/PlanSection/ResultLeftSection";
import { useEffect, useState } from "react"
import { PlaceRight } from "@/components/PlanSection/PlanResultRigthSection"
import api from "@/axios/api";
import PlanLoading from "@/components/PlanLoading/PlanLoading";
import FinallyLeftSection from "@/components/PlanSection/PlanFinally/FinallyLeftSection";
import FinallyRigthSection from "@/components/PlanSection/PlanFinally/FinallyRigthSection";
import { BusPoint, LegInfo } from "../../../types/PlanType";

export interface FinallyPlaceRight {
    day: number
    content:{
        keyword: string,
        locations: {
            x: number,
            y: number,
        },
    }[]
  }

type Road = {
  name: string;
  distance: number;
  duration: number;
  traffic_speed: number;
  traffic_state: number;
  vertexes: number[];
};

type Section = {
  distance: number;
  duration: number;
  roads: Road[];
};

type Route = {
  result_code: number;
  sections: Section[];
  summary : Summary
};

type Summary = {
    bound: {
        max_x : number,
        max_y : number,
        min_x : number,
        min_y : number
    }
}

type WayPoint = {
  routes: Route[];
};


type CompletePlaces = {
    url: string
    placeName : string,
    x : number
    y : number
}

type PlanResultType = {
  busPoints: BusPoint[][]
  completePlaces: CompletePlaces[][]
  wayPoints: WayPoint[]
};

export interface FinallyPlace {
    url: string
    placeName: string
    x: number
    y: number
  }
  


const PlanFinallyResult = () => {
    const [number, setNumber] = useState(1)
    const [ data, setData ] = useState<PlanResultType>()
    const [placeRight, setPlaceRight] = useState<FinallyPlaceRight[]>([])
    const [placeLeft, setPlacesLeft] = useState<CompletePlaces[]>([])
    const [linePath, setLinePath] = useState<{ lat: number, lng: number }[]>([])
    const [mapCenter, setMapCenter] = useState({lat : 33.450701, lng: 126.570667})
    const [times, setTimes] = useState<number[]>([])
    const [busRouteLines, setBusRouteLines] = useState<{ coordinates: { lat: number, lng: number }[], color: string }[]>([]);
    const [legInfos, setLegInfos] = useState<LegInfo[]>([])

    useEffect(() => {
        if (!data) return
        const cookieData2 = localStorage.getItem('travel_info')
        var travelInfo
        if (cookieData2) {
            travelInfo = JSON.parse(cookieData2)
            console.log("travelInfo", travelInfo)
        }

        if(travelInfo.movement == 'car'){

            const sections = data.wayPoints[number-1].routes[0].sections
            const linePathRes:{ lat: number; lng: number }[] = [];
    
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
    
            setLinePath(linePathRes);
    
            const times: number[] = [];
            const time = data.wayPoints[number-1].routes[0].sections
    
            time.map((item, i) => {
                times.push(item.duration)
            })
            setTimes(times)
    
            const midLat = (data.wayPoints[number-1].routes[0].summary.bound.max_x + data.wayPoints[number-1].routes[0].summary.bound.min_x) / 2;
            const midLng = (data.wayPoints[number-1].routes[0].summary.bound.max_y + data.wayPoints[number-1].routes[0].summary.bound.min_y) / 2;
            setMapCenter({ lat: midLng, lng: midLat });
    
            setPlacesLeft(data.completePlaces[number-1])
        } else{
            const busPointGroup = data.busPoints[number - 1];
            if (!busPointGroup || !Array.isArray(busPointGroup)) return;

            const fullPath: { lat: number; lng: number }[] = [];
            const times: number[] = [];
            const busRouteLines: { coordinates: { lat: number; lng: number }[]; color: string }[] = [];
            const newLegInfos: LegInfo[] = []

            for (const busPointItem of busPointGroup) {
            const itinerary = busPointItem.metaData?.plan?.itineraries?.[0];
            if (!itinerary) continue;

            const legs = itinerary.legs;

            for (const leg of legs) {
                times.push(leg.sectionTime);

                if (leg.mode === 'WALK' && leg.steps) {
                    newLegInfos.push({
                        type: 'WALK',
                        time: leg.sectionTime,
                        start : {
                            name : leg.start.name,
                            x : leg.start.lon,
                            y: leg.start.lat
                        },
                        end: {
                            name : leg.end.name,
                            x : leg.end.lon,
                            y: leg.end.lat
                        }
                    })
                    for (const step of leg.steps) {
                        if (step.linestring) {
                        const coords = step.linestring.trim().split(" ").map(pair => {
                            const [x, y] = pair.split(",").map(Number);
                            return { lat: y, lng: x };
                        });
                        fullPath.push(...coords);
                        }
                    }
                }

                if (leg.mode === 'BUS' && leg.passShape?.linestring) {
                    newLegInfos.push({
                        type: 'BUS',
                        time: leg.sectionTime,
                        routeName: leg.route,
                        startName: leg.start.name,
                        endName: leg.end.name,
                        start : {
                            name : leg.start.name,
                            x : leg.start.lon,
                            y: leg.start.lat
                        },
                        end: {
                            name : leg.end.name,
                            x : leg.end.lon,
                            y: leg.end.lat
                        }
                    })
                    const coords = leg.passShape.linestring.trim().split(" ").map(pair => {
                        const [x, y] = pair.split(",").map(Number);
                        return { lat: y, lng: x };
                    });
                    fullPath.push(...coords);
                    if (leg.routeColor) {
                        busRouteLines.push({
                        coordinates: coords,
                        color: `#${leg.routeColor}`,
                        });
                    }
                }
            }
            }

            if (fullPath.length === 0) return
            
            setLegInfos(newLegInfos)
            setLinePath(fullPath);
            setTimes(times);
            setPlacesLeft(data.completePlaces[number - 1]);

            // 중심 좌표 설정 (경로 전체 평균)
            const avgLat = fullPath.reduce((sum, p) => sum + p.lat, 0) / fullPath.length;
            const avgLng = fullPath.reduce((sum, p) => sum + p.lng, 0) / fullPath.length;
            setMapCenter({ lat: avgLat, lng: avgLng });
            setBusRouteLines(busRouteLines);
        }

    } , [data, number, placeRight])

    useEffect(() => {
        if (!data) return
        const transformed: FinallyPlaceRight[] = Object.entries(data.completePlaces).map(([key, places]) => {
            const day = Number(key.replace('day', '')) + 1; 
            return {
                day,
                content: places.map(place => ({
                    keyword: place.placeName,
                    locations: { x : place.x, y : place.y}
                })),
            };
        });
        setPlaceRight(transformed)

    }, [data])
    
    useEffect(() => {
        getDayMap()
    },[])

    
    const getDayMap = async() => {
        const cookieData = localStorage.getItem('Finally')
        const cookieData2 = localStorage.getItem('travel_info')
        var travelInfo
        var finallyInfo
        if (cookieData) {
            finallyInfo = JSON.parse(cookieData)
            console.log("finallyInfo", finallyInfo)
        }
        if (cookieData2) {
            travelInfo = JSON.parse(cookieData2)
            console.log("travelInfo", travelInfo)
        }
        const data = {
            dayMapList : finallyInfo.dayMap,
            itemList : finallyInfo.selectedPlaces,
            transportMode: travelInfo.movement
        }
        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/generator/dayMap2`, data)

        console.log("res data ==>",res.data)
        setData(res.data)
        setPlacesLeft(res.data.completePlaces[0])
        
    }
    
    

    return(
         data !== undefined ?
            <>
                <Box sx={{ mt:'150px', flexDirection:'row', display:'flex', gap:'10px'}}>
                    <Card sx={{width: '50%', borderRadius:'40px'}}>
                        <CardContent sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                            <FinallyLeftSection places={placeLeft} linePath={linePath} mapCenter={mapCenter} times={times} busRouteLines={busRouteLines} legInfos={legInfos}/>
                        </CardContent>
                    </Card>
    
                    <Card sx={{width:'50%', borderRadius:'40px'}}>
                        <CardContent sx={{display:'flex', flexDirection:'column'}}>
                            <FinallyRigthSection placesRight={placeRight} number={number} setNumber={setNumber} setPlaces={setPlaceRight} />
                        </CardContent>
                    </Card>
    
                    <Box sx={{mb:'20px'}} />
                </Box>
            </>
            :
            <PlanLoading />
        
    )
}

export default PlanFinallyResult