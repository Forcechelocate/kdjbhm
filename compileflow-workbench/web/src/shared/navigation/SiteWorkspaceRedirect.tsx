// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Navigate, useLocation } from 'react-router-dom'

import { ROUTES } from './routes'

export function SiteWorkspaceRedirect() {
  const { search, hash } = useLocation()
  return <Navigate replace to={{ pathname: ROUTES.BUILD, search, hash }} />
}
