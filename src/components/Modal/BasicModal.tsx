'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Image from 'next/image';
import { Button, Paper } from '@mui/material';
import { useRouter } from 'next/navigation';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  // bgcolor: 'background.paper',
  p: 4,
  display:'flex',
  flexDirection :'column',
  justifyContent : 'center',
  alignItems : 'center'
};

export default function BasicModal({...props}) {
  const router = useRouter()
  const handleClose = () => props.setOpen(false);
  const detailPage = () => {
    const region = props.regionId
    if(region){
      var query = new URLSearchParams({ region }).toString();
      router.push(`/RegionDetail?${query}`)
    }
  }

  return (
    <div>
      <Modal open={props.open} onClose={handleClose} >
        <Box sx={{...style, border:'none',backgroundColor: 'white'}}>
            <img src={props.src} alt={props.place} width={250} height={200} style={{ objectFit: 'cover', borderRadius: '10px' }} />
            <Typography id="modal-modal-title" variant="h6" component="h2">{props.place}</Typography>
            
            <Paper>
                <Typography id="modal-modal-description" sx={{ mt: 2 }}>{props.description}</Typography>
            </Paper>

            <Box sx={{display:'flex', flexDirection:'row', justifyContent:'space-around', mt:'20px', gap:'40px'}}>
                <Button href='/Planner'  sx={{width: '120px',backgroundColor:'black', color:'white', height:'37px', borderRadius : '30px'}}>플래너 짜기</Button>
                <Button onClick={detailPage} sx={{width: '120px',backgroundColor:'black', color:'white', height:'37px', borderRadius : '30px'}}>자세히 보기</Button>
            </Box>
        </Box>
      </Modal>
    </div>
  );
}
