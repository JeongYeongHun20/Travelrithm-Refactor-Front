'use client'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'

const ContextDetail = ({ content }: { content: string }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image, 
    ],
    content,
    editable: false,
  })

  if (!editor) return null

  return <EditorContent editor={editor} />
}

export default ContextDetail
