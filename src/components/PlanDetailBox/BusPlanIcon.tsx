'use client';
import {Box, Typography} from "@mui/material"
import CircleIcon from '@mui/icons-material/Circle';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Busicon from '@mui/icons-material/DirectionsBusFilledOutlined';


const BusPlanIcon = () => {

    return (
    <Box sx={{display:'flex', flexDirection:'row', marginLeft:'5rem'}}>
        <Box sx={{display:'flex', flexDirection:'column'}}>
            {Array.from({ length: 14 }).map((_, index) => (
                <CircleIcon key={index} sx={{ color: 'black', width: '0.2rem', height: '0.2rem', marginBottom: index === 13 ? '0' : '0.2rem', marginLeft: '1.5rem', marginTop: index === 0 ? '5rem' : '0.2rem'}}/>))}                        
            <ArrowDropDownIcon sx={{marginLeft: '0.9rem'}}/>
        </Box>
        <Busicon sx={{marginTop:'8.5rem'}}/>
        <Typography sx={{fontSize:'0.9rem', marginTop:'8.6rem'}}>차량 15분</Typography>
    </Box>

    )
}

export default BusPlanIcon;