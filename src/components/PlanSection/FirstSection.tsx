import { Box, Typography } from "@mui/material"
import Image from "next/image"
import frown from "../../../public/frown.webp"
import planImage from "../../../public/plan.webp"
import planMapImage from "../../../public/planMap.webp"
import planLocationImage from "../../../public/planLocation.webp"
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const planmap = [
    {
        src: planMapImage,
        description : '길찾기 부터',
    },
    {
        src: planLocationImage,
        description : '여행지 일정 추천',
    },
    {
        src: planImage,
        description : '교통 안내, 버스 조회까지',
    },
]

const FirstSection = () => {
    return(
        <>

            <Box sx={{ width: '100%', justifyContent:'center', alignItems: 'center', display:'flex', flexDirection:'column'}}>
                <Box sx={{display:'flex', flexDirection:'row'}}>
                    <Image alt="em2" src={frown} />
                    <Box sx={{display:'flex', flexDirection:'column', ml:'11px', textAlign:'center'}}>
                        <Typography> 여행 갈 시간도 없는데 여행계획까지 짜야된다니!</Typography>
                        <Typography>그러면 Travelrithm에 맡겨보시는 건 어때요?</Typography>
                    </Box>
                </Box>

            </Box>

            <Box sx={{pt :'50px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', width: '400px', margin: '0 auto', pb:'40px'}}>
                {planmap.map((item, i) => (
                    <Box key={i} sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
                        <Box sx={{display:'flex', flexDirection:'row',  justifyContent:'center', gap:'20px'}}>
                            <Image src={item.src} alt={String(i)} width={300}/>
                            <Box sx={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', width:'200px'}}>
                                <PlayArrowIcon />
                                <Typography>{item.description}</Typography>
                            </Box>
                        </Box>
                        

                        {i !== planmap.length - 1 && (
                            <Box sx={{ position: 'relative', width: '24px', height: '60px' , mt:'20px', mb:'20px'}}>
                                <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: 0, left: 0, fontSize: '24px'}} />
                                <MoreVertIcon sx={{color: '#ccc', position: 'absolute', top: '20px', left: 0, fontSize: '24px'}} />
                                <ArrowDropDownIcon sx={{ color: '#ccc', position: 'absolute', top: '35px', left: 0, fontSize: '24px'}} />
                            </Box>
                            )}
                    </Box>


                ))}
            </Box>

        </>
    )
}

export default FirstSection