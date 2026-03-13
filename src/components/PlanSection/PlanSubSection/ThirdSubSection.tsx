'use client'
import api from "@/axios/api";
import { categoryAtom, countAtom, fatigueAtom, locationAtom, movementAtom, purposeAtom, tasteAtom } from "@/store/atoms/questionAtom";
import { FormControl, MenuItem, Select, SelectChangeEvent } from "@mui/material"
import { useAtom } from "jotai";
import { useEffect, useState } from "react";

const MENU_MAX_HEIGHT = 240

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: MENU_MAX_HEIGHT,
    },
  },
};

export const ThirdSubSectionCount = () => {

    const [count, setCount] = useAtom(countAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setCount(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={count} onChange={handleChange}  >
                    <MenuItem value={"1"}>1</MenuItem>
                    <MenuItem value={"2"}>2</MenuItem>
                    <MenuItem value={"3"}>3</MenuItem>
                    <MenuItem value={"4"}>4</MenuItem>
                    <MenuItem value={"5"}>5</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

type regionNameType = {
    name : string,
    regionId: string
}

export const ThirdSubSectionLocation = () => {

    const [location, setLocation] = useAtom(locationAtom)
    const [regions, setRegions] = useState<regionNameType[]>([])
    
    const handleChange = (event: SelectChangeEvent) => {
        setLocation(event.target.value);
    };
    useEffect(() => {
        getRegions()
    },[])

    const getRegions = async () =>{
        const res = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/region/regions`)
        setRegions(res.data)
    }


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={location} onChange={handleChange} MenuProps={MenuProps} >
                    {regions.map((item, i) => (
                        <MenuItem value={item.name}>{item.name}</MenuItem>
                    ))}
                </Select>
            </FormControl>
        </>
    )
}

export const ThirdSubSectionCategory = () => {

    const [category, setCategory] = useAtom(categoryAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setCategory(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={category} onChange={handleChange}  >
                    <MenuItem value={"연인"}>연인</MenuItem>
                    <MenuItem value={"가족"}>가족</MenuItem>
                    <MenuItem value={"친구"}>친구</MenuItem>
                    <MenuItem value={"솔로"}>솔로</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

export const ThirdSubSectionTaste = () => {

    const [taste, setTaste] = useAtom(tasteAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setTaste(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={taste} onChange={handleChange}  >
                    <MenuItem value={"자연"}>자연</MenuItem>
                    <MenuItem value={"문화"}>문화</MenuItem>
                    <MenuItem value={"액티비티"}>액티비티</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

export const ThirdSubSectionPurpose = () => {

    const [purpose, setPurpose] = useAtom(purposeAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setPurpose(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={purpose} onChange={handleChange}  >
                    <MenuItem value={"데이트"}>데이트</MenuItem>
                    <MenuItem value={"가족여행"}>가족여행</MenuItem>
                    <MenuItem value={"우정여행"}>우정여행</MenuItem>
                    <MenuItem value={"솔로여행"}>솔로여행</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

export const ThirdSubSectionMovement = () => {

    const [movement, setMovement] = useAtom(movementAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setMovement(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={movement} onChange={handleChange}  >
                    <MenuItem value={"car"}>자동차</MenuItem>
                    <MenuItem value={"transit"}>버스</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}

export const ThirdSubSectionFatigue = () => {

    const [fatigue, setFatigue] = useAtom(fatigueAtom)
    
    const handleChange = (event: SelectChangeEvent) => {
        setFatigue(event.target.value);
    };


    return (
        <>
            <FormControl sx={{ m: 1, minWidth: 120, backgroundColor:'white' }} size="small">
                <Select value={fatigue} onChange={handleChange}  >
                    <MenuItem value={"관광"}>관광형</MenuItem>
                    <MenuItem value={"휴향"}>휴양형</MenuItem>
                </Select>
            </FormControl>
        </>
    )
}