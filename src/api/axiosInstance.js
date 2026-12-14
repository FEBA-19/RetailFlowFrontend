import axios from "axios"

const axiosInstance = axios.create({
    baseURL:"https://retailflowserver.onrender.com",
    timeout: 10000
})

// request interceptor
axiosInstance.interceptors.request.use(
    (config)=>{
     const token = sessionStorage.getItem("token")
     if(token){
       config.headers.Authorization = `Bearer ${token}`
     }
     return config
    },
    (error)=>{
       return Promise.reject(error)
    }
)

// response interceptor
axiosInstance.interceptors.response.use(
    (response)=>{
      console.log("Response Received!!");
      return response
    },
    (error)=>{
       if(error.response){
        const status = error.response.status
            if(status === 401){
                console.log("Unauthorized Accees!!");
            }else if(status === 404){
                console.log("API Not Found!!");
            }else if(status === 500){
                console.log("Server Error!!");
            }
       }else if(error.request){
          console.log("No response from the Server!!");
       }else{
          console.log(`Error: ${error.message}`);
       }
       return Promise.reject(error)
    }
)

export default axiosInstance