'use client'
import { Box,  Typography } from "@mui/material"
import { getEndDateAtom, getStartDateAtom } from "@/store/selectors/dateSelector"
import { useAtom } from "jotai"
import dayjs from "dayjs"
import FourthSubSection from "./PlanSubSection/FourthSubSection"
import useKakaoLoader from "../KakaoMap/UseKakaoMap"



const FourthSection = () => {
    useKakaoLoader()
    const [startDate] = useAtom(getStartDateAtom);
    const [endDate] = useAtom(getEndDateAtom);
    
    const diffDay = dayjs(endDate).diff(dayjs(startDate), 'day')

    return(
        <>  
            <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                <Box sx={{mb:'20px', display:'flex', flexDirection:'column', ml:'11px', textAlign:'center'}}>
                    <Typography>코스를 알려드리기전에!</Typography>
                    <Typography>혹시 Traveler님이 꼭 가고싶은 장소가 있다면?</Typography>
                </Box>

                <Box sx={{mt:5}}>
                    <FourthSubSection diffDay={diffDay}/>
                </Box>
            </Box>

        </>
    )
}

export default FourthSection