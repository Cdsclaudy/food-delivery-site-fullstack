import axios from "axios";
import { Component } from "react";
import './restli.css';

class Restli extends Component
{
    constructor(props)
    {
        super(props)
        this.hel=this.hel.bind(this)
    }
    componentDidMount()
    {
        axios.post("http://localhost:3002/api/noofrest").then((d)=>{
            var X=document.getElementById("restoli")
            let TR=document.createElement("tr")
            let TD=document.createElement("td")
            console.log(d)
            TD.textContent="Number of restaurants: "+d.data[0]["no_of_rest()"]
            TR.appendChild(TD)
            X.appendChild(TR)
        })
        axios.post("http://localhost:3002/api/allrest")
        .then((d)=>{
            var x=document.getElementById("restoli")
            if(d.data=="NO")
            {
                let er=document.createElement('p')
                er.textContent=("NO RESTAURANTS FOUND")
                x.appendChild(er)
            }
            else
            {
                d.data.forEach(Element=>{
                    let tr=document.createElement("tr")
                    let t1=document.createElement("td")
                    let t2=document.createElement("a")
                    t2.setAttribute('href','/itemlis/'+Element["R_id"])
                    t1.setAttribute('rid',Element["R_id"])
                    t1.textContent=Element["RName"]
                    t2.appendChild(t1)
                    tr.appendChild(t2)
                    x.append(tr)
                })
            }
        })
    }
    hel()
    {
        console.log("Hello")
    }
    render()
    {
        return(
            <div className="Restli">
                <div className="container-fluid">
                    <div className="row restliro">
                        <div className="col-sm-4"></div>
                        <div className="col-sm-4 restlibo">
                            <div className="restlitit">RESTAURANT LIST</div>
                            <div className="row">
                                <div className="col-sm-12">
                                    <table id="restoli"></table>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-4"></div>
                    </div>
                </div>
            </div>
        )
    }
}

export default Restli