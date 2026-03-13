'use client'
import api from "@/axios/api"
import { Box, Button, FormControl, MenuItem, Select, SelectChangeEvent, TextField, Typography } from "@mui/material"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

type freeComType = {
    title : string,
    nickname : string,
    postId : string,
    viewCount : number
}

const FreeCom = ({...props}) => {
    const [search, setSearch] = useState('')
    const [content, setContent] = useState("아이디")
    const [freeData, setFreeData] = useState<freeComType[]>([])
    const [searchData, setSearchData] = useState<freeComType[]>([])
    const router = useRouter()
    

    useEffect(() => {
        getFreePost()
    },[])


    const handleChange = (event: SelectChangeEvent) => {
        setContent(event.target.value);
    };

    const searchChange = (event: React.ChangeEvent<HTMLInputElement> ) => {
        setSearch(event.target.value)
    }

    const viewChange = () => {
        props.setView(true)
    }

    const getFreePost = async () => {
        const data = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/post/free`)
        setFreeData(data.data)
        setSearchData(data.data)
    }

    const goDetail = (postId: string) =>{
        var query = new URLSearchParams({ postId }).toString();
        router.push(`/PlanDetailPage?${query}`)
    }

    const searchDetail = () => {
        if (content === "아이디") {
            const Data = freeData.filter((item) => item.nickname.includes(search))
            setSearchData(Data)
        } else {
            const Data = freeData.filter((item) => item.title.includes(search))
            setSearchData(Data)
        }
        if (search == '') setSearchData(freeData) 
    }

    const searchPress = (event : React.KeyboardEvent<HTMLInputElement>) => {
        if(event.key == 'Enter'){
            console.log('실행')
            searchDetail()
        }
    }

    return (
        <>
            <Box sx={{marginTop: '170px'}}>
                <Box sx={{display:'flex', flexDirection:'row', justifyContent: 'center', alignItems: 'baseline'}}>
                    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                        <Select value={content} onChange={handleChange}  >
                            <MenuItem value={"아이디"}>아이디</MenuItem>
                            <MenuItem value={"제목"}>제목</MenuItem>
                        </Select>
                    </FormControl>

                    <TextField onKeyDown={searchPress} variant="outlined" size="small" onChange={searchChange}  placeholder="검색어를 입력하세요" sx={{width: '300px'}}/>

                    <Box sx={{m:1}}>
                        <Button onClick={searchDetail} sx={{color: 'black', backgroundColor:'#679DCF', maxHeight: '35px'}}>검색</Button>
                    </Box>
                </Box>
            </Box>

            
            <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'end', mr:5, gap: '10px'}}>
                <Button size="small" sx={{backgroundColor: 'white', color: 'black', height: '20px'}} onClick={viewChange}>플랜게시판</Button>
                <Button  sx={{color: 'white', backgroundColor: '#1D83DC', height: '20px'}}>자유게시판</Button>
                <Button sx={{color:'black', height:'20px'}} href="/Write">+글쓰기</Button>
            </Box>
            

            <Box sx={{marginTop: '30px',display: 'flex', justifyContent: 'center', flexDirection: 'column' , alignItems: 'center'}}>
                <Box sx={{borderTop: '1px solid black', borderBottom : '0.5px solid black', width : "900px", display: 'flex', flexDirection: 'row', justifyContent: 'space-around'}}>
                    <Typography sx={{width: '100px'}}>순번</Typography>
                    <Typography sx={{width: '500px'}}>제목</Typography>
                    <Typography sx={{width: '300px'}}>작성자</Typography>
                    <Typography sx={{width: '100px'}}>조회수</Typography>
                </Box>

                {searchData.map((item, i) => (
                    <Box onClick={() => goDetail(item.postId)} key={`${item.title}-${i}`} sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-around', width: 900, backgroundColor : '#F8F8F8', height:50, alignItems: 'center', borderBottom : '0.5px solid #DBDBDB', cursor:'pointer'}}>
                        <Typography sx={{width: '100px'}}>{i+1}</Typography>
                        <Typography sx={{width: '500px'}}>{item.title}</Typography>
                        <Typography sx={{width: '300px'}}>{item.nickname}</Typography>
                        <Typography sx={{width: '100px'}}>{item.viewCount}</Typography>
                    </Box>
                ))}
            </Box>

            
        </>
    )
}

export default FreeCom