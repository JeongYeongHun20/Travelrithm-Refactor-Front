'use client'
import Cookies from 'js-cookie'
import { Box, Button, TextField, Typography } from "@mui/material"
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { useEffect, useState } from "react";
import MapModal from "@/components/Modal/MapModal";
import { PlaceRight } from "../PlanResultRigthSection";
import { StaticImageData } from "next/image";
import { useAtom } from "jotai";
import { getEndDateAtom, getStartDateAtom } from "@/store/selectors/dateSelector";
import { getCategoryAtom, getCountAtom, getFatigueAtom, getLocationAtom, getMovementAtom, getPurposeAtom, getTasteAtom } from "@/store/selectors/questionSelector";
import { useRouter } from 'next/navigation';
import { dayLengthAtom } from '@/store/atoms/questionAtom';

interface Content {
  keyword: string;
  location: {
    x: number;
    y: number;
  };
  img: StaticImageData;
  description: string;
  category: string;
}

interface Day {
  day: number;
  content: Content[];
}


const FourthSubSection = ({...props}) => {
  const router = useRouter()
  const [open, setOpen] = useState(false);
  const [idxNum , setIdxNum] = useState<number>()
  const [iNum , setINum] = useState<number>()
  const [startDate] = useAtom(getStartDateAtom);
  const [endDate] = useAtom(getEndDateAtom);
  const [count] = useAtom(getCountAtom)
  const [location] = useAtom(getLocationAtom)
  const [category] = useAtom(getCategoryAtom)
  const [taste] = useAtom(getTasteAtom)
  const [purpose] = useAtom(getPurposeAtom)
  const [movement] = useAtom(getMovementAtom)
  const [dayLength, setDayLength] = useAtom(dayLengthAtom)
  const [fatigue] = useAtom(getFatigueAtom)
      
  const handleOpen = (idx: number, i: number) => {
    setIdxNum(idx)
    setINum(i)
    setOpen(true)
  };

  const initialMap: PlaceRight[] = Array.from({ length: props.diffDay + 1 }, (_, index) => ({
      day: index + 1,
      content: []
    }));

  const [dayMap, setDayMap] = useState(initialMap);

  useEffect(() => {
    console.log('dayMap',dayMap)
    console.log("dayLength", dayLength)
  },[dayMap])
  
  const addTextfield = (idx: number) => {
    setDayLength(dayLength+1)
    setDayMap(prev =>
      prev.map(day =>
        day.day === idx
          ? {
              ...day,
              content: [
                ...day.content,
                {
                  keyword: "",
                  locations :{ 
                    x: 0,
                    y: 0,
                  },
                  img: {} as "",
                  description: "",
                  category : ""
                }
              ]
            }
          : day
      )
    );
  };
      
  const removeLastTextfield = (idx: number) => {
    setDayLength(dayLength-1)
    setDayMap(prev =>
      prev.map(day =>
        day.day === idx
          ? {
              ...day,
              content: day.content.slice(0, -1) 
            }
          : day
      )
    );
  };

  const goResult = () =>{
    if ( dayLength < 2){
      alert('적어도 2개 이상의 장솔을 입력해주세요');
      return
    }
    const travelPreferences = {
      startDate,
      endDate,
      count,
      location,
      category,
      taste,
      purpose,
      movement,
      dayMap,
      fatigue
    }

    // JSON.stringify 해서 저장
    // Cookies.set('travel_info', JSON.stringify(travelPreferences), {
    //   path: '/',
    //   secure: false,
    //   sameSite: 'strict',
    //   expires: 1, // 1일 후 만료
    // })
    localStorage.setItem('travel_info', JSON.stringify(travelPreferences));

    router.push('/PlanResult')    
  }

    
    
  return (
      <Box sx={{mb: '20px', gap:'10px', display:'flex', flexDirection:'column'}}>
          {dayMap.map((item) => (
              <Box key={item.day} sx={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:'10px'}}>
                  <Box sx={{display:'flex', flexDirection:'row',gap:'10px'}}>
                      <Typography>{item.day}일차</Typography>
                      
                      <Box onClick={() => addTextfield(item.day)} sx={{cursor:'pointer'}}>
                          <AddCircleOutlineIcon/>
                      </Box>
                  </Box>

                  
                  <Box sx={{display:'flex', flexDirection:'column', gap:'10px'}}>
                  {item.content.map((value, i) => (
                      <Box key={i} sx={{display:'flex', flexDirection:'row', gap:'10px', justifyContent:'center', alignItems:'center'}}>
                          <TextField onClick={() => handleOpen(item.day, i)} value={value.keyword}  size="small" fullWidth />
                          <Box sx={{cursor:'pointer'}} onClick={() => removeLastTextfield(item.day)}>
                              <RemoveCircleOutlineIcon/>
                          </Box>
                          <MapModal open={open} setOpen={setOpen} setDayMap={setDayMap} idx={idxNum} i={iNum}/>
                      </Box>
                  ))}
                  </Box>

              </Box>

          ))}

        <Box>
          <Button onClick={goResult}>완료</Button>
        </Box>
      </Box>
  )
}

export default FourthSubSection