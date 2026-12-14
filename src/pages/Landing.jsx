import { useNavigate } from 'react-router-dom'
import { FiDatabase } from 'react-icons/fi'
import { GrTransaction } from 'react-icons/gr'
import { TbReportSearch } from 'react-icons/tb'
function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-teal-500 flex flex-col">

      {/* Header */}
      <header className="flex justify-between items-center px-6 md:px-12 py-6">

        <h1
          style={{fontFamily: '"Shantell Sans", cursive'}}
          className="text-3xl md:text-4xl font-bold"
        >
          retail<span className="text-white">flow</span>
        </h1>

        <button
          onClick={() => navigate("/login")}
          className="bg-white text-teal-800 font-semibold px-6 py-2 rounded-xl shadow hover:bg-teal-100 transition cursor-pointer"
        >
          Login
        </button>

      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-5 py-12">

        <p className="text-teal-950 font-semibold tracking-widest text-md mb-4">
          WELCOME TO RETAILFLOW
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          Technology for
          <br />
          Smarter Business
        </h1>

        <p className="text-teal-950 text-base md:text-lg max-w-2xl mt-6 leading-relaxed">
          Simplify your everyday business operations with RetailFlow.
          Manage products, organize transactions and keep your
          business information in one place.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="mt-8 bg-teal-900 hover:bg-teal-950 text-white px-10 py-4 rounded-xl text-lg font-semibold shadow-lg transition cursor-pointer"
        >
          Get Started
        </button>

        {/* Feature Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-16 w-full max-w-5xl">

          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <FiDatabase className="text-4xl text-teal-800 mx-auto mb-4"/>

            <h2 className="text-xl font-bold text-teal-900">
              Manage Masters
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              Organize products, groups and tax information easily.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <GrTransaction className="text-4xl text-teal-800 mx-auto mb-4"/>

            <h2 className="text-xl font-bold text-teal-900">
              Manage Transactions
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              Create and manage your business sales invoices.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <TbReportSearch className="text-4xl text-teal-800 mx-auto mb-4"/>

            <h2 className="text-xl font-bold text-teal-900">
              Business Reports
            </h2>

            <p className="text-gray-600 text-sm mt-2">
              Access business information and explore reports.
            </p>
          </div>

        </div>

      </main>


    </div>
  )
}

export default Landing
