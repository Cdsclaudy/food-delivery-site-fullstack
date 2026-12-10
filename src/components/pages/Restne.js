import { Component } from "react"
import Navbar from "../blocks/navbar";
import Restfor from "../blocks/restfor";

class Restne extends Component{
    constructor(props)
    {
        super(props);
    }
    render()
    {
        return(
            <div className="Restne">
                <Navbar handler={this.props.handler} getter={this.props.getter}></Navbar>
                <Restfor getter={this.props.getter} handler={this.props.handler}></Restfor>
            </div>
        )
    }
}

export default Restne;