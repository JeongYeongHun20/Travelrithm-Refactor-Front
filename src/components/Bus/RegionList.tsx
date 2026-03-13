'use client';
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_ENDPOINT = 'https://apis.data.go.kr/1613000/ExpBusInfoService/getCtyCodeList';

const API_KEY = process.env.NEXT_PUBLIC_BUS_API_KEY

interface Region {
  cityCode: string;
  cityName: string;
}

interface RegionListProps {
  onRegionClick: (regionName: string) => void;
}

const RegionList: React.FC<RegionListProps> = ({ onRegionClick }) => {
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRegions = async () => {
      try {
        const response = await axios.get(API_ENDPOINT, {
          params: {
            serviceKey: API_KEY,
            _type: 'xml',
          },
        });

        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(response.data, 'text/xml');
        const items = xmlDoc.querySelectorAll('item');
        const regionList: Region[] = [];

        items.forEach((item) => {
          const cityCode = item.querySelector('cityCode')?.textContent;
          const cityName = item.querySelector('cityName')?.textContent;
          
          if (cityCode && cityName) {
            regionList.push({ cityCode, cityName });
          }
        });

        setRegions(regionList);
        setLoading(false);
      } catch (error: any) {
        setError('지역 목록을 불러오는 데 실패했습니다.');
        setLoading(false);
        console.error('지역 목록 API 호출 오류:', error);
      }
    };

    fetchRegions();
  }, []);

  if (loading) {
    return <Typography>지역 목록을 불러오는 중...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <Box sx={{ padding:'0 0.8rem', display: 'flex', flexDirection: 'column', width: '11.1rem', boxShadow: '4px 2px 5px rgba(0, 0, 0, 0.2)'}}>
      {regions.map((region) => ( <Box key={region.cityCode}
          sx={{marginTop:'0.5rem', marginBottom:'0.5rem', display: 'flex', alignItems: 'center', border:'1px solid #DFEFF3', borderRadius:'10px', justifyContent:'center', height: '2.3rem', cursor: 'pointer',
            '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.05)'}}} onClick={() => onRegionClick(region.cityCode)}>
          <Typography sx={{ textAlign: 'left', fontSize: '1rem', color:'rgb(81, 81, 81)' }}>{region.cityName}</Typography>
        </Box>))}
    </Box>
  );
};

export default RegionList;