import ButtonAppBar from "@/components/Buttons/ButtonAppbar"
import { Box, TextField } from "@mui/material"




const Login = () => {
    return (
        <Box>
            <header>
                <ButtonAppBar />
            </header>
            <Box sx={{display: 'block', alignItems: 'center', textAlign : 'center', flexWrap:'wrap' , flexDirection: 'column', marginTop: '50px',  }}>
                <Box sx={{alignItems: 'center', textAlign: 'center', alignContent: 'space-around'}}>
                    아이디
                    <TextField />
                </Box>
                <Box sx={{alignItems: 'center', textAlign: 'center', alignContent: 'space-around'}}>
                    비번
                    <TextField />
                </Box>
                <Box sx={{alignItems: 'center', textAlign: 'center', alignContent: 'space-around'}}>
                    닉네임
                    <TextField />
                </Box>
            </Box>
        </Box>

    )
}

export default Login