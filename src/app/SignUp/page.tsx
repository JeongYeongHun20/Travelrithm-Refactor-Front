'use client'; 

import { Box, TextField, Typography, Button, InputAdornment} from "@mui/material"; 
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import axios, { AxiosError } from "axios";


const SignUp = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [nickname, setNickname] = useState('');

    const router = useRouter();
    
    interface ErrorResponse {
    message: string;
    }

const handleSignUp = async () => {
        if (!email) {
            alert("이메일을 입력해주세요.");
            return; 
        }
        if (!password) {
            alert("비밀번호를 입력해주세요.");
            return; 
        }

        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (password.length < 8) {
            alert("비밀번호는 8자 이상이어야 합니다.");
            return;
        }

        if (!specialCharRegex.test(password)) {
            alert("비밀번호는 특수문자를 포함해야 합니다.");
            return;
        }

        if (!name) {
            alert("이름을 입력해주세요.");
            return; 
        }
        if (!nickname) {
            alert("닉네임을 입력해주세요.");
            return; 
        }

        if (nickname.length > 10) {
            alert("닉네임은 10자 이하로 입력해주세요.");
            return;
        }

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/api/users`, { email:email, password:password, name:email, nickname:nickname, socialType: "LOCAL"});

            alert("회원가입 성공: " + response.data.nickname);
            router.replace('/');
        } catch (error) {
            const err = error as AxiosError<ErrorResponse>;

            const errorMessage = err.response?.data?.message || "알 수 없는 오류입니다.";

            if (errorMessage.includes("이미 존재하는 닉네임입니다.")) 
            {
                alert("회원가입 실패: 이미 사용 중인 닉네임입니다.");
            } 

            console.error(err);
            alert("회원가입 실패: " + errorMessage);
        }
    };
        

    return (
        <Box sx={{ display: 'flex', flexDirection:'column', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', width: '100%', background: '#DFEFF3' }}>
            <Box  sx={{ }}>
                <Typography variant="h2" align="center" sx={{ fontWeight: 'bold', textDecoration: 'none', color: 'black', paddingBottom:'2rem'}}>
                    Travelrithm
                </Typography>
            </Box>
            <Box sx={{background:'white', width: '30rem', height: 'auto', padding: '2rem', border: '1px solid rgb(73, 122, 166)', boxShadow:'5px 5px 5px rgba(0, 0, 0, 0.3)', borderRadius: '15px', display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                
                <Typography variant="h5" sx={{ textAlign: 'center', mb: 2, fontWeight:'bold' }}>회원가입</Typography>

                <TextField label="아이디 및 이메일" type="email" value={email} onChange={(e) => setEmail(e.target.value)} variant="outlined" fullWidth placeholder="example@email.com" 
                InputProps={{ startAdornment: (<InputAdornment position="start"><PersonIcon /></InputAdornment>)}}/>

                <TextField label="비밀번호" type="password" value={password} onChange={(e) => setPassword(e.target.value)} variant="outlined" fullWidth placeholder="8자 이상, 특수문자 포함"
                InputProps={{ startAdornment: (<InputAdornment position="start"><LockIcon /></InputAdornment>)}}/>

                <TextField label="이름" type="name" value={name} onChange={(e) => setName(e.target.value)} variant="outlined" fullWidth placeholder="이름을 입력하세요."
                InputProps={{ startAdornment: (<InputAdornment position="start"><PersonIcon /></InputAdornment>)}}/>

                <TextField label="닉네임" type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} variant="outlined" fullWidth placeholder="닉네임을 입력하세요."
                InputProps={{ startAdornment: (<InputAdornment position="start"><EmojiEmotionsIcon /></InputAdornment>)}}/>
                <Button variant="contained" sx={{ marginTop: '1rem', width: '100%', height: '3rem', backgroundColor: 'rgb(44, 93, 157)',
                        '&:hover': { backgroundColor: 'rgb(30, 70, 120)' }
                    }} onClick={handleSignUp}>
                    <Typography sx={{fontWeight: 'bold', fontSize: '1.1rem', color: 'white'}}> 회원가입 </Typography>
                </Button>
            </Box>
        </Box>
    );
}

export default SignUp;