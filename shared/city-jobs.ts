// Source links to the official Job Bank, municipalities and provincial employment services.
// Do not mirror postings or guarantee that an occupation currently has vacancies.
import {type ServiceCity} from "./city-services-navigation";
import {localCityData,jobSearch} from "./local-directory-data";
import {regionParent} from "./regions";

export const jobsReviewedOn="2026-12-17";
export const jobBankUrl="https://www.jobbank.gc.ca/jobsearch/jobsearch";
const locationIds:Partial<Record<ServiceCity,string>>={
 vancouver:"39070",toronto:"22437",ottawa:"22409",calgary:"22310",edmonton:"22312",montreal:"22446",
 victoria:"39071",kelowna:"22342",nanaimo:"22346",hamilton:"39078",london:"39077","kitchener-waterloo":"39076",
 "quebec-city":"22447",winnipeg:"39073",saskatoon:"22463",regina:"22462",halifax:"22390",moncton:"22382","st-johns":"22386"
};
export const jobLocationId=(city:ServiceCity)=>locationIds[city];
export function cityJobSearch(city:ServiceCity,keyword="",fresh=false){
 const id=jobLocationId(city),location=localCityData[city].location;
 if(!id)return jobSearch(location);
 const query=new URLSearchParams(keyword?{searchstring:keyword,locationstring:location,locationparam:id,sort:"D"}:{mid:id,sort:"D"});
 if(fresh)query.set("fage","2");
 return jobBankUrl+"?"+query.toString();
}
type Role=[persian:string,english:string];
export const jobCategories:{name:string;roles:Role[]}[]=[
 {name:"رانندگی و لجستیک",roles:[["راننده تحویل کالا","delivery driver"],["راننده کامیون","truck driver"],["هماهنگ‌کننده حمل‌ونقل","logistics coordinator"]]},
 {name:"انبار و توزیع",roles:[["کارگر انبار","warehouse worker"],["جابه‌جایی کالا","material handler"],["اپراتور لیفتراک","forklift operator"]]},
 {name:"فروش و خدمات مشتری",roles:[["فروشنده","retail sales associate"],["صندوقدار","cashier"],["خدمات مشتری","customer service representative"]]},
 {name:"رستوران، هتل و گردشگری",roles:[["آشپز","cook"],["کمک آشپزخانه","kitchen helper"],["خانه‌داری هتل","housekeeper"]]},
 {name:"خدمات و نظافت",roles:[["نظافتچی","cleaner"],["سرایدار","janitor"],["تعمیر و نگهداری ساختمان","building maintenance worker"]]},
 {name:"اداری، حسابداری و مدیریت",roles:[["دستیار اداری","administrative assistant"],["دفتردار حسابداری","bookkeeper"],["مدیر دفتر","office manager"]]},
 {name:"ساختمان و مشاغل فنی",roles:[["کارگر ساختمانی","construction labourer"],["نجار","carpenter"],["برقکار","electrician"]]},
 {name:"فناوری و طراحی",roles:[["پشتیبانی فناوری اطلاعات","IT support"],["توسعه‌دهنده نرم‌افزار","software developer"],["طراح گرافیک","graphic designer"]]},
 {name:"آموزش و مراقبت از کودک",roles:[["مربی مهدکودک","early childhood educator"],["کمک‌معلم","teacher assistant"],["مربی برنامه‌های تفریحی","recreation instructor"]]},
 {name:"سلامت و مراقبت",roles:[["کمک‌کار مراقبت سلامت","health care aide"],["پرستار ثبت‌شده","registered nurse"],["پشتیبان شخصی","personal support worker"]]},
 {name:"تولید و صنعت",roles:[["مونتاژکار","assembler"],["اپراتور ماشین‌آلات","machine operator"],["مکانیک صنعتی","industrial mechanic"]]}
];
type JobResource=[label:string,url:string];
export const municipalJobs:Record<ServiceCity,JobResource[]>={
 vancouver:[["City of Vancouver — Careers","https://vancouver.ca/your-government/work-for-the-city-of-vancouver.aspx"]],
 toronto:[["City of Toronto — Jobs at the City","https://jobs.toronto.ca/jobsatcity"]],
 ottawa:[["City of Ottawa — Jobs","https://ottawa.ca/jobs"]],
 calgary:[["City of Calgary — Careers","https://www.calgary.ca/careers.html"]],
 edmonton:[["City of Edmonton — Careers","https://recruitment.edmonton.ca/search-results"]],
 montreal:[["Ville de Montréal — Offres d'emploi","https://montreal.ca/articles/offres-demploi-2944"]],
 victoria:[["City of Victoria — Careers","https://www.victoria.ca/city-government/city-careers"]],
 kelowna:[["City of Kelowna — Careers","https://careeropportunities.kelowna.ca/postings/search"]],
 nanaimo:[["City of Nanaimo — Job postings","https://www.nanaimo.ca/your-government/careers/job-postings"]],
 hamilton:[["City of Hamilton — Jobs","https://www.hamilton.ca/city-council/jobs-city"]],
 london:[["City of London — Careers","https://london.ca/government/careers-city-london"]],
 "kitchener-waterloo":[["City of Kitchener — Hiring now","https://www.kitchener.ca/HiringNow"],["City of Waterloo — Careers","https://www.waterloo.ca/careers/"]],
 windsor:[["City of Windsor — Employment opportunities","https://citywindsor.ca/city-hall/employment-opportunities"]],
 "quebec-city":[["Ville de Québec — Recrutement","https://recrutement.ville.quebec.qc.ca/default"]],
 winnipeg:[["City of Winnipeg — Careers","https://www.winnipeg.ca/careers"]],
 saskatoon:[["City of Saskatoon — Careers","https://www.saskatoon.ca/city-hall/careers-city"]],
 regina:[["City of Regina — Job opportunities","https://www.regina.ca/about-regina/job-opportunities/index.html"]],
 halifax:[["Halifax Regional Municipality — Employment","https://www.halifax.ca/about-halifax/employment"]],
 moncton:[["City of Moncton — Careers","https://www.moncton.ca/en/careers"]],
 fredericton:[["City of Fredericton — Careers","https://www.fredericton.ca/city-government/careers"]],
 "st-johns":[["City of St. John's — Careers","https://www.stjohns.ca/your-government/careers/"]]
};
const provinceJobs:Record<string,JobResource>={
 bc:["WorkBC — Find a job","https://www.workbc.ca/find-job/search-jobs"],
 ontario:["Employment Ontario","https://www.ontario.ca/page/employment-ontario"],
 alberta:["Alis — Finding employers","https://alis.alberta.ca/tools-and-resources/questions-and-answers/im-looking-for-a-job-how-can-i-find-out-who-is-hiring/"],
 quebec:["Québec emploi — Offres d'emploi","https://www.quebec.ca/emploi/trouver-emploi-stage/consulter-offres-emplois"],
 manitoba:["Manitoba government — Job applications","https://gov.mb.ca/govjobs/info/index.html"],
 saskatchewan:["SaskJobs — Job listings","https://www.saskjobs.ca/jsp/joborder/listing.jsp?filter_by=1"],
 "nova-scotia":["Nova Scotia Works — Career services","https://novascotiaworks.ca/nsdc/careers"],
 "new-brunswick":["WorkingNB — Job search","https://www.workingnb.ca/individuals/job-search"],
 "newfoundland-labrador":["Newfoundland and Labrador — Employment centres","https://www.gov.nl.ca/jgrd/department/contact-emp/"]
};
export const provincialJobs=(city:ServiceCity):JobResource=>provinceJobs[regionParent(city)!];
export const jobResources:JobResource[]=[
 ["Government of Canada — Job opportunities","https://www.canada.ca/en/services/jobs/opportunities/government.html"],
 ["Job Bank — Labour market information","https://www.jobbank.gc.ca/trend-analysis"],
 ["Job Bank — Find a job and job alerts","https://www.jobbank.gc.ca/intro/findajob"],
 ["Job Bank — Safety tips","https://www.jobbank.gc.ca/findajob/resources/safety-tips"]
];
