'use client'
import { CommonResponseDtos } from "@/app/PlanResult/page"
import blank from "../../../public/blank.webp"
import { Box, Button, Checkbox, FormControlLabel, Modal, Typography } from "@mui/material"
import { useEffect, useState } from "react";
import Image from "next/image";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  p: 4,
  display:'flex',
  flexDirection :'column',
  justifyContent : 'center',
  alignItems : 'center'
};

const RecomendModal = ({...props}) => {
    const [checkedPlaces, setCheckedPlaces] = useState<Set<number>>(new Set())
    const [detailOpen, setDetailOpen] = useState(false)
    const [detailContent, setDetailContent] = useState<null | string>(null)

    useEffect(() => {
        if (props.recomendOpen || props.day === null) return

        const alreadySelected = props.selectedPlaces[props.day] ?? []
        console.log("aleadySelecte", alreadySelected)
        setCheckedPlaces(new Set(alreadySelected.map((p :CommonResponseDtos) => p.contentid)))
    }, [props.recomendOpen, props.day, props.selectedPlaces])

    /** 체크 토글 */
    const handleToggle = (id: number) => {
        console.log('동작')
        setCheckedPlaces((prev) => {
            const copy = new Set(prev);
            if (copy.has(id)) {
                copy.delete(id);
            } else {
                copy.add(id);
            }
            return new Set(copy); // 👈 새 Set을 만들어야 리렌더 유도 가능
        });
    };

    const handleConfirm = () => {
        console.log("checkedPlaces", checkedPlaces)
        const selected = props.rePlaces.filter((place : CommonResponseDtos) => checkedPlaces.has(place.contentid))
        console.log('selected', selected)
        props.onConfirm(props.day, selected)
        props.setOpen(false)
    }

    const handleOpenDetail = (overview: string) => {
        setDetailContent(overview)
        setDetailOpen(true)
    }

    const handleCloseDetail = () => {
        setDetailOpen(false)
        setDetailContent(null)
    }



    return (
        <>
            <Modal open={props.open} onClose={handleConfirm} >
                <Box sx={{ ...style, border:'none', gap: 2}}>
                    <Typography variant="h6" gutterBottom>{props.category} 추천 명소 선택</Typography>
                    {props.rePlaces.map((item:CommonResponseDtos, i:number) => (
                        <Box sx={{display:'flex', flexDirection:'column', justifyContent:'center'}}>
                            <Box sx={{display:"flex", flexDirection:'row'}}>
                                {item.firstimage == '' ?
                                    <Image alt="blank" src={blank}  width={30} height={30} style={{borderRadius:'10px'}}/>
                                :
                                    <img alt={item.title} src={item.firstimage} width={30}height={30}/>
                                }
                                <FormControlLabel key={item.title} control={
                                    <Checkbox checked={checkedPlaces.has(item.contentid)} onChange={() => handleToggle(item.contentid)}/>
                                    }
                                label={<Box >{item.title}</Box>} labelPlacement="start"/>
                            </Box>
                            <Button size="small" onClick={(e) => {e.stopPropagation(), handleOpenDetail(item.overview)}}>자세히 보기</Button>
                        </Box>
                    ))}
                    <Button variant="contained" fullWidth onClick={handleConfirm}>확인</Button>
                </Box>

            </Modal>
            <Modal open={detailOpen} onClose={handleCloseDetail}>
                <Box sx={{ ...style, width: 300 }}>
                    <Typography variant="h6">명소 소개</Typography>
                    <Typography sx={{ mt: 2 }}>{detailContent}</Typography>
                    <Button sx={{ mt: 2 }} onClick={handleCloseDetail} fullWidth variant="outlined">닫기</Button>
                </Box>
            </Modal>
        </>
    )
}

export default RecomendModal