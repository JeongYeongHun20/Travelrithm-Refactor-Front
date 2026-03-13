'use client';
import TopNavbar from "@/components/Buttons/ButtonAppbar"
import { Box } from "@mui/material"
import ThirdPage from "@/components/Bus/ThirdPage";
import { Suspense } from "react";

const BusReserveThird = () => {

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100vh' }}>
            <TopNavbar />
            <Box sx={{marginTop:'8.9rem', display:'flex', justifyContent:'center', background: '#F8F8F8', height: 'calc(100vh - 8.9rem)'}}>
                <Suspense>
                    <ThirdPage/>
                </Suspense>
            </Box>
        </Box>
    )
}

export default BusReserveThird;