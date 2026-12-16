import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Loader2 } from 'lucide-react'
import AppShell from './layout/AppShell'
import WelcomePage from './pages/auth/WelcomePage'
import LoginPage from './pages/auth/LoginPage'
import RequireAuth from './routes/RequireAuth'
import PublicOnly from './routes/PublicOnly'
import AuthProvider from './state/AuthProvider'
import ErrorPage from './components/ErrorPage'
import { useRegisterSW } from 'virtual:pwa-register/react'
import UpdatePrompt from './components/UpdatePrompt'
import { InstallBanner } from './components/InstallApp'

// Loaded only when first opened, so the first visit downloads much less
const HomePage = lazy(() => import('./pages/HomePage'))
const SearchPage = lazy(() => import('./pages/SearchPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const TrackPage = lazy(() => import('./pages/TrackPage'))
const ModulePage = lazy(() => import('./pages/ModulePage'))
const LessonPage = lazy(() => import('./pages/LessonPage')) // brings in characters + scenes
const QuizPage = lazy(() => import('./pages/QuizPage'))
const SignUpPage = lazy(() => import('./pages/auth/SignUpPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const StaffPage = lazy(() => import('./pages/StaffPage'))
const StaffIdsPage = lazy(() => import('./pages/StaffIdsPage'))
const VideosPage = lazy(() => import('./pages/VideosPage'))
const InboxPage = lazy(() => import('./pages/InboxPage'))

function RouteLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <Loader2 className="h-7 w-7 animate-spin text-[#4A0E17]" />
    </div>
  )
}

const page = (el: ReactNode) => <Suspense fallback={<RouteLoading />}>{el}</Suspense>

const router = createBrowserRouter([
  // Logged-out screens
  {
    element: <PublicOnly />,
    children: [
      { path: 'welcome', element: <WelcomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: page(<SignUpPage />) },
      { path: 'forgot-password', element: page(<ForgotPasswordPage />) },
    ],
  },
  // Opened from the reset email (briefly logged in, so it can't sit under PublicOnly)
  { path: 'reset-password', element: page(<ResetPasswordPage />) },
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
          { index: true, element: page(<HomePage />) },
          { path: 'inbox', element: page(<InboxPage />) },
          { path: 'search', element: page(<SearchPage />) },
          { path: 'profile', element: page(<ProfilePage />) },
          { path: 'staff', element: page(<StaffPage />) },
          { path: 'staff/ids', element: page(<StaffIdsPage />) },
          { path: 'staff/videos', element: page(<VideosPage />) },
          { path: 'learn/:trackId', element: page(<TrackPage />) },
          { path: 'learn/:trackId/:moduleId', element: page(<ModulePage />) },
          { path: 'learn/:trackId/:moduleId/quiz', element: page(<QuizPage />) },
          { path: 'learn/:trackId/:moduleId/:lessonId', element: page(<LessonPage />) },
          { path: '*', element: page(<NotFoundPage />) },
        ],
      },
    ],
  },
], {
  // "" on academy.luxarnahotel.com and in development
  basename: import.meta.env.BASE_URL.replace(/\/$/, ''),
})

export default function App() {
  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
   } = useRegisterSW({
    // While the app stays open, check for a new version every hour
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return
      setInterval(() => {
        if (registration.installing || !navigator.onLine) return
        void registration.update()
      }, 60 * 60 * 1000)
    },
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
      <InstallBanner />
    </AuthProvider>
  )
}