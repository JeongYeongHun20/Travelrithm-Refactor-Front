'use client';
import { endDateAtom, startDateAtom } from "@/store/atoms/dateAtom";
import { Box, Typography } from "@mui/material"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs, { Dayjs } from "dayjs";
import { useAtom } from "jotai";


const SecondSection = () => {
    const [startValue, setStartValue] = useAtom<Dayjs>(startDateAtom)
    const [endValue, setEndValue] = useAtom<Dayjs>(endDateAtom)


    return (
        <>
            <Box sx={{ display:'flex',justifyContent:'center', alignItems:'center', flexDirection:'column'}}>
                <Box sx={{mb:'20px'}}>
                    <Typography>원하는 일정을 입력해주세요!</Typography>
                </Box>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DemoContainer components={['DatePicker', 'DatePicker']}>
                        <DatePicker label="시작 날짜" value={startValue} onChange={(newValue) => setStartValue(dayjs(newValue))}/>
                        <DatePicker label="종료 날짜" value={endValue} onChange={(newValue) => setEndValue(dayjs(newValue))} />
                    </DemoContainer>
                </LocalizationProvider>
            </Box>
        </>
    )
}

export default SecondSection