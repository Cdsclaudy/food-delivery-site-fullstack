import { Component } from "react";
import Navbar from "../blocks/navbar";
import Personal from "../blocks/personal";

class Profile extends Component
{
    render()
    {
        return(
            <div className="Profile">
                <Navbar getter={this.props.getter} handler={this.props.handler}></Navbar>
                <Personal getter={this.props.getter} handler={this.props.handler}></Personal>
            </div>
        )
    }
}

export default Profile;