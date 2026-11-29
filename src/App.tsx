import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import AppShell from './layout/AppShell'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'
import TrackPage from './pages/TrackPage'
import ModulePage from './pages/ModulePage'
import LessonPage from './pages/LessonPage'
import QuizPage from './pages/QuizPage'
import WelcomePage from './pages/auth/WelcomePage'
import LoginPage from './pages/auth/LoginPage'
import SignUpPage from './pages/auth/SignUpPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import ResetPasswordPage from './pages/auth/ResetPasswordPage'
import RequireAuth from './routes/RequireAuth'
import PublicOnly from './routes/PublicOnly'
import AuthProvider from './state/AuthProvider'
import StaffPage from './pages/StaffPage'
import StaffIdsPage from './pages/StaffIdsPage'
import VideosPage from './pages/VideosPage'
import ScenePreviewPage from './pages/ScenePreviewPage'
import ErrorPage from './components/ErrorPage'
import { useRegisterSW } from 'virtual:pwa-register/react'
import UpdatePrompt from './components/UpdatePrompt'

const router = createBrowserRouter([
  // Logged-out screens
  {
    element: <PublicOnly />,
    children: [
      { path: 'welcome', element: <WelcomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignUpPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  // Opened from the reset email (briefly logged in, so it can't sit under PublicOnly)
  { path: 'reset-password', element: <ResetPasswordPage /> },
  // The academy itself: logged-in staff only
  {
    path: '/',
    element: <RequireAuth />,
    errorElement: <ErrorPage />,
    children: [
      {
        element: <AppShell />,
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'search', element: <SearchPage /> },
          { path: 'profile', element: <ProfilePage /> },
          { path: 'staff', element: <StaffPage /> },
          { path: 'staff/ids', element: <StaffIdsPage /> },
          { path: 'staff/videos', element: <VideosPage /> },
       ...(import.meta.env.DEV ? [{ path: 'scene-preview', element: <ScenePreviewPage /> }] : []),
          { path: 'learn/:trackId', element: <TrackPage /> },
          { path: 'learn/:trackId/:moduleId', element: <ModulePage /> },
          { path: 'learn/:trackId/:moduleId/quiz', element: <QuizPage /> },
          { path: 'learn/:trackId/:moduleId/:lessonId', element: <LessonPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
], {
  // "/Luxarna-Academy-V1" on GitHub Pages, "" in development
  basename: import.meta.env.BASE_URL.replace(/\/$/, ''),
})

export default function App() {
  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onNeedRefresh: () => {},
    onOfflineReady: () => {},
  })

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <UpdatePrompt
        needRefresh={needRefresh}
        updateServiceWorker={updateServiceWorker}
        offlineReady={offlineReady}
      />
    </AuthProvider>
  )
}