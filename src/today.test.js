import { today } from "./App";

afterEach(()=>jest.useRealTimers());

test("today and tomorrow follow India time, not UTC",()=>{
  jest.useFakeTimers("modern");
  jest.setSystemTime(new Date("2026-12-31T20:00:00Z")); // 1:30 am on 1 Jan in India
  expect(today()).toBe("2027-01-01");
  expect(today(1)).toBe("2027-01-02");
  jest.setSystemTime(new Date("2026-12-31T18:29:00Z")); // 11:59 pm on 31 Dec in India
  expect(today()).toBe("2026-12-31");
});
