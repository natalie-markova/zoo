import axios from 'axios';

export const $api = axios.create({
   baseURL: 'http://localhost:5001/api',
   withCredentials: true
});

let accessToken = ''

export const setAccessToken = (newToken) => {
    accessToken = newToken
}

$api.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers = config.headers || {}
        config.headers.Authorization = "Bearer " + accessToken
    }
    return config
})

$api.interceptors.response.use((response) => {
       if (response.data && typeof response.data.accessToken === 'string') {
           setAccessToken(response.data.accessToken)
       }
       return response
   }, async (error) => {
       const prevRequest = error.config
       const hasSessionFlag = localStorage.getItem("zoo-has-session") === "1"
       if (error.response && error.response.status === 403 && !prevRequest.sent && hasSessionFlag) {
           try {
               const refreshResponse = await axios("http://localhost:5001/api/tokens/refresh", { withCredentials: true })
               if (refreshResponse.data && typeof refreshResponse.data.accessToken === 'string') {
                   accessToken = refreshResponse.data.accessToken
                   prevRequest.sent = true
                   prevRequest.headers = prevRequest.headers || {}
                   prevRequest.headers.Authorization = "Bearer " + accessToken
                   return $api(prevRequest)
               }
           } catch (refreshError) {
               accessToken = ''
               localStorage.removeItem("zoo-has-session")
               return Promise.reject(refreshError)
           }
       }

       return Promise.reject(error)
});