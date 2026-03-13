'use client'
import { Box, Card, CardContent, } from "@mui/material"
import ResultLeftSection, { Place } from "@/components/PlanSection/ResultLeftSection";
import { useEffect, useState } from "react"
import PlanResultRigthSection, { PlaceRight } from "@/components/PlanSection/PlanResultRigthSection"
import api from "@/axios/api";
import PlanLoading from "@/components/PlanLoading/PlanLoading";
import { BusPoint, LegInfo } from "../../../types/PlanType";
import { mapTravelPurposeToEnum } from "@/function/transformEvents";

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

export type CommonResponseDtos = {
    mapx : number,
    mapy: number,
    overview: string,
    title: string
    contentid: number
    firstimage :string
    firstimage2: string
}

export type CommonDtos = {
    [category: string] : CommonResponseDtos[]
}

type PlanResultType = {
    busPoints: BusPoint[][],
    commonResponseDtos : CommonDtos[],
    result: {
        [key:string]:Place[]
    },
    wayPoints: WayPoint[]
}


const PlanResult = () => {
    const [number, setNumber] = useState(1)
    const [ data, setData ] = useState<PlanResultType>()
    const [placeRight, setPlaceRight] = useState<PlaceRight[]>([])
    const [placeLeft, setPlacesLeft] = useState<Place[]>([])
    const [linePath, setLinePath] = useState<{ lat: number, lng: number }[]>([])
    const [mapCenter, setMapCenter] = useState({lat : 33.450701, lng: 126.570667})
    const [times, setTimes] = useState<number[]>([])
    const [recommendedPlace, setRecommendedPlace] = useState<{[category : string] : CommonResponseDtos[]}>({})
    const [busRouteLines, setBusRouteLines] = useState<{ coordinates: { lat: number, lng: number }[], color: string }[]>([])
    const [legInfos, setLegInfos] = useState<LegInfo[]>([])


    useEffect(() => {
        if (!data?.result) return
        const cookieData = localStorage.getItem('travel_info');
        var travelInfo
        if (cookieData) {
            travelInfo = JSON.parse(cookieData)
            console.log("travelInfo", travelInfo)
        }

        if (travelInfo.movement == 'car'){
            const sections = data.wayPoints[number-1].routes[0].sections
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
            const time = data.wayPoints[number-1].routes[0].sections
    
            time.map((item, i) => {
                times.push(item.duration)
            })
            setTimes(times)
    
            const midLat = (data.wayPoints[number-1].routes[0].summary.bound.max_x + data.wayPoints[number-1].routes[0].summary.bound.min_x) / 2
            const midLng = (data.wayPoints[number-1].routes[0].summary.bound.max_y + data.wayPoints[number-1].routes[0].summary.bound.min_y) / 2
            setMapCenter({ lat: midLng, lng: midLat })
    
            setPlacesLeft(data.result[number-1])
        }else{
            const busPointGroup = data.busPoints[number - 1]
            if (!busPointGroup || !Array.isArray(busPointGroup)) return

            const fullPath: { lat: number; lng: number }[] = []
            const times: number[] = []
            const busRouteLines: { coordinates: { lat: number; lng: number }[]; color: string }[] = []
            const newLegInfos: LegInfo[] = []

            for (const busPointItem of busPointGroup) {
            const itinerary = busPointItem.metaData?.plan?.itineraries?.[0];
            if (!itinerary) continue;

            const legs = itinerary.legs

            for (const leg of legs) {
                times.push(leg.sectionTime)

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
                    })

                    fullPath.push(...coords)

                    if (leg.routeColor) {
                        busRouteLines.push({
                        coordinates: coords,
                        color: `#c1f359`,
                        });
                    }
                }
            }
            }

            if (fullPath.length === 0) return

            setLegInfos(newLegInfos)
            setLinePath(fullPath)
            setTimes(times)
            setPlacesLeft(data.result[number-1])
            console.log("newLegInfos", newLegInfos)
            const avgLat = fullPath.reduce((sum, p) => sum + p.lat, 0) / fullPath.length
            const avgLng = fullPath.reduce((sum, p) => sum + p.lng, 0) / fullPath.length
            setMapCenter({ lat: avgLat, lng: avgLng })
            setBusRouteLines(busRouteLines)
        }
        
    } , [data, number, placeRight])

    useEffect(() => {
        if (!data?.result) return
        const transformed: PlaceRight[] = Object.entries(data.result).map(([key, places]) => {
            const day = Number(key.replace('day', '')) + 1; 
            return {
                day,
                content: places.map(place => ({
                    keyword: place.keyword,
                    locations: place.locations,
                    img: place.img,
                    description: place.description,
                    category : place.category
                })),
            };
        });
        setPlaceRight(transformed)

        setRecommendedPlace(data.commonResponseDtos[0])
    }, [data])
    
    useEffect(() => {
        getDayMap()
    },[])

    
    const getDayMap = async() => {
        const cookieData = localStorage.getItem('travel_info');
        var travelInfo
        if (cookieData) {
            travelInfo = JSON.parse(cookieData)
        }

        
        const data = {
            dayMapList : travelInfo.dayMap,
            travelDestination : travelInfo.location,
            preference : mapTravelPurposeToEnum(travelInfo.taste),
            fatigue : travelInfo.fatigue,
            transportMode : travelInfo.movement
        }
        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/generator/dayMap`, data)

        console.log(res.data)
        setData(res.data)
        setPlacesLeft(travelInfo.dayMap[0].content)
        
    }
    
    

    return(
         data !== undefined ?
            <>
                <Box sx={{ mt:'150px', flexDirection:'row', display:'flex', gap:'10px'}}>
                    <Card sx={{width: '50%', borderRadius:'40px'}}>
                        <CardContent sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                            <ResultLeftSection places={placeLeft} linePath={linePath} mapCenter={mapCenter} times={times} busRouteLines={busRouteLines} legInfos={legInfos}/>
                        </CardContent>
                    </Card>
    
                    <Card sx={{width:'50%', borderRadius:'40px'}}>
                        <CardContent sx={{display:'flex', flexDirection:'column'}}>
                            <PlanResultRigthSection placesRight={placeRight} number={number} setNumber={setNumber} setPlaces={setPlaceRight} commonResponseDtos={recommendedPlace}/>
                        </CardContent>
                    </Card>
    
                    <Box sx={{mb:'20px'}} />
                </Box>
            </>
            :
            <PlanLoading />
        
    )
}

export default PlanResult