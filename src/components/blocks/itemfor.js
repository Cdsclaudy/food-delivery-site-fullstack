import { Component } from "react";
import './itemfor.css';
import axios from "axios";

class Itemfor extends Component{
    constructor(props)
    {
        super(props);
        this.chaItemfor=this.chaItemfor.bind(this)
        this.Itemfor=this.Itemfor.bind(this)
        this.state={dname:"",ingredients:"",price:"",dtype:0,restorid:0}
    }
    chaItemfor(req){
        this.setState({[req.target.name]:req.target.value});
        console.log(this.state)
    }
    Itemfor(ev){
        ev.preventDefault();
        const data=this.state
        axios.post('http://localhost:3002/api/itemsub',data)
        .then((d)=>{
            console.log(d.data)
            if(d.data=="works")
            {
                window.location.replace("/postlog")
            }
        })
    }
    componentDidMount(){
        const data={uname:this.props.getter("user")}
        axios.post('http://localhost:3002/api/allresto',data)
        .then((d)=>{
            console.log(data)
            var x=document.getElementById("restorid")
            let optdef=document.createElement('option')
            x.appendChild(optdef)
            d.data.forEach(element => {
                let opt=document.createElement('option')
                opt.id=element["R_id"]
                opt.name="restorid"
                opt.value=element["R_id"]
                opt.textContent=element["RName"]
                x.appendChild(opt)
            });
        })
    }
    render()
    {
        return(
            <div className="itemfor">
                 <div className="container-fluid">
                    <div className="row itemforro">
                        <div className="col-sm-4"></div>
                        <div className="itemforbo col-sm-4">
                            <form onSubmit={this.Itemfor}>
                                <div className="itemfortit">DISH CREATION</div>
                                <div>
                                    <div className="fgroup">
                                        <label for="dname">Enter Dish Name:</label>
                                        <input name="dname" type="text" onChange={this.chaItemfor}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="ingredients">Enter Ingredients:</label>
                                        <textarea name="ingredients" rows="1" cols="20"  onChange={this.chaItemfor}></textarea>
                                    </div>
                                    <div className="fgroup">
                                        <label for="price">Enter Price:</label>
                                        <input type="number" name="price" min="0.00" onChange={this.chaItemfor}/> 
                                    </div>
                                     <div className="fgroup">
                                        <label for="restorid">Which Restaurant do you want to add to:</label>
                                        <select name="restorid" id="restorid" onChange={this.chaItemfor}>
                                        </select> 
                                    </div> 
                                    <div className="fgroup">
                                        <label for="dtype">Enter Account Type:</label>
                                        <select name="dtype" onChange={this.chaItemfor}>
                                            <option value="0">Veg</option>
                                            <option value="1">Non Veg</option>
                                        </select>
                                    </div>
                                    <button type="submit" className="itemforbut">SUBMIT</button>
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

export default Itemfor;