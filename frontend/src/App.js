import Home from './Pages/Home';
import Signin from './Pages/Signin'
import { BrowserRouter as Router, Switch, Redirect, Route, useLocation } from "react-router-dom";
import MemberDashboard from './Pages/Dashboard/MemberDashboard/MemberDashboard.js';
import Allbooks from './Pages/Allbooks';
import Header from './Components/Header';
import AdminDashboard from './Pages/Dashboard/AdminDashboard/AdminDashboard.js';
import { useContext } from "react"
import { AuthContext } from "./Context/AuthContext.js"

function AppRoutes() {
  const { user } = useContext(AuthContext)
  const isAuthenticated = Boolean(user && user._id && typeof user.isAdmin === 'boolean')
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth' || location.pathname === '/signin' || location.pathname === '/signup';

  return (
    <>
      {!isAuthPage && isAuthenticated && <Header />}
      <div className={(!isAuthPage && isAuthenticated) ? "App with-header" : "App"}>
        <Switch>
          <Route exact path='/auth'>
            {isAuthenticated ? (user.isAdmin ? <Redirect to='/dashboard@admin' /> : <Redirect to='/dashboard@member' />) : <Signin />}
          </Route>
          <Route exact path='/'>
            {isAuthenticated ? <Home /> : <Redirect to='/auth' />}
          </Route>
          <Route exact path='/signin'>
            <Redirect to='/auth' />
          </Route>
          <Route exact path='/signup'>
            <Redirect to='/auth' />
          </Route>
          <Route exact path='/dashboard@member'>
            {isAuthenticated ? (user.isAdmin === false ? <MemberDashboard /> : <Redirect to='/' />) : <Redirect to='/auth' />}
          </Route>
          <Route exact path='/dashboard@admin'>
            {isAuthenticated ? (user.isAdmin === true ? <AdminDashboard /> : <Redirect to='/' />) : <Redirect to='/auth' />}
          </Route>
          <Route exact path='/books'>
            {isAuthenticated ? <Allbooks /> : <Redirect to='/auth' />}
          </Route>
          <Route path='*'>
            <Redirect to={isAuthenticated ? '/' : '/auth'} />
          </Route>
        </Switch>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;