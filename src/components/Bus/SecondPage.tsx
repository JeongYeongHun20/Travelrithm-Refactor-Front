'use client';
import axios from 'axios';
import { Box, Typography, Button} from "@mui/material"
import { useEffect, useState} from "react"
import { useRouter } from 'next/navigation';
import SourceDepart from './SourceDepart';
import CalendarWithDataStorage from './Calendar';
import { useSearchParams } from 'next/navigation';

const SecondPage = () => {
    const searchParams = useSearchParams();
    const departureId = searchParams.get('departureId');
    const arrivalId = searchParams.get('arrivalId');
    const departureName = searchParams.get('departureName');
    const arrivalName = searchParams.get('arrivalName');
    const initialDepartureType = searchParams.get('departureType') || ''; 
    const initialArrivalType = searchParams.get('arrivalType') || '';

    const [departureType, setDepartureType] = useState(initialDepartureType); 
    const [arrivalType, setArrivalType] = useState(initialArrivalType);

    const router = useRouter();

    const handleGoBack = () => {
        router.back();
    };

    const handleNavigateNextPage = () => {
        if (!depPlandTime) {
            alert("출발 날짜를 선택해주세요.");
            return;
        }

    const query = new URLSearchParams({
        departureId: departureId || '',
        arrivalId: arrivalId || '',
        departureName: departureName || '',
        arrivalName: arrivalName || '',
        depPlandTime: depPlandTime || '',
        departureType: departureType, 
        arrivalType: arrivalType,
        });
        router.push(`/BusReserveThird?${query.toString()}`);
    };

    const [selectedDateFromCalendar, setSelectedDateFromCalendar] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const [depPlandTime, setDepPlandTime] = useState<string | null>(null);

    const handleDateSelect = (date: Date) => {
        setSelectedDateFromCalendar(date);
        const yyyyMMdd = date.toISOString().slice(0, 10).replace(/-/g, '');
        setDepPlandTime(yyyyMMdd); 
    };

    

    const handleTimeButtonClick = (time: string) => {
        setSelectedTime(time);
        console.log('선택된 시간:', time);
        // 선택된 시간 처리 로직 추가
    };

    const generateTimeButtons = () => {
        const now = new Date();
        const currentHour = now.getHours();

        const buttons = [];

        for (let hour = 0; hour < 24; hour++) {
            const time = String(hour).padStart(2, '0') + '시';
            let isActive = true;

            if (selectedDateFromCalendar) {
                const selectedDateString = selectedDateFromCalendar.toDateString();
                const todayString = now.toDateString();

                // 선택된 날짜가 오늘이고, 시간이 현재 시간 이전인 경우 비활성화
                if (selectedDateString === todayString && hour < currentHour) {
                    isActive = false;
                }
                // 선택된 날짜가 과거인 경우 모든 시간 비활성화
                else if (selectedDateFromCalendar < new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)) {
                    isActive = false;
                }
            }

            const isSelected = selectedTime === time;

            buttons.push(
                <Button
                    key={hour}
                    variant="outlined"
                    size="small"
                    disabled={!isActive}
                    sx={{
                        marginRight: '0.3rem',
                        fontSize: '0.7rem',
                        backgroundColor: !isActive ? '#f0f0f0' : isSelected ? '#bae1ff' : 'transparent',
                        color: !isActive ? 'gray' : 'black',
                        width: '3rem',
                        minWidth: 'auto'}} onClick={() => handleTimeButtonClick(time)}> {time}
                </Button>
            );
        }

        const rows = [];
        for (let i = 0; i < buttons.length; i += 8) {
            rows.push(
                <Box key={i} sx={{ display: 'flex', justifyContent: 'flex-start', margin: '0.3rem 0' }}>
                    {buttons.slice(i, i + 8)}
                </Box>
            );
        }
        return rows;
    };

    useEffect(() => {
        console.log('SecondPage 파라미터 확인:');
        console.log('departureName:', departureName);
        console.log('arrivalName:', arrivalName);
        console.log('departureId:', departureId);
        console.log('arrivalId:', arrivalId);
        console.log('departureType:', departureType);
        console.log('arrivalType:', arrivalType);
    }, [departureId, arrivalId, departureName, arrivalName, departureType, arrivalType]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '30rem', height:'100%', background: 'white' }}>
            <Box sx={{display: 'flex', alignItems: 'center', padding:'0.5rem', justifyContent: 'space-between'}}>
                <Button onClick={handleGoBack} sx={{ color: 'black' }}>이전</Button>
                <Typography sx={{fontWeight:'bold'}}>일정 선택</Typography>
                <Button onClick={handleNavigateNextPage} sx={{ color: 'black' }}>다음</Button>
            </Box>

            <SourceDepart departureText={departureName || '출발지 선택'} arrivalText={arrivalName || '도착지 선택'}
                onDepartureClick={() => {}}
                onArrivalClick={() => {}}
                onSwapClick={() => {}}
                clickable={false}/>
                

            <Box sx={{display:'flex', justifyContent:'center', marginTop:'1.5rem'}}>
                <Typography sx={{fontWeight:'bold', fontSize:'1rem'}}>출발일 선택</Typography>
            </Box>

            <Box sx={{marginTop:'2rem'}}>
                <CalendarWithDataStorage onDateSelect={handleDateSelect} />
            </Box>

            {/* <Box sx={{marginLeft:'1.5rem', marginTop:'1rem'}}>
                {generateTimeButtons()}
            </Box> */}
        </Box>
    );
};

export default SecondPage;