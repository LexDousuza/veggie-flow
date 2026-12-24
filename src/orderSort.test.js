import { newestFirstKey } from "./App";

test("undated pending orders come first; undated delivered ones sort by order date",()=>{
  const orders=[
    {id:"old",status:"Delivered",delivery_date:"2026-07-02"},
    {id:"undatedDelivered",status:"Delivered",delivery_date:null,order_date:"2026-08-01"},
    {id:"today",status:"Pending",delivery_date:"2026-12-24"},
    {id:"undatedPending",status:"Pending",delivery_date:""},
  ];
  orders.sort((a,b)=>newestFirstKey(b).localeCompare(newestFirstKey(a)));
  expect(orders.map(o=>o.id)).toEqual(["undatedPending","today","undatedDelivered","old"]);
});
