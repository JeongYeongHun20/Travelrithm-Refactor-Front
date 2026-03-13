'use client'
import { Box, IconButton, Skeleton } from '@mui/material'
import { useState, useEffect, useRef } from 'react'
const Slider = dynamic(() => import("react-slick"), { ssr: false }) as any;
import i1 from '../../../public/1.webp'
import i2 from '../../../public/2.webp'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import dynamic from 'next/dynamic'
import BasicCard, { basicCard } from '../Card/BasigCard'
// import { StaticImageData } from 'next/image';
import api from '@/axios/api';


export type cardtype = {
  thumbnailImageUrl: string,
  name: string,
  context: string,
  regionId: number,
  code : string
}

const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "0px",
    slidesToShow: 4,
    // speed: 500
    arrows:false,
    responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1, // 작은 화면에선 하나씩
            centerMode: false,
          }
        }
    ]
}

const MainCarousel = () => {
  const [sampleData, setSampleData] = useState<cardtype[]>([])


  const slideRef = useRef<any>(null);

  useEffect(() => {
    // setSampleData(sData)
    regionRank()
  }, [])

  const regionRank = async() => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/rank`)

        setSampleData(data.data)
        console.log("region DAta", data.data)
    }

  const SkeletonLoader = () => (
    <Box sx={{ display: 'flex', gap: 2, width: '100%', justifyContent: 'space-between' }}>
      {Array.from(new Array(4)).map((_, index) => (
        <Box key={index} sx={{ width: 250 }}>
          <Skeleton variant="rectangular" width="100%" height={200} />
          <Skeleton variant="text" width="80%" sx={{ mt: 1 }} />
          <Skeleton variant="text" width="60%" sx={{ mt: 0.5 }} />
        </Box>
      ))}
    </Box>
  )

  return (
    <Box  sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',maxWidth: '1200px',margin: '0 auto', }}>
        <IconButton onClick={() => slideRef.current?.slickPrev()}>
            <ChevronLeft />
        </IconButton>

        <Box sx={{ maxWidth:"100%",overflow:'hidden'}}>
          {sampleData.length === 0 ? (
            <SkeletonLoader />
          ) : (
            <Slider ref={slideRef} {...settings}>
              {sampleData.map((item, i) => (
                <Box key={`${item.name}-${i}`}>
                  <BasicCard regionId={item.regionId} thumbnailImageUrl={item.thumbnailImageUrl} context={item.context} name={item.name} code={item.code}/>
                </Box>
              ))}
            </Slider>
          )}
        </Box>

        <IconButton onClick={() => slideRef.current?.slickNext()}>
            <ChevronRight />
        </IconButton>

        
    </Box>
  )
}

export default MainCarousel
