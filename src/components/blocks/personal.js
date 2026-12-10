import axios from "axios";
import { Component } from "react";
import "./personal.css"


class Personal extends Component {
    constructor(props) {
        super(props)
        this.state = { "uname": "", "name": "", "phno": "", "address": "", pass: "", query: "" }
        this.PassCha = this.PassCha.bind(this)
        this.PassChaSe = this.PassChaSe.bind(this)
        this.QueryHa = this.QueryHa.bind(this)
    }
    componentDidMount() {
        const data = { "uname": this.props.getter("user"), "type": this.props.getter("type") }
        axios.post("http://localhost:3002/api/uprof/", data).then((d) => {
            this.setState({ "uname": d.data[0]["Uname"], "name": d.data[0]["Name"], "phno": d.data[0]["Phone_no"], "address": d.data[0]["Address"] })
        })
        axios.post("http://localhost:3002/api/mytrans/", data).then((d) => {
            let x = document.getElementById("mytransa")
            if (d.data.length == 0) {
                let tr = document.createElement("tr")
                let td = document.createElement("td")
                td.textContent = "NO TRANSACTIONS FOUND!"
                if (this.props.getter("type") == 1 || this.props.getter("type") == 3) {
                    td.colSpan = 9
                }
                else {
                    td.colSpan = 10
                }
                tr.appendChild(td)
                x.appendChild(tr)
            }
            else if (this.props.getter("type") == 1) {
                d.data.forEach((Element) => {
                    let tr = document.createElement("tr")
                    let td1 = document.createElement("td")
                    td1.textContent = Element["O_id"]
                    tr.appendChild(td1)
                    let td2 = document.createElement("td")
                    td2.textContent = Element["RName"]
                    tr.appendChild(td2)
                    let td3 = document.createElement("td")
                    td3.textContent = Element["D_Name"]
                    tr.appendChild(td3)
                    let td4 = document.createElement("td")
                    td4.textContent = Element["Price"]
                    tr.appendChild(td4)
                    let td5 = document.createElement("td")
                    td5.textContent = Element["Quantity"]
                    tr.appendChild(td5)
                    let td6 = document.createElement("td")
                    td6.textContent = Element["TPrice"]
                    tr.appendChild(td6)
                    let td7 = document.createElement("td")
                    td7.textContent = Element["Del_id"] ? Element["Del_id"] : "N/A"
                    tr.appendChild(td7)
                    let td8 = document.createElement("td")
                    if (Element["Status"] == 4) {
                        td8.textContent = "Rejected"
                    }
                    else if (Element["Status"] == 3) {
                        td8.textContent = "Delivered"
                    }
                    tr.appendChild(td8)
                    let td9 = document.createElement("td")
                    td9.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                    tr.appendChild(td9)
                    x.appendChild(tr)
                })
            }
            else if (this.props.getter("type") == 2) {
                d.data.forEach((Element) => {
                    let tr = document.createElement("tr")
                    let td1 = document.createElement("td")
                    td1.textContent = Element["O_id"]
                    tr.appendChild(td1)
                    let td2 = document.createElement("td")
                    td2.textContent = Element["RName"]
                    tr.appendChild(td2)
                    let td3 = document.createElement("td")
                    td3.textContent = Element["D_Name"]
                    tr.appendChild(td3)
                    let td4 = document.createElement("td")
                    td4.textContent = Element["Price"]
                    tr.appendChild(td4)
                    let td5 = document.createElement("td")
                    td5.textContent = Element["Quantity"]
                    tr.appendChild(td5)
                    let td6 = document.createElement("td")
                    td6.textContent = Element["TPrice"]
                    tr.appendChild(td6)
                    let td7 = document.createElement("td")
                    td7.textContent = Element["Del_id"] ? Element["Del_id"] : "N/A"
                    tr.appendChild(td7)
                    let td10 = document.createElement("td")
                    td10.textContent = Element["U_id"]
                    tr.appendChild(td10)
                    let td8 = document.createElement("td")
                    if (Element["Status"] == 4) {
                        td8.textContent = "Rejected"
                    }
                    else if (Element["Status"] == 3) {
                        td8.textContent = "Delivered"
                    }
                    tr.appendChild(td8)
                    let td9 = document.createElement("td")
                    td9.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                    tr.appendChild(td9)
                    x.appendChild(tr)
                })
            }
            else {
                d.data.forEach((Element) => {
                    let tr = document.createElement("tr")
                    let td1 = document.createElement("td")
                    td1.textContent = Element["O_id"]
                    tr.appendChild(td1)
                    let td2 = document.createElement("td")
                    td2.textContent = Element["RName"]
                    tr.appendChild(td2)
                    let td7 = document.createElement("td")
                    td7.textContent = Element["U_id"]
                    tr.appendChild(td7)
                    let td4 = document.createElement("td")
                    td4.textContent = Element["Address"]
                    tr.appendChild(td4)
                    let td8 = document.createElement("td")
                    if (Element["Status"] == 4) {
                        td8.textContent = "Rejected"
                    }
                    else if (Element["Status"] == 3) {
                        td8.textContent = "Delivered"
                    }
                    tr.appendChild(td8)
                    let td9 = document.createElement("td")
                    td9.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                    tr.appendChild(td9)
                    x.appendChild(tr)
                })
            }
        })
    }
    PassCha(req) {
        this.setState({ [req.target.name]: req.target.value });
        console.log(this.state)
    }
    PassChaSe(ev) {
        ev.preventDefault()
        const data = { "uname": this.props.getter("user"), "pass": this.state.pass }
        axios.post("http://localhost:3002/api/passcha", data).then((d) => {
            console.log(d.data)
            alert("Password has been changed")
            window.location.replace('/profile')
        })
    }
    QueryHa(ev) {
        ev.preventDefault()
        const data = { "query": this.state.query }
        axios.post("http://localhost:3002/api/queryha", data).then((d) => {
            let x = document.getElementById("queryhan")
            var tr = document.createElement("tr")
            console.log(d)
            if (d.data.length == 0) {
                var tr = document.createElement("tr")
                var td = document.createElement("th")
                td.textContent="No O/P for this operation"
                tr.appendChild(td)
                x.appendChild(tr)
            }
            else if(!d.data.length) {
                for (var subel in d.data) {
                    var td = document.createElement("th")
                    td.textContent = subel
                    tr.appendChild(td)
                }
                x.appendChild(tr)
                var tr = document.createElement("tr")
                for (var subel in d.data) {
                    var td = document.createElement("td")
                    td.textContent = d.data[subel]
                    tr.appendChild(td)
                }
                x.appendChild(tr)
            }
            else {
                for (var subel in d.data[0]) {
                    var td = document.createElement("th")
                    td.textContent = subel
                    tr.appendChild(td)
                }
                x.appendChild(tr)
                d.data.forEach((Element) => {
                    var tr = document.createElement("tr")
                    for (var subel in Element) {
                        var td = document.createElement("td")
                        td.textContent = Element[subel]
                        tr.appendChild(td)
                    }
                    x.appendChild(tr)
                })
            }
        })
    }

render()
{
    if (this.props.getter("type") == 1) {
        return (
            <div className="Personal">
                <div className="pers container-fluid">
                    <div className="row">
                        <div className="col-sm-4"></div>
                        <div className="col-sm-4 persbox">
                            <div className="perstit">MY PROFILE</div>
                            <table>
                                <tr>
                                    <td>USERNAME:</td>
                                    <td>{this.state.uname}</td>
                                </tr>
                                <tr>
                                    <td>NAME:</td>
                                    <td>{this.state.name}</td>
                                </tr>
                                <tr>
                                    <td>CONTACT:</td>
                                    <td>{this.state.phno}</td>
                                </tr>
                                <tr>
                                    <td>ADDRESS:</td>
                                    <td>{this.state.address}</td>
                                </tr>
                            </table>
                            <div>
                                CHANGE PASSWORD:
                                <input type="password" name="pass" onChange={this.PassCha}></input>
                            </div>
                            <button onClick={this.PassChaSe}>SUBMIT</button>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                    <div className="row">
                        <div className="col-sm-2"></div>
                        <div className="col-sm-8 persbox">
                            <div className="perstit">ENTER A QUERY</div>
                            <div>
                                <textarea cols="70" name="query" onChange={this.PassCha}></textarea>
                            </div>
                            <button onClick={this.QueryHa}>SUBMIT QUERY</button>
                            <table id="queryhan">
                            </table>
                        </div>
                        <div className="col-sm-2"></div>
                    </div>
                    <div className="row">
                        <div className="col-sm-2"></div>
                        <div className="col-sm-8 persbox">
                            <div className="perstit">MY TRANSACTION HISTORY</div>
                            <table id="mytransa">
                                <tr>
                                    <th>Order ID</th>
                                    <th>Restaurant Name</th>
                                    <th>Food Item Name</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total Item Price</th>
                                    <th>Delivered By</th>
                                    <th>Status</th>
                                    <td>Time</td>
                                </tr>
                            </table>
                        </div>
                        <div className="col-sm-2"></div>
                    </div>
                </div>
            </div>
        )
    }
    else if (this.props.getter("type") == 2) {
        return (<div className="Personal">
            <div className="pers container-fluid">
                <div className="row">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4 persbox">
                        <div className="perstit">MY PROFILE</div>
                        <table>
                            <tr>
                                <td>USERNAME:</td>
                                <td>{this.state.uname}</td>
                            </tr>
                            <tr>
                                <td>NAME:</td>
                                <td>{this.state.name}</td>
                            </tr>
                            <tr>
                                <td>CONTACT:</td>
                                <td>{this.state.phno}</td>
                            </tr>
                            <tr>
                                <td>ADDRESS:</td>
                                <td>{this.state.address}</td>
                            </tr>
                        </table>
                        <div>
                            CHANGE PASSWORD:
                            <input type="password" name="pass" onChange={this.PassCha}></input>
                        </div>
                        <button onClick={this.PassChaSe}>SUBMIT</button>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8 persbox">
                        <div className="perstit">ENTER A QUERY</div>
                        <div>
                            <textarea cols="70" name="query" onChange={this.PassCha}></textarea>
                        </div>
                        <button onClick={this.QueryHa}>SUBMIT QUERY</button>
                        <table id="queryhan">
                        </table>
                    </div>
                    <div className="col-sm-2"></div>
                </div>
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8 persbox">
                        <div className="perstit">MY TRANSACTION HISTORY</div>
                        <table id="mytransa">
                            <tr>
                                <th>Order ID</th>
                                <th>Restaurant Name</th>
                                <th>Food Item Name</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Total Item Price</th>
                                <th>Delivered By</th>
                                <th>Delivered To</th>
                                <th>Status</th>
                                <td>Time</td>
                            </tr>
                        </table>
                    </div>
                    <div className="col-sm-2"></div>
                </div>
            </div>
        </div>
        )
    }
    else {
        return (<div className="Personal">
            <div className="pers container-fluid">
                <div className="row">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4 persbox">
                        <div className="perstit">MY PROFILE</div>
                        <table>
                            <tr>
                                <td>USERNAME:</td>
                                <td>{this.state.uname}</td>
                            </tr>
                            <tr>
                                <td>NAME:</td>
                                <td>{this.state.name}</td>
                            </tr>
                            <tr>
                                <td>CONTACT:</td>
                                <td>{this.state.phno}</td>
                            </tr>
                            <tr>
                                <td>ADDRESS:</td>
                                <td>{this.state.address}</td>
                            </tr>
                        </table>
                        <div>
                            CHANGE PASSWORD:
                            <input type="password" name="pass" onChange={this.PassCha}></input>
                        </div>
                        <button onClick={this.PassChaSe}>SUBMIT</button>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8 persbox">
                        <div className="perstit">ENTER A QUERY</div>
                        <div>
                            <textarea cols="70" name="query" onChange={this.PassCha}></textarea>
                        </div>
                        <button onClick={this.QueryHa}>SUBMIT QUERY</button>
                        <table id="queryhan">
                        </table>
                    </div>
                    <div className="col-sm-2"></div>
                </div>
                <div className="row">
                    <div className="col-sm-2"></div>
                    <div className="col-sm-8 persbox">
                        <div className="perstit">MY TRANSACTION HISTORY</div>
                        <table id="mytransa">
                            <tr>
                                <th>Order ID</th>
                                <th>Restaurant Name</th>
                                <th>Delivered To</th>
                                <th>Delivery Address</th>
                                <th>Status</th>
                                <td>Time</td>
                            </tr>
                        </table>
                    </div>
                    <div className="col-sm-2"></div>
                </div>
            </div>
        </div>)
    }
}
}

export default Personal;