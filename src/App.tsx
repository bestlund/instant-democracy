import { useEffect, type ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { DeviceFrame } from './components/DeviceFrame'
import { StoreProvider, useStore } from './data/store'
import { S1_ID } from './data/seed'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import PostIssue from './screens/PostIssue'
import IssueScreen from './screens/Issue'
import Notifications from './screens/Notifications'

// HashRouter (D16): links like /#/issue/bus-polo-ii work on Vercel and any
// static host without rewrite rules, and refreshing never gives a 404.

/** Everything except onboarding needs you to have picked your city first. */
function Onboarded({ children }: { children: ReactNode }) {
  const { state } = useStore()
  return state.onboarded ? children : <Navigate to="/welcome" replace />
}

/** /#/reset: the same as "Reset demo", for testing on a phone. */
function Reset() {
  const { dispatch } = useStore()
  const navigate = useNavigate()
  useEffect(() => {
    dispatch({ type: 'reset' })
    navigate('/welcome', { replace: true })
  }, [dispatch, navigate])
  return null
}

/** /#/close-vote: the same as "Close the city vote" (D27), for testing on a phone. */
function CloseVote() {
  const { dispatch } = useStore()
  const navigate = useNavigate()
  useEffect(() => {
    dispatch({ type: 'closeVote', issueId: S1_ID, at: Date.now() })
    navigate('/', { replace: true })
  }, [dispatch, navigate])
  return null
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <DeviceFrame>
          <Routes>
            <Route path="/welcome" element={<Onboarding />} />
            <Route path="/" element={<Onboarded><Home /></Onboarded>} />
            <Route path="/new" element={<Onboarded><PostIssue /></Onboarded>} />
            <Route path="/issue/:issueId" element={<Onboarded><IssueScreen /></Onboarded>} />
            <Route path="/notifications" element={<Onboarded><Notifications /></Onboarded>} />
            <Route path="/reset" element={<Reset />} />
            <Route path="/close-vote" element={<CloseVote />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DeviceFrame>
      </HashRouter>
    </StoreProvider>
  )
}
