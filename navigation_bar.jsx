import { Link } from 'react-router-dom';
import './navigation_bar.css'; 
export function NavigationBar() {
    return (
        <nav className="navigation-bar">
            <div className="navbar">
                <div className='d'>
                    <Link to="/" alt="home"><img src="./homeLogo" alt="home-logo" /></Link>
                    <p>Home</p>
                </div>
                <div className='d'>
                    <Link to="/analysis" alt="analysis"><img src="./analysis-logo.png" alt="analysis-logo" /></Link>
                    <p>Analysis</p>
                </div>
                <div className='d'>
                    <Link to="/orders" alt="orders"><img src="./orders-logo.png" alt="orders-logo" /></Link>
                    <p>Orders</p>
                </div>
                <div className='d'>
                    <Link to="/chatbot" alt="delivery"><img src="./bot-logo" alt="delivery-logo" /></Link>
                    <p>Chatbot</p>
                </div>
                <div className='d'>
                    <Link to="/agencies" alt="agencies"><img src="./agency-logo.png" alt="agencies-logo" /></Link>
                    <p>Agencies</p>
                </div>
            </div>
        </nav>

    );
}