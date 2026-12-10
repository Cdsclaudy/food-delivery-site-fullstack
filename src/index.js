import React, { Component } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './components/pages/App';
import Home from './components/pages/Home';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
import Base from './components/pages/Base';
import Login from './components/pages/Login';
import Navbar from './components/blocks/navbar';
import Signup from './components/pages/Signup';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import FOF from './components/pages/fourofour';
import Profile from './components/pages/Profile';
import UserContext from './Context';
import Postlog from './components/pages/Postlog';
import Restne from './components/pages/Restne';
import Itemne from './components/pages/Itemne';
import Restlist from './components/pages/Restlist';
import Itemlist from './components/pages/Itemlist';
import Curord from './components/pages/Curord';
import Alltrans from './components/pages/Alltrans';
import './app.css';

class Routel extends Component {
  constructor(props) {
    super(props);
    this.state={user:localStorage['user']||"",type:localStorage['type']||""}
    this.handler=this.handler.bind(this)
    this.getter=this.getter.bind(this)
  }

  handler =(someKey,someArg) => {
    this.setState({
      [someKey]:someArg
    },()=>{
      localStorage[someKey]=someArg;
    })
    localStorage[someKey]=someArg;
    console.log("bye")
  }

  getter=(someKey)=>{
    return(this.state[someKey])
  } 

  render() {
    return (
      <div>
        <Base></Base>

        <BrowserRouter>
          <Routes>
            <Route path="/">
              <Route index element={<Home handler={this.handler} getter={this.getter}></Home>} />
              <Route path="login" element={this.state.user==""?<Login handler={this.handler} getter={this.getter}/>:<Navigate replace to="/postlog"/>} />
              <Route path="signup" element={<Signup handler={this.handler} getter={this.getter}/>} />
              <Route path="profile" element={this.state.user==""?<Navigate replace to="/"/>:<Profile handler={this.handler} getter={this.getter}/>} />
              <Route path="postlog" element={this.state.user==""?<Navigate replace to="/"/>:<Postlog handler={this.handler} getter={this.getter}/>}/>
              <Route path="restfor" element={this.state.user==""?<Navigate replace to="/"/>:<Restne handler={this.handler} getter={this.getter}></Restne>}/>
              <Route path="itemfor" element={this.state.user==""?<Navigate replace to="/"/>:<Itemne handler={this.handler} getter={this.getter}></Itemne>}/>
              <Route path="restlis" element={this.state.user==""?<Navigate replace to="/"/>:<Restlist handler={this.handler} getter={this.getter}/>}/>
              <Route path="itemlis/:id" element={this.state.user==""?<Navigate replace to="/"/>:<Itemlist handler={this.handler} getter={this.getter}/>}/>
              <Route path="curord" element={this.state.user==""?<Navigate replace to="/"/>:<Curord handler={this.handler} getter={this.getter}/>}/>
              <Route path="alltrans" element={this.state.user==""?<Navigate replace to="/"/>:<Alltrans handler={this.handler} getter={this.getter}/>}/>
              <Route path="*" element={<FOF />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    )
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Routel></Routel>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
