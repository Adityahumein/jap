import React, {Component} from 'react';
import { BrowserRouter as Router, Route, Link } from "react-router-dom";
import Button from "@material-ui/core/Button"
import "bootstrap/dist/css/bootstrap.min.css";

export default class RecrNavbar extends Component {
    
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div>                
                <nav class="navbar navbar-expand navbar-dark bg-dark">
                    <Link to="/rProfile" class="navbar-brand">Headless Hunt</Link>
                    <div >
                        <ul class="navbar-nav mr-auto">
                            <li className="navbar-item">
                                <Link to="/rDashboard" className="nav-link">My Jobs</Link>
                            </li>
                            <li class="navbar-item">
                                <Link to="/employees" className="nav-link">My Employees</Link>
                            </li>
                            <li class="navbar-item">
                                <Link to="/rProfile" className="nav-link">My Profile</Link>
                            </li> 
                            <li class="navbar-item">
                                <Button onClick={() => {
                                    localStorage.removeItem('token');
                                    localStorage.removeItem('role');
                                  }}>
                                    <Link to="/" className="nav-link">Logout</Link>
                                  </Button>

                            </li>  

                        </ul>
                    </div>
                </nav>
            </div>
        )
    }
}