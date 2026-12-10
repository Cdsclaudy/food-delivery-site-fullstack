const express = require('express');
const db = require('./database')
const cors = require('cors')

const app = express();
const  PORT = 3002;
app.use(cors());
app.use(express.json())

// Route for creating the post
app.post('/api/create', (req,res)=> {

const username = req.body.uname;
const name = req.body.name;
const pass = req.body.pass;
const address = req.body.address;
const ph_no = req.body.ph_no;
const u_type = req.body.utype;
const DOB = req.body.DOB;

console.log(req.body)
db.query("INSERT INTO USER VALUES (?,?,?,?,?,?,?)",[username,name,pass,address,ph_no,u_type,DOB], (err,result)=>{
   if(err) {
   console.log(err)
   res.send("not")
   }
   else 
   res.send("Works")
});   
})

app.post('/api/login',(req,res)=>{
    const uname=req.body.uname;
    const upass=req.body.upass;
    db.query("SELECT * FROM USER WHERE Uname=? AND Password=?",[uname,upass],(err,result)=>{
        if(err){
            console.log(err)
        }
        console.log(result)
        res.send(result)
    })
})

app.post('/api/restsub',(req,res)=>{
    const rname=req.body.rname;
    const ph_no=req.body.ph_no;
    const address=req.body.address;
    const uname=req.body.uname;
    console.log(req.body)
    db.query("INSERT INTO RESTAURANT(RName,Ow_id,Phone_no,RAddress) VALUES(?,?,?,?)",[rname,uname,ph_no,address],(err,result)=>{
        if(err){
            console.log(err)
            res.send("not")
        }
        res.send("works")
    })
})

app.post('/api/itemsub',(req,res)=>{
    console.log(req.body)
    const dname=req.body.dname;
    const ing=req.body.ingredients
    const price=parseFloat(req.body.price);
    const dtype=parseInt(req.body.dtype);
    const restorid=parseInt(req.body.restorid);
    db.query("INSERT INTO DISH(D_Name,Ingredients,Price,non_veg,R_id) VALUES(?,?,?,?,?)",[dname,ing,price,dtype,restorid],(err,result)=>{
        if(err){
            console.log(err)
            res.send("not")
        }
        res.send("works")
    })
})

app.post('/api/uprof',(req,res)=>{
    const uname=req.body.uname;
    db.query("SELECT * FROM USER WHERE Uname=?",[uname],(err,result)=>{
        if(err)
        {
            console.log(err)
        }
        res.send(result)
        console.log(result)
    })
})

app.post('/api/passcha',(req,res)=>{
    const pass=req.body.pass;
    const uname=req.body.uname;
    db.query("UPDATE USER SET Password=? WHERE Uname=?",[pass,uname],(err,result)=>{
        if(err)
        {
            console.log(err)
            res.send("no")
        }
        res.send("yes")
    })
})

app.post('/api/allresto',(req,res)=>{
    const uname=req.body.uname;
    db.query("SELECT * FROM RESTAURANT WHERE Ow_id=?",[uname],(err,result)=>{
        if(err){
            console.log(err)
        }
        res.send(result)
        console.log(result)
    })
})

app.post('/api/allrest',(req,res)=>{
    db.query("SELECT * FROM RESTAURANT",(err,result)=>{
        if(err)
        {
            console.log(err)
            res.send("NO")
        }
        res.send(result)
        console.log(result)
    })
})

app.post('/api/alldish',(req,res)=>{
    const rid=req.body.rid
    db.query("SELECT * FROM DISH INNER JOIN RESTAURANT ON DISH.R_id=RESTAURANT.R_id WHERE RESTAURANT.R_id=?",[rid],(err,result)=>{
        if(err)
        {
            console.log(err)
            res.send("NO")
        }
        res.send(result)
        console.log(result)
    })
})

app.post("/api/order",(req,res)=>{
    db.query("SELECT MAX(ORDERS.O_id), MAX(HISTORY.O_id) FROM ORDERS,HISTORY",(err,result)=>{
        console.log(result)
        const max=Math.max(result[0]["MAX(ORDERS.O_id)"],result[0]["MAX(HISTORY.O_id)"])+1
        let dt=new Date();
        dt=new Date(dt.getTime()+5*60*60*1000+30*60*1000)
        dt = dt.getFullYear() + '-' +
            ('00' + (dt.getMonth()+1)).slice(-2) + '-' +
            ('00' + dt.getDate()).slice(-2) + ' ' + 
            ('00' + dt.getHours()).slice(-2) + ':' + 
            ('00' + dt.getMinutes()).slice(-2) + ':' + 
            ('00' + dt.getSeconds()).slice(-2);
        const us=req.body["U_id"]
        const rid=parseInt(req.body["R_id"])
        Object.entries(req.body).forEach(Element=>{
            if(Element[0]!="Price" && Element[0]!='U_id' && Element[0]!='R_id' && Element[1][0]!=0)
            {
                let D_id=parseInt(Element[0]);
                let Quantity=Element[1][0];
                let price=Element[1][1]*Quantity;
                db.query("INSERT INTO ORDERS(O_id,dtTime,TPrice,U_id,D_id,R_id,Quantity,Status) VALUES(?,?,?,?,?,?,?,?)",[max,dt,price,us,D_id,rid,Quantity,0])
            }
        })
    })
})

