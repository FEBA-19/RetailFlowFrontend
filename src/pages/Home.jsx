import { useEffect, useState } from 'react'
import { FaRegCircleUser, FaUser } from 'react-icons/fa6'
import { FiDatabase } from 'react-icons/fi'
import { GrTransaction } from 'react-icons/gr'
import { LuLogOut } from 'react-icons/lu'
import { TbReportSearch } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { getTaxes } from '../services/allAPIServices'

function Home() {
  const navigate = useNavigate()
  const [showProfile,setShowProfile] = useState(false)
  const [activeMenu,setActiveMenu] = useState(null)
  const [showTaxModal,setShowTaxModal] = useState(false)
  const [taxData,setTaxData] = useState([])
  const [showInventory,setShowInventory]=useState(false)
  const [showSales,setShowSales] = useState(false)
  //  tax data fetching
  useEffect(()=>{
    if(showTaxModal){
      const fetchData = async()=>{
        try {
          const response = await getTaxes()
          setTaxData(response.data)
        } catch (error) {
          console.log(error);
        }
      }
      fetchData()
    }
  },[showTaxModal])
  // logout
  const handleLogOut = ()=>{
    sessionStorage.removeItem("user")
    sessionStorage.removeItem("token")
    alert("You have logged out successfully!!")
    navigate("/login")
  }
  // click menu
  const handleClickMenu = (menu)=>{
      if(activeMenu === menu){
        setActiveMenu(null)
        console.log(activeMenu);
      }else{
        setActiveMenu(menu)
        console.log(activeMenu);
      }
  }
  return (
    <>
        <div className='bg-teal-500 min-h-screen pb-8'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 pt-10'>
            <div className='hidden md:block'></div>
            <div className='flex flex-col items-center'>
              <h1 style={{fontFamily: '"Shantell Sans", cursive'}} className='font-semibold text-5xl '>retail<span className='text-white'>flow</span></h1>
              <h1 className='text-xl font-semibold'>Technology for smarter business</h1>
            </div>
            {/* profile */}
            <div className='relative self-start justify-self-center md:justify-self-end md:pr-10'><FaRegCircleUser onClick={()=>setShowProfile(!showProfile)} className='text-4xl block cursor-pointer'/>
               {showProfile &&(
                 <div className='absolute left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 top-full bg-white border-2 border-black rounded-2xl p-10 w-60'>
                    <div className='flex items-center gap-3'>
                        <FaUser className='text-lg text-teal-700'/>
                        <h1 className='text-gray-800 font-medium text-md'>
                            {sessionStorage.getItem("user")}
                        </h1>
                    </div>
                    <hr className='my-3 border border-gray-200'/>
                    <button onClick={handleLogOut} className='flex items-center gap-2 text-red-600 hover:bg-red-50 rounded-lg p-2 w-full font-semibold cursor-pointer'>
                        <LuLogOut className='text-xl'/>
                        Logout
                    </button>
                 </div>
              )}
            </div>
          </div>
          <div className='bg-gray-200 mt-10 mx-3 p-3 rounded-tl-3xl rounded-br-3xl border-2 border-teal-800 text-center'>
            <em className='text-teal-800 font-medium text-base md:text-lg'>✦ Explore the features available in RetailFlow to manage your business efficiently ✦</em>
          </div>          
           {/* Main Menus */}
          <div className='grid grid-cols-1 gap-10 md:gap-0 md:grid-cols-3 justify-items-center my-15'>
            <div className='bg-white p-10 border-2 border-black rounded-2xl w-[90%] md:w-[75%] max-w-md hover:bg-gray-100 cursor-pointer'>
              <div onClick={()=>handleClickMenu("transactions")} className='flex flex-col items-center'>
                <GrTransaction className='text-5xl text-teal-800'/>
                <h1 className='text-2xl font-semibold pt-3'>Transactions</h1>
              </div>
              {activeMenu === "transactions" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] rounded-2xl md:hidden'>
                    <h1 className='text-lg text-teal-800 font-semibold text-center my-3'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Transactions Submenu</em></h1>
                    {/* option 1 */}
                    <div onClick={()=>navigate("/sales")} className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Sales</h1>
                    </div>
                    {/* option 2 */}
                    <div className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Purchase</h1>
                    </div>
                    {/* option 3 */}
                    <div className='bg-teal-100 p-5 mb-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Sales Order</h1>
                    </div>
                    {/* option 4 */}
                    <div className='bg-teal-100 p-5 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Purchase Order</h1>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className='bg-white p-10 border-2 border-black rounded-2xl w-[90%] md:w-[75%] max-w-md hover:bg-gray-100 cursor-pointer'>
              <div onClick={()=>handleClickMenu("reports")} className='flex flex-col items-center'>
                <TbReportSearch className='text-5xl text-teal-800'/>
                <h1 className='text-2xl font-semibold pt-3'>Reports</h1>
              </div>
              {activeMenu === "reports" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] rounded-2xl md:hidden'>
                    <h1 className='text-lg text-teal-800 font-semibold text-center my-3'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Reports Submenu</em></h1>
                    {/* option 1 */}
                    <div className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1 onClick={()=>setShowInventory(!showInventory)}
                        className='text-center text-xl font-semibold'>
                        Inventory
                      </h1>
                      {showInventory && (
                        <div className='mt-3'>
                          <div className='bg-white p-4 rounded-xl'>
                            <h1
                              onClick={()=>setShowSales(!showSales)}
                              className='text-center font-semibold cursor-pointer'
                            >
                              Sales
                            </h1>

                            {showSales && (
                              <div className='mt-3 space-y-2'>
                                <div
                                  onClick={()=>navigate("/salesstatement")}
                                  className='bg-teal-100 p-3 rounded-lg cursor-pointer'
                                >
                                  <h1 className='text-center font-medium'>Sales Statement</h1>
                                </div>

                                <div
                                  onClick={()=>navigate("/salesdaybook")}
                                  className='bg-teal-100 p-3 rounded-lg cursor-pointer'
                                >
                                  <h1 className='text-center font-medium'>Sales Day Book</h1>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    {/* option 2 */}
                    <div className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Financial</h1>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className='bg-white p-10 border-2 border-black rounded-2xl w-[90%] md:w-[75%] max-w-md hover:bg-gray-100 cursor-pointer'>
              <div onClick={()=>handleClickMenu("masters")} className='flex flex-col items-center'>
                <FiDatabase className='text-5xl text-teal-800'/>
                <h1 className='text-2xl font-semibold pt-3'>Masters</h1>
              </div>
              {activeMenu === "masters" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] rounded-2xl md:hidden'>
                    <h1 className='text-lg text-teal-800 font-semibold text-center my-3'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Masters Submenu</em></h1>
                    {/* option 1 */}
                    <div onClick={()=>navigate("/product")} className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Product Master</h1>
                    </div>
                    {/* option 2 */}
                    <div onClick={()=>navigate("/group")} className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Group Master</h1>
                    </div>
                    {/* option 3 */}
                    <div onClick={()=>setShowTaxModal(!showTaxModal)} className='bg-teal-100 p-5 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Tax(GST) Master</h1>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {activeMenu === "transactions" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] md:w-[50%] p-10 rounded-2xl hidden md:block'>
                    <h1 className='text-lg text-teal-800 font-semibold'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Transactions Submenu</em></h1>
                    {/* option 1 */}
                    <div onClick={()=>navigate("/sales")} className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Sales</h1>
                    </div>
                    {/* option 2 */}
                    <div className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Purchase</h1>
                    </div>
                    {/* option 3 */}
                    <div className='bg-teal-100 p-5 mb-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Sales Order</h1>
                    </div>
                    {/* option 4 */}
                    <div className='bg-teal-100 p-5 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Purchase Order</h1>
                    </div>
                  </div>
                </div>
          )}
          {activeMenu === "reports" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] md:w-[50%] p-10 rounded-2xl hidden md:block'>
                    <h1 className='text-lg text-teal-800 font-semibold'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Reports Submenu</em></h1>
                    {/* option 1 */}
                    <div className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1
                        onClick={()=>setShowInventory(!showInventory)}
                        className='text-center text-xl font-semibold'>
                        Inventory
                      </h1>
                      {showInventory && (
                        <div className='mt-3'>
                          <div className='bg-white p-4 rounded-xl'>
                            <h1
                              onClick={()=>setShowSales(!showSales)}
                              className='text-center font-semibold cursor-pointer'
                            >
                              Sales
                            </h1>

                            {showSales && (
                              <div className='mt-3 space-y-2'>
                                <div
                                  onClick={()=>navigate("/salesstatement")}
                                  className='bg-teal-100 p-3 rounded-lg cursor-pointer'
                                >
                                  <h1 className='text-center font-medium'>Sales Statement</h1>
                                </div>

                                <div
                                  onClick={()=>navigate("/salesdaybook")}
                                  className='bg-teal-100 p-3 rounded-lg cursor-pointer'
                                >
                                  <h1 className='text-center font-medium'>Sales Day Book</h1>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                    {/* option 2 */}
                    <div className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Financial</h1>
                    </div>
                  </div>
                </div>
          )}
          {activeMenu === "masters" &&(
                <div className='flex items-center justify-center'>
                  <div className='bg-white w-[90%] md:w-[50%] p-10 rounded-2xl hidden md:block'>
                    <h1 className='text-lg text-teal-800 font-semibold'><em style={{fontFamily: '"Shantell Sans", cursive'}}>Masters Submenu</em></h1>
                    {/* option 1 */}
                    <div onClick={()=>navigate("/product")} className='bg-teal-100 p-5 mt-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Product Master</h1>
                    </div>
                    {/* option 2 */}
                    <div onClick={()=>navigate("/group")} className='bg-teal-100 p-5 my-3 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Group Master</h1>
                    </div>
                    {/* option 3 */}
                    <div onClick={()=>setShowTaxModal(!showTaxModal)} className='bg-teal-100 p-5 cursor-pointer'>
                      <h1 className='text-center text-xl font-semibold'>Tax(GST) Master</h1>
                    </div>
                  </div>
                </div>
          )}

          
          {/* Business Workflow Section */}
          <div className="mx-4 md:mx-10 mt-12 mb-8">

            <div className="text-center mb-6">
              <h1
                style={{fontFamily: '"Shantell Sans", cursive'}}
                className="text-3xl font-semibold text-teal-950"
              >
                How RetailFlow Works
              </h1>

              <p className="text-teal-900 mt-2">
                Everything you need to manage your business
              </p>
            </div>

            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-teal-800/30 p-6 md:p-8">

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Step 1 */}
                <div className="flex flex-col items-center text-center">
                  <div className="bg-teal-100 rounded-full w-14 h-14 flex items-center justify-center mb-3">
                    <FiDatabase className="text-2xl text-teal-800"/>
                  </div>

                  <h2 className="text-lg font-bold text-teal-900">
                    01. Setup
                  </h2>

                  <p className="text-gray-600 text-sm mt-2">
                    Organize products, groups and tax details.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="flex flex-col items-center text-center md:border-x md:border-gray-200 md:px-5">
                  <div className="bg-teal-100 rounded-full w-14 h-14 flex items-center justify-center mb-3">
                    <GrTransaction className="text-2xl text-teal-800"/>
                  </div>

                  <h2 className="text-lg font-bold text-teal-900">
                    02. Manage
                  </h2>

                  <p className="text-gray-600 text-sm mt-2">
                    Create sales invoices and manage daily transactions.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex flex-col items-center text-center">
                  <div className="bg-teal-100 rounded-full w-14 h-14 flex items-center justify-center mb-3">
                    <TbReportSearch className="text-2xl text-teal-800"/>
                  </div>

                  <h2 className="text-lg font-bold text-teal-900">
                    03. Review
                  </h2>

                  <p className="text-gray-600 text-sm mt-2">
                    Explore reports and review business information.
                  </p>
                </div>

              </div>

            </div>

            <div className="text-center mt-6">
              <p className="text-teal-950 text-sm font-medium">
                RetailFlow · Simplifying everyday business management ✦
              </p>
            </div>

          </div>

          
          {/* Tax Master Modal */}
          {showTaxModal && (
              <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
                  <div className='bg-white w-full max-w-md rounded-2xl p-6'>
                      <h1 className='text-2xl font-semibold text-teal-800 text-center'>Tax (GST) Master</h1>
                      {/* Tax table */}
                      <table className='w-full mt-5 border-collapse text-center'>
                        <tbody>
                            <tr>
                                <th className='border border-gray-400 bg-teal-100 p-3'>
                                    Tax Name
                                </th>
                                {
                                  taxData.map((tax)=>(
                                    <td key={tax._id} className='border border-gray-400 p-3'>{tax.taxName}</td>
                                  ))
                                }
                            </tr>

                            <tr>
                                <th className='border border-gray-400 bg-teal-100 p-3'>
                                    Tax Rate
                                </th>
                                {
                                  taxData.map((tax)=>(
                                    <td key={tax._id} className='border border-gray-400 p-3'><span className='flex items-center'>{tax.taxRate}%</span></td>
                                  ))
                                }
                            </tr>
                        </tbody>
                      </table>
                      <div className='flex justify-center mt-5'>
                          <button onClick={()=>setShowTaxModal(false)} className='bg-teal-700 text-white px-8 py-2 rounded-xl hover:bg-teal-800 cursor-pointer'>
                              OK
                          </button>
                      </div>
                  </div>
              </div>
          )}
        </div>
    </>
  )
}

export default Home
