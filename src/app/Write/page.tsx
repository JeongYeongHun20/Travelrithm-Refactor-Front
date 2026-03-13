'use client'
import WirteModal from "@/components/Modal/WriteModal"
import { Box, Button, FormControl, FormControlLabel, Radio, RadioGroup, TextField, Typography } from "@mui/material"
import { useState } from "react"
import ContentEditor from "@/components/WriteEditor/ContentEditor"
import api from "@/axios/api"
import { useRouter } from "next/navigation"

const Write = () =>{
    const [open, setOpen] = useState(false)
    const [comValue, setComValue] = useState(0)
    const [selectedPlan, setSelectedPlan] = useState<string>('')
    const [content, setContent] = useState('')
    const [title, setTitle] = useState('')
    const router = useRouter()

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setComValue(parseInt(event.target.value));
        setSelectedPlan('')
    };

    const titleChange = (event : React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value)
    }

    const handleOpen = () => setOpen(true)

    const submit = async() =>{
        const data = {
            title : title,
            postContent : content,
            isTravelPlan : comValue,
            planId: selectedPlan == '' ? null : selectedPlan 
        }

        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/createPost`, data)
        router.push('/Community')
        console.log(res)
    }
    

    return (
        <>
            <Box sx={{marginTop: '8.9rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}} >
                <Box sx={{borderTopLeftRadius: '40px', borderTopRightRadius: '40px', backgroundColor : '#DFEFF3', width:'100%', height : '60px', display : 'flex', alignItems: 'center', justifyContent : 'center'}}>
                    <Typography sx={{fontWeight:600, fontSize: '15px'}}>게시판의 생각을 마음껏 나누세요</Typography>
                </Box>

                 {/* 게시판 제목 */}
                <Box sx={{width: '100%'}}>
                    <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Box sx={{width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRight : '1px solid #DBDBDB', borderBottom: '1px solid #DBDBDB'}}>
                            <Typography>제목</Typography>
                        </Box>

                        <Box sx={{width: '80%', display: 'flex', justifyContent:'center', alignItems: 'center', borderBottom:'1px solid #DBDBDB'}}>
                            <TextField onChange={titleChange} sx={{minWidth: '98%',height: '80px', display:"flex", justifyContent:'center'}}></TextField>
                        </Box>
                    </Box>
                </Box>

                {/* 게시판 종류 */}
                <Box sx={{width:'100%'}}>
                    <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Box sx={{width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRight : '1px solid #DBDBDB', borderBottom: '1px solid #DBDBDB'}}>
                            <Typography>게시판 종류</Typography>
                        </Box>

                        <Box sx={{width: '80%', display: 'flex', justifyContent:'start', alignItems: 'center', borderBottom:'1px solid #DBDBDB'}}>
                            <FormControl sx={{ml: 2}}>
                                <RadioGroup aria-labelledby="demo-radio-buttons-group-label" onChange={handleChange} value={comValue} name="radio-buttons-group" row>
                                    <FormControlLabel onClick={handleOpen} value={1} control={<Radio size="small"/>} label="플랜게시판" />
                                    <FormControlLabel value={0} control={<Radio size="small"/>} label="자유게시판" />
                                </RadioGroup>
                            </FormControl>
                        </Box>
                    </Box>
                </Box>


                {/* 게시판 내용 */}
                <Box sx={{width:'100%'}}>
                    <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between', minHeight: '400px'}}>
                        <Box sx={{width: '20%', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRight : '1px solid #DBDBDB', borderBottom: '1px solid #DBDBDB'}}>
                            <Typography>내용</Typography>
                        </Box>

                        <Box sx={{width: '80%', display: 'flex', justifyContent:'center', alignItems: 'center', borderBottom:'1px solid #DBDBDB'}}>
                            <ContentEditor value={content} onChange={setContent}/>
                        </Box>
                    </Box>
                </Box>

                <Box sx={{borderBottomRightRadius: '40px', borderBottomLeftRadius: '40px', backgroundColor : '#DFEFF3', width: '100%', height : '60px', display : 'flex', alignItems: 'center', justifyContent : 'end'}}>
                    <Button onClick={submit} sx={{mr: 5, color: 'black', backgroundColor : 'white', height: '30px'}}>업로드</Button>
                </Box>

                <WirteModal open={open} setOpen={setOpen} setComValue={setComValue} setSelectedPlan={setSelectedPlan} selectedPlan={selectedPlan}/>
            </Box>
        </>
    )
}

export default Write