import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AppDataProvider } from './store/AppData'
import A01Home from './pages/a/A01Home'
import A02PetProfile from './pages/a/A02PetProfile'
import A03SharedTrips from './pages/a/A03SharedTrips'
import A04Explore from './pages/a/A04Explore'
import A05PlaceInfo from './pages/a/A05PlaceInfo'
import A06Booking from './pages/a/A06Booking'
import A07Destination from './pages/a/A07Destination'
import A08TripPlan from './pages/a/A08TripPlan'
import A11Prep from './pages/a/A11Prep'
import A12Navigate from './pages/a/A12Navigate'
import A12_1Arrival from './pages/a/A12_1Arrival'
import A13Memory from './pages/a/A13Memory'
import A14BookingConfirm from './pages/a/A14BookingConfirm'
import A15MyTrips from './pages/a/A15MyTrips'
import A16MemoryCard from './pages/a/A16MemoryCard'
import A17Settings from './pages/a/A17Settings'
import A18AltRoute from './pages/a/A18AltRoute'
import A21Memories from './pages/a/A21Memories'
import A22YearReview from './pages/a/A22YearReview'
import A23Walkway from './pages/a/A23Walkway'
import Tutorial from './pages/t/Tutorial'
import B01Alert from './pages/b/B01Alert'
import B02Care from './pages/b/B02Care'
import B03Guide from './pages/b/B03Guide'
import B04Report from './pages/b/B04Report'
import B05Emergency from './pages/b/B05Emergency'
import B06NextPlan from './pages/b/B06NextPlan'
import B07Call from './pages/b/B07Call'
import B08Hospital from './pages/b/B08Hospital'
import B02Problems from './pages/b/B02Problems'
import B09NavConfirm from './pages/b/B09NavConfirm'
import B10ToHospital from './pages/b/B10ToHospital'
import B11MedicalRecord from './pages/b/B11MedicalRecord'
import ScreenIndex from './pages/ScreenIndex'
import { ResearchTracker } from './research/ResearchTracker'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <AppDataProvider>
      <HashRouter>
        <ScrollTop />
        <ResearchTracker />
        <Routes>
          <Route path="/" element={<A01Home />} />
          <Route path="/screens" element={<ScreenIndex />} />
          <Route path="/a/01" element={<A01Home />} />
          <Route path="/a/02" element={<A02PetProfile />} />
          <Route path="/a/03" element={<A03SharedTrips />} />
          <Route path="/a/04" element={<A04Explore />} />
          <Route path="/a/05/:id?" element={<A05PlaceInfo />} />
          <Route path="/a/06/:id?" element={<A06Booking />} />
          <Route path="/a/07" element={<A07Destination />} />
          <Route path="/a/08" element={<A08TripPlan />} />
          <Route path="/a/11" element={<A11Prep />} />
          <Route path="/a/12" element={<A12Navigate />} />
          <Route path="/a/12-1" element={<A12_1Arrival />} />
          <Route path="/a/13" element={<A13Memory />} />
          <Route path="/a/14" element={<A14BookingConfirm />} />
          <Route path="/a/15" element={<A15MyTrips />} />
          <Route path="/a/16/:id?" element={<A16MemoryCard />} />
          <Route path="/a/17" element={<A17Settings />} />
          <Route path="/a/18" element={<A18AltRoute />} />
          <Route path="/a/21" element={<A21Memories />} />
          <Route path="/a/22" element={<A22YearReview />} />
          <Route path="/a/23" element={<A23Walkway />} />
          <Route path="/t/:step" element={<Tutorial />} />
          <Route path="/b/01" element={<B01Alert />} />
          <Route path="/b/02" element={<B02Care />} />
          <Route path="/b/02/:category" element={<B02Problems />} />
          <Route path="/b/03/:problem?" element={<B03Guide />} />
          <Route path="/b/04" element={<B04Report />} />
          <Route path="/b/05" element={<B05Emergency />} />
          <Route path="/b/06" element={<B06NextPlan />} />
          <Route path="/b/07/:hospital?" element={<B07Call />} />
          <Route path="/b/08/:hospital?" element={<B08Hospital />} />
          <Route path="/b/09/:hospital?" element={<B09NavConfirm />} />
          <Route path="/b/10/:hospital?" element={<B10ToHospital />} />
          <Route path="/b/11/:hospital?" element={<B11MedicalRecord />} />
          <Route path="*" element={<A01Home />} />
        </Routes>
      </HashRouter>
    </AppDataProvider>
  )
}
