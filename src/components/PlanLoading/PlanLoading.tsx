import TopNavbar from "@/components/Buttons/ButtonAppbar"
import { Box, Typography } from "@mui/material"
import { keyframes } from '@emotion/react';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

const spin = keyframes
`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const PlanLoading = () => {
    return (
        <>
            <TopNavbar/>

            <Box sx={{ minHeight: 'calc(100vh - 8.9rem)', display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}}>
                <Typography sx={{fontWeight: 600, fontSize:'20px', marginTop:'4rem'}}>이제 Traveler님을 위한</Typography>
                <Typography sx={{fontWeight: 600, fontSize:'20px', marginTop:'1rem'}}>완벽한 여행 코스가 완성이 된 것 같아요!</Typography>
                <Typography sx={{fontWeight: 600, fontSize:'20px', marginTop:'1rem'}}>잠시만 기다려주세요!</Typography>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                    <HourglassEmptyIcon
                        sx={{
                            marginTop:'2rem',
                            fontSize: '3rem',
                            color: 'black',
                            animation: `${spin} 2s linear infinite`,
                        }}
                    />
                </Box>
            </Box>
        </>
    )
}

export default PlanLoading