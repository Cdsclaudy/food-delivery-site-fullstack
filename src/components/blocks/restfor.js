import axios from "axios";
import { Component } from "react";
import './restfor.css';

class Restfor extends Component{
    constructor(props)
    {
        super(props);
        this.chaRestfor=this.chaRestfor.bind(this)
        this.Restfor=this.Restfor.bind(this)
        this.state={rname:"",ph_no:"",address:"",uname:this.props.getter("user")}
    }
    chaRestfor(req){
        this.setState({[req.target.name]:req.target.value});
        console.log(this.state)
    }
    Restfor(ev){
        ev.preventDefault();
        const data=this.state
        axios.post('http://localhost:3002/api/restsub',data)
        .then((d)=>{
            console.log(d.data)
            if(d.data=="works")
            {
                window.location.replace("/postlog")
            }
        })
    }
    render()
    {
        return(
            <div className="restfor">
                 <div className="container-fluid">
                    <div className="row restforro">
                        <div className="col-sm-4"></div>
                        <div className="restforbo col-sm-4">
                            <form onSubmit={this.Restfor}>
                                <div className="restfortit">RESTAURANT CREATION</div>
                                <div>
                                    <div className="fgroup">
                                        <label for="rname">Enter Restaurant Name:</label>
                                        <input name="rname" type="text" onChange={this.chaRestfor}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="ph_no">Enter Phone number:</label>
                                        <input type="tel" name="ph_no" pattern="[0-9]{1}[0-9]{9}" onChange={this.chaRestfor}/> 
                                    </div>
                                    <div className="fgroup">
                                        <label for="address">Enter Address:</label>
                                        <textarea name="address" rows="1" cols="20"  onChange={this.chaRestfor}></textarea>
                                    </div>
                                    <button type="submit" className="restforbut">SUBMIT</button>
                                </div>
                            </form>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Restfor;