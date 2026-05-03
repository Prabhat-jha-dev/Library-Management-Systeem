import React, { useCallback, useContext, useEffect, useState } from "react";
import "../AdminDashboard/AdminDashboard.css";
import "./MemberDashboard.css";

import LibraryBooksIcon from "@material-ui/icons/LibraryBooks";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import BookIcon from "@material-ui/icons/Book";
import HistoryIcon from "@material-ui/icons/History";
import LocalLibraryIcon from "@material-ui/icons/LocalLibrary";
import PowerSettingsNewIcon from "@material-ui/icons/PowerSettingsNew";
import CloseIcon from "@material-ui/icons/Close";
import DoubleArrowIcon from "@material-ui/icons/DoubleArrow";
import { IconButton } from "@material-ui/core";
import { AuthContext } from "../../../Context/AuthContext";
import axios from "axios";
import moment from "moment";
import { API_URL } from '../../../apiBase';

function MemberDashboard() {
  const [active, setActive] = useState("profile");
  const [sidebar, setSidebar] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cancelingReservationId, setCancelingReservationId] = useState("");

  const { user } = useContext(AuthContext);
  const [memberDetails, setMemberDetails] = useState(null);

  const getMemberDetails = useCallback(async () => {
    try {
      const response = await axios.get(
        API_URL + "api/users/getuser/" + user._id
      );
      setMemberDetails(response.data);
    } catch (err) {
      console.log("Error in fetching the member details");
    } finally {
      setIsLoading(false);
    }
  }, [user?._id]);

  useEffect(() => {
    if (user?._id) {
      getMemberDetails();
    }
  }, [user, getMemberDetails]);

  const activeTransactions =
    memberDetails?.activeTransactions?.filter(
      (data) =>
        data.transactionType === "Issued" && data.transactionStatus === "Active"
    ) || [];
  const reservedTransactions =
    memberDetails?.activeTransactions?.filter(
      (data) =>
        data.transactionType === "Reserved" && data.transactionStatus === "Active"
    ) || [];
  const prevTransactions = memberDetails?.prevTransactions || [];

  const cancelReservation = async (transactionId) => {
    try {
      setCancelingReservationId(transactionId);
      await axios.put(API_URL + "api/transactions/cancel-reservation/" + transactionId, {
        userId: user._id,
        isAdmin: user?.isAdmin,
      });
      await getMemberDetails();
      alert("Reservation cancelled successfully");
    } catch (err) {
      alert(err?.response?.data || "Unable to cancel reservation");
    } finally {
      setCancelingReservationId("");
    }
  };

  const renderEmptyState = (title, description) => (
    <div className="dashboard-empty-state member-empty-state">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );

  const renderMemberSection = () => {
    if (isLoading) {
      return (
        <div className="member-profile-content dashboard-section-content">
          <div className="skeleton-card" />
          <div className="skeleton-grid">
            <div className="skeleton-card" />
            <div className="skeleton-card" />
          </div>
        </div>
      );
    }

    if (active === "profile") {
      return (
        <div className="member-profile-content dashboard-section-content">
          <p className="member-dashboard-heading">Member Profile</p>
          <div className="dashboard-title-line"></div>
          <div className="user-details-topbar">
            <img
              className="user-profileimage"
              src="./assets/images/Profile.png"
              alt=""
            ></img>
            <div className="user-info">
              <p className="user-name">{memberDetails?.userFullName || "Member"}</p>
              <p className="user-id">
                {memberDetails?.userType === "Student"
                  ? memberDetails?.admissionId
                  : memberDetails?.employeeId}
              </p>
              <p className="user-email">{memberDetails?.email}</p>
              <p className="user-phone">{memberDetails?.mobileNumber}</p>
            </div>
          </div>
          <div className="user-details-specific">
            <div className="specific-left">
              <div className="specific-left-top">
                <p className="specific-left-topic">
                  <span className="specific-label">Age</span>
                  <span className="specific-value">{memberDetails?.age || "-"}</span>
                </p>
                <p className="specific-left-topic">
                  <span className="specific-label">Gender</span>
                  <span className="specific-value">{memberDetails?.gender || "-"}</span>
                </p>
              </div>
              <div className="specific-left-bottom">
                <p className="specific-left-topic">
                  <span className="specific-label">DOB</span>
                  <span className="specific-value">{memberDetails?.dob || "-"}</span>
                </p>
                <p className="specific-left-topic">
                  <span className="specific-label">Address</span>
                  <span className="specific-value">{memberDetails?.address || "-"}</span>
                </p>
              </div>
            </div>
            <div className="specific-right">
              <div className="specific-right-top">
                <p className="specific-right-topic">Current Points</p>
                <p className="specific-big-number">{memberDetails?.points || 0}</p>
              </div>
              <div className="dashboard-title-line"></div>
              <div className="specific-right-bottom">
                <p className="specific-right-topic">Profile Type</p>
                <p className="specific-big-number">{memberDetails?.userType || "Member"}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (active === "active") {
      return (
        <div className="member-activebooks-content dashboard-section-content">
          <p className="member-dashboard-heading">Issued</p>
          {activeTransactions.length === 0 ? (
            renderEmptyState("No issued books", "You currently have no active issued books.")
          ) : (
            <table className="activebooks-table">
              <tr>
                <th>S.No</th>
                <th>Book-Name</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Fine</th>
              </tr>
              {activeTransactions.map((data, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{data.bookName}</td>
                    <td>{data.fromDate}</td>
                    <td>{data.toDate}</td>
                    <td>
                      {Math.floor(
                        (Date.parse(moment(new Date()).format("MM/DD/YYYY")) -
                          Date.parse(data.toDate)) /
                          86400000
                      ) <= 0
                        ? 0
                        : Math.floor(
                            (Date.parse(moment(new Date()).format("MM/DD/YYYY")) -
                              Date.parse(data.toDate)) /
                              86400000
                          ) * 10}
                    </td>
                  </tr>
                );
              })}
            </table>
          )}
        </div>
      );
    }

    if (active === "reserved") {
      return (
        <div className="member-reservedbooks-content dashboard-section-content">
          <p className="member-dashboard-heading">Reserved</p>
          {reservedTransactions.length === 0 ? (
            renderEmptyState("No reservations", "Reserve a book from the catalog to see it here.")
          ) : (
            <table className="activebooks-table">
              <tr>
                <th>S.No</th>
                <th>Book-Name</th>
                <th>From</th>
                <th>To</th>
                <th>Action</th>
              </tr>
              {reservedTransactions.map((data, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{data.bookName}</td>
                    <td>{data.fromDate}</td>
                    <td>{data.toDate}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-ui reservation-cancel-btn"
                        disabled={cancelingReservationId === data._id}
                        onClick={() => cancelReservation(data._id)}
                      >
                        {cancelingReservationId === data._id ? "Cancelling..." : "Cancel"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </table>
          )}
        </div>
      );
    }

    if (active === "history") {
      return (
        <div className="member-history-content dashboard-section-content">
          <p className="member-dashboard-heading">History</p>
          {prevTransactions.length === 0 ? (
            renderEmptyState("No history yet", "Returned books will appear in your history.")
          ) : (
            <table className="activebooks-table">
              <tr>
                <th>S.No</th>
                <th>Book-Name</th>
                <th>From</th>
                <th>To</th>
                <th>Return Date</th>
              </tr>
              {prevTransactions.map((data, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{data.bookName}</td>
                    <td>{data.fromDate}</td>
                    <td>{data.toDate}</td>
                    <td>{data.returnDate}</td>
                  </tr>
                );
              })}
            </table>
          )}
        </div>
      );
    }

    return renderEmptyState("Section unavailable", "Select a different dashboard section.");
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <div className="sidebar-toggler" onClick={() => setSidebar(!sidebar)}>
          <IconButton>
            {sidebar ? (
              <CloseIcon style={{ fontSize: 25, color: "rgb(234, 68, 74)" }} />
            ) : (
              <DoubleArrowIcon
                style={{ fontSize: 25, color: "rgb(234, 68, 74)" }}
              />
            )}
          </IconButton>
        </div>
        <div
          className={sidebar ? "dashboard-options active" : "dashboard-options"}
        >
          <div className="dashboard-logo">
            <div className="dashboard-brand-icon-wrap">
              <LibraryBooksIcon className="dashboard-brand-icon" />
            </div>
            <p className="logo-name">Library Desk</p>
            <p className="logo-subtitle">Member Portal</p>
          </div>
          <p
            className={`dashboard-option ${
              active === "profile" ? "clicked" : ""
            }`}
            onClick={() => {
              setActive("profile");
              setSidebar(false);
            }}
          >
            <AccountCircleIcon className="dashboard-option-icon" /> Profile
          </p>
          <p
            className={`dashboard-option ${
              active === "active" ? "clicked" : ""
            }`}
            onClick={() => {
              setActive("active");
              setSidebar(false);
            }}
          >
            <LocalLibraryIcon className="dashboard-option-icon" /> Active
          </p>
          <p
            className={`dashboard-option ${
              active === "reserved" ? "clicked" : ""
            }`}
            onClick={() => {
              setActive("reserved");
              setSidebar(false);
            }}
          >
            <BookIcon className="dashboard-option-icon" /> Reserved
          </p>
          <p
            className={`dashboard-option ${
              active === "history" ? "clicked" : ""
            }`}
            onClick={() => {
              setActive("history");
              setSidebar(false);
            }}
          >
            <HistoryIcon className="dashboard-option-icon" /> History
          </p>
          <p
            className="dashboard-option logout-option"
            onClick={() => {
              logout();
              setSidebar(false);
            }}
          >
            <PowerSettingsNewIcon className="dashboard-option-icon" /> Log out{" "}
          </p>
        </div>

        <div className="dashboard-option-content">
          <div className="dashboard-overview-strip">
            <button type="button" className="overview-tile" onClick={() => setActive("active")}>
              <p>Issued</p>
              <h3>{isLoading ? <span className="count-skeleton" /> : activeTransactions.length}</h3>
            </button>
            <button type="button" className="overview-tile" onClick={() => setActive("reserved")}>
              <p>Reserved</p>
              <h3>{isLoading ? <span className="count-skeleton" /> : reservedTransactions.length}</h3>
            </button>
            <button type="button" className="overview-tile" onClick={() => setActive("history")}>
              <p>Completed</p>
              <h3>{isLoading ? <span className="count-skeleton" /> : prevTransactions.length}</h3>
            </button>
            <button type="button" className="overview-tile" onClick={() => setActive("profile")}>
              <p>Points</p>
              <h3>{isLoading ? <span className="count-skeleton" /> : memberDetails?.points || 0}</h3>
            </button>
          </div>
          <div className="dashboard-section active">
            {renderMemberSection()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberDashboard;
