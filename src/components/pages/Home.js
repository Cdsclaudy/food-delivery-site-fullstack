import { Component } from "react";
import { Link } from "react-router-dom";
import Navbar from "../blocks/navbar.js";
import "../styles/Home.css";

class Home extends Component {
    render() {
        return (
            <div className="Home">
                <Navbar handler={this.props.handler} getter={this.props.getter} />
                <main className="home-shell">
                    <section className="hero">
                        <div className="hero-copy">
                            <span className="eyebrow"><span className="eyebrow-dot" /> GOOD FOOD, GOOD MOOD</span>
                            <h1>Your next<br />favorite meal<br /><em>is closer.</em></h1>
                            <p>Discover local kitchens, find something delicious, and have it brought right to your door.</p>
                            <div className="hero-actions">
                                <Link className="button button-primary" to="/signup">Get started <span aria-hidden="true">↗</span></Link>
                                <Link className="button button-quiet" to="/login">I have an account</Link>
                            </div>
                            <div className="hero-note"><span className="hero-note-icon">✦</span><span><strong>Made for your cravings</strong><br />Restaurants and meals, all in one place.</span></div>
                        </div>
                        <div className="hero-visual" aria-label="A freshly prepared meal">
                            <div className="hero-photo" />
                            <div className="hero-sticker"><span>FRESH</span><strong>Never<br />far away</strong><b>✳</b></div>
                            <div className="hero-caption"><span className="caption-line" /> A little joy, delivered.</div>
                        </div>
                    </section>
                    <section className="home-benefits" aria-label="How it works">
                        <div><span className="benefit-number">01</span><span><strong>Find your flavor</strong><small>Explore restaurants nearby</small></span></div>
                        <div><span className="benefit-number">02</span><span><strong>Make it yours</strong><small>Choose the dishes you love</small></span></div>
                        <div><span className="benefit-number">03</span><span><strong>Enjoy the moment</strong><small>We’ll bring it to you</small></span></div>
                    </section>
                </main>
                <footer className="site-footer"><span>FOOD4THOUGHT</span><span>Good things are on the way.</span></footer>
            </div>
        );
    }
}

export default Home;
