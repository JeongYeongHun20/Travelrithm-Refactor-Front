// BusTime.tsx

import { Box, Typography } from "@mui/material";

interface BusTimeProps {
    data: {
        arrPlaceNm: string;
        arrPlandTime: string;
        charge: string;
        depPlaceNm: string;
        depPlandTime: string;
        gradeNm: string;
        routeId: string;
        busType: 'express' | 'intercity';
    };
}

function parseDateTime(yyyymmddhhmm: string): Date {
    const year = parseInt(yyyymmddhhmm.slice(0, 4));
    const month = parseInt(yyyymmddhhmm.slice(4, 6)) - 1;
    const day = parseInt(yyyymmddhhmm.slice(6, 8));
    const hour = parseInt(yyyymmddhhmm.slice(8, 10));
    const minute = parseInt(yyyymmddhhmm.slice(10, 12));
    return new Date(year, month, day, hour, minute);
}

const BusTime: React.FC<BusTimeProps> = ({ data }) => {
    const { depPlandTime, arrPlandTime, gradeNm, charge, busType } = data;
    

    const getGradeTextColor = (grade: string) => {
        switch (grade) {
            case '심야프리미엄':
                return 'orange';
            case '심야우등':
                return 'purple';
            case '프리미엄':
                return 'red';
            case '우등':
                return 'rgb(33, 76, 141)';
            case '일반': 
                return 'black';
            default:
                return 'black';
        }
    };

    console.log("등급명:", gradeNm);
    console.log("버스타입:", busType);
    const gradeTextColor = getGradeTextColor(gradeNm);

    const getBusTypeLabel = (type: string) => type === 'express' ? '고속' : '시외';
    const getBusTypeColor = (type: string) => type === 'express' ? 'red' : 'green';

    const label = getBusTypeLabel(busType);
    const color = getBusTypeColor(busType);

    const depDate = parseDateTime(depPlandTime);
    const arrDate = parseDateTime(arrPlandTime);

    const depTime = `${depDate.getHours().toString().padStart(2, '0')}:${depDate.getMinutes().toString().padStart(2, '0')}`;
    const arrTime = `${arrDate.getHours().toString().padStart(2, '0')}:${arrDate.getMinutes().toString().padStart(2, '0')}`;

    const diffMinutes = Math.round((arrDate.getTime() - depDate.getTime()) / (1000 * 60));
    const duration = `${Math.floor(diffMinutes / 60)}시간 ${diffMinutes % 60}분 소요`;

    return (
        <Box sx={{ paddingTop: '0.3rem', justifyContent: 'space-between', paddingBottom: '0.3rem', display: 'flex', flexDirection: 'row', width: '22rem', borderBottom: '1px solid rgb(161, 161, 161)' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Typography sx={{ fontWeight: 'bold', fontSize: '1.2rem', textAlign: 'center' }}>{depTime}</Typography>
                <Box sx={{ display: 'flex', width: '2.5rem', height: '1rem', background: color, justifyContent: 'center', borderRadius: '4px' }}>
                    <Typography sx={{ fontSize: '0.7rem', textAlign: 'center', color: 'white' }}>{label}</Typography>
                </Box>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', width: '12rem', paddingLeft: '2.2rem' }}>
                <Typography sx={{ fontSize: '0.8rem', paddingTop: '0.3rem', color: 'gray' }}>{arrTime} 도착 예정</Typography>
                <Typography sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{duration}</Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', marginTop: '0.2rem', width: '10rem' }}>
                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <Typography sx={{ fontSize: '0.8rem', color: gradeTextColor }}>{gradeNm}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Typography sx={{ fontSize: '1.3rem', fontWeight: 'bold', marginTop: '0.1rem' }}>{parseInt(charge).toLocaleString()}원</Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default BusTime;