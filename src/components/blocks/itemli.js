import axios from "axios";
import { Component } from "react";
import './itemli.css'

class Itemli extends Component{
    constructor(props)
    {
        super(props)
        this.state={"Price":0,"U_id":this.props.getter("user")}
        this.Quacha=this.Quacha.bind(this)
        this.Trasub=this.Trasub.bind(this)
    }
    componentDidMount()
    {
        let a=window.location.href.split("/")
        let b=a.length
        console.log(a[b-1])
        this.setState({"R_id":a[b-1]})
        const data={"rid":a[b-1]}
        axios.post("http://localhost:3002/api/noofdishes",data).then((d)=>{
            console.log(d)
            let Y=document.getElementById("itemlitab")
            let TR=document.createElement("tr")
            let TD1=document.createElement("td")
            TD1.textContent="Total number of dishes in the restaurant:"
            TD1.colSpan=4
            let TD2=document.createElement("td")
            let st="no_of_dishes('"+data["rid"]+"')"
            TD2.textContent=d.data[0][st]
            TR.appendChild(TD1)
            TR.appendChild(TD2)
            Y.appendChild(TR)

        })
        axios.post("http://localhost:3002/api/alldish",data).then((d)=>{
            if(d.data=="NO")
            {
                window.location.replace("/postlog")
            }
            else{
                let x=document.getElementById("itemlitit")
                x.textContent=d.data[0]["Name"]
                let y=document.getElementById("itemlitab")
                d.data.forEach((Element)=>{
                    let tr=document.createElement("tr")
                    let td1=document.createElement("td")
                    td1.textContent=Element["D_Name"]
                    tr.appendChild(td1)
                    let td2=document.createElement("td")
                    td2.textContent=Element["Price"]
                    console.log(Element["Price"])
                    tr.appendChild(td2)
                    let td3=document.createElement("td")
                    td3.textContent=Element["Ingredients"]
                    tr.appendChild(td3)
                    let td4=document.createElement("td")
                    td4.textContent=Element["non_veg"]==1?"Non Veg":"Veg"
                    tr.appendChild(td4)
                    let td5=document.createElement("td")
                    let cou=document.createElement("input")
                    cou.type="number"
                    cou.name=Element["D_id"]
                    cou.min=0
                    cou.value=0
                    cou.pr=Element["Price"]
                    cou.onchange=this.Quacha
                    this.setState({[Element["D_id"]]:[0,Element["Price"]]})
                    td5.appendChild(cou)
                    tr.appendChild(td5)
                    y.appendChild(tr)
                })
            }   
        })
    }
    Quacha(ev)
    {
        this.setState({[ev.target.name]:[parseInt(ev.target.value),ev.target.pr]});
        this.setState({
                "Price":this.state.Price-this.state[ev.target.name][0]*ev.target.pr+ev.target.value*ev.target.pr
        })
        console.log(this.state)
    }
    Trasub(ev)
    {
        ev.preventDefault()
        const data=this.state
        console.log(data)
        axios.post("http://localhost:3002/api/order",data)
        alert("Order Placed")
        window.location.replace("/postlog")

    }
    render()
    {
        return(
            <div className="Itemli">
                <div className="container-fluid">
                    <div className="row itemliro">
                        <div className="col-sm-2 col-md-2 col-lg-2"></div>
                        <div className="col-sm-8 col-md-8 col-lg-8 itemlibo">
                            <div className="itemlitit" id="itemlitit"></div>
                            <div className="row">
                                <div className="col-sm-12">
                                    <button className="itemlisub" onClick={this.Trasub}>SUBMIT</button>
                                    <table id="itemlitab">
                                        <tr>
                                            <td colSpan={4}>Total:</td>
                                            <td>{this.state.Price}</td>
                                        </tr>
                                        <tr>
                                            <th>Dish Name</th>
                                            <th>Price</th>
                                            <th>Ingredients</th>
                                            <th>Veg/Non-Veg</th>
                                            <th>Quantity</th>
                                        </tr>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-2 col-md-8 col-lg-2" ></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Itemli;