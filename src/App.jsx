import { Routes, Route, Outlet, Navigate} from "react-router-dom"
import Auth from "./pages/Auth"
import Home from "./pages/Home"
import GroupMaster from "./pages/GroupMaster"
import ProductMaster from "./pages/ProductMaster"
import Sales from "./pages/Sales"
import Footer from "./components/Footer"
import Landing from "./pages/Landing"
import SalesStatement from "./pages/SalesStatement"
import SalesDayBook from "./pages/SalesDayBook"

function App() {
  const protectedRoute = ()=>{
    const token = sessionStorage.getItem("token")
    return token ? <Outlet/> : <Navigate to={"/login"}/>
  }   
  return (
    <>
     <Routes>
       <Route path="/" element={<Landing/>}/>
       <Route path="/login" element={<Auth/>}/>
       
       {/* protected routes */}
       <Route element={protectedRoute()}>
         <Route path="/home" element={<Home/>}/>
         <Route path="/group" element={<GroupMaster/>}/>
         <Route path="/product" element={<ProductMaster/>}/>
         <Route path="/sales" element={<Sales/>}/>
         <Route path="/salesstatement" element={<SalesStatement/>}/>
         <Route path="/salesdaybook" element={<SalesDayBook/>}/>
       </Route>
     </Routes>
     <Footer/>
    </>
  )
}

export default App 
