import { Component } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

class Navbar extends Component {
    reset = () => {
        if (this.props.handler) {
            this.props.handler("user", "");
            this.props.handler("type", "");
        } else {
            localStorage.removeItem("user");
            localStorage.removeItem("type");
            window.location.assign("/");
        }
    };

    render() {
        const user = this.props.getter ? this.props.getter("user") : localStorage.getItem("user");
        const signedIn = Boolean(user);

        return (
            <header className="Navbar">
                <Link to={signedIn ? "/postlog" : "/"} className="nav-brand" aria-label="Food4Thought home">
                    <span className="nav-mark">F<span>4</span>T</span>
                    <span className="nav-brand-copy"><strong>food4thought</strong><small>GOOD FOOD, DELIVERED</small></span>
                </Link>
                <nav className="nav-actions" aria-label="Main navigation">
                    {signedIn ? <>
                        <Link className="nav-link" to="/postlog">Dashboard</Link>
                        <Link className="nav-link" to="/curord">Orders</Link>
                        <Link className="nav-profile" to="/profile"><span className="nav-avatar">{String(user).charAt(0).toUpperCase()}</span><span>{user}</span></Link>
                        <button type="button" className="nav-logout" onClick={this.reset}>Sign out</button>
                    </> : <>
                        <Link className="nav-link" to="/login">Log in</Link>
                        <Link className="nav-cta" to="/signup">Create account <span aria-hidden="true">↗</span></Link>
                    </>}
                </nav>
            </header>
        );
    }
}

export default Navbar;
