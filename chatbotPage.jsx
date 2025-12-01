import { NavigationBar } from "./navigation_bar";
import { Header } from "./headerPage";

export function ChatbotPage() {
    return (
        <>
            <Header title = {'Chatbot'}></Header>
            <NavigationBar></NavigationBar>
            <h2>Dhaval Steel house</h2>
            <p>Ordered : </p>
            <p>Cookers : 12</p>
            <p>Utensils : 8</p>
        </>
    );
}