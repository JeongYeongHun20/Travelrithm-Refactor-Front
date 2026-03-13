import Basicguest from "@/icons/Guesticon/basic"
import { Box, Typography } from "@mui/material"
import Image, { StaticImageData } from "next/image"
import ListAltIcon from '@mui/icons-material/ListAlt'
import FavoriteIcon from '@mui/icons-material/Favorite'

export type tripCard = {
    src: string
    place: string
    description: string
    userId: string
    commentCount: number
    favoriteCount: number
}

const TripCard = (props: tripCard) => {
    return (
        <Box sx={{ width: '300px', height: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: 1, marginX: 'auto' }}>
            <Typography sx={{ fontWeight: 600, fontSize: '20px', mt: 2 }}>{props.place} 1등</Typography>
            
            <Box sx={{  border: '1px solid #DBDBDB', width: '260px', height: '100%', display: 'flex', flexDirection: 'column', mt: '6px', alignItems: 'center', borderRadius: '30px' }}>
                <img src={props.src} alt={props.place} width={250} height={200} style={{ objectFit: 'cover', borderRadius: '10px', marginTop: '8px' }}  />

                <Box sx={{ display: 'flex', justifyContent: 'start', mt: '8px', width: '100%', gap: '8px', pl: 2 }}>
                    <Basicguest />
                    <Typography sx={{ fontWeight: 400, fontSize: '15px' }}>{props.userId}</Typography>
                </Box>

                <Typography sx={{ fontWeight: 400, fontSize: '15px', mt: '8px', pl:2 , pr:2}}>{props.description}</Typography>

                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', width: '100%', gap: '5px', mt: 'auto', padding: '8px'}}>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '8px', alignItems: 'center' }}>
                        <ListAltIcon />
                        <Typography sx={{ fontWeight: 400, fontSize: '15px' }}>댓글 {props.commentCount}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '8px', alignItems: 'center' }}>
                        <FavoriteIcon sx={{ color: '#C00F0C' }} />
                        <Typography sx={{ fontWeight: 400, fontSize: '15px' }}>찜 {props.favoriteCount}</Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default TripCard
