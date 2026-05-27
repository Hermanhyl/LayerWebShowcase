import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Layout } from './components/Layout/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import Home from './pages/Home/Home'
import Firm from './pages/Firm/Firm'
import Practice from './pages/Practice/Practice'
import PracticeDetail from './pages/Practice/PracticeDetail'
import People from './pages/People/People'
import PersonDetail from './pages/People/PersonDetail'
import Insights from './pages/Insights/Insights'
import InsightDetail from './pages/Insights/InsightDetail'
import Contact from './pages/Contact/Contact'
import LegalNotice from './pages/Legal/LegalNotice'
import LegalPrivacy from './pages/Legal/LegalPrivacy'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Layout>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/firm" element={<Firm />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/:slug" element={<PracticeDetail />} />
            <Route path="/people" element={<People />} />
            <Route path="/people/:slug" element={<PersonDetail />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal/notice" element={<LegalNotice />} />
            <Route path="/legal/privacy" element={<LegalPrivacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </>
  )
}
