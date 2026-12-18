import {describe,it,expect,vi,afterEach} from "vitest";
import {parseWeather,parseRates,parseBankTable,liveInfoBody} from "../worker/live-info";
const sample=(name="Vancouver",temp="0")=>({properties:{name:{en:name},currentConditions:{temperature:{value:{en:temp}},condition:{en:"Light Rain"},timestamp:{en:"2026-12-18T10:00:00Z"}}}});
describe("official live data",()=>{
 afterEach(()=>vi.unstubAllGlobals());
 it("accepts valid zero-degree data but rejects mismatched cities and invalid values",()=>{
  expect(parseWeather(sample(),"Vancouver")).toEqual({temperature:0,condition:"باران سبک",timestamp:"2026-12-18T10:00:00Z"});
  expect(parseWeather(sample("Victoria"),"Vancouver")).toBeNull();
  expect(parseWeather(sample("Vancouver",""),"Vancouver")).toBeNull();
  expect(parseWeather(sample("Montréal"),"Montreal")?.temperature).toBe(0);
 });
 it("only uses official dated rates with positive numbers",()=>{
  expect(parseRates({observations:[{d:"2026-12-17",FXUSDCAD:{v:"1.4449"},FXEURCAD:{v:"0"},FXGBPCAD:{v:"NaN"}}]})).toEqual({day:"2026-12-17",rates:[{code:"USD",name:"دلار آمریکا",value:1.4449}]});
  expect(parseRates({observations:[]})).toBeNull();
 });
 it("accepts only dated official fallback table rows",()=>{
  expect(parseBankTable('<table><tr><th>Currency</th><th>2026‑12‑16</th><th>2026‑12‑17</th></tr><tr><th>US dollar</th><td>1.4470</td><td>1.4449</td></tr></table>')).toEqual({day:"2026-12-17",rates:[{code:"USD",name:"دلار آمریکا",value:1.4449}]});
  expect(parseBankTable('<table><tr><th>Currency</th><th>Today</th></tr><tr><th>US dollar</th><td>9</td></tr></table>')).toBeNull();
 });
 it("renders separate source-attributed, independently failing services",async()=>{
  vi.stubGlobal("fetch",vi.fn(async(url:string)=>url.includes("bankofcanada")?Response.json({observations:[{d:"2026-12-17",FXUSDCAD:{v:"1.4449"}}]}):url.includes("/bc-74")?Response.json(sample()):new Response("",{status:503})));
  const html=await liveInfoBody();
  expect(html).toContain("باران سبک");
  expect(html).toContain("دادهٔ فعلی در دسترس نیست");
  expect(html).toContain("2026-12-17");
  expect(html).toContain("Bank of Canada");
  expect(html).toContain("Environment and Climate Change Canada");
 });
});
