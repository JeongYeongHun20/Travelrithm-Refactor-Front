'use client';
import { Box, Typography, Button } from "@mui/material"
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { useState, useEffect } from 'react'; 

interface TerminalSettingProps {
    departureText: string;
    arrivalText: string;
    onDepartureClick: () => void;
    onArrivalClick: () => void;
    onSwapClick: () => void;
    clickable?: boolean;
    
}

const TerminalSetting: React.FC<TerminalSettingProps> = ({ departureText, arrivalText, onDepartureClick, onArrivalClick, onSwapClick, clickable = true }) => {
    const [isDepartureClicked, setIsDepartureClicked] = useState(false);
    const [isArrivalClicked, setIsArrivalClicked] = useState(false);

    useEffect(() => {
        if (clickable) {
            setIsDepartureClicked(true);
            setIsArrivalClicked(false);
            onDepartureClick();
        }
    }, [clickable, onDepartureClick]);

    const handleDepartureButtonClick = () => {
        if (!clickable) return;
        setIsDepartureClicked(true);
        setIsArrivalClicked(false);
        onDepartureClick();
    };

    const handleArrivalButtonClick = () => {
        if (!clickable) return;
        setIsDepartureClicked(false);
        setIsArrivalClicked(true);
        onArrivalClick();
    };

    return (
        <Box sx={{position:'relative', display: 'flex', flexDirection: 'row', width: '100%', height: '3rem', background: '#DFEFF3', justifyContent:'space-between', alignItems: 'center' }}>
            <Box sx={{display: 'flex',  justifyContent:'center', marginLeft:'4rem'}}>
                <Button onClick={handleDepartureButtonClick} disabled={!clickable} sx={{ display: 'flex', justifyContent: 'center',
                    alignItems: 'center', height: '2rem', background: 'white', border: clickable && isDepartureClicked ? '1px solid blue' : 'none',
                    borderRadius: '4px', width: '100%', cursor: !clickable ? 'default' : 'pointer', pointerEvents: !clickable ? 'none' : 'auto' }}>
                    <Typography sx={{ fontSize: '1rem', textAlign: 'center', color:'black' }}>{departureText}</Typography>
                </Button>
            </Box>

            <Box sx={{display: 'flex', justifyContent:'center', position:'absolute', left:'14.3rem'}}>
                <SwapHorizIcon sx={{ cursor: 'pointer' }} onClick={onSwapClick} />
            </Box>
            
            <Box sx={{display: 'flex', justifyContent:'center', marginRight:'4rem'}}>
                <Button onClick={handleArrivalButtonClick} disabled={!clickable} sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center',
                    height: '2rem', background: 'white', border: clickable && isArrivalClicked ? '1px solid blue' : 'none', borderRadius: '4px', width: '100%',
                    cursor: !clickable ? 'default' : 'pointer', pointerEvents: !clickable ? 'none' : 'auto' }}>
                    <Typography sx={{ fontSize: '1rem', textAlign: 'center', color:'black' }}>{arrivalText}</Typography>
                </Button>
            </Box>
        </Box>
    );
};

export default TerminalSetting;