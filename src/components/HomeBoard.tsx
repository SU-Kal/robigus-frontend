import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import api from "../api"
import { useState, useEffect  } from "react"

function HomeBoard() {
    const [foundUser, setFoundUser] = useState(null)
    const [hasCompany, setHasCompany] = useState(null)
    const [user, setUser] = useState()
    const [reportsFound, setReportsFound] = useState(false)
    const [reports, setReports] = useState()

    useEffect(() => {
        fetchUser().catch(() => setFoundUser(false))
        fetchReports().catch(() => setReportsFound(false))
    }, [])

    const fetchUser = async () => {
        const res = await api.get("/api/users/me/")
        console.log(res.data)

        setUser(res.data)
        setFoundUser(true)
        setHasCompany(res.data.company !== null)
    }

    const fetchReports = async () =>{
        console.log("Reports gotten....")
    }

    return(
        foundUser? 
        <div>
            <p>Hello {user["name"]}! Welcome to your homepage!</p>
            <div>
                {hasCompany}
                <h1>Your reports:</h1>
                :
                <h1>You have no registered company. To see reports reach out to an administrator.</h1>



            </div>
            
        </div>
        :
        <div>
            <p>Loading....</p>
        </div>
    )
}

export default HomeBoard