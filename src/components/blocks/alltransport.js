import { Component } from "react";
import './alltransport.css'
import axios from "axios";

class Alltransport extends Component
{
    constructor(props)
    {
        super(props)
    }
    componentDidMount()
    {
        const data = { "uname": this.props.getter("user")}
        axios.post("http://localhost:3002/api/alltrans/", data).then((d) => {
            let x = document.getElementById("alltransa")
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
            else {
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
                    else if (Element["Status"] == 3) {
                        td8.textContent = "Delivered"
                    }
                    else if (Element["Status"] == 4) {
                        td8.textContent = "Rejected"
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
    render()
    {
        return(
            <div className="alltransport">
                <div className="container-fluid">
                    <div className="row alltransportro">
                        <div className="col-sm-2"></div>
                        <div className="col-sm-8 alltransportbo">
                            <div className="alltransporttit">ALL TRANSACTIONS</div>
                            <table id="alltransa">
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
}

export default Alltransport;