import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Signup from './Pages/signup'
import Login from './Pages/login'
import SellerDashboard from './Pages/sellerDasboard'
import BuyerDashboard from './Pages/buyerDasboard'
import OtpVerification from './Pages/OtpVerification'
import Home from './Pages/Home'
import Checkout from './Pages/Checkout' 

// 👇 NAYA: Yahan humne CategoryProducts ko import kiya hai
// (Agar aapne file kisi aur folder mein rakhi hai to path theek kar lijiyega)
import CategoryProducts from './Pages/components/CategoryProducts' 

function App() {
 return(
 <>
    <BrowserRouter>
 
    <Routes>
       <Route path='/' element={<Home/>} />
       <Route path='/signup' element={<Signup/>}/>
       <Route path="/otp" element={<OtpVerification />} />
       <Route path='/login' element={<Login/>}/>
       <Route path='/sellerDashboard' element={<SellerDashboard/>}/>
       <Route path='/buyerDashboard' element={<BuyerDashboard/>}/>
       <Route path="/checkout" element={<Checkout />} />
       
       {/* 👇 NAYA ROUTE: Ye wo route hai jo missing tha aur error de raha tha */}
       <Route path="/products/:categoryName" element={<CategoryProducts />} />
       
    </Routes>
      
    </BrowserRouter> 
 </>
   )
}

export default App