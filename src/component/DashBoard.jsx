import { Link } from "react-router-dom";
import { Outlet } from 'react-router-dom';
function DashBoard(){
    return(
        <div>
        <h2> DashBoard</h2>
        <nav>
            <Link to="profile">Profile</Link>
            <Link to="settings">Settings</Link>
        </nav>
        <Outlet></Outlet>
        </div>
    )
}
export default DashBoard;
