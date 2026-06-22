import { useState } from "react"
import api from "../api"
import { useNavigate } from "react-router-dom"
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants"

function RegisterForm() {
    const [email, setEmail] = useState("")
    const [name, setName] = useState("")
    const [number, setNumber] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [errorPopup, setErrorPopup] = useState(false)
    const [errorText, setErrorText] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        // TODO: Make this a cookie with http only
        try{

            if (password != confirmPassword){
                setErrorText("Passwords do not match.")
                setErrorPopup(true)
                setLoading(false)
                return
            }

            localStorage.clear();
            const res = await api.post("/api/users/register/", {email, name, number : number.replace(/\D/g, ""), password})
            
            console.log(res)

            navigate("/login")
        }catch (error){
            if (error.response) {
            // 1. Server responded with a status code outside 2xx range
            console.error("Data:", error.response.data);
            console.error("Status:", error.response.status);
            console.error("Headers:", error.response.headers);
            try{
                
            }catch{

            }
            
            if (error.response.data["detail"] === "Error "){
                setErrorPopup(true)
            }
            else if (error.response.data.hasOwnProperty('email')){
                setErrorText("User with this email already exists.")
                setErrorPopup(true)
            }
            else if (error.response.data.hasOwnProperty('number')){
                setErrorText("Phone number is not a valid 10 digit number.")
                setErrorPopup(true)
            }
            } else if (error.request) {
            // 2. Request was made but no response was received
            console.error("No response received:", error.request);
            setErrorText("Error communicating with server. If this persists contact administration.")
            setErrorPopup(true)
            } else {
            console.error("Error setting up request:", error.message);
            setErrorText("Error.")
            setErrorPopup(true)
            }
        }finally {
            setLoading(false)
        }
    }

    const formatPhoneNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);

    if (digits.length <= 3) {
        return digits ? `(${digits}` : "";
    }

    if (digits.length <= 6) {
        return `(${digits.slice(0, 3)})-${digits.slice(3)}`;
    }

    return `(${digits.slice(0, 3)})-${digits.slice(3, 6)}-${digits.slice(6)}`;
    };

    return (
        
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4">
        <div className="w-full max-w-md">
        <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white/95 px-8 py-8 shadow-2xl border border-slate-200"
        >
            <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
            <p className="mt-2 text-sm text-slate-500">
                Register to get started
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

            <div className="mb-5">
            <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                Name
            </label>

            <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            </div>

            <div className="mb-5">
            <label
                htmlFor="number"
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                Phone Number
            </label>

            <input
            id="number"
            type="tel"
            value={number}
            onChange={(e) => setNumber(formatPhoneNumber(e.target.value))}
            placeholder="(000)-000-0000"
            autoComplete="tel"
            inputMode="numeric"
            maxLength={14}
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
                placeholder="Create a password"
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            
            </div>

            <div className="mb-6">
            <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-slate-700"
            >
                Re-enter your password
            </label>

            <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
            
            </div>

            {errorPopup && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {errorText}
            </div>
            )}

            <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
            {loading ? "Creating account..." : "Register"}
            </button>

            <div className="text-center">
            <p className="mt-2 text-sm text-slate-500">
                Already have an account?{" "}
                <a href="/login" className="text-blue-400 hover:text-blue-500">
                Sign in here
                </a>
            </p>
            </div>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
            © OurCompanyNameHere
        </p>
        </div>
    </div>
    );
            


        
}

export default RegisterForm