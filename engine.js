// 사주 현월 무료 풀이 계산 (saju_engine.py 와 같은 규칙, 브라우저 안에서만 계산)
const STEMS="갑을병정무기경신임계",STEMS_H="甲乙丙丁戊己庚辛壬癸",BRANCHES="자축인묘진사오미신유술해",BRANCHES_H="子丑寅卯辰巳午未申酉戌亥";
const ELEM="목화토금수",ELEM_H="木火土金水";
const STEM_ELEM=[0,0,1,1,2,2,3,3,4,4],BRANCH_ELEM=[4,2,0,0,2,1,1,2,3,3,2,4],BRANCH_MAIN=[9,5,0,1,4,2,3,5,6,7,4,8];
const TEN=["비견","겁재","식신","상관","편재","정재","편관","정관","편인","정인"];
const CITY_LON={"서울":126.978,"인천":126.705,"수원":127.029,"대전":127.385,"대구":128.601,"광주":126.852,"부산":129.075,"울산":129.311,"청주":127.489,"전주":127.148,"춘천":127.730,"강릉":128.876,"제주":126.531,"창원":128.681,"포항":129.343};
const DST=[[[1948,6,1,0],[1948,9,13,0]],[[1949,4,3,0],[1949,9,11,0]],[[1950,4,1,0],[1950,9,10,0]],[[1951,5,6,0],[1951,9,9,0]],[[1955,5,5,0],[1955,9,9,0]],[[1956,5,20,0],[1956,9,30,0]],[[1957,5,5,0],[1957,9,22,0]],[[1958,5,4,0],[1958,9,21,0]],[[1959,5,3,0],[1959,9,20,0]],[[1960,5,1,0],[1960,9,18,0]],[[1987,5,10,2],[1987,10,11,3]],[[1988,5,8,2],[1988,10,9,3]]];
const gzName=(i,h)=>{i=((i%60)+60)%60;return h?STEMS_H[i%10]+BRANCHES_H[i%12]:STEMS[i%10]+BRANCHES[i%12]};
const gzIndex=(s,b)=>{for(let i=0;i<60;i++)if(i%10===s&&i%12===b)return i};
function tenGod(d,o){const rel=((STEM_ELEM[o]-STEM_ELEM[d])%5+5)%5;const base=[0,2,4,6,8][rel];return TEN[(d%2)===(o%2)?base:base+1]}
const M=(y,m,d,h=0,mi=0)=>Date.UTC(y,m-1,d,h,mi)/60000; // 분 단위, 현지 시각을 UTC 칸에 담아 비교용으로 사용
function koreaOffset(L){ // L: 현지 시각(분)
  let base;
  if(L<M(1908,4,1))base=126.978/15;else if(L<M(1912,1,1))base=8.5;else if(L<M(1954,3,21))base=9;else if(L<M(1961,8,10))base=8.5;else base=9;
  const dst=DST.some(([a,b])=>M(...a)<=L&&L<M(...b));return [base+(dst?1:0),dst];
}
function jdn(y,m,d){const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045}
const fmtKst=min=>{const d=new Date((min+540)*60000);return `${d.getUTCMonth()+1}/${d.getUTCDate()} ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}`};

