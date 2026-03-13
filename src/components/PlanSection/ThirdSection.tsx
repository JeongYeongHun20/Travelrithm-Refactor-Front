'use client'
import { Box, Card, IconButton, Typography } from "@mui/material"
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
import GroupIcon from '@mui/icons-material/Group';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';
import SkateboardingOutlinedIcon from '@mui/icons-material/SkateboardingOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import DirectionsBusFilledOutlinedIcon from '@mui/icons-material/DirectionsBusFilledOutlined';
import { useEffect, useRef, useState } from "react";
import { JSX } from "@emotion/react/jsx-runtime";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import dynamic from "next/dynamic";
import { ThirdSubSectionCategory, ThirdSubSectionCount, ThirdSubSectionFatigue, ThirdSubSectionLocation, ThirdSubSectionMovement, ThirdSubSectionPurpose, ThirdSubSectionTaste } from "./PlanSubSection/ThirdSubSection";
const Slider = dynamic(() => import("react-slick"), { ssr: false }) as any;


const settings = {
    className: "center",
    centerMode: true,
    infinite: false,
    centerPadding: "0px",
    slidesToShow: 1,
    slidesToScroll : 1,
    arrows:false,
    responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1, // 작은 화면에선 하나씩
            slidesToScroll: 1,
            centerMode: false,
          }
        }
    ]
}

export type TextMap = {
    img : JSX.Element,
    description : string,
    id : string,
    child: JSX.Element,
}


const textMap = [
    {
        img : <DirectionsRunRoundedIcon/>,
        description : '1.동행하고 싶은 인원수를 선택해주세요!',
        id : 'count',
        child: <ThirdSubSectionCount/>
    },
    {
        img : <ImageOutlinedIcon/>,
        description : '2.원하는 여행지를 선택해주세요!',
        id : 'location',
        child: <ThirdSubSectionLocation/>
    },
    {
        img : <GroupIcon/>,
        description : '3.동반하는 사람의 유형을 선택해주세요! (연인, 가족)',
        id : 'category',
        child: <ThirdSubSectionCategory/>
    },
    {
        img: <SkateboardingOutlinedIcon/>,
        description : '4.원하는 여행 취향을 선택해주세요!(관광, 엑티비티..)',
        id : 'taste',
        child: <ThirdSubSectionTaste/>
    },
    {
        img: <FavoriteBorderOutlinedIcon/>,
        description : '5.여행 목적을 선택해주세요!(데이트, 가족여행..)',
        id : 'purpose',
        child: <ThirdSubSectionPurpose/>
    },
    {
        img : <FavoriteBorderOutlinedIcon/>,
        description : '6.관광 유형을 선택해주세요!',
        id : 'fatigue',
        child: <ThirdSubSectionFatigue />
    },
    {
        img: <DirectionsBusFilledOutlinedIcon/>,
        description : '7.이동 수단을 선택해주세요!',
        id : 'movement',
        child: <ThirdSubSectionMovement/>
    },
]

const ThridSection = () => {
    const [sampleData, setSampleData] = useState<TextMap[]>(textMap)
    
    const slideRef = useRef<any>(null);
    
    useEffect(() => {
        setSampleData(textMap)
    }, [])



    return (
        <>
            <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', gap : '20px'}}>
                <Box sx={{}}>
                    <Typography>이제 Traveler에 대해 알아볼 시간이에요!</Typography>
                </Box>

                <Box sx={{width: '80%', display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', margin: '0 auto'}}>

                    <IconButton onClick={() => slideRef.current?.slickPrev()}>
                        <ChevronLeft />
                    </IconButton>
                    
                    

                    <Box sx={{ overflow:'hidden', width: '40%'}}>
                        <Slider ref={slideRef} {...settings}    >
                        {sampleData.map((item, i) => (
                            <Box key={i}>
                                <Card sx={{width: '60%', minHeight:'200px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', margin: '0 auto', backgroundColor:'#DFEFF3', borderRadius:'20px'}}>
                                    <Box sx={{display:'flex', flexDirection:'row'}}>
                                        {item.img}
                                    </Box>
                
                                    <Typography sx={{mt:'30px'}}>{item.description}</Typography>
                                    {item.child}
                                </Card>
                            </Box>
                        ))}
                        </Slider>
                    </Box>

                    <IconButton onClick={() => slideRef.current?.slickNext()}>
                        <ChevronRight />
                    </IconButton>
                </Box>
            </Box>
        </>
    )
}

export default ThridSection