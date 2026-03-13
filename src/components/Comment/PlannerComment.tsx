'use client';
import {Box, Typography} from "@mui/material"
import AccountCircleIcon from '@mui/icons-material/AccountCircle';



const PlannerComment = () => {

    return (
    <Box sx={{display:'flex', flexDirection:'row', marginLeft:'2.5rem', marginTop:'1rem', marginBottom:'2rem'}}>
        
        <Box sx={{display:'flex', flexDirection:'row', marginTop:'1rem'}}>
            <Typography sx={{paddingRight:'0.5rem', paddingTop:'0.3rem', fontSize:'0.7rem'}}>플래너 답글</Typography>
            <AccountCircleIcon/>
            <Typography sx={{ paddingLeft:'0.2rem', paddingRight:'0.8rem', fontWeight:'bold'}}>planner4321</Typography>
        </Box>

        <Box sx={{display:'flex', borderRadius:'30px', width:'33rem', background:'rgb(163, 184, 247)', alignContent:'center', justifyContent:'center'}}>
            <Typography sx={{textAlign:'center', fontSize:'0.9rem', padding:'0.8rem 2rem'}}>    
            감사합니다! 마음에 드셨다니 저도 기쁘네요. 즐거운 부산 여행 되시길 바랍니다! 
            혹시 여행하면서 궁금한 점 있으시면 언제든지 물어봐 주세요.
            </Typography>
        </Box>

        
    </Box>

    )
}

export default PlannerComment;