function computeSaju({gender,year,month,day,hour,minute=0,calendar="양력",leap=false,city="서울",lon=null,refYear=2027}){
  const LON=(typeof lon==="number")?lon:CITY_LON[city];
  const notes=[];let sy=year,sm=month,sd=day;
  if(calendar==="음력"){
    const base=LUNAR1[`${year}-${month}-${leap?1:0}`];
    if(base===undefined)throw new Error("음력 날짜를 확인해 주세요. (윤달 여부 포함)");
    const next=Object.values(LUNAR1).filter(v=>v>base).sort((a,b)=>a-b)[0];
    if(next!==undefined&&base+day-1>=next)throw new Error("그 음력 달에는 해당 날짜가 없어요.");
    const dt=new Date((base+day-1)*86400000);sy=dt.getUTCFullYear();sm=dt.getUTCMonth()+1;sd=dt.getUTCDate();
  }else{
    const t=new Date(Date.UTC(year,month-1,day));if(t.getUTCMonth()!==month-1)throw new Error("없는 날짜예요. 날짜를 확인해 주세요.");
  }
  const known=hour!==null&&hour!==undefined;
  const civil=M(sy,sm,sd,known?hour:12,known?minute:0);
  const [off,dst]=koreaOffset(civil);if(dst)notes.push("서머타임 기간 출생이라 1시간을 보정했어요.");
  const utc=civil-off*60;
  const lmt=utc+LON/15*60;
  // 연·월주
  let pi=-1;for(let i=0;i<TERMS.length;i++){if(TERMS[i][0]<=utc)pi=i;else break}
  const prev=TERMS[pi],next=TERMS[pi+1];const monthBranch=prev[1];
  const ipchun=TERMS.find(t=>t[1]===2&&new Date(t[0]*60000).getUTCFullYear()===sy)[0];
  const yEff=utc>=ipchun?sy:sy-1;const yearIdx=(((yEff-4)%60)+60)%60;const ys=yearIdx%10;
  const mOrder=((monthBranch-2)%12+12)%12;const monthIdx=gzIndex((ys%5*2+2+mOrder)%10,monthBranch);
  // 일·시주 (지역시)
  const L=new Date(lmt*60000);let dY=L.getUTCFullYear(),dM=L.getUTCMonth()+1,dD=L.getUTCDate();const lh=L.getUTCHours();
  let dayJ=jdn(dY,dM,dD);let hourIdx=null;
  if(known){
    if(lh>=23)dayJ+=1;
    if(lh===23||lh===0)notes.push("자시(밤 11시~새벽 1시) 출생은 보는 방법에 따라 일주가 달라질 수 있어요.");
  }
  const dayIdx=(dayJ+49)%60;const ds=dayIdx%10;
  if(known){const hb=Math.floor(((lh+L.getUTCMinutes()/60)+1)/2)%12;hourIdx=gzIndex((ds%5*2+hb)%10,hb)}
  for(const e of [prev,next]){if(Math.abs(utc-e[0])<24*60)notes.push(`절기가 바뀌는 날(${fmtKst(e[0])}) 근처 출생이라 월주가 달라질 수 있어요.`)}
  const pillars={};const P={"년":yearIdx,"월":monthIdx,"일":dayIdx};if(known)P["시"]=hourIdx;
  const ec=[0,0,0,0,0];let n=0;
  for(const k of ["시","일","월","년"]){if(P[k]===undefined)continue;const i=P[k],s=i%10,b=i%12;
    ec[STEM_ELEM[s]]++;ec[BRANCH_ELEM[b]]++;n+=2;
    pillars[k]={name:gzName(i),hanja:gzName(i,true),stemGod:k==="일"?"일간":tenGod(ds,s),branchGod:tenGod(ds,BRANCH_MAIN[b])};}
  const elemPct={};for(let i=0;i<5;i++)elemPct[ELEM[i]]=Math.round(ec[i]/n*1000)/10;
  const yi=(((refYear-4)%60)+60)%60;
  return {pillars,elemPct,ds,notes,refYear,year:{name:gzName(yi),hanja:gzName(yi,true),stemGod:tenGod(ds,yi%10),branchGod:tenGod(ds,BRANCH_MAIN[yi%12])}};
}

