'use client';

import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useCallback, ChangeEvent } from 'react';
import { Box, Typography, Button, TextField, InputAdornment, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import SourceDepart from './TerminalSetting';
import BusList from './TerminalList';

const EXPRESS_API_ENDPOINT = 'https://apis.data.go.kr/1613000/ExpBusInfoService/getExpBusTrminlList';
const INTERCITY_API_ENDPOINT = 'https://apis.data.go.kr/1613000/SuburbsBusInfoService/getSuberbsBusTrminlList';
const API_KEY = process.env.NEXT_PUBLIC_BUS_API_KEY

interface FirstModalProps {
    onClose: () => void;
    onNext: (
        departureId: string,
        arrivalId: string,
        departureName: string,
        arrivalName: string,
        departureType: string,
        arrivalType: string
    ) => void;
}

const FirstModal = ({ onClose, onNext }: FirstModalProps) => {
    const [departureText, setDepartureText] = useState<string>('출발지 선택');
    const [arrivalText, setArrivalText] = useState<string>('도착지 선택');

    const [isSelectingDeparture, setIsSelectingDeparture] = useState(false);
    const [isSelectingArrival, setIsSelectingArrival] = useState(false);

    const [terminalData, setTerminalData] = useState<any[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [selectedValue, setSelectedValue] = useState<string>('고속');
    const [searchQuery, setSearchQuery] = useState('');

    const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

    const [departureTerminal, setDepartureTerminal] = useState<any | null>(null);
    const [arrivalTerminal, setArrivalTerminal] = useState<any | null>(null);

    const handleGoBack = () => {
        onClose(); 
    };

    const handleNavigateNextPage = () => {
        if (!departureTerminal || !arrivalTerminal) {
            alert('출발지와 도착지를 모두 선택해주세요.');
            return;
        }
        onNext(
            departureTerminal.id,
            arrivalTerminal.id,
            departureTerminal.name,
            arrivalTerminal.name,
            departureTerminal.type,
            arrivalTerminal.type
        );
    };

    const handleSwapClick = useCallback(() => {
                const tempText = departureText;
                setDepartureText(arrivalText);
                setArrivalText(tempText);

                const tempTerminal = departureTerminal;
                setDepartureTerminal(arrivalTerminal);
                setArrivalTerminal(tempTerminal);

                if (departureTerminal && arrivalText === '도착지 선택')
                {
                setArrivalText(departureText); 
                setArrivalTerminal(departureTerminal); 

                setDepartureText('출발지 선택');
                setDepartureTerminal(null);

                setIsSelectingDeparture(true);
                setIsSelectingArrival(false);
            }
            else if (arrivalTerminal && departureText === '출발지 선택') 
                {
                setDepartureText(arrivalText); 
                setDepartureTerminal(arrivalTerminal); 

                setArrivalText('도착지 선택');
                setArrivalTerminal(null);

                setIsSelectingDeparture(false);
                setIsSelectingArrival(true);
            }
        }, [departureText, arrivalText, departureTerminal, arrivalTerminal]);

    const handleDepartureClick = useCallback(() => {
        setIsSelectingDeparture(true);
        setIsSelectingArrival(false);
    }, []);

    const handleArrivalClick = useCallback(() => {
        setIsSelectingDeparture(false);
        setIsSelectingArrival(true);
    }, []);

    const handleTerminalSelect = useCallback((terminalName: string, terminalId: string) => {
        const terminal = terminalData.find(t => t.id === terminalId);
        if (!terminal) return;

        console.log('선택된 터미널 정보:');
        console.log('이름:', terminal.name);
        console.log('ID:', terminal.id);
        console.log('타입:', terminal.type);

        if (isSelectingDeparture) {
            setDepartureText(terminal.name);
            setDepartureTerminal(terminal); 
        } else if (isSelectingArrival) {
            setArrivalText(terminal.name);
            setArrivalTerminal(terminal); 
        }
    }, [isSelectingDeparture, isSelectingArrival, terminalData]);


    const handleChange = (event: ChangeEvent<HTMLInputElement>) => { 
        setSelectedValue(event.target.value);
    };

    const handleRegionClick = (regionName: string) => {
        setSelectedRegion(regionName);
    };

    useEffect(() => {
        const fetchAllTerminals = async () => {
            try {
                const [expressRes, intercityRes] = await Promise.all([
                    axios.get(EXPRESS_API_ENDPOINT, {
                        params: {
                            serviceKey: API_KEY,
                            terminalNm: '',
                            numOfRows: 300,
                            pageNo: 1,
                            _type: 'xml',
                        },
                    }),
                    axios.get(INTERCITY_API_ENDPOINT, {
                        params: {
                            serviceKey: API_KEY,
                            terminalNm: '',
                            numOfRows: 2200,
                            pageNo: 1,
                            _type: 'xml',
                        },
                    }),
                ]);

                const parseXML = (data: string, type: 'express' | 'intercity') => {
                    const parser = new DOMParser();
                    const xmlDoc = parser.parseFromString(data, 'text/xml');
                    const items = xmlDoc.querySelectorAll('item');
                    const terminals: any[] = [];
                    items.forEach((item) => {
                        const terminalId = item.querySelector('terminalId')?.textContent;
                        const terminalNm = item.querySelector('terminalNm')?.textContent;
                        const cityName = item.querySelector('cityName')?.textContent; 
                        if (terminalId && terminalNm) {
                            terminals.push({ id: terminalId, name: terminalNm, type, cityName }); 
                        }
                    });
                    return terminals;
                };

                const expressTerminals = parseXML(expressRes.data, 'express');
                const intercityTerminals = parseXML(intercityRes.data, 'intercity');

                setTerminalData([...expressTerminals, ...intercityTerminals]);
                setLoading(false);
            } catch (error: any) {
                setError(error);
                setLoading(false);
                console.error('API 가져오기 오류:', error);
            }
        };

        fetchAllTerminals();
    }, []);

    const filteredTerminals = terminalData.filter((terminal) => {
        const name = terminal.name.toLowerCase();
        const regionMatch = selectedRegion ? terminal.ctyNm?.toLowerCase().includes(selectedRegion.toLowerCase()) : true; // ctyNm으로 필터링
        const searchMatch = searchQuery ? name.includes(searchQuery.toLowerCase()) : true;
        const typeMatch =
            selectedValue === '전체'
                ? true
                : selectedValue === '고속'
                    ? terminal.type === 'express'
                    : terminal.type === 'intercity';
        return regionMatch && searchMatch && typeMatch;
    });

    if (loading) return <Typography>터미널 목록을 불러오는 중...</Typography>;
    if (error) return <Typography color="error">터미널 목록을 불러오는 데 실패했습니다.</Typography>;

    const getTerminalListTitle = () => {
        switch (selectedValue) {
            case '전체':
                return '전체 터미널';
            case '고속':
                return '고속 터미널';
            case '시외':
                return '시외 터미널';
            default:
                return '터미널';
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '30rem', background: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', padding: '0.5rem', justifyContent: 'space-between' }}>
                <Button onClick={handleGoBack} sx={{ color: 'black' }}>이전</Button>
                <Typography sx={{ fontWeight: 'bold' }}>지역 검색</Typography>
                <Button onClick={handleNavigateNextPage} sx={{ color: 'black' }} disabled={departureText === '출발지 선택' || arrivalText === '도착지 선택'}>다음</Button>
            </Box>

            <SourceDepart
                departureText={departureText}
                arrivalText={arrivalText}
                onDepartureClick={handleDepartureClick}
                onArrivalClick={handleArrivalClick}
                onSwapClick={handleSwapClick}
            />

            <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                {/* 왼쪽 지역 박스
                <Box sx={{ overflowY: 'auto', height: '30.5rem' }}>
                    <RegionList onRegionClick={handleRegionClick} />
                </Box> */}

                {/* 오른쪽 터미널 박스 */}
                <Box sx={{ marginTop: '0.6rem', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{display:'flex', justifyContent:'center'}}>
                        <Box sx={{ width: '16rem', height: '1.8rem', border: '1px solid rgba(43, 42, 42, 0.2)', padding: '0 10px', display: 'flex', alignItems: 'center' }}>
                            <TextField
                                fullWidth
                                placeholder="터미널명을 검색해보세요."
                                variant="standard"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                InputProps={{
                                    disableUnderline: true,
                                    style: { fontSize: '0.8rem' },
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon sx={{ width: '1rem', height: '2rem' }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent:'flex-end', marginRight:'2.1rem' }}>
                        <RadioGroup
                            aria-label="radio-buttons"
                            name="radio-buttons-group"
                            value={selectedValue}
                            onChange={handleChange}
                            sx={{ display: 'flex', flexDirection: 'row' }}>
                            <FormControlLabel value="전체" control={<Radio size="small" />} label="전체" />
                            <FormControlLabel value="고속" control={<Radio size="small" />} label="고속" />
                            <FormControlLabel value="시외" control={<Radio size="small" />} label="시외" />
                        </RadioGroup>
                    </Box>

                    <Typography sx={{ fontSize: '0.8rem', marginTop: '0.5rem', marginLeft:'2.5rem' }}>
                        {getTerminalListTitle()}
                    </Typography>

                    
                    <Box sx={{ paddingLeft:'1.5rem', paddingRight:'1.5rem', width: '30rem', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', 
                    overflowY: 'auto', height: '23.5rem', justifyItems: 'center', alignContent: 'start'}}>
                    {filteredTerminals.map((terminal) => (
                    <BusList
                        key={terminal.id}
                        terminalName={terminal.name}
                        terminalType={terminal.type}
                        onTerminalClick={() => handleTerminalSelect(terminal.name, terminal.id)}
                        terminalId={terminal.id}/>))}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default FirstModal;