import { Component } from "react";
import Navbar from "../blocks/navbar";
import Restli from "../blocks/restli";

class Restlist extends Component
{
    constructor(props)
    {
        super(props);
    }
    render()
    {
        return(
            <div className="Restlist">
                <Navbar getter={this.props.getter} handler={this.props.handler}/>
                <Restli getter={this.props.getter} handler={this.props.handler}/>
            </div>
        )
    }
}

export default Restlist;