app.post("/api/mytrans",(req,res)=>{
    const nm=req.body.uname
    const tp=req.body.type
    console.log(req.body)
    if(tp==1)
    {
        db.query("SELECT * FROM HISTORY INNER JOIN RESTAURANT INNER JOIN DISH ON HISTORY.R_id=RESTAURANT.R_id AND HISTORY.D_id=DISH.D_id AND HISTORY.U_id=? ORDER BY dtTime DESC",[nm],(err,result)=>{
            res.send(result)
            console.log(result)
        })
    }
    else if(tp==2)
    {
        db.query("SELECT * FROM HISTORY INNER JOIN RESTAURANT INNER JOIN DISH ON HISTORY.R_id=RESTAURANT.R_id AND HISTORY.D_id=DISH.D_id AND RESTAURANT.Ow_id=? ORDER BY dtTime DESC",[nm],(err,result)=>{
            res.send(result)
            console.log(result)
        })   
    }
    else{
        db.query("SELECT HISTORY.O_id, RESTAURANT.RName, HISTORY.U_id, USER.Address, HISTORY.Status, HISTORY.dtTime FROM HISTORY INNER JOIN RESTAURANT INNER JOIN DISH INNER JOIN USER ON HISTORY.R_id=RESTAURANT.R_id AND HISTORY.D_id=DISH.D_id AND HISTORY.U_id=USER.Uname WHERE HISTORY.Del_id=? GROUP BY HISTORY.O_id, RESTAURANT.RName, HISTORY.U_id, HISTORY.dtTime, HISTORY.Status",[nm],(err,result)=>{
            res.send(result)
            console.log(result)
        }) 
    }
})

app.post("/api/curtrans",(req,res)=>{
    const nm=req.body.uname
    const tp=req.body.type
    const che=req.body.che
    console.log(req.body)
    if(tp==1)
    {
        db.query("SELECT * FROM ORDERS INNER JOIN RESTAURANT INNER JOIN DISH ON ORDERS.R_id=RESTAURANT.R_id AND ORDERS.D_id=DISH.D_id WHERE ORDERS.U_id=? ORDER BY dtTime ASC, Status DESC",[nm],(err,result)=>{
            res.send(result)
            console.log(result)
        })
    }
    else if(tp==2)
    {
        db.query("SELECT * FROM ORDERS INNER JOIN RESTAURANT INNER JOIN DISH ON ORDERS.R_id=RESTAURANT.R_id AND ORDERS.D_id=DISH.D_id WHERE RESTAURANT.Ow_id=? ORDER BY dtTime ASC",[nm],(err,result)=>{
            res.send(result)
            console.log(result)
        })   
    }
    else if(che==0){
        db.query("SELECT ORDERS.O_id, RESTAURANT.RName, ORDERS.U_id, USER.Address, ORDERS.Status, ORDERS.dtTime FROM ORDERS INNER JOIN RESTAURANT INNER JOIN DISH INNER JOIN USER ON ORDERS.R_id=RESTAURANT.R_id AND ORDERS.D_id=DISH.D_id AND ORDERS.U_id=USER.Uname WHERE ORDERS.Status=2 AND ORDERS.Del_id=? GROUP BY ORDERS.O_id, RESTAURANT.RName, ORDERS.U_id, ORDERS.dtTime",[nm],(err,result)=>{
            res.send(result)
            console.log("hello")
            console.log(result)
        }) 
    }
    else
    {
        db.query("SELECT ORDERS.O_id, RESTAURANT.RName, ORDERS.U_id, USER.Address, ORDERS.Status, ORDERS.dtTime FROM ORDERS INNER JOIN RESTAURANT INNER JOIN DISH INNER JOIN USER ON ORDERS.R_id=RESTAURANT.R_id AND ORDERS.D_id=DISH.D_id AND ORDERS.U_id=USER.Uname WHERE ORDERS.Status=1 AND ORDERS.O_id!=1 GROUP BY ORDERS.O_id, RESTAURANT.RName, ORDERS.U_id, ORDERS.dtTime",(err,result)=>{
            res.send(result)
            console.log(result)
        })   
    }
})

app.post("/api/updsta",(req,res)=>{
    const oid=req.body.oid
    const status=req.body.status
    const delid=req.body.delid
    console.log(delid)
    if(delid=="")
    {db.query("UPDATE ORDERS SET ORDERS.Status=? WHERE ORDERS.O_id=?",[status,oid])}
    else
    {
        db.query("UPDATE ORDERS SET ORDERS.Status=?, ORDERS.Del_id=? WHERE ORDERS.O_id=?",[status,delid,oid])
    }
})

app.post("/api/mth",(req,res)=>{
    const oid=req.body.oid;
    db.query("DELETE FROM ORDERS WHERE ORDERS.O_id=?",[oid])
})

app.post("/api/alltrans",(req,res)=>{
    const uname=req.body.uname
    db.query("SELECT * FROM ORDERS INNER JOIN RESTAURANT INNER JOIN DISH ON ORDERS.R_id=RESTAURANT.R_id AND ORDERS.D_id=DISH.D_id WHERE ORDERS.U_id=? UNION SELECT * FROM HISTORY INNER JOIN RESTAURANT INNER JOIN DISH ON HISTORY.R_id=RESTAURANT.R_id AND HISTORY.D_id=DISH.D_id WHERE HISTORY.U_id=? ORDER BY dtTime ASC, Status DESC",[uname,uname],(err,result)=>{
        res.send(result)
            console.log(result)
    })
})

app.post("/api/noofrest",(req,res)=>{
    db.query("SELECT no_of_rest()",(err,result)=>{
        res.send(result)
    })
})

app.post("/api/noofdishes",(req,res)=>{
    const rid=req.body.rid;
    db.query("SELECT no_of_dishes(?)",[rid],(err,result)=>{
        res.send(result)
    })
})

app.post("/api/queryha",(req,res)=>{
    const query=req.body.query;
    db.query(query,(err,result)=>{
        if(err)
        {
            res.send(err);
        }
        res.send(result)
    })
})

app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})