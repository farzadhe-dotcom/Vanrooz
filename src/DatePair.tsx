import type {CalendarDatePair} from "../shared/date";
export default function DatePair({value,gregorianOnly=false}:{value:CalendarDatePair;gregorianOnly?:boolean}){
  return <span className="date-pair">{!gregorianOnly&&<span className="date-jalali">{value.fa}</span>}<span className="date-gregorian">{value.gregorian}</span></span>;
}
