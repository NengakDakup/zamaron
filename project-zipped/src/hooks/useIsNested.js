import { useLocation } from 'react-router-dom'

export const useIsNested = () => {
    const location = useLocation()
    return location.pathname.startsWith('/dashboard/')
}
