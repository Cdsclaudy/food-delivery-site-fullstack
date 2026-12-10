import { Component } from "react"
import Navbar from "../blocks/navbar";
import Itemfor from "../blocks/itemfor";

class Itemne extends Component{
    constructor(props)
    {
        super(props);
        this.props.getter("user")
    }
    render()
    {
        return(
            <div className="Itemne">
                <Navbar handler={this.props.handler} getter={this.props.getter}></Navbar>
                <Itemfor handler={this.props.handler} getter={this.props.getter}></Itemfor>
            </div>
        )
    }
}

export default Itemne;