import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import api from "../api"
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants"
import { useState, useEffect  } from "react"

function StaffRoute({children}) {
    const [isAuthorized, setIsAuthorized] = useState(null)
    const [isStaff, setIsStaff] = useState(null)

    useEffect(() => {
        auth().catch(() => setIsAuthorized(false))
        staffCheck().catch(() => setIsStaff(false))
    }, [])

    const refreshToken = async () => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN)
        try{ 
            // Refresh our token
            const res = await api.post("/api/token/refresh/", {
                refresh: refreshToken
            }); 

            // If it's valid, set access token from refresh and authorisation
            if (res.status === 200){
                localStorage.setItem(ACCESS_TOKEN, res.data.access)
                setIsAuthorized(true)
            } else {
                setIsAuthorized(false)
            }


        } catch (error){
            console.log(error)
            setIsAuthorized(false)
        }
    };

const auth = async () => {
    const token = localStorage.getItem(ACCESS_TOKEN)

    if (!token) {
        setIsAuthorized(false)
        return
    }

    try {
        const decoded = jwtDecode(token)
        const tokenExpiration = decoded.exp
        const now = Date.now() / 1000

        if (tokenExpiration < now) {
            await refreshToken()
        } else {
            setIsAuthorized(true)
        }
    } catch (error) {
        console.log(error)
        setIsAuthorized(false)
    }
}

const staffCheck = async() => {
    const res = await api.get("/api/users/me/staff/")
    if (res.data["staff"] === true){
        setIsStaff(true)
    }else{
        setIsStaff(false)
    }

}

    if (isStaff === null) { // Loading screen
        return <div>Loading...</div>
    }

    return isStaff ? children : <Navigate to ="/"/> // Return to home if not staff
}

export default StaffRoute