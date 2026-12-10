import { Component } from "react";
import './curport.css'
import axios from "axios";
import { dblClick } from "@testing-library/user-event/dist/click";

class Curport extends Component {
    constructor(props) {
        super(props)
        this.acorrej = this.acorrej.bind(this)
        this.delev=this.delev.bind(this)
    }
    componentDidMount() {
        const data = { "uname": this.props.getter("user"), "type": this.props.getter("type"),"che":0 }
        axios.post("http://localhost:3002/api/curtrans/", data).then((d) => {
            let x = document.getElementById("curtransa")
            if (d.data.length == 0 && this.props.getter("type") != 3) {
                let tr = document.createElement("tr")
                let td = document.createElement("td")
                td.textContent = "NO TRANSACTIONS FOUND!"
                if (this.props.getter("type") == 1) {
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
                    if (Element["Status"] == 0) {
                        td8.textContent = "Yet To Accept"
                    }
                    else if (Element["Status"] == 1) {
                        td8.textContent = "Accepted"
                    }
                    else if (Element["Status"] == 2) {
                        td8.textContent = "On The Way!"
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
                    if (Element["Status"] == 0) {
                        let b1 = document.createElement("button")
                        b1.oid = Element["O_id"]
                        b1.onclick = this.acorrej
                        b1.textContent = "ACCEPT"
                        b1.className = "acrejbut"
                        b1.ac = 1
                        td8.appendChild(b1)
                        let b2 = document.createElement("button")
                        b2.oid = Element["O_id"]
                        b2.onclick = this.delev
                        b2.textContent = "REJECT"
                        b2.className = "acrejbut"
                        td8.appendChild(b2)
                    }
                    else if (Element["Status"] == 1) {
                        td8.textContent = "Accepted"
                    }
                    else if (Element["Status"] == 2) {
                        td8.textContent = "On the Way!"
                    }
                    else if (Element["Status"] == 3) {
                        td8.textContent = "Delivered"
                    }
                    else{
                        td8.textContent="Rejected"
                    }
                    tr.appendChild(td8)
                    let td9 = document.createElement("td")
                    td9.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                    tr.appendChild(td9)
                    x.appendChild(tr)
                })
            }
            else{
                if (d.data.length==0)
                {
                    const data1={"uname": this.props.getter("user"), "type": this.props.getter("type"),"che":1}
                    axios.post("http://localhost:3002/api/curtrans/", data1).then((d2)=>{
                        if(d2.data.length!=0)
                        {
                            d2.data.forEach((Element)=>{    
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
                            let td8 = document.createElement("td")
                            td8.textContent = Element["Address"]
                            tr.appendChild(td8)
                            let td9 = document.createElement("td")
                            let b1 = document.createElement("button")
                            b1.oid = Element["O_id"]
                            b1.onclick = this.acorrej
                            b1.textContent = "ACCEPT"
                            b1.className = "acrejbut"
                            b1.ac = 2
                            td9.appendChild(b1)
                            tr.appendChild(td9)
                            let td11 = document.createElement("td")
                            td11.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                            tr.appendChild(td11)
                            x.appendChild(tr)})
                        }
                        else
                        {
                            let tr = document.createElement("tr")
                            let td1 = document.createElement("td")
                            td1.textContent="NO ORDER REQUESTS!"
                            td1.colSpan=6
                            tr.appendChild(td1)
                            x.appendChild(tr)
                        }
                    })
                }
                else{
                    d.data.forEach((Element)=>{    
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
                        let td8 = document.createElement("td")
                        td8.textContent = Element["Address"]
                        tr.appendChild(td8)
                        let td9 = document.createElement("td")
                        let b1 = document.createElement("button")
                        b1.oid = Element["O_id"]
                        b1.onclick = this.delev
                        b1.textContent = "DELIVERED"
                        b1.className = "acrejbut"
                        td9.appendChild(b1)
                        tr.appendChild(td9)
                        let td11 = document.createElement("td")
                        td11.textContent = Element["dtTime"].substring(11, 16) + " " + Element["dtTime"].substring(0, 10)
                        tr.appendChild(td11)
                        x.appendChild(tr)})
                }
            }
        })
    }
    acorrej(ev) {
        let data = { "oid": ev.target.oid, "status": ev.target.ac, "delid":"" }
        if(ev.target.ac==2)
        {
            data["delid"]=this.props.getter("user")
        }
        axios.post("http://localhost:3002/api/updsta/", data)
        alert("Status Updated")
        window.location.replace("/curord")
    }
    delev(ev){
        const data = { "oid": ev.target.oid}
        axios.post("http://localhost:3002/api/mth/", data)
        alert("Status Updated")
        window.location.replace("/curord")
    }
    render() {
        if (this.props.getter("type") == 1) {
            return (
                <div className="curport">
                    <div className="container-fluid">
                        <div className="row curportro">
                            <div className="col-sm-2"></div>
                            <div className="col-sm-8 curportbo">
                                <div className="curporttit">CURRENT TRANSACTIONS</div>
                                <table id="curtransa">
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
            return (
                <div className="curport">
                    <div className="container-fluid">
                        <div className="row curportro">
                            <div className="col-sm-2"></div>
                            <div className="col-sm-8 curportbo">
                                <div className="curporttit">CURRENT TRANSACTIONS</div>
                                <table id="curtransa">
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
                </div>)
        }
        else {
            return(
            <div className="curport">
                <div className="container-fluid">
                    <div className="row curportro">
                        <div className="col-sm-2"></div>
                        <div className="col-sm-8 curportbo">
                            <div className="curporttit">MY TRANSACTION HISTORY</div>
                            <table id="curtransa">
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

export default Curport