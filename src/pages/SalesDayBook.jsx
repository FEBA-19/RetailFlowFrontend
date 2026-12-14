
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSalesDaybook } from '../services/allAPIServices'

function SalesDayBook() {
    const navigate = useNavigate()

    const [fromDate, setFromDate] = useState("")
    const [toDate, setToDate] = useState("")
    const [reportData, setReportData] = useState([])
    const [grandTotal, setGrandTotal] = useState(0)
    const [grandTax, setGrandTax] = useState(0)

    // Get Sales Day Book
    const getDayBook = async () => {
        if (!fromDate || !toDate) {
            setReportData([])
            setGrandTotal(0)
            setGrandTax(0)
            alert("Please select both From Date and To Date")
            return
        }

        if (fromDate > toDate) {
            setReportData([])
            setGrandTotal(0)
            setGrandTax(0)
            alert("From Date cannot be greater than To Date")
            return
        }

        try {
            const result = await getSalesDaybook(fromDate, toDate)

            setReportData(result.data.report)
            setGrandTotal(result.data.grandTotal)
            setGrandTax(result.data.grandTax)

        } catch (error) {
            console.log(error)
            alert(error.response?.data || "Something went wrong")
        }
    }

    return (
        <div className='bg-teal-500 min-h-screen p-5 md:p-10'>

            {/* Heading */}
            <div className='flex items-center justify-between mb-8'>
                <h1 className='text-3xl font-bold text-white'>
                    Sales Day Book
                </h1>

                <button
                    onClick={() => navigate("/home")}
                    className='bg-white text-teal-800 px-5 py-2 rounded-lg font-semibold cursor-pointer'
                >
                    Back to Home
                </button>
            </div>

            {/* Report section */}
            <div className='bg-white rounded-2xl p-5 md:p-8 shadow-lg'>

                {/* Date filters */}
                <div className='grid grid-cols-1 md:grid-cols-3 gap-5 items-end'>

                    <div>
                        <label className='block font-semibold mb-2'>
                            From Date
                        </label>

                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className='border border-gray-400 rounded-lg p-3 w-full'
                        />
                    </div>

                    <div>
                        <label className='block font-semibold mb-2'>
                            To Date
                        </label>

                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className='border border-gray-400 rounded-lg p-3 w-full'
                        />
                    </div>

                    <button
                        onClick={getDayBook}
                        className='bg-teal-700 text-white rounded-lg px-8 py-3 font-semibold hover:bg-teal-800 cursor-pointer w-fit'
                    >
                        View
                    </button>

                </div>

                {/* Sales Day Book Table */}
                <div className='bg-white rounded-2xl p-5 md:p-8 shadow-lg mt-6'>

                    <h2 className='text-xl font-semibold text-teal-800 mb-5'>
                        Sales Day Book Details
                    </h2>

                    <div className='overflow-x-auto'>
                        <table className='w-full border-collapse text-center'>

                            <thead>
                                <tr className='bg-teal-100'>
                                    <th className='border border-gray-300 p-3'>Product Code</th>
                                    <th className='border border-gray-300 p-3'>Product Name</th>
                                    <th className='border border-gray-300 p-3'>Qty</th>
                                    <th className='border border-gray-300 p-3'>Taxable Amount</th>
                                    <th className='border border-gray-300 p-3'>Tax Amount</th>
                                </tr>
                            </thead>

                            <tbody>
                                {reportData.length > 0 ? (
                                    reportData.map((item, index) => (
                                        <tr key={item.productId || index}>
                                            <td className='border border-gray-300 p-3'>
                                                {item.productCode}
                                            </td>

                                            <td className='border border-gray-300 p-3'>
                                                {item.productName}
                                            </td>

                                            <td className='border border-gray-300 p-3'>
                                                {item.quantity}
                                            </td>

                                            <td className='border border-gray-300 p-3'>
                                                ₹{item.totalAmount.toFixed(2)}
                                            </td>

                                            <td className='border border-gray-300 p-3'>
                                                ₹{item.taxAmount.toFixed(2)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className='border border-gray-300 p-5 text-gray-500'>
                                            No sales records to display
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                            <tfoot>
                                <tr className='bg-teal-100 font-bold'>
                                    <td colSpan="3" className='border border-gray-300 p-3 text-right'>
                                        Grand Total
                                    </td>

                                    <td className='border border-gray-300 p-3'>
                                        ₹{grandTotal.toFixed(2)}
                                    </td>

                                    <td className='border border-gray-300 p-3'>
                                        ₹{grandTax.toFixed(2)}
                                    </td>
                                </tr>
                            </tfoot>

                        </table>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default SalesDayBook
