import React, { useContext, useState } from 'react'
import { useEffect } from 'react'
import './Signin.css'
import axios from 'axios'
import { AuthContext } from '../Context/AuthContext.js'
import Switch from '@material-ui/core/Switch';
import { API_URL } from '../apiBase';

function Signin() {
    const [mode, setMode] = useState("signin")
    const [isStudent, setIsStudent] = useState(true)
    const [admissionId, setAdmissionId] = useState("")
    const [employeeId,setEmployeeId] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [healthError, setHealthError] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [signupData, setSignupData] = useState({
        userFullName: "",
        email: "",
        mobileNumber: "",
        password: "",
        userType: "Student",
        admissionId: "",
        employeeId: "",
        age: "18",
        gender: "Male",
        dob: "2000-01-01",
        address: "",
    })

    const { dispatch } = useContext(AuthContext)


    useEffect(() => {
        const getHealth = async () => {
            try {
                await axios.get(API_URL + "api/health")
            }
            catch {
                setHealthError("Unable to reach backend service.")
            }
        }
        getHealth()
    }, [])


    const loginCall = async (userCredential, dispatch) => {
        dispatch({ type: "LOGIN_START" });
        try {
            setIsSubmitting(true)
            setError("")
            setSuccess("")
            const res = await axios.post(API_URL+"api/auth/signin", userCredential);
            dispatch({ type: "LOGIN_SUCCESS", payload: res.data });
        }
        catch (err) {
            dispatch({ type: "LOGIN_FAILURE", payload: err })
            const message = err?.response?.data?.message || "Wrong Password Or Username"
            setError(message)
        }
        finally {
            setIsSubmitting(false)
        }
    }

    const handleForm = (e) => {
        e.preventDefault()
        isStudent
        ? loginCall({ admissionId, password }, dispatch)
        : loginCall({ employeeId,password }, dispatch)
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        try {
            setIsSubmitting(true)
            await axios.post(API_URL + "api/auth/register", {
                userType: signupData.userType,
                userFullName: signupData.userFullName,
                admissionId: signupData.userType === "Student" ? signupData.admissionId : "",
                employeeId: signupData.userType === "Staff" ? signupData.employeeId : "",
                age: Number(signupData.age),
                dob: signupData.dob,
                gender: signupData.gender,
                address: signupData.address,
                mobileNumber: signupData.mobileNumber,
                email: signupData.email,
                password: signupData.password,
                isAdmin: false,
            })

            setSuccess("Account created. You are now signed in.")
            if (signupData.userType === "Student") {
                setIsStudent(true)
                await loginCall({ admissionId: signupData.admissionId, password: signupData.password }, dispatch)
            }
            else {
                setIsStudent(false)
                await loginCall({ employeeId: signupData.employeeId, password: signupData.password }, dispatch)
            }
        }
        catch (err) {
            setError(err?.response?.data?.message || "Signup failed. Please check your details.")
        }
        finally {
            setIsSubmitting(false)
        }
    }

    const updateSignupData = (key, value) => {
        setSignupData((prev) => ({ ...prev, [key]: value }))
    }

    return (
        <div className='signin-container'>
            <div className="signin-card">
                <div className='auth-tabs'>
                    <button className={mode === "signin" ? "auth-tab active" : "auth-tab"} onClick={() => { setMode("signin"); setError(""); setSuccess("") }} type="button">Sign In</button>
                    <button className={mode === "signup" ? "auth-tab active" : "auth-tab"} onClick={() => { setMode("signup"); setError(""); setSuccess("") }} type="button">Sign Up</button>
                </div>

                <form onSubmit={mode === "signin" ? handleForm : handleSignup}>
                    <h2 className="signin-title"> {mode === "signin" ? "Log in to continue" : "Create your account"}</h2>
                    {healthError && <p className='signin-badge danger'>{healthError}</p>}
                    <p className="line"></p>

                    {mode === "signin" && (
                        <div className="persontype-question">
                            <p>Are you a Staff member ?</p>
                            <Switch
                                checked={!isStudent}
                                onChange={() => setIsStudent(!isStudent)}
                                color="primary"
                            />
                        </div>
                    )}

                    {mode === "signup" && (
                        <div className='signup-grid'>
                            <label><b>Full Name</b></label>
                            <input className='signin-textbox' value={signupData.userFullName} required onChange={(e) => updateSignupData("userFullName", e.target.value)} />

                            <label><b>Email</b></label>
                            <input className='signin-textbox' type='email' value={signupData.email} required onChange={(e) => updateSignupData("email", e.target.value)} />

                            <label><b>Mobile Number</b></label>
                            <input className='signin-textbox' value={signupData.mobileNumber} required onChange={(e) => updateSignupData("mobileNumber", e.target.value)} />

                            <label><b>User Type</b></label>
                            <select className='signin-textbox' value={signupData.userType} onChange={(e) => updateSignupData("userType", e.target.value)}>
                                <option value="Student">Student</option>
                                <option value="Staff">Staff</option>
                            </select>

                            {signupData.userType === "Student" ? (
                                <>
                                    <label><b>Admission ID</b></label>
                                    <input className='signin-textbox' value={signupData.admissionId} required onChange={(e) => updateSignupData("admissionId", e.target.value)} />
                                </>
                            ) : (
                                <>
                                    <label><b>Employee ID</b></label>
                                    <input className='signin-textbox' value={signupData.employeeId} required onChange={(e) => updateSignupData("employeeId", e.target.value)} />
                                </>
                            )}

                            <label><b>Age</b></label>
                            <input className='signin-textbox' type='number' min='5' value={signupData.age} required onChange={(e) => updateSignupData("age", e.target.value)} />

                            <label><b>DOB</b></label>
                            <input className='signin-textbox' type='date' value={signupData.dob} required onChange={(e) => updateSignupData("dob", e.target.value)} />

                            <label><b>Gender</b></label>
                            <select className='signin-textbox' value={signupData.gender} onChange={(e) => updateSignupData("gender", e.target.value)}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>

                            <label><b>Address</b></label>
                            <input className='signin-textbox' value={signupData.address} required onChange={(e) => updateSignupData("address", e.target.value)} />

                            <label><b>Password</b></label>
                            <input className='signin-textbox' type='password' minLength='6' value={signupData.password} required onChange={(e) => updateSignupData("password", e.target.value)} />
                        </div>
                    )}

                    <div className="error-message"><p>{error}</p></div>
                    {success && <div className="success-message"><p>{success}</p></div>}

                    <div className="signin-fields">
                        {mode === "signin" && (
                            <>
                                <label htmlFor={isStudent?"admissionId":"employeeId"}> <b>{isStudent?"Admission ID":"Employee ID"}</b></label>
                                <input className='signin-textbox' type="text" value={isStudent ? admissionId : employeeId} placeholder={isStudent?"Enter Admission ID":"Enter Employee ID"} name={isStudent?"admissionId":"employeeId"} required onChange={(e) => { isStudent?setAdmissionId(e.target.value):setEmployeeId(e.target.value) }}/>
                                <label htmlFor="password"><b>Password</b></label>
                                <input className='signin-textbox' type="password" value={password} minLength='6' placeholder="Enter Password" name="psw" required onChange={(e) => { setPassword(e.target.value) }} />
                            </>
                        )}
                        </div>
                    <button className="signin-button" disabled={isSubmitting}>{mode === "signin" ? "Log In" : "Create Account"}</button>
                </form>
                <div className='signup-option'>
                    <p className="signup-question">{mode === "signin" ? "New here? Use Sign Up to create your account." : "Already registered? Switch to Sign In."}</p>
                </div>
            </div>
        </div>
    )
}

export default Signin