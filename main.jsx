import './landingPage.css';
import { Header } from './headerPage.jsx';
import {NavigationBar} from './navigation_bar.jsx';
import { Product } from './product.jsx';

export function HeroSection() {
    return (
            <>
            <Header title = {'Business Agent'} />
            <NavigationBar/>
            <Product/>
        </>

    );
}