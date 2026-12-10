import { Component } from "react";
import "./sigport.css"
import axios from 'axios'
import { redirect } from "react-router-dom";

class Sigport extends Component
{
    constructor(props)
    {
        super(props)
        this.state={uname:"",pass:"",name:"",ph_no:"",DOB:"",utype:"1",address:""}
        this.redir=""
        this.Sigup=this.Sigup.bind(this)
        this.chaSigup=this.chaSigup.bind(this)
    }

    chaSigup(req){
        this.setState({[req.target.name]:req.target.value});
        console.log(this.state)
    }

    Sigup(ev){
        ev.preventDefault();
        const data=this.state
        axios.post('http://localhost:3002/api/create/',data).then((d)=>{
            console.log(d)
            if(d.data=="Works"){
                alert("Account has been created")
                window.location.replace("/login")
            }
            else {
                alert("Username exists")
            }
        })
    }
    render()
    {
        return(
            <div className="sigport">
                <div className="container-fluid">
                    <div className="row sigro">
                        <div className="col-sm-4"></div>
                        <div className="sigbo col-sm-4">
                            <form onSubmit={this.Sigup} target="none" method="post">
                                <div className="sigtit">SIGNUP</div>
                                <div>
                                    <div className="fgroup">
                                        <label for="uname">Enter Username:</label>
                                        <input name="uname" type="text" onChange={this.chaSigup}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="name">Enter Name:</label>
                                        <input name="name" type="text" onChange={this.chaSigup}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="pass">Enter Password:</label>
                                        <input name="pass" type="password" onChange={this.chaSigup}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="ph_no">Enter your phone number:</label>
                                        <input type="tel" name="ph_no" pattern="[0-9]{1}[0-9]{9}" onChange={this.chaSigup}/> 
                                    </div>
                                    <div className="fgroup">
                                        <label for="DOB">Enter your Date of Birth:</label>
                                        <input type="date" name="DOB" onChange={this.chaSigup}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="utype">Enter Account Type:</label>
                                        <select name="utype" onChange={this.chaSigup}>
                                            <option value="1">Customer</option>
                                            <option value="2">Restaurant Owner</option>
                                            <option value="3">Delivery Personnel</option>
                                        </select>
                                    </div>
                                    <div className="fgroup">
                                        <label for="address">Enter Address:</label>
                                        <textarea name="address" rows="1" cols="20"  onChange={this.chaSigup}></textarea>
                                    </div>
                                    <button type="submit" className="signinbut">SUBMIT</button>
                                </div>
                            </form>
                            <a href="/login">Login</a>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Sigport;