import { mergeRows } from "./App";

const row=(id,date,created_at,extra)=>({id,date,created_at,...extra});
const prev=[row(3,"2026-03-01","c"),row(2,"2026-02-01","b"),row(1,"2026-01-01","a")];
const keys=["date","created_at"];
const ids=rows=>rows.map(r=>r.id);

test("updates a row in place",()=>{
  const out=mergeRows(prev,[2],[row(2,"2026-02-01","b",{amount:5})],keys);
  expect(ids(out)).toEqual([3,2,1]);
  expect(out[1].amount).toBe(5);
});
test("puts a back-dated new row in date order, not on top",()=>{
  expect(ids(mergeRows(prev,[4],[row(4,"2026-01-15","d")],keys))).toEqual([3,2,4,1]);
});
test("removes a row that no longer exists",()=>{
  expect(ids(mergeRows(prev,[2],[],keys))).toEqual([3,1]);
});
