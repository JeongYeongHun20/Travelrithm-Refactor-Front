'use client'
import { Box, Typography } from "@mui/material"
import Image, { StaticImageData } from "next/image"
import { useState } from "react"
import BasicModal from "../Modal/BasicModal"
import { cardtype } from "../Carousel/MainCarousel"
import i1 from '../../../public/1.webp'

export type basicCard = {
    src: StaticImageData
    place: string
    description: string
}


const BasicCard = (props : cardtype) => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);

    return (
        <>
            <Box onClick={handleOpen} sx={{cursor:'pointer', width: '260px', height: '340px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',  borderRadius: 2, padding: 1, marginX: 'auto', }}>
                <img src={props.thumbnailImageUrl} alt={props.name} width={250} height={200} style={{ objectFit: 'cover', borderRadius: '10px' }} />
                <Typography sx={{ fontWeight: 600, fontSize: '20px', mt: 2 }}>{props.name}</Typography>
                <Typography sx={{ width : '260px', fontWeight: 400, fontSize: '15px', whiteSpace: 'nowrap', overflow : 'hidden', textOverflow: 'ellipsis' }}>{props.context}</Typography>
            </Box>

            <BasicModal open={open} setOpen={setOpen} place={props.name} description={props.context} src={props.thumbnailImageUrl} regionId={props.regionId}/>
        </>
       
    )
}

export default BasicCard