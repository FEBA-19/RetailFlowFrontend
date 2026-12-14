import { useEffect, useState } from "react"
import { createSales, deleteSalesItem, editSales, getNextInvoiceNo, getProduct, getSales } from "../services/allAPIServices"
import { FaSearch, FaTrash } from "react-icons/fa"
import { useNavigate } from "react-router-dom"


function Sales() {
    const navigate = useNavigate()
  const [products,setProducts] = useState([])
  const [salesItems, setSalesItems] = useState([])
  const [invoiceData, setInvoiceData] = useState({
  invoiceNo: "",
  invoiceState: "",
  customerName: ""
  })
  const [savedSales, setSavedSales] = useState([])
  useEffect(()=>{
    getProductData()
    getSalesData()
    getNextInvoiceNumber()
  },[])
  const [editId, setEditId] = useState(null)
  const [searchTerm,setSearchTerm] = useState("")
  const [invoiceSearch,setInvoiceSearch] = useState("")
  // get productdata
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
  // add product to the table
  const handleAddProduct = (product) => {
  const existingItem = salesItems.find(
    (item) => item.productId === product._id
  )

  if (existingItem) {
    alert("Product already added!")
    return
  }

  const newItem = {
    productId: product._id,
    productName: product.productName,
    quantity: 1,
    rate: product.salesRate,
    amount: product.salesRate
  }

  setSalesItems([...salesItems, newItem])
  } 
  // quantity change
  const handleQuantityChange = (productId, quantity) => {
  setSalesItems(salesItems.map((item) => {
    if (item.productId === productId) {
      return {
        ...item,
        quantity: Number(quantity),
        amount: Number(quantity) * item.rate
      }
    }
    return item
  }))
  }
  //  net amount calculation
  const totalAmount = salesItems.reduce((sum, item) => {
  return sum + item.amount
  }, 0)
  // delete item
const handleDeleteItem = async (productId) => {
  if (editId) {
    // Delete from database when editing an invoice
    const item = salesItems.find(
      (item) => item.productId === productId
    )

    try {
      await deleteSalesItem(editId, item._id)

      setSalesItems(salesItems.filter((item) => {
        return item.productId !== productId
      }))

      await getSalesData()

    } catch (error) {
      console.log(error)
      alert(error.response?.data || "Something went wrong!")
    }

  } else {
    // Delete from state when creating a new invoice
    setSalesItems(salesItems.filter((item) => {
      return item.productId !== productId
    }))
  }
  }  
  // save invoice
  const handleSave = async () => {

    if (!invoiceData.invoiceState || !invoiceData.customerName) {
        alert("Please fill all invoice details!")
        return
    }

    if (salesItems.length === 0) {
        alert("Please add at least one product!")
        return
    }

    const salesData = {
        invoiceState: invoiceData.invoiceState,
        customerName: invoiceData.customerName,
        items: salesItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        rate: item.rate
        }))
    }

    try {
        let response

        if (editId) {
            response = await editSales(editId, salesData)
            alert("Invoice Updated Successfully!")
            setEditId(null)
        } else {
            response = await createSales(salesData)
            alert("Invoice Saved Successfully!")
        }

        console.log(response.data)

        await getSalesData()

        setInvoiceData({
        invoiceNo: "",
        invoiceState: "",
        customerName: ""
        })

        setSalesItems([])
        await getNextInvoiceNumber()

    } catch (error) {
        console.log(error)
        alert(error.response?.data || "Something went wrong!")
    }
   }
  // get next invoice-no 
  const getNextInvoiceNumber = async () => {
    try {
        const response = await getNextInvoiceNo()

        setInvoiceData(prev => ({
            ...prev,
            invoiceNo: response.data.invoiceNo
        }))

    } catch (error) {
        console.log(error)
        alert("Unable to fetch invoice number")
    }
  }   
  // get saved sales data
    const getSalesData = async () => {
        try {
            const response = await getSales()
            setSavedSales(response.data)
            console.log(response.data)
        } catch (error) {
            console.log(error)
            alert(error.message)
        }
    } 
  // edit saved invoice
    const handleEdit = (invoice) => {
        setEditId(invoice._id)
        setInvoiceData({
            invoiceNo: invoice.invoiceNo,
            invoiceState: invoice.invoiceState,
            customerName: invoice.customerName
        })

        setSalesItems(invoice.items.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            rate: item.rate,
            amount: item.amount
        })))
    }   
  // rate change
    const handleRateChange = (productId, rate) => {
        setSalesItems(salesItems.map((item) => {
            if (item.productId === productId) {
                return {
                    ...item,
                    rate: Number(rate),
                    amount: item.quantity * Number(rate)
                }
            }
            return item
        }))
    }
  // search product
  const filteredProducts = products.filter((data)=>
     data.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
     data.productCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
     data.salesRate.toString().includes(searchTerm) 
  ) 
  // search invoices
  const filteredInvoices = savedSales.filter((data)=>
     data.invoiceNo.toString().includes(invoiceSearch) ||
     data.invoiceState.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
     data.customerName.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
     data.totalAmount.toString().includes(invoiceSearch) 
  )
  
