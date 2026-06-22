import { useState } from "react"
import api from "../api"
import { useNavigate } from "react-router-dom"
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants"

function LoginForm() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [errorPopup, setErrorPopup] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try{
            console.log("Test Test Test")
            const res = await api.post("/api/token/", {email, password})
            
            console.log(res)

            localStorage.setItem(ACCESS_TOKEN, res.data.access);
            localStorage.setItem(REFRESH_TOKEN, res.data.refresh);

            navigate("/")
        }catch (error){
            if (error.response) {
            // 1. Server responded with a status code outside 2xx range
            console.error("Data:", error.response.data);
            console.error("Status:", error.response.status);
            console.error("Headers:", error.response.headers);
            if (error.response.data["detail"] === "No active account found with the given credentials"){
                setErrorPopup(true)
            }
            } else if (error.request) {
            // 2. Request was made but no response was received
            console.error("No response received:", error.request);
            alert("No server response received.")
            } else {
            console.error("Error setting up request:", error.message);
            }
        }finally {
            setLoading(false)
        }
    }

    return (
        
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4">
    <div className="w-full max-w-md">
        <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white/95 px-8 py-8 shadow-2xl border border-slate-200"
        >
        <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-500">
            Sign in to continue
            </p>
        </div>

        <div className="mb-5">
            <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-slate-700"
            >
            Email
            </label>

            <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
        </div>

        <div className="mb-6">
            <label
            htmlFor="password"
            className="mb-2 block text-sm font-semibold text-slate-700"
            >
            Password
            </label>

            <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
        </div>

        {errorPopup && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            No valid account found with those credentials.
            </div>
        )}

        <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {loading ? "Signing in..." : "Sign In"}
        </button>
        
            <div className="text-center">
                <p className="mt-2 text-sm text-slate-500">Not signed up yet?{" "} <a href="/register" className="text-blue-400">Register Here</a> </p>            
            </div>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
        © OurCompanyNameHere
        </p>
    </div>
    </div>
        
    )

        
}

export default LoginForm