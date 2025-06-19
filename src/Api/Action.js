import { deleteAPI, putAPI, getAPI, postAPI } from "./Api";
import { endpoints } from "./Endpoint";

//Action
export const FormData = (payload, callBack, errorCallback) => {
  return (dispatch) => {
    postAPI(
      endpoints.REDUXAPI,
      payload,
      (response) => {
        // console.log('Response For Signup', response);
        callBack(response);
      },
      (error) => {
        console.log("Error While Signup", error);
        errorCallback(error);
      }
    );
  };
};

export const FormDataa = (payload, callBack, errorCallback) => {
  return (dispatch) => {
    getAPI(
      endpoints.REDUXAPI,
      payload,
      (response) => {
        // console.log('Response For Signup', response);
        callBack(response);
      },
      (error) => {
        console.log("Error While Signup", error);
        errorCallback(error);
      }
    );
  };
};

export const FormDataDelete = (payload, Id, callBack, errorCallback) => {
  return (dispatch) => {
    deleteAPI(
      endpoints.REDUXAPI + `/${Id}`,
      payload,
      (response) => {
        callBack(response);
      },
      (error) => {
        console.log("Error While Deleting Data", error);
        errorCallback(error);
      }
    );
  };
};

export const FormDataUpdate = (payload, Id, callBack, errorCallback) => {
  return (dispatch) => {
    putAPI(
      endpoints.REDUXAPI + `/${Id}`,
      payload,
      (response) => {
        callBack(response);
      },
      (error) => {
        errorCallback(error);
      }
    );
  };
};
