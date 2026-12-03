import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from 'react'
import ConfirmModal from '../components/ConfirmModal'

export interface AppDialogOptions {
  title: string
  message: string
  /** ปุ่มหลัก — ค่าเริ่มต้น: ตกลง / ยืนยัน */
  confirmLabel?: string
  /** ปุ่มยกเลิก — ถ้าไม่ส่งมาและเป็นโหมด alert จะไม่มีปุ่มยกเลิก */
  cancelLabel?: string
  /** ปุ่มยืนยันสีแดง เช่น ลบ / ออกจากระบบ */
  danger?: boolean
}

interface DialogState extends AppDialogOptions {
  mode: 'alert' | 'confirm'
}

interface AppDialogApi {
  alert: (options: AppDialogOptions | string) => Promise<void>
  confirm: (options: AppDialogOptions | string) => Promise<boolean>
}

const AppDialogContext = createContext<AppDialogApi | null>(null)

function normalize(options: AppDialogOptions | string): AppDialogOptions {
  if (typeof options === 'string') {
    return { title: 'แจ้งเตือน', message: options }
  }
  return options
}

export function AppDialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogState | null>(null)
  const resolveRef = useRef<((value: boolean) => void) | null>(null)

  const close = useCallback((result: boolean) => {
    const resolve = resolveRef.current
    resolveRef.current = null
    setDialog(null)
    resolve?.(result)
  }, [])

  const alert = useCallback((options: AppDialogOptions | string) => {
    const opts = normalize(options)
    return new Promise<void>((resolve) => {
      resolveRef.current = () => resolve()
      setDialog({
        ...opts,
        mode: 'alert',
        confirmLabel: opts.confirmLabel || 'ตกลง'
      })
    })
  }, [])

  const confirm = useCallback((options: AppDialogOptions | string) => {
    const opts = normalize(options)
    return new Promise<boolean>((resolve) => {
      resolveRef.current = resolve
      setDialog({
        ...opts,
        mode: 'confirm',
        confirmLabel: opts.confirmLabel || 'ยืนยัน',
        cancelLabel: opts.cancelLabel || 'ยกเลิก'
      })
    })
  }, [])

  const api = useMemo(() => ({ alert, confirm }), [alert, confirm])

  return (
    <AppDialogContext.Provider value={api}>
      {children}
      {dialog && (
        <ConfirmModal
          title={dialog.title}
          message={dialog.message}
          confirmLabel={dialog.confirmLabel || 'ตกลง'}
          cancelLabel={dialog.mode === 'confirm' ? dialog.cancelLabel || 'ยกเลิก' : undefined}
          danger={dialog.danger}
          onConfirm={() => close(true)}
          onCancel={() => close(false)}
        />
      )}
    </AppDialogContext.Provider>
  )
}

export function useAppDialog(): AppDialogApi {
  const ctx = useContext(AppDialogContext)
  if (!ctx) {
    throw new Error('useAppDialog ต้องอยู่ภายใต้ AppDialogProvider')
  }
  return ctx
}
