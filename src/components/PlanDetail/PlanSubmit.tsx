import api from "@/axios/api";
import { Button } from "@mui/material"
import { useSearchParams } from "next/navigation";

const PlanSubmit = ({...props}) => {
    const searchParam = useSearchParams()
    const postId = searchParam.get('postId')
    const submitComment = async() => {
        const data = {
            postId: postId,
            commentContent :props.comment
        }
        const res = await api.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/comment/createComment`, data)
        window.location.reload()
    }
    return (
        <Button onClick={submitComment} variant="contained" size="small" sx={{marginRight:'1rem', marginBottom:'1rem', width:'1.3rem', height:'1.3rem', borderRadius: '30px'}}>
            업로드
        </Button>
    )
}

export default PlanSubmit