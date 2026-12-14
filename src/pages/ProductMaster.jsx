
import React, { useState, useEffect, useRef } from 'react'
import { FaSearch, FaUser } from 'react-icons/fa'
import { FaRegCircleUser } from 'react-icons/fa6'
import { LuLogOut } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { createProduct, editProduct, getGroup, getProduct, getTaxes } from '../services/allAPIServices'

function ProductMaster() {
    const navigate = useNavigate()
    const [showProfile,setShowProfile] = useState(false)
    const [inputData,setInputData] = useState({
    productName:"",
    productCode:"",
    groupName:"",
    groupCode:"",
    taxName:"",
    purchaseRate:"",
    salesRate:""
   })
    const [groupData,setGroupData] = useState([])
    const [taxData,setTaxData] = useState([])
    const [products,setProducts] = useState([])
    const [editId,setEditId] = useState(null)
    const [searchTerm,setSearchTerm] = useState("")
    const [productImage, setProductImage] = useState(null)
    const imageInputRef = useRef(null)
    useEffect(()=>{
        getGroupData()
        getTaxData()
        getProductData()
    },[])
    useEffect(() => {
    calculateSalesRate()
    }, [inputData.purchaseRate, inputData.taxName, taxData])
    // logout
    const handleLogOut = ()=>{
    sessionStorage.removeItem("user")
    sessionStorage.removeItem("token")
    alert("You have logged out successfully!!")
    navigate("/login")
   }
    const calculateSalesRate = () => {
    const selectedTax = taxData.find(
        (tax) => tax.taxName === inputData.taxName)
    if (selectedTax && inputData.purchaseRate !== "") {
        const rate = Number(inputData.purchaseRate)
        const salesRate = rate + (rate * selectedTax.taxRate / 100)
        setInputData({
            ...inputData,
            salesRate: salesRate
        })
    } else {
        setInputData({
            ...inputData,
            salesRate: ""
        })
    }
   }
   //  get groupdata
   const getGroupData = async()=>{
    try {
        const response = await getGroup()
        setGroupData(response.data)
        console.log(response.data);
    } catch (error) {
        console.log(error);
        alert(error.message)
    }
   } 
   //  get taxdata
   const getTaxData = async()=>{
    try {
        const response = await getTaxes()
        setTaxData(response.data)
        console.log(response.data)
    } catch (error) {
        console.log(error)
        alert(error.message)
    }
   } 
   // handle save    
   const handleSave = async () => {
    if (!inputData.productName || !inputData.productCode ||
        !inputData.groupName || !inputData.taxName ||
        !inputData.purchaseRate) {
        alert("Please fill all fields!!")
        return
    }

    const productData = {
        productName: inputData.productName,
        productCode: inputData.productCode,
        groupName: inputData.groupName,
        groupCode: inputData.groupCode,
        taxName: inputData.taxName,
        purchaseRate: inputData.purchaseRate
    }

    const formData = new FormData()

    Object.entries(productData).forEach(([key, value]) => {
        formData.append(key, value)
    })

    if (productImage) {
        formData.append("productImage", productImage)
    }

    try {
        if (editId) {
            // Update existing product
            const response = await editProduct(editId, formData)

            alert("Product Updated Successfully!!")

            setProducts(prev =>
                prev.map(product =>
                    product._id === editId ? response.data : product
                )
            )

            setEditId(null)

        } else {
            // Create new product
            const response = await createProduct(formData)

            alert("Product Added Successfully!!")

            setProducts(prev => [...prev, response.data])
        }

        setInputData({
            productName: "",
            productCode: "",
            groupName: "",
            groupCode: "",
            taxName: "",
            purchaseRate: "",
            salesRate: ""
        })

        setProductImage(null)

        if (imageInputRef.current) {
        imageInputRef.current.value = ""
    }

    } catch (error) {
        console.log(error)
        alert(error.response?.data || "Something went wrong!")
    }
    }
    // get product data
    const getProductData = async () => {
        try {
            const response = await getProduct()
            setProducts(response.data)
            console.log(response.data)
        } catch (error) {
            console.log(error)
            alert(error.message)
        }
    }
    // handle edit
    const handleEdit = (product) => {
    setEditId(product._id)

    setInputData({
        productName: product.productName,
        productCode: product.productCode,
        groupName: product.groupName,
        groupCode: product.groupCode,
        taxName: product.taxName,
        purchaseRate: product.purchaseRate,
        salesRate: product.salesRate
    })
    setProductImage(null)
    }
    // search products
    const filteredProducts = products.filter((data) =>
    data.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.taxName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    data.purchaseRate.toString().includes(searchTerm) ||
    data.salesRate.toString().includes(searchTerm)
    )

  return (
    <div className="min-h-screen bg-teal-500 px-4 pb-6">

      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 pt-10'>
        <div className='hidden md:block'></div>
        <div className='flex justify-center'>
        <h1 style={{fontFamily: '"Shantell Sans", cursive'}} className='font-semibold text-5xl '>Product<span className='text-white'>Master</span></h1>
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

      {/* Main Container */}
      <div className="bg-white border-2 border-black rounded-2xl w-full max-w-5xl mx-auto my-10 p-5 md:p-9">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-5">
            <p className="text-teal-800 italic font-medium">
                Manage your products
            </p>

            <button
                onClick={() => navigate("/home")}
                className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg text-sm font-semibold cursor-pointer shadow-sm transition duration-200"
            >
                Back to Home
            </button>
        </div>

        {/* Add Product Form */}
        <h2 className="text-lg font-medium mb-5">
          {editId ? "Edit Product" : "Add Product"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          
          {/* Product Name */}
          <div>
            <label className="block font-medium mb-2">
              Product Name
            </label>
            <input
              type="text"
              placeholder="Enter the Product Name"
              name="productName"
              value={inputData.productName}
              onChange={(e) => setInputData({...inputData, productName:e.target.value})}
              className="w-full border-2 border-black rounded-lg px-3 py-2.5 outline-none focus:border-teal-600"/>
          </div>

          {/* Product Code */}
          <div>
            <label className="block font-medium mb-2">
              Product Code
            </label>
            <input
              type="text"
              placeholder="Enter the Product Code"
              name="productCode"
              value={inputData.productCode}
              onChange={(e) => setInputData({...inputData, productCode:e.target.value})}
              className="w-full border-2 border-black rounded-lg px-3 py-2.5 outline-none focus:border-teal-600"/>
          </div>

          {/* Group Name */}
          <div>
            <label className="block font-medium mb-2">
              Group Name
            </label>
            <select value={inputData.groupName} onChange={(e) => { const selectedGroup = groupData.find((group) => group.groupName === e.target.value)
                    setInputData({
                        ...inputData,
                        groupName: selectedGroup ? selectedGroup.groupName : "",
                        groupCode: selectedGroup ? selectedGroup.groupCode : ""
                    })
                }}
                className="w-full border-2 border-black rounded-lg px-3 py-2.5 bg-white outline-none focus:border-teal-600">

                <option value="">Select Group</option>
                {groupData.map((group) => (
                    <option key={group._id} value={group.groupName}>
                        {group.groupName}
                    </option>
                ))}
            </select>
          </div>

          {/* Group Code */}
          <div>
            <label className="block font-medium mb-2">
              Group Code
            </label>
            <input
              type="text"
              value={inputData.groupCode}
              placeholder="Group Code"
              readOnly
              className="w-full border-2 border-gray-400 rounded-lg px-3 py-2.5 bg-gray-100 outline-none"/>
          </div>

          {/* Tax Name */}
          <div>
            <label className="block font-medium mb-2">
              Tax Name
            </label>
            <select
                value={inputData.taxName}
                onChange={(e) => {
                    setInputData({
                        ...inputData,
                        taxName: e.target.value
                    })
                }}
                className="w-full border-2 border-black rounded-lg px-3 py-2.5 bg-white outline-none focus:border-teal-600">

                <option value="">Select Tax</option>

                {taxData.map((tax) => (
                    <option key={tax._id} value={tax.taxName}>
                        {tax.taxName}
                    </option>
                ))}
            </select>
          </div>

          {/* Purchase Rate */}
          <div>
            <label className="block font-medium mb-2">
              Purchase Rate (₹)
            </label>
            <input
              type="number"
              placeholder="Enter Purchase Rate"
              name="purchaseRate"
              value={inputData.purchaseRate}
              onChange={(e) => setInputData({...inputData, purchaseRate:e.target.value})}
              className="w-full border-2 border-black rounded-lg px-3 py-2.5 outline-none focus:border-teal-600"/>
          </div>

          {/* Sales Rate */}
          <div>
            <label className="block font-medium mb-2">
              Sales Rate (₹)
            </label>
            <input
              type="number"
              value={inputData.salesRate}
              placeholder="Enter Sales Rate"
              readOnly
              className="w-full border-2 border-black rounded-lg px-3 py-2.5 outline-none focus:border-teal-600"/>
          </div>

          {/* Product Image */}
            <div>
                <label className="block font-medium mb-2">
                    Product Image
                </label>
                <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProductImage(e.target.files[0])}
                    className="w-full border-2 border-black rounded-lg px-3 py-2.5 cursor-pointer"
                />
            </div>

        </div>

        {/* Save Button */}
        <div className="flex justify-center mt-7">
          <button
            type="button"
            onClick={handleSave}
            className="bg-teal-500 hover:bg-teal-700 text-white px-12 py-2.5 rounded-xl cursor-pointer transition duration-200">
            {editId ? "Update" : "Save"}
          </button>
        </div>

        {/* Divider */}
        <hr className="border-gray-500 my-9" />

        {/* Product List */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

            <h2 className="text-lg font-medium">
                Product List
            </h2>

            <div className="relative w-full sm:w-72">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products"
                    className="w-full border-2 border-gray-300 rounded-lg py-2 pl-10 pr-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                />
            </div>

        </div>

        <div className="max-h-64 overflow-y-auto overflow-x-auto w-full">

          <table className="w-full min-w-[212.5] text-left">

            <thead>
              <tr className="text-teal-800 border-b border-gray-500">
                <th className="py-3 pr-4">Image</th>
                <th className="py-3 pr-4">Product Name</th>
                <th className="py-3 pr-4">Product Code</th>
                <th className="py-3 pr-4">Group Name</th>
                <th className="py-3 pr-4">Tax Name</th>
                <th className="py-3 pr-4">Purchase Rate</th>
                <th className="py-3 pr-4">Sales Rate</th>
                <th className="py-3">Action</th>
              </tr>
            </thead>

            <tbody>
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <tr key={product._id} className="border-b border-gray-300">
                            <td className="py-3 pr-4">
                                {product.productImage ? (
                                    <img
                                        src={`https://retailflowserver.onrender.com/uploads/${product.productImage}`}
                                        alt={product.productName}
                                        className="w-14 h-14 object-cover rounded-lg"
                                    />
                                ) : (
                                    <span className="text-gray-400 text-sm">No Image</span>
                                )}
                            </td>
                            <td className="py-3 pr-4">{product.productName}</td>
                            <td className="py-3 pr-4">{product.productCode}</td>
                            <td className="py-3 pr-4">{product.groupName}</td>
                            <td className="py-3 pr-4">{product.taxName}</td>
                            <td className="py-3 pr-4">₹{product.purchaseRate}</td>
                            <td className="py-3 pr-4">₹{product.salesRate}</td>
                            <td className="py-3">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-1.5 rounded-lg cursor-pointer">
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="8" className='text-gray-500 text-center font-medium text-md pt-5'>
                        <em>
                            {groupData.length === 0
                            ? "No Products Found!!"
                            : "No Matching Products Found!!"}
                        </em>
                        </td>
                    </tr>
                )}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  )
}

export default ProductMaster
