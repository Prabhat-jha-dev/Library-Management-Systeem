import React, { useContext, useEffect, useState } from 'react'
import "../AdminDashboard.css"
import axios from "axios"
import { Dropdown } from 'semantic-ui-react'
import '../../MemberDashboard/MemberDashboard.css'
import moment from "moment"
import { AuthContext } from '../../../../Context/AuthContext'
import { API_URL } from '../../../../apiBase'


function Return() {

    const { user } = useContext(AuthContext)

    const [allTransactions, setAllTransactions] = useState([])
    const [ExecutionStatus, setExecutionStatus] = useState(null) /* For triggering the tabledata to be updated */ 

    const [allMembersOptions, setAllMembersOptions] = useState(null)
    const [borrowerId, setBorrowerId] = useState(null)


    //Fetching all Members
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


    /* Getting all active transactions */
    useEffect(()=>{
        const getAllTransactions = async () =>{
            try{
                const response = await axios.get(API_URL+"api/transactions/all-transactions")
                setAllTransactions(response.data.sort((a, b) => Date.parse(a.toDate) - Date.parse(b.toDate)))
                setExecutionStatus(null)
            }
            catch(err){
                console.log(err)
            }
        }
        getAllTransactions()
    },[ExecutionStatus])


    const returnBook = async (transactionId,borrowerId,bookId,due) =>{
        try{
            /* Setting return date and transactionStatus to completed */
            await axios.put(API_URL+"api/transactions/update-transaction/"+transactionId,{
                isAdmin:user.isAdmin,
                transactionStatus:"Completed",
                returnDate:moment(new Date()).format("MM/DD/YYYY")
            })

            /* Getting borrower points alreadt existed */
            const borrowerdata = await axios.get(API_URL+"api/users/getuser/"+borrowerId)
            const points = borrowerdata.data.points

            /* If the number of days after dueDate is greater than zero then decreasing points by 10 else increase by 10*/
            if(due > 0){
                await axios.put(API_URL+"api/users/updateuser/"+borrowerId,{
                    points:points-10,
                    isAdmin: user.isAdmin
                })
            }
            else if(due<=0){
                await axios.put(API_URL+"api/users/updateuser/"+borrowerId,{
                    points:points+10,
                    isAdmin: user.isAdmin
                })
            }

            const book_details = await axios.get(API_URL+"api/books/getbook/"+bookId)
            await axios.put(API_URL+"api/books/updatebook/"+bookId,{
                isAdmin:user.isAdmin,
                bookCountAvailable:book_details.data.bookCountAvailable + 1
            })

            /* Pulling out the transaction id from user active Transactions and pushing to Prev Transactions */
            await axios.put(API_URL + `api/users/${transactionId}/move-to-prevtransactions`, {
                userId: borrowerId,
                isAdmin: user.isAdmin
            })

            setExecutionStatus(Date.now());
            alert("Book returned to the library successfully")
        }
        catch(err){
            alert(err?.response?.data || "Unable to return the book")
        }
    }

    const convertToIssue = async (transactionId) => {
        try{
            await axios.put(API_URL+"api/transactions/update-transaction/"+transactionId,{
                transactionType:"Issued",
                isAdmin:user.isAdmin
            })
            setExecutionStatus(Date.now());
            alert("Book issued succesfully 🎆")
        }
        catch(err){
            alert(err?.response?.data || "Unable to convert reservation to issue")
        }
    }


    return (
        <div>
            <div className='semanticdropdown returnbook-dropdown'>
                <Dropdown
                    placeholder='Select Member'
                    fluid
                    search
                    selection
                    value={borrowerId}
                    options={allMembersOptions}
                    onChange={(event, data) => setBorrowerId(data.value)}
                />
            </div>
            <p className="dashboard-option-title">Issued</p>
            <table className="admindashboard-table">
                    <tr>
                        <th>Book Name</th>
                        <th>Borrower Name</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th>Fine</th>
                        <th></th>
                    </tr>
                    {
                        allTransactions?.filter((data)=>{
                            if(borrowerId === null){
                                return data.transactionType === "Issued" && data.transactionStatus === "Active"
                            }
                            else{
                                return data.borrowerId === borrowerId && data.transactionType === "Issued" && data.transactionStatus === "Active"
                            }
                        }).map((data, index) => {
                            return (
                                <tr key={index}>
                                    <td>{data.bookName}</td>
                                    <td>{data.borrowerName}</td>
                                    <td>{data.fromDate}</td>
                                    <td>{data.toDate}</td>
                                    <td>{(Math.floor(( Date.parse(moment(new Date()).format("MM/DD/YYYY")) - Date.parse(data.toDate) ) / 86400000)) <= 0 ? 0 : (Math.floor(( Date.parse(moment(new Date()).format("MM/DD/YYYY")) - Date.parse(data.toDate) ) / 86400000))*10}</td>
                                    <td><button onClick={()=>{returnBook(data._id,data.borrowerId,data.bookId,(Math.floor(( Date.parse(moment(new Date()).format("MM/DD/YYYY")) - Date.parse(data.toDate) ) / 86400000)))}}>Return</button></td>
                                </tr>
                            )
                        })
                    }
                </table>
                <p className="dashboard-option-title">Reserved</p>
            <table className="admindashboard-table">
                    <tr>
                        <th>Book Name</th>
                        <th>Borrower Name</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th></th>
                    </tr>
                    {
                        allTransactions?.filter((data)=>{
                            if(borrowerId === null){
                                return data.transactionType === "Reserved" && data.transactionStatus === "Active"
                            }
                            else{
                                return data.borrowerId === borrowerId && data.transactionType === "Reserved" && data.transactionStatus === "Active"
                            }
                        }).map((data, index) => {
                            return (
                                <tr key={index}>
                                    <td>{data.bookName}</td>
                                    <td>{data.borrowerName}</td>
                                    <td>{data.fromDate}</td>
                                    <td>{data.toDate}</td>
                                    <td><button onClick={()=>{convertToIssue(data._id)}}>Convert</button></td>
                                </tr>
                            )
                        })
                    }
                </table>
                <p className="dashboard-option-title">Returned</p>
                <table className="admindashboard-table">
                    <tr>
                        <th>Book Name</th>
                        <th>Borrower Name</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th>Returned On</th>
                    </tr>
                    {
                        allTransactions?.filter((data)=>{
                            if(borrowerId === null){
                                return data.transactionStatus === "Completed"
                            }
                            else{
                                return data.borrowerId === borrowerId && data.transactionStatus === "Completed"
                            }
                        }).map((data, index) => {
                            return (
                                <tr key={index}>
                                    <td>{data.bookName}</td>
                                    <td>{data.borrowerName}</td>
                                    <td>{data.fromDate}</td>
                                    <td>{data.toDate}</td>
                                    <td>{data.returnDate || "--"}</td>
                                </tr>
                            )
                        })
                    }
                </table>
        </div>
    )
}

export default Return
