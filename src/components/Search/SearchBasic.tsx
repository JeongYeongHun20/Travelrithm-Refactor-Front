'use client'
import api from "@/axios/api"
import { Box, TextField, Typography } from "@mui/material"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import SearchIcon from '@mui/icons-material/Search'
import mainImg from "../../../public/main2.webp"
import { cardtype } from "../Carousel/MainCarousel"
import BasicCard from "../Card/BasigCard"

const SearchBasic = () => {
    const searchParam = useSearchParams()
    const [search, setSearch] = useState(searchParam.get('search'))
    const [sampleData, setSampleData] = useState<cardtype[]>([])
    const router = useRouter()

    const searchChange = (event: React.ChangeEvent<HTMLInputElement> ) => {
        setSearch(event.target.value)
    }
   

    const searchPress = (event : React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key == 'Enter'&& search != null){
            var query = new URLSearchParams({ search }).toString();
            router.push(`/SearchResult?${query}`)
        }
    }

    useEffect(() => {
        searchAPI()
    },[searchParam.get('search')])

    const searchAPI = async () => {
        const regionName = search
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/name/${regionName}`)
        console.log(data)
        setSampleData(data.data)
    }

    return (
        <>
            <Box sx={{height : '216px', overflow: 'hidden', position: 'relative' , marginTop:"8.9rem"}}>
                <Typography sx={{position: 'absolute', top:"17%", left:"37%", color: 'white', fontSize: '25px', fontWeight: 700}}>혹시 지금 여행을 계획하고 있다면?</Typography>
                
                <Image src={mainImg} alt="mainSearch"  style={{width:"100%", height: "100%", objectFit: "cover"}} />

                <TextField onKeyDown={searchPress} variant="standard" onChange={searchChange} sx={{ backgroundColor: 'white', borderRadius:'30px', width: '470px',  position: 'absolute', top: "50%", left:"34%",
                disableUnderline: 'true', "& input": {
                        paddingLeft : 1
                    }, 
                    "&&&:before": {
                        borderBottom: "none"
                    },
                    "&&:after": {
                        borderBottom: "none"
                    },
                    
                    }} placeholder="떠나고 싶은 지역을 검색하세요"  InputProps={{disableUnderline : true, startAdornment : (
                        <Box sx={{width:"20px", height: "20px", overflow: 'hidden'}}>
                            <SearchIcon/>
                        </Box>
                    )}}/>
            </Box>

            <Box sx={{display:'flex', flexWrap:'wrap', alignItems : 'center',gap: 2, width:'80%', margin: '0 auto'}}>
                    {/* {sampleData.map((item, i) => ( */}
                    {sampleData ?
                        sampleData.map((itme) => (
                        <Box key={`${itme.name}`} sx={{width: 'calc(25% -16px)'}}>
                            <BasicCard code={itme.code} regionId={itme.regionId} thumbnailImageUrl={itme.thumbnailImageUrl} context={itme.context} name={itme.name} />
                        </Box>
                        ))
                    :
                    <></>
                    }
                {/* ))} */}
            </Box>
        </>
    )
}

export default SearchBasic