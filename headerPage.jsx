import './headerPage.css';
import { DateTime } from './DateAndTime';

export function Header({title}) {
    return (
        <header className="head-section">
            <DateTime />
            <h1 className='shop-heading'>{title}</h1>
            <img src="./profile-logo.png" alt="profile-logo" id="profile-logo" />
        </header>
    );
}

