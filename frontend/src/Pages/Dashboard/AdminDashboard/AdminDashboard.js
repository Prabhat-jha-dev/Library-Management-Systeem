import React, { useContext, useEffect, useState } from 'react'
import "./AdminDashboard.css"
import AddTransaction from './Components/AddTransaction'
import AddMember from './Components/AddMember'
import AddBook from './Components/AddBook';

import LibraryBooksIcon from '@material-ui/icons/LibraryBooks';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import BookIcon from '@material-ui/icons/Book';
import ReceiptIcon from '@material-ui/icons/Receipt';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import DoubleArrowIcon from '@material-ui/icons/DoubleArrow';
import { IconButton } from '@material-ui/core';
import CloseIcon from '@material-ui/icons/Close';
import AccountBoxIcon from '@material-ui/icons/AccountBox';
import GetMember from './Components/GetMember';
import AssignmentReturnIcon from '@material-ui/icons/AssignmentReturn';
import Return from './Components/Return';
import PowerSettingsNewIcon from '@material-ui/icons/PowerSettingsNew';
import axios from 'axios';
import { API_URL } from '../../../apiBase';
import { AuthContext } from '../../../Context/AuthContext';


/* Semantic UI Dropdown Styles Import */
if (!document.getElementById("semantic-ui-css")) {
    const styleLink = document.createElement("link");
    styleLink.id = "semantic-ui-css";
    styleLink.rel = "stylesheet";
    styleLink.href = "https://cdn.jsdelivr.net/npm/semantic-ui/dist/semantic.min.css";
    document.head.appendChild(styleLink);
}

