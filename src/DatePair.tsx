import type {CalendarDatePair} from "../shared/date";
export default function DatePair({value}:{value:CalendarDatePair}){
  return <span className="date-pair"><span className="date-jalali">{value.fa}</span><span className="date-gregorian">{value.gregorian}</span></span>;
}
