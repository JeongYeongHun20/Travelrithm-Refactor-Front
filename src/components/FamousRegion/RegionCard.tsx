"use client"
import { Box, Typography, Link} from '@mui/material';
import Image from "next/image"
import React from 'react';
import { StaticImageData } from 'next/image';

interface RegionCardProps {
  regionName: string;
  description: string;
  imageUrl: string; 
  linkUrl?: string;
}

const RegionCard: React.FC<RegionCardProps> = ({ regionName, description, imageUrl, linkUrl = "/" }) => {
    return (
    <>
        <Box sx={{ textDecoration: 'none', color: 'inherit', marginBottom:'3rem', display:'flex', alignItems: 'center', flexDirection: 'column', width : '19rem', background : '#E0E0E0', cursor:'pointer'}}>
            <img src={imageUrl} alt={regionName} style={{marginTop:'1rem', objectFit: "cover"}} width={300} height={200}/>
            <Box sx={{width:'7rem', display : 'flex', flexDirection: 'column', alignItems: 'center', textAlign:'center'}}>
                <Typography sx={{ fontWeight: 'bold', fontSize: '0.9rem', padding:'0.7rem' }}>{regionName}</Typography>
                <Box sx={{width : '300px'}}>
                    <Typography sx={{ fontSize: '0.8rem', paddingBottom:'0.5rem', whiteSpace : 'nowrap', overflow:'hidden',textOverflow:'ellipsis'}}>{description}</Typography>
                </Box>
            </Box>
        </Box>
    </>
    );
};

export default React.memo(RegionCard);