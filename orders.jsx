import { NavigationBar } from './navigation_bar';
import { Header } from './headerPage';
import './orders.css'
import data from '../products.json';

const { Products, orders } = data;


export function OrderPage() {
    return (
        <>
            <Header title = {'Orders'}/>
            <NavigationBar />
            <>
                {orders.map((order) => (
                    <div className='orders-container'>
                        {/* <img src={order.image}></img> */}
                        <p id="order-name">{order.name}</p>
                        <p id="order-quantity">Quantity : {order.quantity}</p>
                        <p id="order-agency">Agency : {order.agency}</p>
                    </div>

                ))}
            </>
            
        </>
    );
}