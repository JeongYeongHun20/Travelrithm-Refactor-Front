'use client';

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import { Box, Button, Stack } from '@mui/material'
import { useRef, useEffect } from 'react'
import api from '@/axios/api';
import axios from 'axios';

const ContentEditor = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => {
    const fileInputRef = useRef<HTMLInputElement>(null)

    const editor = useEditor({
        extensions: [StarterKit, Image],
        content: value || '',
        onUpdate({ editor }) {
            onChange(editor.getHTML())
        }
    })

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || !editor) return

        for (const file of files) {
            const uploadedUrl = await uploadImage(file);
            editor.chain().focus().setImage({ src: uploadedUrl }).run()
        }
    }

    const uploadImage = async (file: File) => {
        const {data} = await api.get(`${process.env.NEXT_PUBLIC_LOCAL_BACK_KEY}/upload-url`, {
            params: { 
                filename: file.name,
                contentType : file.type
             },
        })

        const {  preSignedUrl, dbUrl } = data

        await axios.put( preSignedUrl, file, {
            headers: { 'Content-Type': file.type},
        });

        return dbUrl
    }

    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
        editor.commands.setContent(value)
        }
    }, [value, editor])

    if (!editor) {
        return null
    }

    return (
        <Box sx={{width: '98%', display:'flex', flexDirection:'column'}}>
            <Stack direction="row" spacing={2} mb={2}>
                <Button onClick={() => fileInputRef.current?.click()}>
                    사진 업로드
                </Button>
                <input type="file"  ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleImageUpload} multiple/>
            </Stack>

            <Box sx={{ border: '1px solid #ccc', borderRadius: 2, p: 2, minHeight: '300px' ,
                '& .ProseMirror': {
                    outline: 'none',
                    minHeight: '300px',
                    display: 'block',         
                    width: '100%',
                    wordBreak: 'break-word',    
                    whiteSpace: 'pre-wrap', 
                }
            }}>
                <EditorContent editor={editor} />
            </Box>
        </Box>
    )
}

export default ContentEditor