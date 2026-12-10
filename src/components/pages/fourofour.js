import { Component } from "react";
import Navbar from "../blocks/navbar.js"
import "../styles/fourofour.css";

class FOF extends Component 
{
    render()
    {
        return(
            <div className="404">
                <Navbar></Navbar>
                <div className="fobo container-fluid">
                    <div className="row">
                        <div className="col-sm-4"></div>
                        <div className="fouro col-sm-4">
                            404 NOT FOUND!
                            <br></br>
                            <img src={require("../../assets/f4t.png")}></img>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default FOF;