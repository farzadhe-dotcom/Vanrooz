import {describe,it,expect} from "vitest";import {filterCatalog,type CatalogItem} from "../shared/city-events";
const event=(city:string,area:string,start:string,end:string|null,persian=false)=>({city,area,persian,category:"music",free:false,occurrences:[{start,end}]} as CatalogItem);
const now=new Date("2026-12-10T15:00:00-07:00");
describe("metro event filters",()=>{
it("shows tonight overlap, excludes ended events and unknown future sessions",()=>{const a=event("burnaby","","2026-12-10T14:00:00-07:00","2026-12-10T21:00:00-07:00"),b=event("burnaby","","2026-12-10T10:00:00-07:00","2026-12-10T14:00:00-07:00");expect(filterCatalog([a,b],"burnaby","all","tonight",now)).toHaveLength(1)});
it("filters downtown independently and Persian events across categories",()=>{const a=event("vancouver","downtown","2026-12-10T18:00:00-07:00",null,true),b=event("vancouver","east-vancouver","2026-12-10T18:00:00-07:00",null,true);expect(filterCatalog([a,b],"downtown","persian","tonight",now)).toHaveLength(1);expect(filterCatalog([a,b],"vancouver","persian","tonight",now)).toHaveLength(2)});
it("shows weekend events but not next Monday",()=>{const a=event("vancouver","","2026-12-12T18:00:00-07:00",null,true),b=event("vancouver","","2026-12-14T18:00:00-07:00",null,true);expect(filterCatalog([a,b],"all","persian","weekend",now)).toHaveLength(1)});
});
