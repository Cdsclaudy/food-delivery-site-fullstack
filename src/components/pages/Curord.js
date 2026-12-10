import { Component } from "react";
import Navbar from "../blocks/navbar";
import Curport from "../blocks/curport";

class Curord extends Component{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div className="Curord">
                <Navbar handler={this.props.handler} getter={this.props.getter}></Navbar>
                <Curport handler={this.props.handler} getter={this.props.getter}></Curport>
            </div>
        )
    }
}

export default Curord;