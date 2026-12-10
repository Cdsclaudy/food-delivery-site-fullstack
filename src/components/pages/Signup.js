import { Component } from "react";
import Navbar from "../blocks/navbar";
import Sigport from "../blocks/sigport";

class Signup extends Component
{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div className="Signup">
                <Navbar handler={this.props.handler} getter={this.props.getter}></Navbar>
                <Sigport></Sigport>
            </div>
        )
    }
}

export default Signup;