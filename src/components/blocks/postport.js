import { Component } from "react";
import { Link } from "react-router-dom";
import "./postport.css";

const customerActions = [
    ["/restlis", "Find a restaurant", "Browse kitchens and discover your next meal.", require("../../assets/restlist.png"), "01"],
    ["/curord", "Current orders", "Follow the progress of your orders.", require("../../assets/current.png"), "02"],
    ["/alltrans", "Order history", "Pick up where your cravings left off.", require("../../assets/all-list.webp"), "03"],
    ["/profile", "Your profile", "Manage your details and account.", require("../../assets/user-profile.webp"), "04"]
];

const ownerActions = [
    ["/itemfor", "Add a dish", "Bring a new favorite to your menu.", require("../../assets/create-item.jpg"), "01"],
    ["/restfor", "Add a restaurant", "Set up a kitchen on Food4Thought.", require("../../assets/create-rest.jpg"), "02"],
    ["/curord", "Manage orders", "Review and update incoming orders.", require("../../assets/current.png"), "03"],
    ["/profile", "Your profile", "Manage your details and account.", require("../../assets/user-profile.webp"), "04"]
];

const deliveryActions = [
    ["/curord", "Delivery requests", "Review available requests and deliveries.", require("../../assets/check-req.png"), "01"],
    ["/profile", "Your profile", "Manage your details and approvals.", require("../../assets/user-profile.webp"), "02"]
];

class Postport extends Component {
    render() {
        const type = Number(this.props.getter("type"));
        const name = this.props.getter("user");
        const actions = type === 1 ? customerActions : type === 2 ? ownerActions : deliveryActions;
        const role = type === 1 ? "CUSTOMER" : type === 2 ? "RESTAURANT PARTNER" : "DELIVERY PARTNER";

        return (
            <main className="Postport page-main">
                <section className="postbo dashboard-shell">
                    <div className="dashboard-heading">
                        <span className="eyebrow"><span className="eyebrow-dot" /> {role} WORKSPACE</span>
                        <h1>Welcome back, <em>{name}</em></h1>
                        <p>What would you like to take care of today?</p>
                    </div>
                    <div className="dashboard-grid">
                        {actions.map(([to, title, description, image, number]) => (
                            <Link className="dashboard-card" to={to} key={to}>
                                <div className="dashboard-card-image"><img src={image} alt="" /><span>{number}</span></div>
                                <div className="dashboard-card-copy"><h2>{title}</h2><p>{description}</p><span className="card-arrow" aria-hidden="true">↗</span></div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        );
    }
}

export default Postport;
