import { Box, Button, List, ListItem, ListItemButton, ListItemText, Modal, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import { Map, MapMarker } from "react-kakao-maps-sdk"
import axios from "axios"

const MapModal = ({ open, setOpen, setDayMap, idx, i }: any) => {
  const [keyword, setKeyword] = useState('')
  const [mapCenter, setMapCenter] = useState({ lat: 33.450701, lng: 126.570667 })
  const [places, setPlaces] = useState<any[]>([])

  const handleClose = () => setOpen(false)

  const keywordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value)
  }

  const fetchImageUrl = async (keyword: string) => {
    const res = await axios.get(
        `https://apis.data.go.kr/B551011/KorService2/searchKeyword2`,
        {
        params: {
            numOfRows: 1,
            MobileOS: 'WIN',
            MobileApp: 'trip',
            keyword :keyword,
            serviceKey: process.env.NEXT_PUBLIC_TRIP_API_KEY,
            _type: 'json',
            arrange: 'Q',
        },
        }
    )

    const url = res.data.response.body.items.item?.[0]?.firstimage 
    return url
  }

  const onClick = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && keyword !== '') {
      const geocoder = new window.kakao.maps.services.Geocoder()
      const place = new window.kakao.maps.services.Places()

      geocoder.addressSearch(keyword, function (result, status) {
        if (status === window.kakao.maps.services.Status.OK) {
          const coords = { lat: parseFloat(result[0].y), lng: parseFloat(result[0].x) }
          setMapCenter(coords)
          setPlaces(result)
        } else {
          place.keywordSearch(keyword, function (pres, pstatus) {
            if (pstatus === window.kakao.maps.services.Status.OK) {
              const coords = { lat: parseFloat(pres[0].y), lng: parseFloat(pres[0].x) }
              setMapCenter(coords)
              setPlaces(pres)
            }
          })
        }
      })
    }
  }

  const moveToPlace = (place: any) => {
    setMapCenter({
      lat: parseFloat(place.y),
      lng: parseFloat(place.x),
    })
  }

  const addClick = async (place: any, dayIdx: number, fieldIdx: number) => {
    if (dayIdx == null || fieldIdx == null) return; 
    console.log("addClick", place)
    const url = await fetchImageUrl(keyword);
    setDayMap((prev: any) =>
      prev.map((day: any) =>
        day.day === dayIdx
          ? {
              ...day,
              content: day.content.map((item: any, index: number) =>
                index === fieldIdx
                  ? {
                      ...item,
                      keyword: place.place_name == undefined ? place.address_name : place.place_name,
                      locations :{
                        x: parseFloat(place.x),
                        y: parseFloat(place.y),
                      },
                      description: place.address_name,
                      img: url,
                      category: place.category_group_code || ""
                    }
                  : item
              )
            }
          : day
      )
    )

    setOpen(false)
  }

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={{ top: '50%', left: '50%', position: 'absolute', transform: 'translate(-50%, -50%)', display: 'flex', width: '80%', height: '600px', backgroundColor: '#f0f2f5', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', overflow: 'hidden', margin: '0 auto' }}>
        <Box sx={{ width: '300px', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', height: '100%', borderRight: '1px solid #ddd', zIndex: 1 }}>
          <Box sx={{ backgroundColor: '#1976d2', p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#fff' }}>Travelrithm</Typography>
          </Box>

          <Box sx={{ p: 2 }}>
            <TextField value={keyword} onChange={keywordChange} onKeyDown={onClick} placeholder="장소, 주소 검색" size="small" fullWidth />
          </Box>

          <Box sx={{ overflowY: 'auto', flexGrow: 1, p: 2 }}>
            <List>
              {places.map((place, index) => (
                <ListItem key={index} disablePadding>
                  <ListItemButton onClick={() => moveToPlace(place)}>
                    <ListItemText primary={place.place_name} secondary={place.address_name} />
                    <Button onClick={() => addClick(place, idx, i)}>선택</Button>
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1, position: 'relative' }}>
          <Map center={mapCenter} style={{ width: "100%", height: "100%" }} level={3}>
            <MapMarker position={mapCenter} />
          </Map>
        </Box>
      </Box>
    </Modal>
  )
}

export default MapModal
