'use client';
import {Box, Button, Typography, TextField} from "@mui/material"
import React, { Suspense, useEffect, useState } from 'react';
import PlanDetailContent from "@/components/PlanDetail/PlanDetailContent";
import MakePlanDetailContent from "../../components/PlanDetail/MakePlanDetailContent"
const UserMakePlan = () => {

    return (
        <Box sx={{ display: 'flex', backgroundColor: '#DFEFF3', flexDirection: 'column', width: '100%', height: '100%' }}>
            <Box sx={{ alignItems: 'center', marginTop:'9.3rem', display: 'flex', flexDirection:'column', width: '100%',minHeight: '100vh'}}>

                <Box sx={{ display: 'flex', alignItems:'center', flexDirection: 'column', width:'58%', minHeight:'100vh', background:'white', borderRadius:'30px 30px 0 0', boxShadow: '5px 5px 5px rgba(0, 0, 0, 0.2)'}}>
                    <Suspense>
                        <MakePlanDetailContent/>
                    </Suspense>

                </Box>                              
            </Box>       
        </Box>
    )
}

export default UserMakePlan;