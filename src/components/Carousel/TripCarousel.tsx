'use client'
import { Box, IconButton, Typography } from '@mui/material'
import { useState, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import TripCard, { tripCard } from '../Card/TripCard'
import { palnDataType } from '../Community/PlanCommunity'
import api from '@/axios/api'

const Slider = dynamic(() => import("react-slick"), { ssr: false }) as any

const settings = {
  infinite: true,
  centerPadding: "50px",
  slidesToShow: 3,
  arrows: false,
  slidesToScroll: 1,
}

const TripCarousel = () => {
  const [popularPlans, setPopularPlans] = useState<palnDataType[]>([])
  const [isClient, setIsClient] = useState(false)
  const slideRef = useRef<any>(null)

  useEffect(() => {
    setIsClient(true)
    getPlanPost()
  }, [])

  const getPlanPost = async () => {
    const { data } = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/plan`)
    setPopularPlans(data)
  }

  if (!isClient || popularPlans.length === 0) return null

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1200px', mx: 'auto', px: 2,}}>
      <IconButton onClick={() => slideRef.current?.slickPrev()}>
        <ChevronLeft />
      </IconButton>

      <Box sx={{ width: '100%', overflow: 'hidden' }}>
        <Slider ref={slideRef} {...settings} key={popularPlans.length}>
          {popularPlans.map((item, i) => (
            <Box key={`${item.planId}-${i}`} px={1}>
              {/* <Typography>{item.title}</Typography> */}
              <TripCard src={item.regionThumbnailUrl} description={item.title} place={item.regionName} userId={item.nickname} commentCount={item.commentCount} favoriteCount={item.scrapCount} />
            </Box>
          ))}
        </Slider>
      </Box>

      <IconButton onClick={() => slideRef.current?.slickNext()}>
        <ChevronRight />
      </IconButton>
    </Box>
  )
}

export default TripCarousel
