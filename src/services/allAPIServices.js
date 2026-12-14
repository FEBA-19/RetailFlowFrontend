import apiService from "../api/apiService"

// login api
export const loginAPI = async (userData)=>{
    return await apiService("POST","/login",userData)
}

export const getTaxes = async ()=>{
    return await apiService("GET","/tax",{})
}

export const createGroup = async(groupData)=>{
    return await apiService("POST","/group",groupData)
}

export const getGroup = async()=>{
    return await apiService("GET","/group",{})
}

export const editGroup = async(id,newData)=>{
    return await apiService("PUT",`/group/${id}`,newData)
}

export const deleteGroup = async(id)=>{
    return await apiService("DELETE",`/group/${id}`,{})
}

// create product api
export const createProduct = async(productData)=>{
    return await apiService("POST","/product",productData)
}

// get product api
export const getProduct = async()=>{
    return await apiService("GET","/product",{})
}

// edit product api
export const editProduct = async(id,newData)=>{
    return await apiService("PUT",`/product/${id}`,newData)
}

// create sales api
export const createSales = async(salesData)=>{
    return await apiService("POST","/sales",salesData)
}

// get next invoice-no api
export const getNextInvoiceNo = async () => {
    return await apiService("GET", "/next-invoice-no", {})
}

// get sales api
export const getSales = async()=>{
    return await apiService("GET","/sales",{})
}

// edit sales api
export const editSales = async(id,newData)=>{
    return await apiService("PUT",`/sales/${id}`,newData)
}

// delete sales item api
export const deleteSalesItem = async(id,itemId)=>{
    return await apiService("DELETE",`/sales/${id}/${itemId}`,{})
}

// get salesstatement api
export const getSalesStatement = async(fromDate,toDate)=>{
    return await apiService("GET",`/salesstatement?fromDate=${fromDate}&toDate=${toDate}`,{})
}

// get salesdaybook api
export const getSalesDaybook = async(fromDate,toDate)=>{
    return await apiService("GET",`/salesdaybook?fromDate=${fromDate}&toDate=${toDate}`,{})
}