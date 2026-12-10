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
import A09Advanced from './pages/a/A09Advanced'
import A10Share from './pages/a/A10Share'
import A11Prep from './pages/a/A11Prep'
import A12Navigate from './pages/a/A12Navigate'
import A13Memory from './pages/a/A13Memory'
import A14BookingConfirm from './pages/a/A14BookingConfirm'
import A15MyTrips from './pages/a/A15MyTrips'
import A16MemoryCard from './pages/a/A16MemoryCard'
import A17Settings from './pages/a/A17Settings'
import B01Alert from './pages/b/B01Alert'
import B02Care from './pages/b/B02Care'
import B03Guide from './pages/b/B03Guide'
import B04Report from './pages/b/B04Report'
import B05Emergency from './pages/b/B05Emergency'
import B06NextPlan from './pages/b/B06NextPlan'
import B07Call from './pages/b/B07Call'
import B08Hospital from './pages/b/B08Hospital'
import C01Purpose from './pages/c/C01Purpose'
import C02Locations from './pages/c/C02Locations'
import C03PetConditions from './pages/c/C03PetConditions'
import C04CarTypes from './pages/c/C04CarTypes'
import C05Schedule from './pages/c/C05Schedule'
import C06Checkout from './pages/c/C06Checkout'
import C07Waiting from './pages/c/C07Waiting'
import C08PreBoard from './pages/c/C08PreBoard'
import C09Riding from './pages/c/C09Riding'
import C10DropOff from './pages/c/C10DropOff'
import C11Calm from './pages/c/C11Calm'
import C12Order from './pages/c/C12Order'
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
          <Route path="/a/09" element={<A09Advanced />} />
          <Route path="/a/10" element={<A10Share />} />
          <Route path="/a/11" element={<A11Prep />} />
          <Route path="/a/12" element={<A12Navigate />} />
          <Route path="/a/13" element={<A13Memory />} />
          <Route path="/a/14" element={<A14BookingConfirm />} />
          <Route path="/a/15" element={<A15MyTrips />} />
          <Route path="/a/16/:id?" element={<A16MemoryCard />} />
          <Route path="/a/17" element={<A17Settings />} />
          <Route path="/b/01" element={<B01Alert />} />
          <Route path="/b/02" element={<B02Care />} />
          <Route path="/b/03" element={<B03Guide />} />
          <Route path="/b/04" element={<B04Report />} />
          <Route path="/b/05" element={<B05Emergency />} />
          <Route path="/b/06" element={<B06NextPlan />} />
          <Route path="/b/07" element={<B07Call />} />
          <Route path="/b/08" element={<B08Hospital />} />
          <Route path="/c/01" element={<C01Purpose />} />
          <Route path="/c/02" element={<C02Locations />} />
          <Route path="/c/03" element={<C03PetConditions />} />
          <Route path="/c/04" element={<C04CarTypes />} />
          <Route path="/c/05" element={<C05Schedule />} />
          <Route path="/c/06" element={<C06Checkout />} />
          <Route path="/c/07" element={<C07Waiting />} />
          <Route path="/c/08" element={<C08PreBoard />} />
          <Route path="/c/09" element={<C09Riding />} />
          <Route path="/c/10" element={<C10DropOff />} />
          <Route path="/c/11" element={<C11Calm />} />
          <Route path="/c/12/:id?" element={<C12Order />} />
          <Route path="*" element={<A01Home />} />
        </Routes>
      </HashRouter>
    </AppDataProvider>
  )
}
