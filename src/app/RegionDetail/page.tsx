'use client'
import { Box, TextField, Typography } from "@mui/material"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import {  Suspense, useState } from "react"
import SearchIcon from '@mui/icons-material/Search'
import mainImg from "../../../public/main2.webp"
import RegionDetailContent from "@/components/RegionDetail/RegionDetilaContent"




const RegionDetail = () => {


    const [search, setSearch] = useState('')
    const router = useRouter()

    const searchChange = (event: React.ChangeEvent<HTMLInputElement> ) => {
        setSearch(event.target.value)
    }


    const searchPress = (event : React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key == 'Enter'&& search.trim()){
            var query = new URLSearchParams({ search }).toString();
            router.push(`/SearchResult?${query}`)
        }
    }

    

    return (
        <>
            <Box sx={{height : '216px', overflow: 'hidden', position: 'relative' , marginTop:"8.9rem"}}>
                <Typography sx={{position: 'absolute', top:"17%", left:"37%", color: 'white', fontSize: '25px', fontWeight: 700}}>혹시 지금 여행을 계획하고 있다면?</Typography>
                
                <Image src={mainImg} alt="main"  style={{width:"100%", height: "100%", objectFit: "cover"}} />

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
            
            <Suspense>
                <RegionDetailContent/>
            </Suspense>


        </>
    )
}

export default RegionDetail