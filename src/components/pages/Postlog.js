import { Component } from "react";
import Navbar from "../blocks/navbar";
import Postport from "../blocks/postport";

class Postlog extends Component
{
    constructor(props)
    {
        super(props);
    }
    render()
    {
        return(
            <div className="Postlog">
                <Navbar getter={this.props.getter} handler={this.props.handler}></Navbar>
                <Postport getter={this.props.getter} handler={this.props.handler}/>
            </div>
        )
    }
}

export default Postlog;