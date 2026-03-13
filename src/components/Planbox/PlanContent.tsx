'use client'

import { Box, Typography } from "@mui/material"
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

export type Place = {
  placeId: number
  placeName: string
  placeAddress: string
  category: string
  memo: string
  lat: number
  lng: number
  sequence: number
  day: number
}
const PlanCotent = ({ places }: { places: Place[] }) => {
  const grouped = places.reduce((acc, place) => {
    if (!acc[place.day]) acc[place.day] = []
    acc[place.day].push(place)
    return acc
  }, {} as Record<number, Place[]>)

  return (
    <>
      {Object.entries(grouped).map(([day, dayPlaces]) => (
        <Box key={`${day}-day`} sx={{display:'flex'}}>
            <Typography sx ={{whiteSpace: 'nowrap'}}>{day}일차 일정 : </Typography>

            <Box sx={{display:'flex', flexDirection:'row'}}>
                {dayPlaces.map((place, i) => (
                    <Box  key={place.placeId} sx={{display:'flex', justifyContent:'center', alignItems:'center', flexWrap: 'nowrap', overflow: 'hidden', maxWidth:'10rem'}}>
                        <Typography sx ={{whiteSpace: 'nowrap',  overflow: 'hidden', textOverflow: 'ellipsis'}}>{place.placeName}</Typography>
                        {dayPlaces.length != i+1 ?
                        <ArrowRightAltIcon sx={{pb:'0.1rem'}}/>
                        :<></>}
                    </Box>
                ))}
            </Box>
        </Box>
      ))}
    </>
  )
}

export default PlanCotent
