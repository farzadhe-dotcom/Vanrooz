import type { Article } from "./schema";
export const topics = [
 ["all","خانه"],["news","اخبار"],["immigration","مهاجرت"],["economy","اقتصاد و کار"],
 ["life","زندگی در کانادا"],["health","سلامت"],["culture","فرهنگ و سرگرمی"],["sports","ورزش"],["events","رویدادها"]
] as const;
export type Topic = typeof topics[number][0];
export function validTopic(value: string | null): Topic { return topics.find(([id])=>id===value)?.[0] || "all"; }
const rules: [Topic,RegExp][] = [
 ["immigration", /مهاجرت|پناهند|اقامت دائم|شهروندی|ویز[اای]|آی[ -]?آر[ -]?سی[ -]?سی|immigration|\bIRCC\b|work permit|study permit/i],
 ["economy", /اقتصاد|بازار کار|فرصت.?های شغلی|شغل|استخدام|اشتغال|کسب.?وکار|تعرفه|سرمایه.?گذاری|مالیات|تورم|حقوق و دستمزد|employment|economy|tariff/i],
 ["health", /سلامت|بهداشت|درمان|بیمارستان|پزشک|دارو|واکسن|health|hospital/i],
 ["sports", /ورزش|فوتبال|هاکی|بسکتبال|تنیس|المپیک|sport|hockey|soccer/i],
 ["culture", /فرهنگ|هنر|سینما|موسیقی|کنسرت|تئاتر|جشنواره|سرگرمی|فیلم|culture|festival/i],
 ["life", /زندگی|مسکن|اجاره|آموزش|مدرسه|دانشگاه|حمل.?ونقل|گردشگری|سفر|خانواده|مزایای اجتماعی|خدمات عمومی|خرید|housing|transit|travel/i],
];
export function articleTopic(a: Pick<Article,"category"|"headline">): Topic {
 const normalize=(s:string)=>s.replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/‌/g," ");
 // A specific supplied category takes precedence over headline keywords.
 for(const value of [normalize(a.category),normalize(a.headline)]) {
  const match=rules.find(([,pattern])=>pattern.test(value)); if(match)return match[0];
 }
 return "news";
}
// Keep the old primary category for editorial tools; browsing uses all supported tags.
export function articleTopics(a:Pick<Article,"category"|"headline">):Topic[]{
 const value=(a.category+" "+a.headline).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/‌/g," ");
 return ["news",...rules.filter(([,pattern])=>pattern.test(value)).map(([id])=>id)];
}
export function matchesTopic(a: Pick<Article,"category"|"headline">,topic:Topic) {
 return topic==="all" || (topic!=="events" && articleTopics(a).includes(topic));
}
