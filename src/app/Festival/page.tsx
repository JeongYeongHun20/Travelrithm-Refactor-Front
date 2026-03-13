'use client'
import { Box, MenuItem, Select, SelectChangeEvent } from "@mui/material"
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import api from "@/axios/api"
import { useEffect, useState } from "react"
import { FullCalendarEvent, transformEvents } from "@/function/transformEvents"
import 'tippy.js/dist/tippy.css'
import tippy from "tippy.js"

type regionNameType = {
    name : string,
}
const Festival = () => {
  const [festiData, setFestiData] = useState<FullCalendarEvent[]>([])
  const [filterData, setFilterData] = useState<FullCalendarEvent[]>([])
  const [selectedRegion, setSelectedRegion] = useState<string>('전체')

  useEffect(() => {
    searchFestival()
  }, [])

  useEffect(() => {
    if(selectedRegion == '전체') {
      setFilterData(festiData)
    }else{
      const filtered = festiData.filter(event =>
        event.address?.includes(selectedRegion)
      )
      setFilterData(filtered)
    }
  },[selectedRegion])

  const searchFestival = async() => {
    const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/festivals/calendar`)

    const festivalData = transformEvents(data.data)
    setFestiData(festivalData)
    setFilterData(festivalData)
  }

      
  const handleChange = (event: SelectChangeEvent) => {
      setSelectedRegion(event.target.value);
  };



  return (
    <>

          <Box sx={{pt:'220px', width:'80%', margin: "0 auto"}}>
            <Box sx={{ display: 'flex', justifyContent: 'end', alignItems: 'center', mb: 2 }}>
              <Select value={selectedRegion} onChange={handleChange} size="small" sx={{ mr: 2 }} defaultValue="전체">
                <MenuItem value="전체">전체</MenuItem>
                <MenuItem value="서울">서울</MenuItem>
                <MenuItem value="부산">부산</MenuItem>
                <MenuItem value="대구">대구</MenuItem>
                <MenuItem value="인천">인천</MenuItem>
                <MenuItem value="광주광역시">광주</MenuItem>
                <MenuItem value="대전">대전</MenuItem>
                <MenuItem value="울산">울산</MenuItem>
                <MenuItem value="세종">세종</MenuItem>
                <MenuItem value="제주">제주</MenuItem>
                <MenuItem value="경기도">경기도</MenuItem>
                <MenuItem value="강원특별자치도">강원도</MenuItem>
                <MenuItem value="충청북도">충청북도</MenuItem>
                <MenuItem value="충청남도">충청남도</MenuItem>
                <MenuItem value="경상북도">경상북도</MenuItem>
                <MenuItem value="경상남도">경상남도</MenuItem>
                <MenuItem value="전라북도">전라북도</MenuItem>
                <MenuItem value="전라남도">전라남도</MenuItem>
              </Select>
            </Box>
              <FullCalendar initialView="dayGridMonth" plugins={[dayGridPlugin]} events={filterData} dayMaxEventRows={4}  
              eventDidMount={(info) => {
                tippy(info.el, {
                  content: info.event.extendedProps.description,
                  placement: 'top',
                  theme: 'light-border',
                });
              }}/>
          </Box>
          
    </>
  )
}

export default Festival