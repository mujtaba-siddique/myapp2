// There is Two Way of deleting data from the ui 1st one is commented and secound one is down and runing form

import React, { useEffect, useState } from "react";
import { FormDataa, FormDataDelete } from "../Api/Action";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";


function Get() {
  const [Data, setData] = useState([]);
  const dispatch = useDispatch();
  const Navigate = useNavigate ()
  const Payload = null;


   const Getdata=()=>{
    dispatch(
      FormDataa(
        Payload,
        (res) => {
          console.log(res.data);
          setData(res.data);
          
        },
        (err) => {
          console.error(err);
        }
      )
    );
   }

  useEffect(() => {
    Getdata()
  }, []);

  const handleDelete =(id)=>{
   console.log("new",id)
    dispatch(
        FormDataDelete(
            Payload ,
            id,
        (res) => {
        //   console.log(res.data);
           Getdata()
        },
        (err) => {
          console.error(err);
        }

        )
        
    )
  }



  const Goback =()=>{
    Navigate("/")
  }
  const handleEdit =(item)=>{
    Navigate("/Update",{state:item})
    console.log("item",item)
  }

  
  console.log("ne",Data)

  return (
    <div style={{ padding: "100px" }}>
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Id</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">EditButton</th>
            <th scope="col">DeleteButton</th>
          </tr>
        </thead>
        <tbody>
          {Data.map((each, index) => (
            <tr key={index}>
              <th scope="row">{each.id}</th>
              <td>{each.Name}</td>
              <td>{each.Email}</td>
              <td>
                <button type="button" class="btn btn-info" onClick={()=>handleEdit(each)}>
                  Edit
                </button>
              </td>
              <td>
                <button type="button" class="btn btn-danger" onClick={()=> handleDelete(each.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" class="btn btn-danger" onClick={Goback}>Goback</button>

    </div>
  );
}

export default Get;




// import React, { useEffect, useState } from "react";
// import { FormDataa, FormDataDelete } from "../Api/Action";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";

// function Get() {
//   const [Data, setData] = useState([]);
//   const [isDeleted, setIsDeleted] = useState(false); 
//   const dispatch = useDispatch();
//   const Navigate = useNavigate();
//   const Payload = null;

//   const Getdata = () => {
//     dispatch(
//       FormDataa(
//         Payload,
//         (res) => {
//           console.log(res.data);
//           setData(res.data);
//         },
//         (err) => {
//           console.error(err);
//         }
//       )
//     );
//   };

//   useEffect(() => {
//     Getdata();
//   }, [isDeleted]); 

//   const handleDelete = (id) => {
//     console.log("Deleting ID:", id);
//     dispatch(
//       FormDataDelete(
//         Payload,
//         id,
//         (res) => {
//           console.log(res.data);
//           setIsDeleted(!isDeleted); 
//         },
//         (err) => {
//           console.error(err);
//         }
//       )
//     );
//   };

//   const Goback = () => {
//     Navigate("/");
//   };

//   return (
//     <div style={{ padding: "100px" }}>
//       <table className="table">
//         <thead>
//           <tr>
//             <th scope="col">Id</th>
//             <th scope="col">Name</th>
//             <th scope="col">Email</th>
//             <th scope="col">EditButton</th>
//             <th scope="col">DeleteButton</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Data.map((each, index) => (
//             <tr key={index}>
//               <th scope="row">{each.id}</th>
//               <td>{each.Name}</td>
//               <td>{each.Email}</td>
//               <td>
//                 <button type="button" className="btn btn-info" >
//                   Edit
//                 </button>
//               </td>
//               <td>
//                 <button
//                   type="button"
//                   className="btn btn-danger"
//                   onClick={() => handleDelete(each.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <button type="button" className="btn btn-danger" onClick={Goback}>
//         Go Back
//       </button>
//     </div>
//   );
// }

// export default Get;
