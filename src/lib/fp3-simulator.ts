// Pure educational calculations. No storage, market feeds, network or recommendations.
export type SimulatorId = "interest" | "bond" | "stocks" | "fund" | "fx" | "portfolio" | "nisa";
export type Unit = "円" | "%" | "倍" | "USD";
type Field = { id: string; label: string; ja: string; unit: string; initial: number; min: number; max: number; step: number };
type Metric = { id: string; label: string; ja: string; value: number | null; unit: Unit };
type Series = { label: string; values: number[]; unit: Unit };
type Timeline = { years: number[]; series: Series[] };
export type Simulation = { metrics: Metric[]; formula: string; steps: string[]; timeline?: Timeline };
type Definition = { id: SimulatorId; title: string; ja: string; description: string; lesson: string; lessons: string[]; fields: Field[]; assumptions: string; sources?: { label: string; url: string }[] };
const field = (id:string,label:string,ja:string,unit:string,initial:number,min:number,max:number,step=1):Field=>({id,label,ja,unit,initial,min,max,step});
const maxYen=1_000_000_000;
export const SIMULATORS: Definition[] = [
 {id:"interest",title:"Lãi đơn & lãi kép",ja:"単利・複利",description:"So sánh cùng số vốn, lãi suất và kỳ hạn.",lesson:"deposits",lessons:["deposits"],fields:[
  field("principal","Vốn ban đầu","元本","円",1000000,0,maxYen),field("rate","Lãi suất năm","年利率","%",3,0,20,0.01),field("years","Số năm","運用年数","năm",10,1,40)
 ],assumptions:"Lãi suất không đổi; lãi kép nhập gốc cuối năm, lãi đơn không nhập gốc. Không gửi thêm, chưa tính phí, thuế hay lạm phát."},
 {id:"bond",title:"Lợi suất trái phiếu",ja:"債券の利回り",description:"Phân biệt coupon, lợi suất trực tiếp và lợi suất đáo hạn đơn.",lesson:"bond-yield",lessons:["bonds","bond-yield"],fields:[
  field("face","Mệnh giá hoàn trả","額面金額","円",100000,1,maxYen),field("price","Giá mua","買付価格","円",98000,1,maxYen),field("coupon","Lãi suất coupon năm","表面利率","%",2,0,30,0.01),field("years","Số năm còn lại","残存期間","năm",5,1,40)
 ],assumptions:"Trái phiếu giả định trả coupon năm, mua đúng kỳ coupon, giữ đến đáo hạn và được hoàn trả đủ mệnh giá. 最終利回り dùng công thức lãi đơn kiểu FP3, không phải IRR/YTM ghép lãi; bỏ qua tái đầu tư, thuế, phí và vỡ nợ.",
 sources:[{label:"JPX · 最終利回り",url:"https://www.jpx.co.jp/glossary/sa/519.html"},{label:"JPX · 直接利回り",url:"https://www.jpx.co.jp/glossary/ta/296.html"}]},
 {id:"stocks",title:"Chỉ số cổ phiếu",ja:"株式の投資指標",description:"Tính PER, PBR, ROE và lợi suất cổ tức.",lesson:"stock-ratios",lessons:["stock-market","stock-ratios"],fields:[
  field("price","Giá mỗi cổ phiếu","株価","円",1800,0,maxYen,0.01),field("eps","Lợi nhuận mỗi cổ phiếu (EPS)","1株当たり利益","円",120,-maxYen,maxYen,0.01),field("bps","Tài sản ròng mỗi cổ phiếu (BPS)","1株当たり純資産","円",1200,-maxYen,maxYen,0.01),field("dividend","Cổ tức năm mỗi cổ phiếu","1株当たり配当","円",36,0,maxYen,0.01),field("profit","Lợi nhuận ròng năm","当期純利益","万円",90,-maxYen,maxYen,0.01),field("equity","Vốn chủ sở hữu bình quân","平均自己資本","万円",900,-maxYen,maxYen,0.01)
 ],assumptions:"Số liệu giả định, không định giá hoặc đề xuất mua/bán cổ phiếu. PER/PBR không diễn giải khi EPS/BPS ≤ 0; ROE không diễn giải khi vốn bình quân ≤ 0; lợi suất cổ tức không xác định nếu giá = 0. Cổ tức có thể thay đổi.",
 sources:[{label:"JPX · PER",url:"https://www.jpx.co.jp/glossary/ka/73.html"},{label:"JPX · PBR",url:"https://www.jpx.co.jp/glossary/ka/74.html"},{label:"JPX · ROE",url:"https://www.jpx.co.jp/glossary/sa/549.html"}]},
 {id:"fund",title:"Quỹ đầu tư & phí",ja:"投資信託",description:"Quy đổi số đơn vị quỹ và ước tính phí quản lý.",lesson:"funds",lessons:["funds"],fields:[
  field("units","Số đơn vị quỹ nắm giữ","保有口数","口",20000,0,maxYen),field("nav","Giá trị công bố trên 10.000 đơn vị","基準価額","円",13200,0,maxYen,0.01),field("average","Số dư bình quân giả định","平均残高","円",800000,0,maxYen),field("fee","Phí quản lý năm giả định","信託報酬","%",0.5,0,10,0.01)
 ],assumptions:"Giá trị quỹ và phí ước tính là hai phép tính riêng. NAV thực tế thường đã phản ánh chi phí quỹ; không trừ phí lần nữa khỏi NAV. Không tính phí mua/bán, thuế, phân phối hay biến động NAV."},
 {id:"fx",title:"Ngoại tệ & tỷ giá",ja:"外貨・為替",description:"Mô phỏng mua USD bằng TTS, bán bằng TTB.",lesson:"fx",lessons:["fx"],fields:[
  field("amount","Số USD mua và bán","外貨額","USD",1000,0,10000000,0.01),field("tts","TTS lúc mua USD","購入時TTS","円/USD",148,0.01,100000,0.01),field("ttb","TTB lúc bán USD","売却時TTB","円/USD",143,0.01,100000,0.01)
 ],assumptions:"TTS và TTB là tỷ giá giả định khách nhập ở hai thời điểm khác nhau, có thể đã bao gồm chênh lệch ngân hàng. Không tính lãi ngoại tệ, phí bổ sung hay thuế; TTB có thể cao hơn TTS ở thời điểm khác."},
 {id:"portfolio",title:"Danh mục & rủi ro",ja:"ポートフォリオ",description:"Lợi suất trọng số và độ lệch chuẩn của hai tài sản giả định.",lesson:"portfolio",lessons:["portfolio"],fields:[
  field("weight","Tỷ trọng tài sản A","資産Aの比率","%",60,0,100,0.1),field("returnA","Lợi suất kỳ vọng A","Aの期待収益率","%",4,-50,50,0.1),field("returnB","Lợi suất kỳ vọng B","Bの期待収益率","%",1,-50,50,0.1),field("riskA","Độ lệch chuẩn A","Aの標準偏差","%",12,0,100,0.1),field("riskB","Độ lệch chuẩn B","Bの標準偏差","%",5,0,100,0.1),field("correlation","Hệ số tương quan A/B","相関係数","−1 đến +1",0,-1,1,0.01)
 ],assumptions:"B có tỷ trọng 100% − A; không đòn bẩy, bán khống hay tái cân bằng. Lợi suất, độ lệch chuẩn và tương quan là tham số giả định cùng kỳ. Đây không phải dự báo; độ lệch chuẩn không biểu thị mức lỗ tối đa."},
 {id:"nisa",title:"Tích lũy & minh họa NISA",ja:"積立投資・NISA",description:"So sánh tích lũy với khoản thuế giả định khi kết thúc.",lesson:"tax-nisa",lessons:["tax-nisa"],fields:[
  field("monthly","Số tiền góp cuối mỗi tháng","毎月の積立額","円",30000,0,1000000),field("rate","Lợi suất năm hiệu dụng giả định","想定年率","%",3,-30,20,0.01),field("years","Số năm tích lũy","積立期間","năm",20,1,40),field("tax","Thuế trên lãi dương giả định","仮定税率","%",20,0,100,0.01)
 ],assumptions:"Góp cuối tháng, lợi suất tháng = (1+r năm)^(1/12) − 1, giữ nguyên lợi suất, không tính phí/lạm phát. Kịch bản miễn thuế giả định toàn bộ khoản góp và lợi nhuận đều đủ điều kiện; kịch bản chịu thuế chỉ áp thuế giả định lên lãi dương tại lúc bán cuối kỳ, không hoàn thuế khi lỗ. Không áp dụng/kiểm tra hạn mức, đối tượng, điều kiện hay thuế suất NISA thực tế; không dùng để khai thuế hoặc dự báo.",
 sources:[{label:"金融庁 · 資産形成シミュレーション",url:"https://www.fsa.go.jp/policy/nisa2/tsumitate-simulator/"},{label:"金融庁 · NISA",url:"https://www.fsa.go.jp/policy/nisa2/know/"}]},
];
export const simulatorForLesson=(lesson:string)=>SIMULATORS.find(s=>s.lessons.includes(lesson))?.id;
export const defaults=(id:SimulatorId):Record<string,string>=>Object.fromEntries(SIMULATORS.find(s=>s.id===id)!.fields.map(f=>[f.id,String(f.initial)]));
export function validateInputs(id:SimulatorId,raw:Record<string,string>){
 const errors:Record<string,string>={},values:Record<string,number>={};
 for(const f of SIMULATORS.find(s=>s.id===id)!.fields){
  const str=raw[f.id]?.trim()??"",n=Number(str);
  // Decimal notation only; reject blank, exponents, Infinity, and hex.
  if(!/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(str)||!Number.isFinite(n)||n<f.min||n>f.max||(f.step===1&&!Number.isInteger(n))){
   errors[f.id]=`Nhập ${f.step===1?"số nguyên":"số"} từ ${f.min.toLocaleString("vi-VN")} đến ${f.max.toLocaleString("vi-VN")}.`;
  }else values[f.id]=n;
 }
 return {errors,values};
}
const num=(n:number,places=2)=>n.toLocaleString("vi-VN",{maximumFractionDigits:places});
export const formatMetric=(value:number|null,unit:Unit)=>value===null?"Không xác định":`${num(value,unit==="円"?0:2)} ${unit}`;
const metric=(id:string,label:string,ja:string,value:number|null,unit:Unit):Metric=>({id,label,ja,value,unit});
function yearly(years:number,series:Series[]):Timeline{return {years:Array.from({length:years+1},(_,i)=>i),series};}
export function calculate(id:SimulatorId,raw:Record<string,string>):{errors:Record<string,string>;result:Simulation|null}{
 const {errors,values:v}=validateInputs(id,raw);
 if(Object.keys(errors).length)return {errors,result:null};
 let result:Simulation;
 switch(id){
 case "interest":{
  const r=v.rate/100, simple=v.principal*(1+r*v.years), compound=v.principal*(1+r)**v.years;
  result={metrics:[metric("compound","Giá trị lãi kép","複利の元利合計",compound,"円"),metric("simple","Giá trị lãi đơn","単利の元利合計",simple,"円"),metric("interest","Tiền lãi kép","複利の利息",compound-v.principal,"円"),metric("difference","Chênh lệch kép − đơn","差額",compound-simple,"円")],formula:"Lãi đơn = P × (1 + r × n)\nLãi kép = P × (1 + r)ⁿ",steps:[
   `Đổi lãi suất năm: ${num(v.rate)}% = ${num(r,6)}.`,`Lãi đơn: ${num(v.principal)} × (1 + ${num(r,6)} × ${v.years}) = ${formatMetric(simple,"円")}.`,`Lãi kép: ${num(v.principal)} × (1 + ${num(r,6)})^${v.years} = ${formatMetric(compound,"円")}.`],
   timeline:yearly(v.years,[{label:"Lãi đơn",unit:"円",values:Array.from({length:v.years+1},(_,i)=>v.principal*(1+r*i))},{label:"Lãi kép",unit:"円",values:Array.from({length:v.years+1},(_,i)=>v.principal*(1+r)**i)}])};break;
 }
 case "bond":{
  const coupon=v.face*v.coupon/100,delta=v.face-v.price,direct=coupon/v.price*100,annual=(coupon+delta/v.years)/v.price*100;
  result={metrics:[metric("coupon","Coupon mỗi năm","年利息",coupon,"円"),metric("direct","Lợi suất trực tiếp","直接利回り",direct,"%"),metric("maturity","Lợi suất đáo hạn (lãi đơn)","最終利回り（単利式）",annual,"%"),metric("profit","Tổng lãi/lỗ lúc đáo hạn","満期損益",coupon*v.years+delta,"円")],formula:"Coupon = mệnh giá × lãi suất coupon\nTrực tiếp = coupon / giá mua × 100\nĐáo hạn đơn = [coupon + (mệnh giá − giá mua) / số năm] / giá mua × 100",steps:[
   `Coupon = ${num(v.face)} × ${num(v.coupon)}% = ${formatMetric(coupon,"円")}.`,`Chênh lệch hoàn trả − giá mua = ${formatMetric(delta,"円")}; bình quân năm = ${formatMetric(delta/v.years,"円")}.`,`Trực tiếp = ${num(coupon)} / ${num(v.price)} × 100 = ${formatMetric(direct,"%")}.`,`Đáo hạn đơn = (${num(coupon)} + ${num(delta/v.years)}) / ${num(v.price)} × 100 = ${formatMetric(annual,"%")}.`]};break;
 }
 case "stocks":{
  const per=v.eps>0?v.price/v.eps:null,pbr=v.bps>0?v.price/v.bps:null,roe=v.equity>0?v.profit/v.equity*100:null,dividend=v.price>0?v.dividend/v.price*100:null;
  result={metrics:[metric("per","PER","株価収益率",per,"倍"),metric("pbr","PBR","株価純資産倍率",pbr,"倍"),metric("roe","ROE","自己資本利益率",roe,"%"),metric("dividend","Lợi suất cổ tức","配当利回り",dividend,"%")],formula:"PER = giá / EPS · PBR = giá / BPS\nROE = lợi nhuận ròng / vốn chủ sở hữu bình quân × 100\nLợi suất cổ tức = cổ tức mỗi cổ phiếu / giá × 100",steps:[
   per===null?"EPS ≤ 0: không diễn giải PER.":`PER = ${num(v.price)} / ${num(v.eps)} = ${formatMetric(per,"倍")}.`,
   pbr===null?"BPS ≤ 0: không diễn giải PBR.":`PBR = ${num(v.price)} / ${num(v.bps)} = ${formatMetric(pbr,"倍")}.`,
   roe===null?"Vốn chủ sở hữu bình quân ≤ 0: không diễn giải ROE.":`ROE = ${num(v.profit)} / ${num(v.equity)} × 100 = ${formatMetric(roe,"%")}.`,
   dividend===null?"Giá = 0: không xác định lợi suất cổ tức.":`Lợi suất cổ tức = ${num(v.dividend)} / ${num(v.price)} × 100 = ${formatMetric(dividend,"%")}.`]};break;
 }
 case "fund":{
  const value=v.units/10000*v.nav,fee=v.average*v.fee/100;
  result={metrics:[metric("value","Giá trị quỹ nắm giữ","評価額",value,"円"),metric("fee","Phí quản lý ước tính / năm","概算年間信託報酬",fee,"円")],formula:"Giá trị = số đơn vị / 10.000 × NAV công bố\nPhí năm minh họa = số dư bình quân × tỷ lệ phí",steps:[`Giá trị = ${num(v.units)} / 10.000 × ${num(v.nav)} = ${formatMetric(value,"円")}.`,`Phí riêng = ${num(v.average)} × ${num(v.fee)}% = ${formatMetric(fee,"円")}.`]};break;
 }
 case "fx":{
  const cost=v.amount*v.tts,proceeds=v.amount*v.ttb,profit=proceeds-cost;
  result={metrics:[metric("cost","Tiền yên bỏ ra","購入円額",cost,"円"),metric("proceeds","Tiền yên nhận lại","売却円額",proceeds,"円"),metric("profit","Lãi/lỗ quy đổi","為替差損益",profit,"円"),metric("return","Tỷ suất lãi/lỗ","収益率",cost>0?profit/cost*100:null,"%")],formula:"Mua = USD × TTS; bán = USD × TTB\nLãi/lỗ = tiền bán − tiền mua",steps:[`Mua: ${num(v.amount)} × ${num(v.tts)} = ${formatMetric(cost,"円")}.`,`Bán: ${num(v.amount)} × ${num(v.ttb)} = ${formatMetric(proceeds,"円")}.`,`Lãi/lỗ = ${num(proceeds)} − ${num(cost)} = ${formatMetric(profit,"円")}.`]};break;
 }
 case "portfolio":{
  const a=v.weight/100,b=1-a, ret=a*v.returnA+b*v.returnB;
  const variance=(a*v.riskA)**2+(b*v.riskB)**2+2*a*b*v.riskA*v.riskB*v.correlation;
  const risk=Math.sqrt(Math.max(0,variance));
  result={metrics:[metric("return","Lợi suất kỳ vọng danh mục","期待収益率",ret,"%"),metric("risk","Độ lệch chuẩn danh mục","標準偏差",risk,"%"),metric("weightA","Tỷ trọng A","資産Aの比率",v.weight,"%"),metric("weightB","Tỷ trọng B","資産Bの比率",100-v.weight,"%")],formula:"r = wA × rA + wB × rB\nσ = √(wA²σA² + wB²σB² + 2wAwBσAσBρ)",steps:[`A = ${num(v.weight)}%, B = ${num(100-v.weight)}%.`,`Lợi suất = ${num(a,6)} × ${num(v.returnA)}% + ${num(b,6)} × ${num(v.returnB)}% = ${formatMetric(ret,"%")}.`,`Phương sai (đơn vị %²) = (${num(a,6)} × ${num(v.riskA)})² + (${num(b,6)} × ${num(v.riskB)})² + 2 × ${num(a,6)} × ${num(b,6)} × ${num(v.riskA)} × ${num(v.riskB)} × ${num(v.correlation)} = ${num(Math.max(0,variance))}; độ lệch chuẩn = ${formatMetric(risk,"%")}.`]};break;
 }
 case "nisa":{
  const monthlyRate=Math.expm1(Math.log1p(v.rate/100)/12),principal=[0],gross=[0],net=[0];let balance=0;
  for(let m=1;m<=v.years*12;m++){
   balance=balance*(1+monthlyRate)+v.monthly;
   if(m%12===0){const p=v.monthly*m;principal.push(p);gross.push(balance);net.push(balance-Math.max(0,balance-p)*v.tax/100);}
  }
  const final=gross.at(-1)!,invested=principal.at(-1)!,afterTax=net.at(-1)!,gain=final-invested,tax=Math.max(0,gain)*v.tax/100;
  result={metrics:[metric("gross","Giá trị nếu miễn thuế đủ điều kiện","非課税の仮定",final,"円"),metric("principal","Tổng tiền đã góp","積立元本",invested,"円"),metric("gain","Lãi/lỗ trước thuế","運用損益",gain,"円"),metric("taxed","Giá trị sau thuế giả định","仮定税引後",afterTax,"円"),metric("tax","Thuế giả định trên lãi dương","仮定税額",tax,"円")],formula:"r tháng = (1 + r năm)^(1/12) − 1\nSố dư tháng = số dư trước × (1 + r tháng) + tiền góp\nThuế minh họa = max(lãi, 0) × tỷ lệ thuế giả định",steps:[`Lợi suất tháng hiệu dụng ≈ ${num(monthlyRate*100,6)}%; ${v.years*12} lần góp cuối tháng.`,`Tiền góp = ${num(v.monthly)} × ${v.years*12} = ${formatMetric(invested,"円")}.`,`Lãi/lỗ = ${formatMetric(gain,"円")}; thuế giả định = ${formatMetric(tax,"円")}.`,`Giá trị sau thuế giả định = ${formatMetric(afterTax,"円")}.`],timeline:yearly(v.years,[{label:"Tiền góp",unit:"円",values:principal},{label:"Giá trị trước thuế",unit:"円",values:gross},{label:"Sau thuế nếu bán năm đó",unit:"円",values:net}])};break;
 }
 }
 return {errors,result};
}
