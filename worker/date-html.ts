import type {CalendarDatePair} from "../shared/date";
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
export function datePairHtml(pair:CalendarDatePair,gregorianOnly=false){
  return '<span class="date-pair">'+(gregorianOnly?"":'<span class="date-jalali">'+esc(pair.fa)+'</span>')+'<span class="date-gregorian">'+esc(pair.gregorian)+'</span></span>';
}
export function dateTimeHtml(value:string,pair:CalendarDatePair){
  return '<time datetime="'+esc(value)+'">'+datePairHtml(pair)+'</time>';
}
