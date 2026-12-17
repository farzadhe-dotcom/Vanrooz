import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {renderDocument,homeBody} from "../worker/seo-html";
import {cityServiceIds,serviceCityPath} from "../shared/city-services-navigation";
import {localCityPath,localTopics,localTopicPath} from "../shared/local-directory-navigation";
import {regionParent} from "../shared/regions";
const shell='<html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div><script defer src="/site-menu.js"></script></body></html>';
describe("left drawer",()=>{
 it("has closed nested provinces/cities, existing guide paths and SSR controls",()=>{
  const url=new URL("https://parsivancouver.com/");
  const $=load(renderDocument(shell,homeBody([],[],url),{title:"Home",description:"",path:"/"}));
  expect($(".site-menu[open],.drawer-branch[open]")).toHaveLength(0);
  expect($(".site-menu>.drawer-backdrop[data-menu-close]")).toHaveLength(1);
  expect($(".menu-panel .drawer-close[data-menu-close]")).toHaveLength(1);
  expect($(".menu-panel[role=dialog] nav")).toHaveLength(1);
  expect($('script[src="/site-menu.js"]')).toHaveLength(1);
  for(const city of cityServiceIds){
   const cityBranch=$('.drawer-branch[data-region="'+city+'"]');
   expect(cityBranch.closest('.drawer-branch[data-region="'+regionParent(city)+'"]')).toHaveLength(1);
   for(const path of ["/?city="+city,"/guides/"+city,serviceCityPath(city),localCityPath(city)])
    expect(cityBranch.find('a[href="'+path+'"]')).toHaveLength(1);
  }
  for(const [topic] of localTopics)expect($('.menu-panel a[href="'+localTopicPath(topic)+'"]')).toHaveLength(1);
  expect($(".newsroom-nav")).toHaveLength(1);
 });
});


describe("guide submenu interaction",()=>{
 it("dismisses a guide on outside click and Escape, but leaves inside clicks alone",()=>{
  const events:Record<string,(event:any)=>void>={};
  const inside={closest:()=>null};
  const outside={closest:()=>null};
  let focused=false,prevented=false;
  const guide={open:true,contains:(target:unknown)=>target===inside,querySelector:()=>({focus:()=>{focused=true}})};
  const document={
   addEventListener:(type:string,listener:(event:any)=>void)=>{events[type]=listener},
   querySelector:(selector:string)=>selector==="details.guide-nav-dropdown[open]"&&guide.open?guide:null
  };
  runInNewContext(readFileSync("public/site-menu.js","utf8"),{document});
  events.click({target:inside});expect(guide.open).toBe(true);
  events.click({target:outside});expect(guide.open).toBe(false);expect(focused).toBe(false);
  guide.open=true;
  events.keydown({key:"Escape",preventDefault:()=>{prevented=true}});
  expect(guide.open).toBe(false);expect(focused).toBe(true);expect(prevented).toBe(true);
 });
});
