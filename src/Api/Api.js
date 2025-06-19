import axios from 'axios';
 
const axiosInstance = axios.create({
  baseURL: "https://6850539fe7c42cfd179843ca.mockapi.io/form", 
});
 
// const setAuthorizationToken = () => {
//   const token = localStorage.getItem('accessToken');
 
//   if (token) {
//     axiosInstance.defaults.headers.Authorilzation = `Bearer ${token}`;
//   } else {
//     axiosInstance.defaults.headers.Authorization = '';
//   }
// };
 
const executeRequest = (method, endPoint, body, successCallback, errorCallback) => {
  // setAuthorizationToken();
 
  const config = {
    method,
    url: endPoint,
    data: body,
    params: method === 'GET' || method === 'DELETE' ? body : null,
  };
 
  axiosInstance(config)
    .then((response) => {
      successCallback(response);
    })
    .catch((error) => {
      errorCallback(error);
    });
};
 
const getAPI = (endPoint, body, successCallback, errorCallback) => {
  executeRequest('GET', endPoint, body, successCallback, errorCallback);
};
 
const postAPI = (endPoint, body, successCallback, errorCallback) => {
  executeRequest('POST', endPoint, body, successCallback, errorCallback);
};
 
const putAPI = (endPoint, body, successCallback, errorCallback) => {
  executeRequest('PUT', endPoint, body, successCallback, errorCallback);
};
 
const patchAPI = (endPoint, body, successCallback, errorCallback) => {
  executeRequest('PATCH', endPoint, body, successCallback, errorCallback);
};
 
const deleteAPI = (endPoint, body, successCallback, errorCallback) => {
  executeRequest('DELETE', endPoint, body, successCallback, errorCallback);
};
 
export { axiosInstance, getAPI, postAPI, putAPI, patchAPI, deleteAPI };