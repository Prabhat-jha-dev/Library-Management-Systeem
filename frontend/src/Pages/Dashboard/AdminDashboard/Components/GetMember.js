import React, { useContext, useEffect, useState } from 'react'
import "../AdminDashboard.css"
import axios from "axios"
import { Dropdown } from 'semantic-ui-react'
import '../../MemberDashboard/MemberDashboard.css'
import moment from "moment"
import { API_URL } from '../../../../apiBase'
import { AuthContext } from '../../../../Context/AuthContext'

function GetMember() {
    const { user } = useContext(AuthContext)

    const [allMembersOptions, setAllMembersOptions] = useState(null)
    const [memberId, setMemberId] = useState(null)
    const [memberDetails, setMemberDetails] = useState(null)
    const [allBooksOptions, setAllBooksOptions] = useState([])
    const [selectedBookId, setSelectedBookId] = useState("")
    const [fromDate, setFromDate] = useState("")
    const [toDate, setToDate] = useState("")
    const [actionLoading, setActionLoading] = useState(false)
    const [activatingId, setActivatingId] = useState("")

    const formatDate = (value) => {
        const [year, month, day] = value.split("-")
        return `${month}/${day}/${year}`
    }

    const getMemberDetails = async (id) => {
        if (id !== null) {
            try {
                const response = await axios.get(API_URL + "api/users/getuser/" + id)
                setMemberDetails(response.data)
            }
            catch {
                console.log("Error in fetching the member details")
            }
        }
    }

    //Fetch Members
    useEffect(() => {
        const getMembers = async () => {
            try {
                const response = await axios.get(API_URL + "api/users/allmembers")
                setAllMembersOptions(response.data.map((member) => (
                    { value: `${member?._id}`, text: `${member?.userType === "Student" ? `${member?.userFullName}[${member?.admissionId}]` : `${member?.userFullName}[${member?.employeeId}]`}` }
                )))
            }
            catch (err) {
                console.log(err)
            }
        }
        getMembers()
    }, [])


    useEffect(() => {
        getMemberDetails(memberId)
    }, [memberId])

    useEffect(() => {
        const getBooks = async () => {
            try {
                const response = await axios.get(API_URL + "api/books/allbooks")
                setAllBooksOptions(response.data.map((book) => ({
                    value: `${book._id}`,
                    text: `${book.bookName} [${book.bookCountAvailable ?? 0}]`,
                })))
            }
            catch (err) {
                console.log(err)
            }
        }
        getBooks()
    }, [])

    const activateReservation = async (transactionId) => {
        try {
            setActivatingId(transactionId)
            await axios.put(API_URL + "api/transactions/update-transaction/" + transactionId, {
                transactionType: "Issued",
                isAdmin: user.isAdmin,
            })
            await getMemberDetails(memberId)
            alert("Reservation activated")
        }
        catch (err) {
            alert(err?.response?.data || "Unable to activate reservation")
        }
        finally {
            setActivatingId("")
        }
    }

    const addActiveBookForUser = async (e) => {
        e.preventDefault()
        if (!memberId || !selectedBookId || !fromDate || !toDate) {
            alert("Select member, book and dates")
            return
        }

        try {
            setActionLoading(true)
            const [memberRes, bookRes] = await Promise.all([
                axios.get(API_URL + "api/users/getuser/" + memberId),
                axios.get(API_URL + "api/books/getbook/" + selectedBookId),
            ])

            if ((bookRes.data.bookCountAvailable ?? 0) <= 0) {
                alert("No copies available")
                return
            }

            const txRes = await axios.post(API_URL + "api/transactions/add-transaction", {
                bookId: selectedBookId,
                borrowerId: memberId,
                borrowerName: memberRes.data.userFullName,
                bookName: bookRes.data.bookName,
                transactionType: "Issued",
                fromDate: formatDate(fromDate),
                toDate: formatDate(toDate),
                isAdmin: user.isAdmin,
            })

            await axios.put(API_URL + `api/users/${txRes.data._id}/move-to-activetransactions`, {
                userId: memberId,
                isAdmin: user.isAdmin,
            })

            await axios.put(API_URL + "api/books/updatebook/" + selectedBookId, {
                isAdmin: user.isAdmin,
                bookCountAvailable: Number(bookRes.data.bookCountAvailable || 0) - 1,
            })

            await getMemberDetails(memberId)
            setSelectedBookId("")
            setFromDate("")
            setToDate("")
            alert("Active book added successfully")
        }
        catch (err) {
            alert(err?.response?.data || "Unable to add active book")
        }
        finally {
            setActionLoading(false)
        }
    }


    return (
        <div>
            <div className='semanticdropdown getmember-dropdown'>
                <Dropdown
                    placeholder='Select Member'
                    fluid
                    search
                    selection
                    value={memberId}
                    options={allMembersOptions}
                    onChange={(event, data) => setMemberId(data.value)}
                />
            </div>

            <form className='transaction-form' style={memberId === null ? { display: "none" } : { marginTop: "8px" }} onSubmit={addActiveBookForUser}>
                <p className="dashboard-option-title" style={{ marginTop: "8px" }}>Add Active Book For Member</p>
                <div className="dashboard-title-line"></div>
                <label className="transaction-form-label" htmlFor="book">Book</label><br />
                <div className='semanticdropdown'>
                    <Dropdown
                        placeholder='Select Book'
                        fluid
                        search
                        selection
                        value={selectedBookId}
                        options={allBooksOptions}
                        onChange={(event, data) => setSelectedBookId(data.value)}
                    />
                </div>
                <label className="transaction-form-label" htmlFor="fromDate">From Date</label><br />
                <input className='addbook-form-input' type='date' value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                <label className="transaction-form-label" htmlFor="toDate">To Date</label><br />
                <input className='addbook-form-input' type='date' value={toDate} onChange={(e) => setToDate(e.target.value)} />
                <br />
                <button type='submit' className='btn-ui member-action-btn' disabled={actionLoading}>
                    {actionLoading ? 'Adding...' : 'Add Active Book'}
                </button>
            </form>

            <div style={memberId === null ? { display: "none" } : {}}>
                <div className="member-profile-content" id="profile@member" style={memberId === null ? { display: "none" } : {}}>
                    <div className="user-details-topbar">
                        <img className="user-profileimage" src="./assets/images/Profile.png" alt=""></img>
                        <div className="user-info">
                            <p className="user-name">{memberDetails?.userFullName}</p>
                            <p className="user-id">{memberDetails?.userType === "Student" ? memberDetails?.admissionId : memberDetails?.employeeId}</p>
                            <p className="user-email">{memberDetails?.email}</p>
                            <p className="user-phone">{memberDetails?.mobileNumber}</p>
                        </div>
                    </div>
                    <div className="user-details-specific">
                        <div className="specific-left">
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                <p style={{ display: "flex", flex: "0.5", flexDirection: "column" }}>
                                    <span style={{ fontSize: "18px" }}>
                                        <b>Age</b>
                                    </span>
                                    <span style={{ fontSize: "16px" }}>
                                    {memberDetails?.age}
                                    </span>
                                </p>
                                <p style={{ display: "flex", flex: "0.5", flexDirection: "column" }}>
                                    <span style={{ fontSize: "18px" }}>
                                        <b>Gender</b>
                                    </span>
                                    <span style={{ fontSize: "16px" }}>
                                    {memberDetails?.gender}
                                    </span>
                                </p>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "30px" }}>
                                <p style={{ display: "flex", flex: "0.5", flexDirection: "column" }}>
                                    <span style={{ fontSize: "18px" }}>
                                        <b>DOB</b>
                                    </span>
                                    <span style={{ fontSize: "16px" }}>
                                        {memberDetails?.dob}
                                    </span>
                                </p>
                                <p style={{ display: "flex", flex: "0.5", flexDirection: "column" }}>
                                    <span style={{ fontSize: "18px" }}>
                                        <b>Address</b>
                                    </span>
                                    <span style={{ fontSize: "16px" }}>
                                        {memberDetails?.address}
                                    </span>
                                </p>
                            </div>
                        </div>
                        <div className="specific-right">
                            <div style={{ display: "flex", flexDirection: "column", flex: "0.5" }}>
                                <p style={{ fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}><b>Points</b></p>
                                <p style={{ fontSize: "25px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "15px" }}>540</p>
                            </div>
                            <div className="dashboard-title-line"></div>
                            <div style={{ display: "flex", flexDirection: "column", flex: "0.5" }}>
                                <p style={{ fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}><b>Rank</b></p>
                                <p style={{ fontSize: "25px", fontWeight: "500", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "15px" }}>{memberDetails?.points}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="member-activebooks-content" id="activebooks@member">
                    <p style={{ fontWeight: "bold", fontSize: "22px", marginTop: "22px", marginBottom: "22px" }}>Issued</p>
                    <table className="activebooks-table">
                        <tr>
                            <th>S.No</th>
                            <th>Book-Name</th>
                            <th>From Date</th>
                            <th>To Date</th>
                            <th>Fine</th>
                        </tr>
                        {
                            memberDetails?.activeTransactions?.filter((data) => {
                                return data.transactionType === "Issued"
                            }).map((data, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{data.bookName}</td>
                                        <td>{data.fromDate}</td>
                                        <td>{data.toDate}</td>
                                        <td>{(Math.floor((Date.parse(moment(new Date()).format("MM/DD/YYYY")) - Date.parse(data.toDate)) / 86400000)) <= 0 ? 0 : (Math.floor((Date.parse(moment(new Date()).format("MM/DD/YYYY")) - Date.parse(data.toDate)) / 86400000)) * 10}</td>
                                    </tr>
                                )
                            })
                        }
                    </table>
                </div>

                <div className="member-reservedbooks-content" id="reservedbooks@member">
                    <p style={{ fontWeight: "bold", fontSize: "22px", marginTop: "22px", marginBottom: "22px" }}>Reserved</p>
                    <table className="activebooks-table">
                        <tr>
                            <th>S.No</th>
                            <th>Book-Name</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Action</th>
                        </tr>
                        {
                            memberDetails?.activeTransactions?.filter((data) => {
                                return data.transactionType === "Reserved"
                            }).map((data, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{index+1}</td>
                                        <td>{data.bookName}</td>
                                        <td>{data.fromDate}</td>
                                        <td>{data.toDate}</td>
                                        <td>
                                            <button
                                                type='button'
                                                className='btn-ui member-action-btn'
                                                disabled={activatingId === data._id}
                                                onClick={() => activateReservation(data._id)}
                                            >
                                                {activatingId === data._id ? 'Activating...' : 'Activate'}
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </table>
                </div>
                <div className="member-history-content" id="history@member">
                    <p style={{ fontWeight: "bold", fontSize: "22px", marginTop: "22px", marginBottom: "22px" }}>History</p>
                    <table className="activebooks-table">
                        <tr>
                            <th>S.No</th>
                            <th>Book-Name</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Return Date</th>
                        </tr>
                        {
                            memberDetails?.prevTransactions?.map((data, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{index+1}</td>
                                        <td>{data.bookName}</td>
                                        <td>{data.fromDate}</td>
                                        <td>{data.toDate}</td>
                                        <td>{data.returnDate}</td>
                                    </tr>
                                )
                            })
                        }
                    </table>
                </div>
            </div>
        </div>
    )
}

export default GetMember