const ILGAN={"갑":["큰 나무","곧게 뻗어 나가며 앞장서는 힘"],"을":["풀과 덩굴","유연하게 길을 찾아 뻗어 가는 힘"],"병":["한낮의 태양","환하게 드러내고 분위기를 이끄는 힘"],"정":["촛불과 등불","섬세하게 비추고 한곳에 집중하는 힘"],"무":["큰 산과 넓은 땅","중심을 잡고 묵직하게 버티는 힘"],"기":["기름진 논밭","가꾸고 길러 내는 힘"],"경":["바위와 원석","결단하고 밀고 나가는 힘"],"신":["다듬은 보석","정확하게 다듬고 가려내는 힘"],"임":["큰 강과 바다","넓게 흐르며 품어 내는 힘"],"계":["비와 이슬","조용히 스며들어 살피는 힘"]};
const TRAIT={"비견":"자기 기준이 분명하고 스스로 해내려는 힘","겁재":"승부욕과 밀어붙이는 추진력","식신":"꾸준히 무언가를 만들어 내는 힘","상관":"생각을 표현하고 결과로 보여 주는 힘","편재":"기회를 넓게 보는 감각","정재":"차곡차곡 관리하고 쌓는 힘","편관":"압박 속에서도 버티는 힘","정관":"규칙과 책임을 지키는 힘","편인":"직관과 남다른 시각","정인":"배우고 정리하는 힘"};
const FLOW={"비견":"내 힘을 키우고 동료와 나란히 가는","겁재":"경쟁과 나눔이 함께 오는","식신":"꾸준한 결과물이 쌓이는","상관":"새로운 표현과 변화를 시도하는","편재":"바깥 기회와 유동적인 돈이 오가는","정재":"고정적인 돈과 살림을 다지는","편관":"책임과 도전이 커지는","정관":"역할과 평가가 분명해지는","편인":"새 공부와 직관이 깊어지는","정인":"배움·문서·도움이 들어오는"};
const BR_FULL=["자수","축토","인목","묘목","진토","사화","오화","미토","신금","유금","술토","해수"];
const fin=w=>{const c=w.charCodeAt(w.length-1);return c>=0xAC00&&c<=0xD7A3?(c-0xAC00)%28:0};
const ig=w=>w+(fin(w)?"이":"가"),ro=w=>{const f=fin(w);return w+((f===0||f===8)?"로":"으로")};
function freeSummary(r){
  const il=STEMS[r.ds];const [img,power]=ILGAN[il];const ep=r.elemPct;
  const strong=Object.keys(ep).filter(k=>ep[k]>=37.5),none=Object.keys(ep).filter(k=>ep[k]===0);
  let elemLine;
  if(strong.length&&none.length)elemLine=`${ig(strong.join("·"))} 강하고 ${ig(none.join("·"))} 없는 사주예요.`;
  else if(strong.length)elemLine=`${strong.join("·")} 기운이 두드러지는 사주예요.`;
  else if(none.length)elemLine=`${none.join("·")} 기운이 비어 있는 사주예요.`;
  else elemLine="다섯 기운이 비교적 고르게 놓인 사주예요.";
  const cnt={};for(const [k,v] of Object.entries(r.pillars)){if(k!=="일")cnt[v.stemGod]=(cnt[v.stemGod]||0)+1;cnt[v.branchGod]=(cnt[v.branchGod]||0)+1}
  const top=Object.keys(cnt).reduce((a,b)=>cnt[b]>cnt[a]?b:a);
  const one=`${il}${ELEM[STEM_ELEM[r.ds]]}(${STEMS_H[r.ds]}) 일간, ${img}처럼 ${power}이 있는 사주예요. ${ig(top)} 많아 ${TRAIT[top]}도 함께 보여요.`;
  const y=r.year,si=STEMS.indexOf(y.name[0]),bi=BRANCHES.indexOf(y.name[1]);
  const sn=y.name[0]+ELEM[STEM_ELEM[si]],bn=BR_FULL[bi];
  const flow=`${r.refYear} ${y.name}년은 ${sn}(${y.hanja[0]})${fin(sn)?"이":"가"} ${y.stemGod}, ${bn}(${y.hanja[1]})${fin(bn)?"이":"가"} ${ro(y.branchGod)} 들어오는 해예요. ${FLOW[y.stemGod]} 흐름과 ${FLOW[y.branchGod]} 흐름을 함께 살펴볼 해예요.`;
  return {elemLine,one,flow};
}
// 잠금 미리보기: 계산된 사실만 사용 (2027 월운 = 입춘 기준 임인월부터 12개월)
const CHEONEUL={0:[1,7],4:[1,7],6:[1,7],1:[0,8],5:[0,8],2:[11,9],3:[11,9],7:[2,6],8:[5,3],9:[5,3]};
const MON_NAME=["2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월","1월"];
function relWith(a,b){const s=new Set([a,b]);const has=(x,y)=>s.has(x)&&s.has(y)&&(x!==y||a===b);
  if(a===b)return "같은 글자";
  const H=[[0,1],[2,11],[3,10],[4,9],[5,8],[6,7]],C=[[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]],W=[[0,7],[1,6],[2,9],[3,8],[4,11],[5,10]];
  const SAM=[[8,0,4],[11,3,7],[2,6,10],[5,9,1]],HY=[[2,5],[5,8],[2,8],[1,10],[10,7],[1,7],[0,3]];
  for(const [x,y] of H)if(has(x,y))return "합";for(const [x,y] of C)if(has(x,y))return "충";
  for(const g of SAM)if(g.includes(a)&&g.includes(b))return "반합";for(const [x,y] of HY)if(has(x,y))return "형";
  for(const [x,y] of W)if(has(x,y))return "원진";return null}
