import { BrowserRouter, Routes, Route } from 'react-router'
import { Toaster } from 'react-hot-toast'
import { LanguageProvider } from './i18n/LanguageContext'
import { Layout } from './components/layout/Layout'
import { AdminLayout } from './components/layout/AdminLayout'
import { AdminGuard } from './routes/AdminGuard'

// Public pages
import HomePage from './pages/home/HomePage'
import EventsPage from './pages/events/EventsPage'
import EventDetailPage from './pages/events/EventDetailPage'
import AboutLayout from './pages/about/AboutLayout'
import AboutUsPage from './pages/about/AboutUsPage'
import LeadershipPage from './pages/about/LeadershipPage'
import MembershipPage from './pages/about/MembershipPage'
import LanguagePage from './pages/learn/LanguagePage'
import ClothesPage from './pages/learn/ClothesPage'
import NewsPage from './pages/news/NewsPage'
import NewsDetailPage from './pages/news/NewsDetailPage'
import NotificationsPage from './pages/notifications/NotificationsPage'
import NotFound from './pages/NotFound'
import ErrorPage from './pages/ErrorPage'

// Auth
import LoginPage from './pages/auth/LoginPage'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminEvents from './pages/admin/AdminEvents'
import AdminCommittee from './pages/admin/AdminCommittee'
import AdminExecutive from './pages/admin/AdminExecutive'
import AdminNews from './pages/admin/AdminNews'
import AdminNotifications from './pages/admin/AdminNotifications'
import AdminSlideshow from './pages/admin/AdminSlideshow'
import AdminLanguage from './pages/admin/AdminLanguage'
import AdminClothing from './pages/admin/AdminClothing'
import AdminMembership from './pages/admin/AdminMembership'
import AdminHistory from './pages/admin/AdminHistory'
import AdminContact from './pages/admin/AdminContact'
import AdminTranslations from './pages/admin/AdminTranslations'

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route element={<Layout />} errorElement={<ErrorPage />}>
            <Route index element={<HomePage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="events/:id" element={<EventDetailPage />} />
            <Route path="about" element={<AboutLayout />}>
              <Route index element={<AboutUsPage />} />
              <Route path="leadership" element={<LeadershipPage />} />
              <Route path="membership" element={<MembershipPage />} />
            </Route>
            <Route path="learn/language" element={<LanguagePage />} />
            <Route path="learn/clothes" element={<ClothesPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="news/:id" element={<NewsDetailPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Auth */}
          <Route path="admin/login" element={<LoginPage />} />

          {/* Admin routes */}
          <Route element={<AdminGuard />}>
            <Route element={<AdminLayout />}>
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="admin/events" element={<AdminEvents />} />
              <Route path="admin/committee" element={<AdminCommittee />} />
              <Route path="admin/executive" element={<AdminExecutive />} />
              <Route path="admin/news" element={<AdminNews />} />
              <Route path="admin/notifications" element={<AdminNotifications />} />
              <Route path="admin/slideshow" element={<AdminSlideshow />} />
              <Route path="admin/language" element={<AdminLanguage />} />
              <Route path="admin/clothing" element={<AdminClothing />} />
              <Route path="admin/membership" element={<AdminMembership />} />
              <Route path="admin/history" element={<AdminHistory />} />
              <Route path="admin/contact" element={<AdminContact />} />
              <Route path="admin/translations" element={<AdminTranslations />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </LanguageProvider>
  )
}