return (
  <div className="min-h-screen bg-teal-500  p-4 md:p-8">

    {/* Main Container */}
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl border border-teal-200 overflow-hidden">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5 md:p-8 bg-linear-to-r from-teal-50 to-cyan-50 border-b-2 border-teal-200">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-teal-800">
            Sales
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Create and manage sales invoices
          </p>
        </div>

        <button
          onClick={()=>navigate("/home")}
          className="bg-white border border-teal-300 cursor-pointer hover:bg-teal-600 hover:text-white text-teal-800 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all duration-200"
        >
          Back to Home
        </button>
      </div>

      <div className="p-5 md:p-8">

        {/* Invoice Details */}
        <div className="mb-8 border-2 border-teal-200 bg-teal-50/50 rounded-xl p-5 shadow-sm">

          <h2 className="text-lg font-bold text-teal-800 mb-5 border-b border-teal-200 pb-3">
            Invoice Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Invoice No
              </label>
              <input
                type="text"
                placeholder="Enter invoice number"
                value={invoiceData.invoiceNo}
                readOnly
                className="w-full border border-teal-200 rounded-lg px-4 py-3 bg-teal-100/70 text-teal-800 font-semibold cursor-not-allowed outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Invoice State
              </label>
              <select
                value={invoiceData.invoiceState}
                onChange={(e) => setInvoiceData({...invoiceData, invoiceState: e.target.value})}
                className="w-full border border-teal-200 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-500 transition"
              >
                <option value="">Select Invoice State</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Customer Name
              </label>
              <input
                type="text"
                placeholder="Enter customer name"
                value={invoiceData.customerName}
                onChange={(e) => setInvoiceData({...invoiceData, customerName: e.target.value})}
                className="w-full border border-teal-200 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-500 transition"
              />
            </div>

          </div>
        </div>

        {/* Products and Sales Items */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Product List */}
          <div className="lg:col-span-1 border-2 border-teal-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white">

            <div className="border-b border-teal-100 pb-3 mb-4">
              <h2 className="text-lg font-bold text-teal-800">
                Products
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Select a product to add it to the invoice
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full border border-teal-200 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition"
              />
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">

              {/* Products */}
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div
                    key={product._id}
                    onClick={() => handleAddProduct(product)}
                    className="flex items-center gap-3 border border-teal-100 rounded-lg p-3 bg-teal-50/40 hover:border-teal-400 hover:bg-teal-100/70 hover:shadow-sm cursor-pointer transition-all duration-200"
                  >
                    {/* Product Image */}
                    {product.productImage ? (
                      <img
                        src={`https://retailflowserver.onrender.com/uploads/${product.productImage}`}
                        alt={product.productName}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-500">
                        No Image
                      </div>
                    )}

                    {/* Product Details */}
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {product.productName}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Product Code: {product.productCode}
                      </p>

                      <p className="text-sm font-bold text-teal-700 mt-2">
                        Rate: ₹ {product.salesRate}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-5">
                  <em>
                    {products.length === 0
                      ? "No Products Found!!"
                      : "No Matching Products Found!!"}
                  </em>
                </p>
              )}
            </div>
          </div>

          {/* Sales Items */}
          <div className="lg:col-span-2 border-2 border-teal-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white">

            <div className="border-b border-teal-100 pb-3 mb-4">
              <h2 className="text-lg font-bold text-teal-800">
                Sales Items
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Products added to this invoice
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">

                <thead className="bg-teal-100 text-teal-900">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Product Name</th>
                    <th className="px-4 py-3">Qty</th>
                    <th className="px-4 py-3">Rate</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3 rounded-r-lg">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {salesItems.length > 0 ? (
                    salesItems.map((item) => (
                      <tr key={item.productId} className="border-b border-teal-100 hover:bg-teal-50/60 transition">

                        <td className="px-4 py-4 text-gray-700 font-medium">
                          {item.productName}
                        </td>

                        <td className="px-4 py-4">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.productId, e.target.value)}
                            className="w-20 border border-teal-200 rounded-md px-2 py-1.5 outline-none focus:ring-2 focus:ring-teal-300"
                          />
                        </td>

                        <td className="px-4 py-4">
                          <input
                            type="number"
                            min="0"
                            value={item.rate}
                            onChange={(e) => handleRateChange(item.productId, e.target.value)}
                            className="w-24 border border-teal-200 rounded-md px-2 py-1.5 outline-none focus:ring-2 focus:ring-teal-300"
                          />
                        </td>

                        <td className="px-4 py-4 font-semibold text-gray-800">
                          ₹ {item.amount}
                        </td>

                        <td className="px-4 py-4">
                          <button
                            onClick={()=>handleDeleteItem(item.productId)}
                            className="text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 p-2 rounded-lg cursor-pointer transition-all duration-200"
                          >
                            <FaTrash />
                          </button>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="px-4 py-4 text-gray-500 text-center" colSpan="5">
                        No products added yet
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

            {/* Total */}
            <div className="flex justify-end mt-6">
              <div className="bg-linear-to-br from-teal-50 to-cyan-50 border-2 border-teal-200 rounded-xl px-6 py-4 min-w-52 shadow-sm">
                <p className="text-sm font-medium text-gray-600">
                  Total Amount
                </p>
                <p className="text-2xl font-bold text-teal-800 mt-1">
                  ₹ {totalAmount.toFixed(2)}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Save Invoice */}
        <div className="flex justify-end mt-8">
          <button
            onClick={handleSave}
            className="w-full sm:w-auto bg-linear-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold px-9 py-3 rounded-lg cursor-pointer shadow-md hover:shadow-lg transition-all duration-200"
          >
            {editId ? "Update Invoice" : "Save Invoice"}
          </button>
        </div>

        {/* Saved Invoices */}
        <div className="mt-12 pt-8 border-t-2 border-teal-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <h2 className="text-xl font-bold text-teal-800 border-b border-teal-200 pb-3 sm:border-none sm:pb-0">
              Saved Invoices
            </h2>

            <div className="relative w-full sm:w-72">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" />

              <input
                type="text"
                value={invoiceSearch}
                onChange={(e) => setInvoiceSearch(e.target.value)}
                placeholder="Search invoices"
                className="w-full border border-teal-200 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition"
              />
            </div>
          </div>

          <div className="border-2 border-teal-200 rounded-xl p-4 shadow-sm bg-white">

            <div className="max-h-64 overflow-y-auto overflow-x-auto">
              <table className="w-full text-sm text-left">

                <thead className="bg-teal-100 text-teal-900">
                  <tr>
                    <th className="px-4 py-3">Invoice No</th>
                    <th className="px-4 py-3">Invoice State</th>
                    <th className="px-4 py-3">Customer Name</th>
                    <th className="px-4 py-3">Total Amount</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInvoices.length > 0 ? (
                    filteredInvoices.map((invoice) => (
                      <tr key={invoice._id} className="border-b border-teal-100 hover:bg-teal-50/60 transition">

                        <td className="px-4 py-4 text-gray-700 font-semibold">
                          {invoice.invoiceNo}
                        </td>

                        <td className="px-4 py-4 text-gray-700">
                          {invoice.invoiceState}
                        </td>

                        <td className="px-4 py-4 text-gray-700">
                          {invoice.customerName}
                        </td>

                        <td className="px-4 py-4 font-semibold text-gray-800">
                          ₹ {invoice.totalAmount}
                        </td>

                        <td className="px-4 py-4">
                          <button
                            onClick={() => handleEdit(invoice)}
                            className="bg-teal-600 cursor-pointer hover:bg-teal-700 text-white px-4 py-1.5 rounded-lg shadow-sm transition-all duration-200"
                          >
                            Edit
                          </button>
                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td className="px-4 py-4 text-gray-500 text-center" colSpan="5">
                        <em>
                          {savedSales.length === 0
                            ? "No Invoices Found!!"
                            : "No Matching Invoices Found!!"}
                        </em>
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
  )

}

export default Sales

