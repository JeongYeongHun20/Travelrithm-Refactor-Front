'use client';
import TopNavbar from "@/components/Buttons/ButtonAppbar"
import FreeCom from "@/components/Community/FreeCom";
import PlanCommunity from "@/components/Community/PlanCommunity";
import { Box, Button, FormControl, MenuItem, Select, SelectChangeEvent, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react"



const Community = () => {
    const [view, setView] = useState(true)
    


    return (
        <>
            <TopNavbar />
            {
                view 
                ?
                <PlanCommunity setView={setView} />
                :
                <FreeCom setView={setView} />
            }
            
        </>
    )
}

export default Community;