'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Image from 'next/image';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import i1 from "../../../public/1.webp"
import { Button, Radio } from '@mui/material';
import api from '@/axios/api';
import PlanCotent, { Place } from '../Planbox/PlanContent';
import { formatKoreanDate } from '@/function/transformEvents';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
//   width: "80%",/
  height: '50%',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  display:'flex',
  flexDirection :'column',
  justifyContent : 'center',
  alignItems : 'center',
  borderRadius: '20px'
};

type palnDataType = {
    nickname: string,
    places : Place[],
    planId : string,
    postContent : string,
    title : string,
    regionName : string,
    ranking: number,
    commentCount : number,
    scrapCount : number,
    regionThumbnailUrl : string,
    isTravelPlan : boolean
    companionCount: number,
    startDate : string,
    endDate: string,
  }

export default function WirteModal({...props}) {
    const [plans, setPlans] = React.useState<palnDataType[]>([])
    
    React.useEffect(() => {
        getMyPlan()
    }, [])

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        props.setSelectedPlan(event.target.value)
    }

    const handleClose = () => {
        props.setOpen(false)
        if(props.selectedPlan === ""){
            props.setComValue(0)
        }
    }   

    const getMyPlan = async() => {
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/plan/myPlans`)
        console.log('plan',res.data)
        setPlans(res.data)
    }

    const cancle = () => {
        props.setOpen(false)
        props.setComValue(0)
        props.setSelectedPlan('')
    }

    const ok = () => {
        props.setOpen(false)
    }

    return (
        <div>
            <Modal open={props.open} onClose={handleClose} >
                <Box sx={style}>
                    <Box sx={{width: 'calc(100vw /2)', display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
                        <Box sx={{ display: 'flex', justifyContent: 'start'}}>
                            <Typography>다녀온 플랜</Typography>
                        </Box>

                        <Box sx={{mt: '20px', width:'100%'}}>
                            <Box sx={{borderTop:'1px solid black',borderBottom: '0.5px solid black', backgroundColor: '#F2F2F2', display : 'flex', flexDirection :'row'}}>
                                <Typography sx={{width: '10%', textAlign : 'center'}}>지역</Typography>
                                <Typography sx={{width: '60%', textAlign : 'center'}}>경로</Typography>
                                <Typography sx={{width: '10%', textAlign : 'center'}}>인원 수</Typography>
                                <Typography sx={{width: '15%', textAlign : 'center'}}>여행 날짜</Typography>
                            </Box>

                            {plans.slice(0, 2).map((item , i) => (
                                <Box key={i} sx={{display: 'flex', flexDirection: 'row'}}>
                                    <Box style={{position: 'relative', width: '10%', height: '100px'}}>
                                        <img alt="img1" src={item.regionThumbnailUrl} style={{objectFit: 'cover', width:'100%', height:'100%'}}/>
                                    </Box>

                                    <Box sx={{width: '60%', display : 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}}>
                                        <PlanCotent places={item.places}/>
                                    </Box>

                                    <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '10%'}}>
                                        <Typography sx={{}}>{item.companionCount}</Typography>
                                    </Box>

                                    <Box sx={{display:'flex', justifyContent: 'center', alignItems: 'center', width: '15%', flexDirection:'column'}}>
                                        <Typography>{formatKoreanDate(item.startDate)}</Typography>
                                        <Typography>~</Typography>
                                        <Typography>{formatKoreanDate(item.endDate)}</Typography>
                                    </Box>

                                    <Box sx={{ width: '5%', display: 'flex', justifyContent: 'center'}}>
                                        <Radio checked={props.selectedPlan == item.planId} onChange={handleRadioChange} value={item.planId} name="plan-selection" />
                                    </Box>
                                </Box>
                            ))}

                        </Box>
                    </Box>
                    
                    <Box sx={{mt : '20px', display: 'flex', flexDirection: 'row' , gap: 2}} >
                        <Button onClick={ok}>완료</Button>
                        <Button onClick={cancle}>취소</Button>
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}
