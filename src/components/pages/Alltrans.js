import { Component } from "react";
import Navbar from "../blocks/navbar";
import Alltransport from "../blocks/alltransport";

class Alltrans extends Component{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div className="Alltrans">
                <Navbar handler={this.props.handler} getter={this.props.getter}></Navbar>
                <Alltransport handler={this.props.handler} getter={this.props.getter}></Alltransport>
            </div>
        )
    }
}
export default Alltrans;