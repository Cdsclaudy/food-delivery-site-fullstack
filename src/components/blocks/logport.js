import { Component } from "react";
import "./logport.css"
import axios from 'axios'

class Logport extends Component {
    constructor(props)
    {
        super(props)
        this.state={uname:"",upass:""}
        this.chaLogin=this.chaLogin.bind(this)
        this.Login=this.Login.bind(this)
    }

    chaLogin(req){
        this.setState({[req.target.name]:req.target.value});
        console.log(this.state)
    }

    Login(ev){
        ev.preventDefault();
        const data=this.state
        axios.post('http://localhost:3002/api/login/',data).then((d)=>{
            if(d.data.length>0)
            {
                this.props.handler("user",d.data[0].Uname)
                this.props.handler("type",d.data[0].u_type)
                console.log(d.data[0].Uname)
            }
            else
            {
                alert("User not found try again")
            }
        })
        // .then(()=>{
        //     window.location.assign('/')
        // })
        // window.location.replace('/')
    }
    render() {
        return (
            <div className="Logport">
                <div className='logro container-fluid'>
                    <div className='row'>
                        <div className="col-sm-4"></div>
                        <div className="logbo col-sm-4">
                            <form onSubmit={this.Login}>
                                <div className="logtit">LOGIN</div>
                                <div>
                                    <div className="fgroup">
                                        <label for="uname">Enter Username:</label>
                                        <input type="text" name="uname" onChange={this.chaLogin}></input>
                                    </div>
                                    <div className="fgroup">
                                        <label for="upass">Enter Password:</label>
                                        <input type="password" name="upass" onChange={this.chaLogin}></input>
                                    </div>
                                    <button type="submit" className="loginbut">SUBMIT</button>
                                </div>
                            </form>
                            <a href="/signup">Sign Up</a>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Logport;