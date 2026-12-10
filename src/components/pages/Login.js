import { Component } from "react";
import Logport from "../blocks/logport.js";
import Navbar from "../blocks/navbar.js"
import "../styles/Login.css"

class Login extends Component {
    constructor(props)
    {
        super(props);
        console.log(this.props.getter())
    }
    render() {
        return (
            <div className="Login">
                <Navbar getter={this.props.getter} handler={this.props.handler}></Navbar>
                <Logport handler={this.props.handler}></Logport>
            </div>
        )
    }
};

export default Login;