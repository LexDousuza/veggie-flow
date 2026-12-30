import { countOrderLines } from "./App";

test("countOrderLines counts the items in a typed order",()=>{
  expect(countOrderLines("2kg broccoli, 500g cherry tomato and 10 pcs iceberg for tomorrow 10am")).toBe(3);
  expect(countOrderLines("#Rolls\nPeppers red 5+5 kg\nBaby spinach 3pkt\nPhone 9876543210")).toBe(2);
  expect(countOrderLines("1. Dill 1kg 2. kale 2kg")).toBe(2);
  expect(countOrderLines("please send the usual")).toBe(0);
});
