'use client';
import { Box, Typography } from "@mui/material";

interface TerminalListProps {
    terminalName: string;

    terminalType: string;
    terminalId: string; 
    onTerminalClick: (terminalName: string, terminalId: string) => void; 
}

const TerminalList: React.FC<TerminalListProps> = ({ terminalName, terminalType, terminalId, onTerminalClick }) => {
    const getBusTypeLabel = (type: string) => {
        if (type === 'express') {
            return '고속';
        } else if (type === 'intercity') {
            return '시외';
        }
        return '';
    };

    const getBusTypeColor = (type: string) => {
        if (type === 'express') {
            return 'red';
        } else if (type === 'intercity') {
            return 'green';
        }
        return 'gray';
    };

    const busTypeLabel = getBusTypeLabel(terminalType);
    const busTypeColor = getBusTypeColor(terminalType);

 const handleItemClick = () => {
        onTerminalClick(terminalName, terminalId); 
    };

    return (
        <Box sx={{ padding:'0.5rem 0', margin:'0.3rem', display: 'flex', flexDirection: 'column', alignItems:'center',
                width: '7.3rem', height:'4.5rem', border: '1px solid rgb(124, 165, 211)', cursor: 'pointer', borderRadius:'15px'}} onClick={handleItemClick}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                {busTypeLabel && (
                    <Box sx={{ display: 'flex', width: '2rem', height: '1rem', background: busTypeColor, justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: '0.7rem', textAlign: 'center', color: 'white' }}>{busTypeLabel}</Typography>
                    </Box>
                )}
            </Box>
            <Box sx={{ paddingTop:'0.4rem', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex' }}>
                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{terminalName}</Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default TerminalList;