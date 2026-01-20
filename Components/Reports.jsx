import React,{useState,useEffect} from 'react';
import axios from "axios";

import "./Reports.css";
function Reports() {


const [customers,setCustomers]=useState([]);
const [customerId,setCustomerId]=useState("");
const [customerName,setCustomerName]=useState("");
const [customerContact,setCustomerContact]=useState("");
const [customerAddress,setCustomerAddress]=useState("");
const [createdOn,setcreatedOn]=useState("");


//all customers reports
const fetchCustomers=async ()=>{
  const response=await axios.get("http://localhost:8080/api/customer/allcustomers");
    if(response.status===200){
    console.log(response.data);
    setCustomers(response.data);
    
  }
};  
  useEffect(()=>{
    fetchCustomers();
  },[]);


  return (
    
    <>
      <div className="">         {/* main_reports */}
        <div className="">        {/* customers_reports */}
        
       <center> <h2 className="header-title">All Customers Bill Reports</h2></center>
       
        <table >
  <thead>
    <tr>
      <th>CUSTOMER ID</th>
      <th>DATE TIME</th>
      <th>NAME</th>
      <th>ADDRESS</th>
      <th>CONTACT</th>
      <th>ACTION</th>
      

    </tr>
  </thead>
  <tbody>
  {customers.map((cust) => (
    <tr key={cust.customerId}>
      <td><center>{cust.customerId}</center></td>
      <td><center>{cust.createdOn.slice(0, 10)}</center></td>

      <td><center>{cust.customerName}</center></td>
      <td><center>{cust.customerAddress}</center></td>
      <td><center><mark>{cust.customerContact}</mark></center></td>
      <td>
      <center>
  <button className="btn btn-success">UPDATE</button>{" "}
  <button className="btn btn-danger ms-2">DELETE</button>
  </center>
</td>
    </tr>
  ))}
</tbody>

</table>
</div>


        <div></div>

      </div>
    
    
    </>
  )
}

export default Reports