function freeTeasers(r,gender,refYear=2027){
  const ys=((refYear-4)%60+60)%60%10;const months=[];
  for(let i=0;i<12;i++){const st=(ys%5*2+2+i)%10,br=(2+i)%12;months.push({name:MON_NAME[i],st,br,sg:tenGod(r.ds,st),bg:tenGod(r.ds,BRANCH_MAIN[br])})}
  const isMoney=g=>g==="편재"||g==="정재",isJob=g=>g==="편관"||g==="정관";
  const money=months.filter(m=>isMoney(m.sg)||isMoney(m.bg)).length;
  const job=months.filter(m=>isJob(m.sg)||isJob(m.bg)).length;
  const gw=CHEONEUL[r.ds];const yb=(((refYear-4)%60)+60)%60%12;
  const gMonths=months.filter(m=>gw.includes(m.br)).length;const gYear=gw.includes(yb);
  const dayBr=BRANCHES.indexOf(r.pillars["일"].name[1]);const rel=relWith(dayBr,yb);
  const spouseStar=gender==="여"?["정관","편관"]:["정재","편재"];
  const spouseMonths=months.filter(m=>spouseStar.includes(m.sg)||spouseStar.includes(m.bg)||relWith(dayBr,m.br)==="합").length;
  return {money,job,gMonths,gYear,rel,dayBr:BR_FULL[dayBr]+"("+BRANCHES_H[dayBr]+")",yearBr:BR_FULL[yb]+"("+BRANCHES_H[yb]+")",spouseMonths,refYear};
}
// 4,900원 '2027 가려진 달 전부 공개' 리포트 (계산된 사실만 사용)
const TIP={"비견":"혼자 끌어안던 일을 같이 할 사람을 찾기 좋은 달","겁재":"경쟁이 붙기 쉬운 달. 돈 약속은 글로 남겨 둘 것","식신":"꾸준히 만들어 온 결과물을 보여 주기 좋은 달","상관":"새 아이디어를 말로 꺼내기 좋은 달. 말이 앞서지 않게만","편재":"바깥 기회·부수입 제안을 살펴보기 좋은 달","정재":"고정 수입·저축·가계부를 다지기 좋은 달","편관":"책임이 커지는 달. 무리한 약속은 줄일 것","정관":"평가·면접·계약처럼 공식적인 일을 하기 좋은 달","편인":"새 공부·자격증을 시작하기 좋은 달","정인":"문서·계약·도움 요청이 잘 풀리는 달"};
function monthReport(r,gender,refYear=2027){
  const ys=((refYear-4)%60+60)%60%10;const gw=CHEONEUL[r.ds];const dayBr=BRANCHES.indexOf(r.pillars["일"].name[1]);
  const spouse=gender==="여"?["정관","편관"]:["정재","편재"];
  const ip=TERMS.findIndex(t=>t[1]===2&&new Date(t[0]*60000).getUTCFullYear()===refYear);
  const fmt=m=>{const d=new Date((m+540)*60000);return (d.getUTCMonth()+1)+"/"+d.getUTCDate()};
  const out=[];
  for(let i=0;i<12;i++){const st=(ys%5*2+2+i)%10,br=(2+i)%12;const sg=tenGod(r.ds,st),bg=tenGod(r.ds,BRANCH_MAIN[br]);
    const start=TERMS[ip+i][0],end=TERMS[ip+i+1][0]-1440;
    const tags=[];if(sg==="편재"||sg==="정재"||bg==="편재"||bg==="정재")tags.push("money");if(gw.includes(br))tags.push("gw");
    const rel=relWith(dayBr,br);if(spouse.includes(sg)||spouse.includes(bg)||rel==="합")tags.push("love");if(sg==="편관"||sg==="정관"||bg==="편관"||bg==="정관")tags.push("job");
    out.push({label:MON_NAME[i],range:fmt(start)+"~"+fmt(end),gz:gzName((function(){for(let k=0;k<60;k++)if(k%10===st&&k%12===br)return k})()),gzH:gzName((function(){for(let k=0;k<60;k++)if(k%10===st&&k%12===br)return k})(),true),sg,bg,tags,rel,tip:TIP[sg],tip2:sg!==bg?TIP[bg]:""});}
  return out;
}
if(typeof module!=="undefined")module.exports={computeSaju,freeSummary,freeTeasers,monthReport};
