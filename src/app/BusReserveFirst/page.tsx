'use client';
import TopNavbar from "@/components/Buttons/ButtonAppbar"
import { Box } from "@mui/material"
import { useEffect, useState } from "react"
import FirstPage from "@/components/Bus/FirstPage";

const BusReserve = () => {

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100vh' }}>
            <TopNavbar />
            <Box sx={{marginTop:'8.9rem', display:'flex', justifyContent:'center', background: '#F8F8F8', height: 'calc(100vh - 8.9rem)'}}>
                <FirstPage/>
            </Box>
        </Box>
    )
}

export default BusReserve;