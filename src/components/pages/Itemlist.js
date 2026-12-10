import { Component } from "react";
import Itemli from "../blocks/itemli";
import Navbar from "../blocks/navbar";

class Itemlist extends Component{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div className="Itemlist">
                <Navbar handler={this.props.handler} getter={this.props.getter}/>
                <Itemli handler={this.props.handler} getter={this.props.getter}/>
            </div>
        )
    }
}

export default Itemlist