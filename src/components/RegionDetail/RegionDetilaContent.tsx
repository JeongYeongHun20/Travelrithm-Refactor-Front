'use client'
import { Box, Typography } from "@mui/material"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { cardtype } from "../Carousel/MainCarousel"
import axios from "axios"
import api from "@/axios/api"
import blank from "../../../public/blank.webp"

type popularDataType = {
    addr1: string;
    addr2: string;
    areacode: string;
    booktour: string;
    cat1: string;
    cat2: string;
    cat3: string;
    contentid: string;
    contenttypeid: string;
    cpyrhtDivCd: string;
    createdtime: string;
    firstimage: string;
    firstimage2: string;
    mapx: string;
    mapy: string;
    mlevel: string;
    modifiedtime: string;
    sigungucode: string;
    tel: string;
    title: string;
    zipcode: string;
};


const RegionDetailContent = () => {
    const searchParam = useSearchParams()
    const [regionId, setRegionId] = useState(searchParam.get("region"))
    const [regionData, setRegionData] = useState<cardtype>()
    const [popularData, setPopularData] = useState<popularDataType[]>([])

    useEffect(() => {
        searchRegion()
    }, [regionId])
    useEffect(() => {
        popularRegion()
    }, [regionData])

    const searchRegion = async () => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/${regionId}`)
        setRegionData(data.data)
    }

    const popularRegion = async () => {
        console.log(regionData)
        if(regionData){
            const data = await axios.get(`https://apis.data.go.kr/B551011/KorService2/areaBasedSyncList2`,
            {params : {
                numOfRows : 9,
                MobileOS :'WIN',
                MobileApp:'trip',
                serviceKey:process.env.NEXT_PUBLIC_TRIP_API_KEY,
                _type : 'json',
                arrange: 'Q',
                contentTypeId : 12,
                areaCode : regionData.code.split('_')[0],
                sigunguCode: regionData.code.split('_')[1]
            }})

            if (data.data.resultCode != "11"){
                const fData = data.data.response.body.items.item
                if(fData)
                    setPopularData(fData)
            }
        }
    }

    return(
        <>
            {regionData && popularData ?
                <Box sx={{pt: "50px", display:'flex', flexDirection:'column', width: '50%', margin: '0 auto', gap:'35px'}}>
                    <Box sx={{display:'flex', flexDirection:'column'}}>
                        <Box sx={{position: 'relative', height : '600px'}}>
                            <img alt="regionImg" src={regionData.thumbnailImageUrl} style={{width:'100%', height:'80%'}}/>
                        </Box>
        
                        <Box sx={{display:'flex', justifyContent:'start'}}>
                            <Typography sx={{fontWeight: 700, fontSize:"25px"}}>{regionData.name}</Typography>
                        </Box>
        
                        <Box sx={{display:'flex', justifyContent:'start'}}>
                            <Typography sx={{fontWeight: 400, fontSize: '18px'}}>{regionData.context}</Typography>
                        </Box>
                    </Box>
        
                    <Box sx={{ mt: '130px' , border : '1px solid #DBDBDB', mb: '130px', borderRadius: '30px'}}>
                        <Box sx={{pl : 'calc(8%)'}}>
                            <Typography sx={{fontWeight: 700, fontSize: '20px'}}>인기 방문지</Typography>
                        </Box>
                        
                        <Box sx={{display: 'flex', flexWrap: 'wrap',gap: 2,justifyContent: 'space-between', }}>
                            {popularData.map((item, i) => (
                                <Box key={i} sx={{ width: 'calc(33.33% - 16px)',  textAlign: 'center', }} >
                                    <Image alt={`${item.addr1}-first`} src={item.firstimage !== '' ? item.firstimage : blank} width={150} height={150} unoptimized />
                                    <Typography sx={{whiteSpace:'nowrap', textOverflow :'ellipsis', overflow: 'hidden'}}>{item.title}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Box>
                :
                <></>
            }
        </>
    )
}

export default RegionDetailContent