function AdminDashboard() {

    const [active, setActive] = useState("profile")
    const [sidebar, setSidebar] = useState(false)
    const [summary, setSummary] = useState({
        books: 0,
        members: 0,
        activeTransactions: 0,
        returnedTransactions: 0,
    })
    const [summaryLoading, setSummaryLoading] = useState(true)
    const { user } = useContext(AuthContext)

    useEffect(() => {
        const loadSummary = async () => {
            try {
                const [booksRes, membersRes, txRes] = await Promise.all([
                    axios.get(API_URL + 'api/books/allbooks'),
                    axios.get(API_URL + 'api/users/allmembers'),
                    axios.get(API_URL + 'api/transactions/all-transactions'),
                ])

                const tx = txRes.data || []
                setSummary({
                    books: booksRes.data?.length || 0,
                    members: membersRes.data?.length || 0,
                    activeTransactions: tx.filter((item) => item.transactionStatus === 'Active').length,
                    returnedTransactions: tx.filter((item) => item.transactionStatus === 'Completed').length,
                })
            }
            catch (err) {
                console.log('Unable to load admin summary')
            }
            finally {
                setSummaryLoading(false)
            }
        }
        loadSummary()
    }, [])

    /* Logout Function*/
    const logout = () => {
        localStorage.removeItem("user");
        window.location.reload();
    }

    const renderActiveSection = () => {
        if (active === "profile") {
            return (
                <div className="dashboard-addbooks-content dashboard-section-content">
                    <p className="dashboard-option-title">Admin Overview</p>
                    <div className="dashboard-title-line"></div>
                    <div className='admin-profile-card'>
                        <h3>Welcome, {user?.userFullName || 'Administrator'}</h3>
                        <p>Manage books, members, and transactions from a single control center.</p>
                        <div className='admin-quick-actions'>
                            <button type='button' className='btn-ui' onClick={() => setActive('addbook')}>Add New Book</button>
                            <button type='button' className='btn-ui' onClick={() => setActive('addmember')}>Register Member</button>
                            <button type='button' className='btn-ui' onClick={() => setActive('addtransaction')}>Create Transaction</button>
                        </div>
                    </div>
                </div>
            )
        }
        if (active === "addbook") return <div className="dashboard-section-content"><AddBook /></div>
        if (active === "addtransaction") return <div className="dashboard-section-content"><AddTransaction /></div>
        if (active === "addmember") return <div className="dashboard-section-content"><AddMember /></div>
        if (active === "getmember") return <div className="dashboard-section-content"><GetMember /></div>
        if (active === "returntransaction") return <div className="dashboard-section-content"><Return /></div>

        return (
            <div className="dashboard-empty-state">
                <h3>Section unavailable</h3>
                <p>Please select an option from the sidebar.</p>
            </div>
        )
    }


    return (
        <div className="dashboard">
            <div className="dashboard-card">
                <div className="sidebar-toggler" onClick={() => setSidebar(!sidebar)}>
                    <IconButton>
                        {sidebar ? <CloseIcon style={{ fontSize: 25, color: "rgb(234, 68, 74)" }} /> : <DoubleArrowIcon style={{ fontSize: 25, color: "rgb(234, 68, 74)" }} />}
                    </IconButton>
                </div>

                {/* Sidebar */}
                <div className={sidebar ? "dashboard-options active" : "dashboard-options"}>
                    <div className='dashboard-logo'>
                        <div className="dashboard-brand-icon-wrap">
                            <LibraryBooksIcon className="dashboard-brand-icon" />
                        </div>
                        <p className="logo-name">Library Desk</p>
                        <p className="logo-subtitle">Staff Portal</p>
                    </div>
                    <p className={`dashboard-option ${active === "profile" ? "clicked" : ""}`} onClick={() => { setActive("profile"); setSidebar(false) }}><AccountCircleIcon className='dashboard-option-icon' /> Profile</p>
                    <p className={`dashboard-option ${active === "addbook" ? "clicked" : ""}`} onClick={() => { setActive("addbook"); setSidebar(false) }}><BookIcon className='dashboard-option-icon' />Add Book</p>
                    <p className={`dashboard-option ${active === "addtransaction" ? "clicked" : ""}`} onClick={() => { setActive("addtransaction"); setSidebar(false) }}><ReceiptIcon className='dashboard-option-icon' /> Add Transaction </p>
                    <p className={`dashboard-option ${active === "getmember" ? "clicked" : ""}`} onClick={() => { setActive("getmember"); setSidebar(false) }}><AccountBoxIcon className='dashboard-option-icon' /> Get Member </p>
                    <p className={`dashboard-option ${active === "addmember" ? "clicked" : ""}`} onClick={() => { setActive("addmember"); setSidebar(false) }}><PersonAddIcon className='dashboard-option-icon' /> Add Member </p>
                    <p className={`dashboard-option ${active === "returntransaction" ? "clicked" : ""}`} onClick={() => { setActive("returntransaction"); setSidebar(false) }}><AssignmentReturnIcon className='dashboard-option-icon' /> Return </p>
                    <p className={`dashboard-option logout-option`} onClick={logout}><PowerSettingsNewIcon className='dashboard-option-icon' /> Log out </p>

                </div>
                <div className="dashboard-option-content">
                    <div className="dashboard-overview-strip">
                        <button type='button' className='overview-tile' onClick={() => setActive('addbook')}>
                            <p>Total Books</p>
                            <h3>{summaryLoading ? <span className="count-skeleton" /> : summary.books}</h3>
                        </button>
                        <button type='button' className='overview-tile' onClick={() => setActive('addmember')}>
                            <p>Total Members</p>
                            <h3>{summaryLoading ? <span className="count-skeleton" /> : summary.members}</h3>
                        </button>
                        <button type='button' className='overview-tile' onClick={() => setActive('addtransaction')}>
                            <p>Active Transactions</p>
                            <h3>{summaryLoading ? <span className="count-skeleton" /> : summary.activeTransactions}</h3>
                        </button>
                        <button type='button' className='overview-tile' onClick={() => setActive('returntransaction')}>
                            <p>Returned</p>
                            <h3>{summaryLoading ? <span className="count-skeleton" /> : summary.returnedTransactions}</h3>
                        </button>
                    </div>
                    <div className="dashboard-section active">
                        {renderActiveSection()}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard