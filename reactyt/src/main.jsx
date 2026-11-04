import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ShopContexProvider from './context/ShopContext.jsx'


ReactDOM.createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <ShopContexProvider>
            <App />
        </ShopContexProvider>
    </BrowserRouter>
   
)
