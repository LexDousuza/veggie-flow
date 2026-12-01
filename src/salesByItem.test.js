import { salesByItem, priceTrend } from "./App";

const inventory = { Broccoli: { unit: "kg", rate: 100 } };
const order = (status, items) => ({ status, customer: "A", delivery_date: "2026-11-01", items });

test("sale by item: delivered only, actual weight first, other units kept apart", () => {
  const [row] = salesByItem([
    order("Delivered", [{ name: "Broccoli", qty: 5, actual_qty: 4.5, unit: "kg" }]),
    order("Delivered", [{ name: "Broccoli", qty: 500, actual_qty: null, unit: "grams", override_rate: 120 }]),
    order("Delivered", [{ name: "Broccoli", qty: 3, unit: "pcs" }]),
    order("Pending", [{ name: "Broccoli", qty: 99, unit: "kg" }]),
  ], inventory);
  expect(row.units).toEqual({ kg: 5, pcs: 3 });
  expect(row.revenue).toBe(450 + 60 + 300);
  expect(priceTrend(row, [{ item: "Broccoli", date: "2026-11-02", qty: 10, unit: "kg", rate: 70 }])).toEqual([
    { date: "2026-11-01", sell: 102, buy: null },
    { date: "2026-11-02", sell: null, buy: 70 },
  ]);
});
