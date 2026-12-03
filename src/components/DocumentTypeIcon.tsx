import { FileTypeIcon } from './Icons'

/** ไอคอนป้ายชนิดไฟล์ PDF / DOC ตามนามสกุลของชื่อไฟล์ */
export const DocumentTypeIcon = ({ filename }: { filename: string }) => (
  <FileTypeIcon label={filename.toLowerCase().endsWith('.pdf') ? 'PDF' : 'DOC'} />
)
