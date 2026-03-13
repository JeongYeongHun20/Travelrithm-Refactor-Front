'use client'
import api from "@/axios/api"
import TopNavbar from "@/components/Buttons/ButtonAppbar"
import useKakaoLoader from "@/components/KakaoMap/UseKakaoMap"
import { Box, Button, List, ListItem, ListItemButton, ListItemText, TextField, Typography } from "@mui/material"
import axios from "axios"
import { useState } from "react"
import { Map, MapMarker, Polyline } from "react-kakao-maps-sdk"

const Path = () => {
    useKakaoLoader()

    const [startKeyword, setStartKeyword] = useState('')
    const [endKeyword, setEndKeyword] = useState('')
    const [mapStart, setMapStart] = useState({lat : 33.450701, lng: 126.570667})
    const [mapCenter, setMapCenter] = useState({lat : 33.450701, lng: 126.570667})
    const [mapEnd, setMapEnd] = useState({lat : 0, lng: 0})
    const [places, setPlaces] = useState<any[]>([]);
    const [linePath, setLinePath] = useState<{ lat: number, lng: number }[]>([]);
    const [searchingType, setSearchingType] = useState<"start" | "end" | "">("")
    const [mapLevel, setMapLevel] = useState(3);


    const startKeywordChange = (event : React.ChangeEvent<HTMLInputElement>) => {
        setStartKeyword(event.target.value)
    }

    const endKeywordChange = (event : React.ChangeEvent<HTMLInputElement>) => {
        setEndKeyword(event.target.value)
    }
    

    const onStartPress = (event:  React.KeyboardEvent<HTMLInputElement>) => {
        if(event.keyCode == 13 && startKeyword != ''){
            setSearchingType("start")
            setMapLevel(3)
            const geocoder = new window.kakao.maps.services.Geocoder()
            const place = new window.kakao.maps.services.Places()
    
            geocoder.addressSearch(startKeyword, function(result : any, status: any){
                if (status === window.kakao.maps.services.Status.OK) {
                    // 결과값 위치 좌표
                    const coords = {lat : parseFloat(result[0].y,), lng: parseFloat(result[0].x)}
                    setMapStart(coords)
                    setPlaces(result)
                }else{
    
                    place.keywordSearch(startKeyword, function(pres : any, pstatus:any){
                        if (pstatus === window.kakao.maps.services.Status.OK) {
                            const coords = {lat : parseFloat(pres[0].y,), lng: parseFloat(pres[0].x)}
                            setMapStart(coords)
                            setMapCenter(coords)
                            setPlaces(pres)
                        }
                    })
                }
            })
        }
    }

    const onEndPress = (event:  React.KeyboardEvent<HTMLInputElement>) => {
        if(event.keyCode == 13 && endKeyword != ''){
            setSearchingType("end")
            setMapLevel(3)
            const geocoder = new window.kakao.maps.services.Geocoder()
            const place = new window.kakao.maps.services.Places()
    
            geocoder.addressSearch(endKeyword, function(result : any, status: any){
                if (status === window.kakao.maps.services.Status.OK) {
                    // 결과값 위치 좌표
                    const coords = {lat : parseFloat(result[0].y,), lng: parseFloat(result[0].x)}
                    setMapEnd(coords)
                    setPlaces(result)
                }else{
    
                    place.keywordSearch(endKeyword, function(pres : any, pstatus:any){
                        if (pstatus === window.kakao.maps.services.Status.OK) {
                            const coords = {lat : parseFloat(pres[0].y,), lng: parseFloat(pres[0].x)}
                            setMapEnd(coords)
                            setMapCenter(coords)
                            setPlaces(pres)
                        }
                    })
                }
            })
        }
    }


    const moveToPlace = (place: any, type: "start" | "end") => {
        const coords = {
            lat: parseFloat(place.y),
            lng: parseFloat(place.x),
        };
    
        if (type === "start") {
            setMapStart(coords);
            setMapCenter(coords)
            setStartKeyword(place.place_name == undefined ? place.address_name : place.place_name )
        } else if (type === "end") {
            setMapEnd(coords);
            setMapCenter(coords)
            setEndKeyword(place.place_name == undefined ? place.address_name : place.place_name)
        }
    };

    const getPath = async() => {
        const data = {
            origin: `${mapStart.lng},${mapStart.lat}`,
            destination : `${mapEnd.lng},${mapEnd.lat}`,
            priority : "RECOMMEND"
        }
        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/mobility/path`, data)
        const roads = res.data.routes[0].sections[0].roads;
        console.log(res.data.routes[0].summary.bound)
        const linePath:{ lat: number; lng: number }[] = [];

        for (const road of roads) {
            const vertexes: number[] = road.vertexes;
            for (let i = 0; i < vertexes.length; i += 2) {
            linePath.push({
                lng: vertexes[i],
                lat: vertexes[i + 1],
            });
            }
        }
        const midLat = (res.data.routes[0].summary.bound.max_x + res.data.routes[0].summary.bound.min_x) / 2;
        const midLng = (res.data.routes[0].summary.bound.max_y + res.data.routes[0].summary.bound.min_y) / 2;
        setMapCenter({ lat: midLng, lng: midLat });
        setMapLevel(7)

        setLinePath(linePath)
            
    } 

    


    return (
        <>
            <TopNavbar/>

            <Box sx={{mt: '8.9rem'}}>
                <Box sx={{display: 'flex', width: '100%', height: '750px', backgroundColor: '#f0f2f5', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', overflow: 'hidden', margin: '0 auto' }}>
                    <Box sx={{ width: '300px', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', height: '100%', borderRight: '1px solid #ddd', zIndex: 1, }} >
                        <Box sx={{ backgroundColor: '#1976d2', p: 2 }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#fff' }}>Travelrithm</Typography>
                        </Box>

                        <Box sx={{ p: 2, gap: '10px', display:'flex', flexDirection:'column' }}>
                            <TextField value={startKeyword} onChange={startKeywordChange} onKeyDown={onStartPress} placeholder="출발지 장소, 주소 검색" size="small" fullWidth />
                            <TextField value={endKeyword} onChange={endKeywordChange} onKeyDown={onEndPress} placeholder="도착지 장소, 주소 검색" size="small" fullWidth />
                            <Button onClick={getPath}>길찾기 검색</Button>
                        </Box>

                        <Box sx={{ overflowY: 'auto', flexGrow: 1, p: 2 }}>
                            <List>
                                {places.map((place, index) => (
                                    <ListItem key={index} secondaryAction={
                                        <Box sx={{ display: 'flex', gap: 1 }}>
                                            {searchingType === "start" && (
                                                <Button variant="contained" color="primary" size="small" onClick={() => moveToPlace(place, "start")}>출발</Button>
                                            )}
                                            {searchingType === "end" && (
                                                <Button variant="contained" color="secondary" size="small" onClick={() => moveToPlace(place, "end")}>도착</Button>
                                            )}
                                        </Box>
                                    }>
                                        <ListItemText 
                                            primary={place.place_name ?? place.road_address_name ?? place.address_name} 
                                            secondary={place.road_address_name ?? place.address_name} 
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    </Box>

                    <Box sx={{ flexGrow: 1, position: 'relative' }}>
                        <Map center={mapCenter} style={{ width: "100%", height: "100%" }} level={mapLevel}>
                            <MapMarker position={mapStart} />
                            {mapEnd && <MapMarker position={mapEnd} />}
                            {linePath.length > 0 && (
                                <Polyline path={linePath} strokeWeight={5} strokeColor="blue" strokeOpacity={0.7} strokeStyle="solid" />
                            )}
                        </Map>
                    </Box>
                </Box>             
            </Box>

        </>
    )
}


export default Path