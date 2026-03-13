// SecondModal.tsx
'use client';

import axios from 'axios';
import { Box, Typography, Button} from "@mui/material"
import { useEffect, useState} from "react"
import SourceDepart from './TerminalSetting';
import CalendarWithDataStorage from './CalendarModal';
// [변경] useRouter는 ThirdModal로 직접 이동하는 대신, 부모에게 알리기 위해 더 이상 필요 없습니다.
// import { useRouter } from 'next/navigation'; 

interface SecondModalProps {
    onClose: () => void; // SecondModal을 완전히 닫을 때 (예: 다음 페이지로 이동)
    onBack: () => void;  // FirstModal로 돌아갈 때
    // [추가] onNext prop 추가: ThirdModal을 열기 위한 함수
    onNext: (
        departureId: string,
        arrivalId: string,
        depPlandTime: string,
        departureName: string,
        arrivalName: string,
        departureType: string
    ) => void;
    departureId: string | null;
    arrivalId: string | null;
    departureName: string | null;
    arrivalName: string | null;
    departureType: string | null;
    arrivalType: string | null;
}

const SecondModal = ({ 
    onClose, 
    onBack,
    onNext, // [추가] onNext prop 받기
    departureId,
    arrivalId,
    departureName,
    arrivalName,
    departureType,
    arrivalType,
}: SecondModalProps) => {
    const [depPlandTime, setDepPlandTime] = useState<string | null>(null);
    const [selectedDateFromCalendar, setSelectedDateFromCalendar] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    // [변경] useRouter는 더 이상 SecondModal에서 직접 사용하지 않습니다.
    // const router = useRouter(); 

    const handleGoBack = () => {
        onBack(); // '이전' 버튼 클릭 시 onBack 함수 호출
    };

    // [변경] '다음' 버튼 클릭 시, onNext 함수 호출
    const handleNavigateNextPage = () => {
        if (!depPlandTime) {
            alert("출발 날짜를 선택해주세요.");
            return;
        }
        if (!departureId || !arrivalId || !departureName || !arrivalName || !departureType) {
            alert("필수 정보가 누락되었습니다.");
            return;
        }

        onNext( 
            departureId,
            arrivalId,
            depPlandTime,
            departureName,
            arrivalName,
            departureType 
        );
    };

    const handleDateSelect = (date: Date) => {
        setSelectedDateFromCalendar(date);
        const yyyyMMdd = date.toISOString().slice(0, 10).replace(/-/g, '');
        setDepPlandTime(yyyyMMdd); 
    };

    useEffect(() => {
        console.log('SecondModal (Props) 확인:'); 
        console.log('departureName:', departureName);
        console.log('arrivalName:', arrivalName);
        console.log('departureId:', departureId);
        console.log('arrivalId:', arrivalId);
        console.log('departureType:', departureType);
        console.log('arrivalType:', arrivalType);
    }, [departureId, arrivalId, departureName, arrivalName, departureType, arrivalType]);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '30rem', height: '100%', background: 'white' }}>
            <Box sx={{display: 'flex', alignItems: 'center', padding:'0.5rem', justifyContent: 'space-between'}}>
                <Button onClick={handleGoBack} sx={{ color: 'black' }}>이전</Button> 
                <Typography sx={{fontWeight:'bold'}}>일정 선택</Typography>
                <Button 
                    onClick={handleNavigateNextPage} 
                    sx={{ color: 'black' }}
                    disabled={!depPlandTime}>
                    다음
                </Button>
            </Box>

            <SourceDepart 
                departureText={departureName || '출발지 선택'} 
                arrivalText={arrivalName || '도착지 선택'}
                onDepartureClick={() => {}}
                onArrivalClick={() => {}}
                onSwapClick={() => {}}
                clickable={false}
            />
            
            <Box sx={{display:'flex', justifyContent:'center', marginTop:'1.5rem'}}>
                <Typography sx={{fontWeight:'bold', fontSize:'1rem'}}>출발일 선택</Typography>
            </Box>

            <Box sx={{marginTop:'3rem'}}>
                <CalendarWithDataStorage onDateSelect={handleDateSelect} />
            </Box>
        </Box>
    );
};

export default SecondModal;