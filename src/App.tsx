import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import './css/auth.css'
import { AppDialogProvider } from './hooks/useAppDialog'
import { useAuth } from './hooks/useAuth'
import ChatLayout from './views/ChatLayout'
import ChatView from './views/ChatView'
import HelpView from './views/HelpView'
import HomeView from './views/HomeView'
import LoginView from './views/LoginView'
import JoinProjectView from './views/JoinProjectView'
import ProjectsDashboard from './views/ProjectsDashboard'
import ProjectWorkspace from './views/ProjectWorkspace'
import SettingsView from './views/SettingsView'

const PENDING_JOIN_KEY = 'aimentor_pending_join'

/** ระหว่างเช็คว่า token ที่เก็บไว้ยังใช้ได้ไหม ยังตัดสินใจไม่ได้ว่าจะโชว์หน้าไหน */
function AuthCheckScreen() {
  return (
    <div className="auth-checking">
      <div className="typing-dot-container">
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
      </div>
    </div>
  )
}

function AppRoutes() {
  const auth = useAuth() 

  if (auth.isChecking) {
    return <AuthCheckScreen />
  }

  // ยังไม่ login: เปิดหน้าแรกดูได้ ส่วน /login จะเรนเดอร์หน้าแชทจริงซ้อนทับด้วย modal ล็อกอิน
  if (!auth.user) {
    return (
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route
          path="/login"
          element={
            <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
              <div style={{ pointerEvents: 'none', userSelect: 'none', height: '100%', width: '100%', filter: 'blur(6px) brightness(0.65)', transform: 'scale(1.02)' }}>
                <ChatLayout auth={auth} />
              </div>
              <LoginView auth={auth} />
            </div>
          }
        />
        <Route
          path="/projects/join/:token"
          element={<SaveJoinThenLogin />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  const pendingJoin = sessionStorage.getItem(PENDING_JOIN_KEY)
  if (pendingJoin) {
    sessionStorage.removeItem(PENDING_JOIN_KEY)
    return <Navigate to={`/projects/join/${pendingJoin}`} replace />
  }

  return (
    <Routes>
      {/* login แล้วไม่ต้องเห็นหน้าแรกกับหน้า login อีก เข้าห้องแชทเลย */}
      <Route path="/" element={<Navigate to="/chat" replace />} />
      <Route path="/login" element={<Navigate to="/chat" replace />} />

      {/* ChatLayout ถือ state ทั้งหมดไว้ แล้วส่งต่อให้ route ลูกผ่าน outlet context */}
      <Route element={<ChatLayout auth={auth} />}>
        <Route path="/chat" element={<ChatView />} />
        <Route path="/projects" element={<ProjectsDashboard />} />
        <Route path="/projects/join/:token" element={<JoinProjectView />} />
        <Route path="/projects/:projectId" element={<ProjectWorkspace />} />
        <Route path="/settings" element={<SettingsView />} />
        <Route path="/help" element={<HelpView />} />
      </Route>
      <Route path="*" element={<Navigate to="/chat" replace />} />
    </Routes>
  )
}

/** เก็บโทเคนเชิญ แล้วพาไป login — หลังเข้าสู่ระบบจะเด้งกลับมา join */
function SaveJoinThenLogin() {
  const { token } = useParams()
  if (token) sessionStorage.setItem(PENDING_JOIN_KEY, token)
  return <Navigate to="/login" replace />
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppDialogProvider>
        <AppRoutes />
      </AppDialogProvider>
    </BrowserRouter>
  )
}

export default App
