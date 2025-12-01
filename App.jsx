import { Route, Routes } from 'react-router-dom';
import { HeroSection } from './pages/main';
import { AnalysisPage } from './pages/analysis' ;
import { OrderPage } from './pages/orders';
import { ChatbotPage } from './pages/chatbotPage.jsx';
import { AgencyPage } from './pages/agencies';

import './App.css';

function App() {
  return(
    <Routes>
      <Route path='/' element={<HeroSection />}></Route>
      <Route path='analysis' element={ <AnalysisPage/> }></Route>
      <Route path='orders' element={ <OrderPage/> }></Route>
      <Route path='chatbot' element={ <ChatbotPage/> }></Route>
      <Route path='agencies' element={ <AgencyPage/> }></Route>
    </Routes>
  );
}

export default App
