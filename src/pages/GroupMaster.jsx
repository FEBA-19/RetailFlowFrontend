import React, { useEffect, useState } from 'react'
import { FaRegEdit, FaSearch, FaTrash, FaUser } from 'react-icons/fa'
import { FaRegCircleUser } from 'react-icons/fa6'
import { LuLogOut } from 'react-icons/lu'
import { createGroup, deleteGroup, editGroup, getGroup } from '../services/allAPIServices'
import { useNavigate } from 'react-router-dom'

function GroupMaster() {
  const navigate = useNavigate()
  const [showProfile,setShowProfile] = useState(false)
  const [groupData,setGroupData] = useState([])
  const [groupName,setGroupName] = useState("")
  const [groupCode,setGroupCode] = useState("")
  const [editID,setEditID] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  useEffect(()=>{
    handlegetGroup()
  },[])
  // logout
  const handleLogOut = ()=>{
    sessionStorage.removeItem("user")
    sessionStorage.removeItem("token")
    alert("You have logged out successfully!!")
    navigate("/login")
  }
  // group creation 
  const handleGroupCreation = async()=>{
    try {
      if(!groupName || !groupCode){
          return alert("Enter all the fields!!")
      }
      if(editID){
        await editGroup(editID, { groupName, groupCode })
        alert("Group Updated Successfully!!")
        setEditID(null)
      }else{
      const result = await createGroup({groupName,groupCode})
      console.log(result.data);
      alert("Group Details Saved Successfully!!")
      }
      setGroupName("")
      setGroupCode("")
      handlegetGroup()
    } catch (error) {
       console.log(error);
       alert(error.message)
    }
  } 
  //   get group
  const handlegetGroup = async()=>{
    try {
      const response = await getGroup()
      setGroupData(response.data)
      console.log(response.data);
    } catch (error) {
        console.log(error);
        alert(error.message)
    }
  }
  // edit group
  const handleEditGroup = (data)=>{
    setEditID(data._id)
    setGroupName(data.groupName)
    setGroupCode(data.groupCode)
  }
  // Delete Group
  const handleDeleteGroup = async(id)=>{
    try {
      if(confirm("Are you sure you want to delete this group?")){
        const response = await deleteGroup(id)
        alert(response.data.message)
        handlegetGroup()
      }
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || error.response?.data || error.message)
    }
  } 
  // search group
  const filteredGroups = groupData.filter((data) =>
  data.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
  data.groupCode.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return (
    <div className='bg-teal-500 min-h-screen pb-8'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 pt-10'>
            <div className='hidden md:block'></div>
            <div className='flex justify-center'>
            <h1 style={{fontFamily: '"Shantell Sans", cursive'}} className='font-semibold text-5xl '>Group<span className='text-white'>Master</span></h1>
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
      <div className='flex items-center justify-center my-10'>
          <div className='bg-white w-[90%] md:w-[70%] p-10 rounded-2xl border-2 border-black'>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-5">
              <h1 className='text-teal-800 font-semibold text-lg'>
                <em>Manage your product groups</em>
              </h1>

              <button
                onClick={() => navigate("/home")}
                className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-lg text-sm font-semibold cursor-pointer shadow-sm transition duration-200"
              >
                Back to Home
              </button>
            </div>
            <h1 className='text-xl font-semibold my-5'>{editID ? "Edit Group" : "Add Group"}</h1>
            <div className='flex flex-col'>
                <label htmlFor="groupName" className='font-medium'>Group Name</label>
                <input value={groupName} onChange={(e)=>setGroupName(e.target.value)} id='groupName' type="text" className='my-3 rounded-lg p-2 border-2 border-black' placeholder='Enter the Group Name'/>
                <label htmlFor="groupCode" className='font-medium'>Group Code</label>
                <input value={groupCode} onChange={(e)=>setGroupCode(e.target.value)} id='groupCode' type="text" className='my-3 rounded-lg p-2 border-2 border-black' placeholder='Enter the Group Code'/>
                <div className='flex justify-center my-3'><button onClick={()=>handleGroupCreation()} className='bg-teal-500 hover:bg-teal-700 cursor-pointer text-white text-lg rounded-xl p-2 w-1/2 md:w-1/6'>{editID ? "Update" : "Save"}</button></div>
                <hr className='my-8'/>
                {/* group list */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">               
                    <h2 className="text-lg font-medium">
                        Group List
                    </h2>          
                    <div className="relative w-full sm:w-72">
                        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search groups"
                            className="w-full border-2 border-gray-300 rounded-lg py-2 pl-10 pr-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
                        />
                    </div>
                </div>
                <div className='max-h-64 overflow-y-auto'>
                  <table className='text-left w-full'>
                      <thead>
                          <tr className='border-b border-black text-teal-800'>
                              <th className='py-3 px-4'>Group Name</th>
                              <th className='py-3 px-4'>Group Code</th>
                              <th className='py-3 px-4'>Action</th>
                          </tr> 
                      </thead>    
                      <tbody>
                          {
                            filteredGroups.length > 0 ?
                            filteredGroups.map((data)=>(
                              <tr key={data._id} className='border-b border-black'>
                                  <td className='py-3 px-4'>{data.groupName}</td>
                                  <td className='py-3 px-4'>{data.groupCode}</td>
                                  <td className='py-3 px-4 flex gap-2'>  
                                    <button onClick={()=>handleEditGroup(data)} className='bg-teal-500 p-2 rounded-xl text-white hover:bg-teal-800 cursor-pointer'><FaRegEdit /></button> 
                                    <button onClick={()=>handleDeleteGroup(data._id)} className='bg-red-500 p-2 rounded-xl text-white hover:bg-red-800 cursor-pointer'><FaTrash /></button>  
                                  </td>
                              </tr>
                            ))
                            :
                            <tr>
                              <td colSpan="3" className='text-gray-500 text-center font-medium text-md pt-5'>
                                <em>
                                  {groupData.length === 0
                                    ? "No Groups Found!!"
                                    : "No Matching Groups Found!!"}
                                </em>
                              </td>
                            </tr>
                          }
                         
                      </tbody>    
                  </table>
                </div>
            </div>
          </div>
      </div>
    </div>
  )
}

export default GroupMaster
