import { Navigate, Outlet } from "react-router-dom";

 interface ProtectedRouteProps{
    isAuth: boolean;
}

export default function ProtectedRoute(props:ProtectedRouteProps){
    const {isAuth} = props
    if(isAuth) return <Outlet />
    return <Navigate to='/login'/>
   
}