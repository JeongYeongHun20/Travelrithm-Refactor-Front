'use client';
import axios from 'axios';
import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from 'next/navigation';
import SourceDepart from './SourceDepart';
import BusTime from './BusTime';

interface BusItem {
    arrPlaceNm: string;
    arrPlandTime: string;
    charge: string;
    depPlaceNm: string;
    depPlandTime: string;
    gradeNm: string;
    routeId: string;
    busType: 'express' | 'intercity';
}

const EXPRESS_BUS_API_ENDPOINT = 'https://apis.data.go.kr/1613000/ExpBusInfoService/getStrtpntAlocFndExpbusInfo';
const INTERCITY_BUS_API_ENDPOINT = 'https://apis.data.go.kr/1613000/SuburbsBusInfoService/getStrtpntAlocFndSuberbsBusInfo';
const API_KEY = process.env.NEXT_PUBLIC_BUS_API_KEY;

const ThirdPage = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const departureId = searchParams.get('departureId') || '';
    const arrivalId = searchParams.get('arrivalId') || '';
    const depPlandTime = searchParams.get('depPlandTime') || '';
    const departureName = searchParams.get('departureName') || '출발지 선택';
    const arrivalName = searchParams.get('arrivalName') || '도착지 선택';
    const departureType = searchParams.get('departureType') || '';

    const [busList, setBusList] = useState<BusItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    useEffect(() => {

        console.log('ThirdPage 파라미터:');
        console.log('departureId:', departureId);
        console.log('arrivalId:', arrivalId);
        console.log('depPlandTime:', depPlandTime);
        console.log('departureType:', departureType);
        
        const fetchBusList = async () => {
            setLoading(true);
            setError(null);

            try {
                let apiUrl = '';
                const params: any = {
                    serviceKey: API_KEY,
                    depTerminalId: departureId,
                    arrTerminalId: arrivalId,
                    depPlandTime: depPlandTime,
                    numOfRows: 100,
                    pageNo: 1,
                    _type: 'xml',
                };

                if (departureType === 'express') {
                    apiUrl = EXPRESS_BUS_API_ENDPOINT;
                } else if (departureType === 'intercity') {
                    apiUrl = INTERCITY_BUS_API_ENDPOINT;
                }

                console.log('API URL:', apiUrl);
                console.log('API 파라미터:', params);

                if (apiUrl) {
                    const res = await axios.get(apiUrl, { params });
                    const parser = new DOMParser();
                    const xmlDoc = parser.parseFromString(res.data, 'text/xml');
                    const items = xmlDoc.getElementsByTagName('item');
                    const parsedList: BusItem[] = [];

                    for (let i = 0; i < items.length; i++) {
                        const item = items[i];
                        let gradeNmText = item.getElementsByTagName('gradeNm')[0]?.textContent || '';

                        if (gradeNmText === '고속') {
                            gradeNmText = '일반';
                        }

                        parsedList.push({
                            arrPlaceNm: item.getElementsByTagName('arrPlaceNm')[0]?.textContent || '',
                            arrPlandTime: item.getElementsByTagName('arrPlandTime')[0]?.textContent || '',
                            charge: item.getElementsByTagName('charge')[0]?.textContent || '',
                            depPlaceNm: item.getElementsByTagName('depPlaceNm')[0]?.textContent || '',
                            depPlandTime: item.getElementsByTagName('depPlandTime')[0]?.textContent || '',
                            gradeNm: gradeNmText,
                            routeId: item.getElementsByTagName('routeId')[0]?.textContent || '',
                            busType: departureType === 'express' ? 'express' : 'intercity',
                        });
                    }
                    setBusList(parsedList);
                    console.log('버스 목록 상태 업데이트:', busList);
                } 

                else 
                {
                    setError('출발 터미널 타입이 유효하지 않습니다.');
                }
            } 

            catch (error: any)
            {
                setError('버스 목록을 불러오는 데 실패했습니다.');
                console.error('버스 목록 가져오기 실패:', error);
            } 
            
            finally {
                setLoading(false);
            }
        };

        if (departureId && arrivalId && depPlandTime) {
            fetchBusList();
        }
    }, [departureId, arrivalId, depPlandTime, departureType]);

    const handleGoBack = () => router.back();
    const handleNavigateNextPage = () => router.push('/Main');

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '30rem', height:'100%', background: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', padding: '0.5rem', justifyContent: 'space-between' }}>
                <Button onClick={handleGoBack} sx={{ color: 'black' }}>이전</Button>
                <Typography sx={{ fontWeight: 'bold' }}>배차 조회</Typography>
                <Button onClick={handleNavigateNextPage} sx={{ color: 'black' }}>닫기</Button>
            </Box>

            <SourceDepart
                departureText={departureName}
                arrivalText={arrivalName}
                onDepartureClick={() => {}}
                onArrivalClick={() => {}}
                onSwapClick={() => {}}
                clickable={false}
            />

            <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
                <Typography sx={{ fontWeight: 'bold', fontSize: '1rem' }}>출발 시간 선택</Typography>
            </Box>

            <Box sx={{paddingTop: '1rem', display: 'flex', alignItems: 'center', flexDirection: 'column', overflowY: 'auto', height: '27.5rem' }}>
                {loading ? (
                    <Typography>로딩 중...</Typography>
                ) : error ? (
                    <Typography color="error">{error}</Typography>
                ) : busList.length > 0 ? (
                    busList.map((bus, idx) => (
                        <BusTime key={idx} data={bus} />
                    ))
                ) : (
                    <Typography>버스 배차 정보가 없습니다.</Typography>
                )}
            </Box>
        </Box>
    );
};

export default ThirdPage;