// 19,800원 '2027 연애·인연 풀이' 자동 결과 (engine.js 다음에 불러옴)
// 명리 근거: 일간(나), 일지(배우자 자리), 배우자 별(남 재성 / 여 관성), 도화(일지 삼합 기준), 2027 정미년·월운과 일지의 합충.
// 모든 문장은 조건형 해석. 재회·결혼·임신 보장, 공포 문구 금지.
var LV_STYLE={
 0:"큰 나무처럼 마음을 정하면 곧게 가는 연애예요. 좋아하면 먼저 다가가 이끌고 싶어 하고, 상대에게 기댈 언덕이 되어 주려는 편이에요. 대신 자존심이 걸리면 먼저 숙이기 어려워해요. 다툰 뒤엔 '누가 먼저'보다 '언제 풀지'를 정해 두면 편해요.",
 1:"덩굴처럼 상대에게 맞춰 가며 관계를 키우는 연애예요. 분위기를 잘 읽고 부드럽게 다가가는 대신, 서운한 마음을 오래 안에 담아 두기 쉬워요. 맞춰 주기만 하다 지치지 않게 바라는 것을 가끔 말로 꺼내 보세요.",
 2:"한낮의 태양처럼 표현이 크고 따뜻한 연애예요. 좋아하는 마음을 숨기지 못하고, 함께 있으면 분위기를 밝게 만들어요. 다만 관심이 식은 것처럼 보이면 상대가 크게 흔들릴 수 있어요. 바쁠 때도 짧은 연락 하나가 힘이 돼요.",
 3:"촛불처럼 한 사람을 깊고 세심하게 챙기는 연애예요. 작은 기념일과 말투까지 기억하는 편이라 상대가 감동하기 쉬워요. 대신 혼자 마음을 키우다 기대가 커질 수 있어요. 기대하는 것은 미리 말해 두면 서운함이 줄어요.",
 4:"큰 산처럼 묵직하고 한결같은 연애예요. 표현은 적어도 오래 곁을 지키는 믿음을 줘요. 반대로 상대는 내 마음을 몰라 답답해할 수 있어요. 고마운 일은 그 자리에서 바로 말해 주면 관계가 훨씬 가벼워져요.",
 5:"논밭을 가꾸듯 상대를 챙기고 돌보는 연애예요. 생활을 함께 꾸리는 데 강하고 현실적인 배려가 많아요. 대신 걱정이 잔소리처럼 들릴 수 있어요. 챙겨 주고 싶은 마음은 질문 하나로 바꿔 건네 보세요.",
 6:"바위와 쇠처럼 분명하고 의리 있는 연애예요. 한번 내 사람으로 정하면 끝까지 지키려 하지만, 말이 직설적이라 상대가 상처받을 수 있어요. 맞는 말이라도 한 박자 쉬고 부드럽게 건네면 좋아요.",
 7:"보석처럼 섬세하고 기준이 높은 연애예요. 감각이 예민해 상대의 작은 변화도 잘 알아채요. 대신 마음에 안 드는 점이 먼저 눈에 들어오기 쉬워요. 좋은 점을 하루 하나씩 말해 주는 습관이 관계를 지켜 줘요.",
 8:"큰 물처럼 넓고 자유로운 연애예요. 대화가 잘 통하고 상대를 크게 품는 편이지만, 얽매인다고 느끼면 거리를 두고 싶어 해요. 혼자 시간이 필요할 땐 이유를 짧게라도 알려 주세요.",
 9:"비와 이슬처럼 조용히 스며드는 연애예요. 상대의 마음을 잘 헤아리고 깊이 공감하지만, 내 감정은 잘 드러내지 않아 오해가 생기기 쉬워요. 힘든 날엔 '오늘 좀 지쳤어' 한마디로 충분해요."};
var LV_SEAT={
 "비견":"배우자 자리에 나와 같은 기운(비견)이 앉아 있어요. 친구 같은 연인, 대등한 관계를 편하게 느끼는 구조로 봐요. 서로의 영역을 존중할 때 오래가요.",
 "겁재":"배우자 자리에 겁재가 앉아 있어요. 끌림이 강하고 밀고 당기는 긴장감이 있는 관계에 마음이 가기 쉬운 구조예요. 함께 쓰는 돈은 처음부터 규칙을 정해 두면 좋아요.",
 "식신":"배우자 자리에 식신이 앉아 있어요. 함께 먹고 쉬고 웃는 일상이 편한 관계를 원하는 구조로 봐요. 소소한 데이트가 오히려 관계를 단단하게 해요.",
 "상관":"배우자 자리에 상관이 앉아 있어요. 대화가 잘 통하고 재치 있는 사람에게 끌리기 쉬운 구조예요. 말이 앞서기 쉬우니 다툴 때는 표현을 한 번 고르는 게 좋아요.",
 "편재":"배우자 자리에 편재가 앉아 있어요. 활동적이고 바깥 세상이 넓은 사람과 잘 맞는 구조로 봐요. 함께 새로운 곳을 다니는 연애가 잘 맞아요.",
 "정재":"배우자 자리에 정재가 앉아 있어요. 성실하고 생활력 있는 관계를 원하는 구조로 봐요. 약속을 지키는 작은 신뢰가 쌓일수록 단단해져요.",
 "편관":"배우자 자리에 편관이 앉아 있어요. 강단 있고 카리스마 있는 사람에게 끌리기 쉬운 구조예요. 관계에서 내가 참기만 하지 않게 선을 정해 두면 좋아요.",
 "정관":"배우자 자리에 정관이 앉아 있어요. 바르고 책임감 있는 관계를 원하는 구조로 봐요. 서로 기대하는 역할을 미리 이야기해 두면 오래가요.",
 "편인":"배우자 자리에 편인이 앉아 있어요. 생각이 깊고 자기만의 세계가 있는 사람과 잘 통하는 구조예요. 혼자만의 시간을 서로 인정해 줄수록 편해져요.",
 "정인":"배우자 자리에 정인이 앉아 있어요. 나를 이해하고 챙겨 주는 따뜻한 관계를 원하는 구조로 봐요. 받은 만큼 고마움을 말로 표현해 주세요."};
var LV_POS={"년":"년주(어린 시절·오래된 인연 자리)","월":"월주(일터·학교·사회 활동 자리)","일":"일지(배우자 자리) 바로 그 자리","시":"시주(시간이 지나며 무르익는 자리)"};
var LV_ELEM_PERSON=["계획을 세우고 꾸준히 자라는 사람","밝고 표현이 분명한 사람","듬직하고 한결같은 사람","원칙이 분명하고 결단이 빠른 사람","생각이 깊고 유연한 사람"];
var LV_YREL={
 "합":"2027년 아래 글자(미토)가 배우자 자리와 합으로 묶여요. 인연이 생기거나 지금 관계가 한 단계 가까워지기 쉬운 해로 읽어요.",
 "반합":"2027년 아래 글자(미토)가 배우자 자리와 반합으로 손잡아요. 모임·소개처럼 사람 사이에서 인연이 이어지기 쉬운 해예요.",
 "충":"2027년 아래 글자(미토)가 배우자 자리와 충으로 부딪혀요. 이사·이직처럼 생활이 움직이면서 관계에도 변화가 생기기 쉬운 해로 봐요. 큰 결정은 서두르지 말고 충분히 대화한 뒤에 하세요.",
 "형":"2027년 아래 글자(미토)가 배우자 자리와 형으로 엮여요. 작은 말과 약속에서 마찰이 생기기 쉬운 해라, 오해는 그때그때 푸는 게 좋아요.",
 "원진":"2027년 아래 글자(미토)가 배우자 자리와 원진이 돼요. 괜히 서운한 감정이 들기 쉬운 해로 봐요. 감정이 쌓이기 전에 말로 꺼내 두세요.",
 "같은 글자":"2027년 아래 글자(미토)가 배우자 자리와 같은 글자예요. 내 생활 방식과 연애 방식이 또렷해지는 해로, 나에게 맞는 관계가 무엇인지 분명해지기 쉬워요."};
// 2027 위 글자(정화)·아래 글자(미토)가 연애에서 뜻하는 것. 성별에 따라 별 무리가 다름
var LV_YG={
 spouse:["2027년 위 글자 정화가 나에게 배우자 별(@)이에요. 인연 문제가 겉으로 드러나기 쉬운 해로 봐요. 새로운 만남이든 지금 관계의 진전이든, 사람들 눈에 보이는 변화가 생기기 쉬워요.","2027년 아래 글자 미토가 나에게 배우자 별(@)이에요. 생활 가까운 곳에서 인연이 움직이기 쉬운 해예요. 매일 다니는 길, 자주 가는 모임을 가볍게 보지 마세요."],
 rivalM:["2027년 위 글자는 나와 같은 기운(@)이에요. 연애에선 친구·경쟁자의 영향이 커지기 쉬운 해라, 남의 연애 속도에 휩쓸리지 말고 내 마음을 먼저 정해 두는 게 좋아요.","2027년 아래 글자는 나와 같은 기운(@)이에요. 생활에선 친구와 보내는 시간이 늘기 쉬워요. 연인과의 시간도 일정에 따로 떼어 두세요."],
 rivalF:["2027년 위 글자는 표현의 별(@)이에요. 내 매력이 잘 드러나는 해지만, 연인에게는 말이 날카롭게 들릴 수 있어요. 표현의 온도를 한 번 조절해 보세요.","2027년 아래 글자는 표현의 별(@)이에요. 생활에서 하고 싶은 말이 많아지기 쉬워요. 서운한 말은 하루 묵혔다가 꺼내면 관계가 덜 다쳐요."],
 charm:["2027년 위 글자는 표현과 매력의 별(@)이에요. 나를 꾸미고 드러내는 일이 연애에도 힘이 되는 해예요.","2027년 아래 글자는 표현과 매력의 별(@)이에요. 함께 먹고 노는 일상 속에서 마음이 가까워지기 쉬워요."],
 friend:["2027년 위 글자는 나와 같은 기운(@)이에요. 연애보다 내 일과 독립에 마음이 가기 쉬운 해라, 대등하게 서로를 응원하는 관계가 잘 맞아요.","2027년 아래 글자는 나와 같은 기운(@)이에요. 친구들 사이에서 자연스럽게 인연이 이어지기 쉬워요."],
 real:["2027년 위 글자는 현실과 돈의 별(@)이에요. 연애에서도 생활 조건과 미래 계획을 따지게 되기 쉬운 해예요.","2027년 아래 글자는 현실과 돈의 별(@)이에요. 함께 쓰는 돈, 사는 곳 같은 현실 문제가 대화에 자주 오르기 쉬워요."],
 work:["2027년 위 글자는 일과 책임의 별(@)이에요. 일이 바빠 연애에 쓸 시간이 줄 수 있으니, 짧은 연락을 꾸준히 하는 게 큰 힘이 돼요.","2027년 아래 글자는 일과 책임의 별(@)이에요. 생활에서 해야 할 일이 늘기 쉬워요. 연인에게 바쁜 이유를 미리 알려 두세요."],
 care:["2027년 위 글자는 배움과 마음 돌봄의 별(@)이에요. 연애를 서두르기보다 천천히 알아 가는 관계가 잘 맞는 해예요.","2027년 아래 글자는 배움과 마음 돌봄의 별(@)이에요. 나를 이해해 주는 사람에게 마음이 기울기 쉬워요."]};
var LV_GRP_M={"정재":"spouse","편재":"spouse","비견":"rivalM","겁재":"rivalM","식신":"charm","상관":"charm","편관":"work","정관":"work","편인":"care","정인":"care"};
var LV_GRP_F={"정관":"spouse","편관":"spouse","식신":"rivalF","상관":"rivalF","비견":"friend","겁재":"friend","편재":"real","정재":"real","편인":"care","정인":"care"};
var LV_WHY={
 spTop:["배우자 별(@)이 위 글자로 떠서 인연이 겉으로 드러나기 쉬운 달","배우자 별(@)이 다시 위로 떠오르는 달","배우자 별(@)이 또 한 번 위에 뜨는 달"],
 spBot:["배우자 별(@)이 아래 글자로 들어와 생활 가까운 곳에서 인연이 움직이기 쉬운 달","배우자 별(@)이 생활 쪽으로 한 번 더 들어오는 달","배우자 별(@)이 또 한 번 아래로 들어오는 달"],
 hap:["배우자 자리와 합이 되어 마음이 맞기 쉬운 달"],
 dohwa:["도화 글자가 들어와 매력이 드러나기 쉬운 달"],
 banhap:["배우자 자리와 반합으로 손잡아 사람 사이에서 인연이 이어지기 쉬운 달","배우자 자리와 다시 반합이 되는 달"]};
var LV_SOLO={
 sp:["소개나 모임 제안이 오면 가볍게라도 응해 보세요","오래 연락 못 한 지인에게 안부를 보내 보세요","관심 가는 사람에게 약속을 먼저 잡아 보세요","새로운 사람을 만날 수 있는 수업이나 모임에 이름을 올려 보세요"],
 hap:["마음 가는 사람에게 먼저 연락해 보세요"],
 dohwa:["사진과 옷차림을 정돈하고 사람 많은 자리에 나가 보세요"],
 banhap:["친구 모임·동호회처럼 여럿이 모이는 자리를 챙겨 보세요","친구의 소개 자리를 열어 두세요"]};
var LV_COUPLE={
 sp:["두 사람의 다음 계획(여행·인사·함께 살 곳)을 이야기해 보세요","서로 바라는 것을 한 가지씩 말해 보세요","둘만의 작은 약속 하나를 새로 정해 보세요","함께 가 보고 싶던 곳을 하나 골라 일정에 넣어 보세요"],
 hap:["기념일이 아니어도 둘만의 시간을 따로 만들어 보세요"],
 dohwa:["새로운 데이트 코스를 함께 시도해 보세요"],
 banhap:["서로의 친구들과 함께하는 자리를 만들어 보세요","함께하는 취미 하나를 시작해 보세요"]};
var LV_CARE={
 chung:"배우자 자리와 충이 되는 달이에요. 이사·이동·일정 변화가 관계에 영향을 주기 쉬워요. 큰 약속이나 결정은 한 번 더 확인하세요.",
 hyung:"배우자 자리와 형이 되는 달이에요. 작은 말과 약속에서 마찰이 생기기 쉬우니 오해는 그날 풀어 두세요.",
 wonjin:"배우자 자리와 원진이 되는 달이에요. 이유 없이 서운해지기 쉬우니 감정은 쌓아 두지 말고 짧게라도 말로 꺼내세요.",
 rivalM:["경쟁의 별(겁재)이 들어오는 달이에요. 주변 사람이나 돈 문제가 연애에 끼어들기 쉬우니 데이트 비용·돈 약속은 선을 분명히 하세요.","겁재가 한 번 더 들어오는 달이에요. 남과 비교하는 마음이 올라오기 쉬우니 내 속도를 지키세요."],
 rivalF:["말의 별(상관)이 강해지는 달이에요. 서운한 말이 날카롭게 나가기 쉬우니 중요한 대화는 하루 미뤄 보세요.","상관이 한 번 더 들어오는 달이에요. 상대의 부족한 점이 눈에 띄기 쉬우니 칭찬 한마디를 먼저 건네 보세요."]};
var LV_DOM={
 "비겁":"내 사주에는 나와 같은 기운(비겁)이 가장 많아요. 연애에서도 내 기준과 자존심이 분명한 편이라, 상대에게 끌려가기보다 대등한 관계를 원해요. 서로 져 주는 연습을 조금씩 하면 관계가 훨씬 편해져요.",
 "식상":"내 사주에는 표현의 별(식상)이 가장 많아요. 마음을 말과 행동으로 잘 드러내고, 함께 있으면 즐거운 사람으로 기억되기 쉬워요. 다만 기분이 그대로 드러나기 쉬우니 피곤한 날엔 미리 알려 주세요.",
 "재성":"내 사주에는 재성이 가장 많아요. 현실 감각이 좋아 데이트도 계획적으로 챙기는 편이에요. 대신 조건을 먼저 따지는 것처럼 보일 수 있으니, 마음이 움직인 순간도 말로 전해 주세요.",
 "관성":"내 사주에는 관성이 가장 많아요. 책임감이 강하고 관계에서도 약속과 도리를 중요하게 여겨요. 그만큼 스스로를 눌러 참기 쉬우니, 힘든 건 힘들다고 말해도 괜찮아요.",
 "인성":"내 사주에는 인성이 가장 많아요. 생각이 깊고 상대를 이해하려는 마음이 커요. 대신 머리로 먼저 판단하다 표현이 늦어질 수 있어요. 좋아하는 마음은 생각보다 조금 일찍 꺼내 보세요."};
var LV_G5={"비견":"비겁","겁재":"비겁","식신":"식상","상관":"식상","편재":"재성","정재":"재성","편관":"관성","정관":"관성","편인":"인성","정인":"인성"};
var LV_SEASON={hot:["@엔 인연 신호가 여러 번 겹쳐요. 사람 만나는 일정을 이 계절에 가장 많이 넣어 두세요.","@도 인연 신호가 여럿 겹치는 계절이에요. 미뤄 둔 만남이 있다면 이때 잡아 보세요.","@ 역시 인연 신호가 겹쳐요. 마음에 둔 사람이 있다면 이 계절에 한 걸음 다가가 보세요.","@까지 인연 신호가 이어져요. 한 해 동안 만난 사람 가운데 마음이 남는 사람을 정리해 보세요."],
 warm:["@엔 인연 신호가 한 번 들어와요. 그 달을 중심으로 약속을 잡아 보세요.","@에도 인연 신호가 한 번 있어요. 가볍게 시작하는 만남이 잘 맞아요.","@ 역시 인연 신호가 한 번 들어와요. 지인 모임처럼 편한 자리가 잘 맞아요.","@에도 신호가 한 번 와요. 그 달엔 연락이 뜸했던 사람에게 안부를 건네 보세요."],
 calm:["@엔 연애 신호가 조용한 편이에요. 나를 가꾸고 쉬어 가는 계절로 쓰면 좋아요.","@도 연애 흐름이 잔잔한 계절이에요. 지금 관계를 다지거나 내 생활을 정돈하기 좋아요.","@ 역시 조용히 지나가는 계절이에요. 취미와 건강한 생활 리듬을 만들어 두기 좋아요.","@까지 잔잔한 흐름이에요. 서두르기보다 나에게 맞는 관계가 무엇인지 적어 보기 좋아요."]};
var LV_READ="이 풀이는 내 일간(나), 일지(배우자 자리), 배우자 별(여자는 관성, 남자는 재성), 도화 글자, 그리고 2027년 정미년과 달마다 들어오는 글자의 관계로 봤어요. 좋은 달은 인연이 '움직이기 쉬운' 때이지 결과를 정해 주는 날이 아니에요. 사람을 만나는 행동이 함께해야 흐름이 현실이 돼요.";
var LV_HAP6={0:1,1:0,2:11,11:2,3:10,10:3,4:9,9:4,5:8,8:5,6:7,7:6};
var LV_SAM=[[8,0,4],[11,3,7],[2,6,10],[5,9,1]];
var LV_DOHWA={8:9,0:9,4:9,2:3,6:3,10:3,5:6,9:6,1:6,11:0,3:0,7:0};
function lvSub(s,g){return s.replace("@",g);}
function lvJ(w){return fin(w)?"이":"가";}
function lvE(w){return fin(w)?"이에요":"예요";}
function buildLove(r,gender,ml){
  var ds=r.ds,female=gender==="여";var spouse=female?["정관","편관"]:["정재","편재"];var GRP=female?LV_GRP_F:LV_GRP_M;
  var dayBr=BRANCHES.indexOf(r.pillars["일"].name[1]);var seatGod=r.pillars["일"].branchGod;
  var dayEl=STEM_ELEM[ds];var spEl=female?(dayEl+3)%5:(dayEl+2)%5;
  // 원국의 배우자 별 위치·개수 (일간 제외, 지지는 본기)
  var found=[];["년","월","일","시"].forEach(function(k){var p=r.pillars[k];if(!p)return;if(k!=="일"&&spouse.indexOf(p.stemGod)>=0)found.push({k:k,g:p.stemGod});if(spouse.indexOf(p.branchGod)>=0)found.push({k:k,g:p.branchGod});});
  var kinds={};found.forEach(function(f){kinds[f.g]=1});var spName=female?"관성":"재성";
  var star;
  if(!found.length)star="원국에 배우자 별("+spName+")이 겉으로 드러나 있지 않아요. 전통 해석에서는 인연이 없다는 뜻이 아니라, 운에서 배우자 별이 들어올 때 인연이 또렷해진다고 봐요. 그래서 아래 2027년 배우자 별이 뜨는 달이 더 중요해요.";
  else if(found.length===1)star="원국에 배우자 별("+found[0].g+")이 하나 또렷하게 있어요. 관계에서 바라는 기준이 분명한 편으로 봐요.";
  else star="원국에 배우자 별("+spName+")이 "+found.length+"개 있어요. 주변에 이성 인연이 비교적 많은 구조로 보고, 반대로 마음을 하나로 정하기까지 시간이 걸릴 수 있다고 봐요.";
  if(Object.keys(kinds).length>1)star+=" 정·편이 함께 있어 안정적인 사람과 설레는 사람 사이에서 고민하기 쉬운 구조로도 읽어요.";
  var posList=[];found.forEach(function(f){if(posList.indexOf(f.k)<0)posList.push(f.k)});
  var pos=posList.length?"전통 궁위 해석에 기대면, 배우자 별이 "+posList.map(function(k){return LV_POS[k]}).join(", ")+"에 있어요. 그쪽에서 인연이 닿거나 관계가 자라기 쉬운 구조로 읽어요.":"";
  // 도화: 일지 삼합 기준
  var dh=LV_DOHWA[dayBr];var brs=["년","월","시"].filter(function(k){return r.pillars[k]&&BRANCHES.indexOf(r.pillars[k].name[1])===dh});
  var dhMonth=null;ml.forEach(function(m,i){if((2+i)%12===dh)dhMonth=m});
  var dhName=BR_FULL[dh]+"("+BRANCHES_H[dh]+")";
  var dohwa=brs.length?"원국 "+brs.join("·")+"주에 도화 글자 "+dhName+lvJ(BR_FULL[dh])+" 있어요. 전통적으로 사람을 끄는 매력과 인기를 뜻하는 글자로 봐요. 매력이 자연스럽게 드러나는 대신, 오해를 사지 않게 관계의 선을 분명히 해 두면 좋아요.":"내 배우자 자리 기준 도화 글자는 "+dhName+lvE(BR_FULL[dh])+". 원국에는 이 글자가 따로 없어서, 첫인상보다 알수록 매력이 드러나는 편으로 읽어요.";
  if(dhMonth)dohwa+=" 2027년에는 "+(dhMonth.label==="1월"?"2028년 1월":dhMonth.label)+"("+dhMonth.range+")에 이 도화 글자가 들어와요.";
  // 2027 한 해
  var ysg=tenGod(ds,3),ybg=tenGod(ds,5);var yRel=relWith(dayBr,7);
  var yTop=lvSub(LV_YG[GRP[ysg]][0],ysg),yBot=lvSub(LV_YG[GRP[ybg]][1],ybg);
  var yRelTxt=yRel?LV_YREL[yRel]:"2027년 아래 글자(미토)는 배우자 자리와 직접 묶이거나 부딪히지 않아요. 연애운은 해 전체보다 달마다 들어오는 글자를 따라 움직이는 편이에요.";
  // 달별
  var occ={};var nx=function(list,key){occ[key]=(occ[key]||0)+1;return list[(occ[key]-1)%list.length];};
  var months=ml.map(function(m,i){var br=(2+i)%12;var rel=relWith(dayBr,br);
    var f={spTop:spouse.indexOf(m.sg)>=0,spBot:spouse.indexOf(m.bg)>=0,hap:rel==="합",banhap:rel==="반합",dohwa:br===dh,chung:rel==="충",hyung:rel==="형",wonjin:rel==="원진",
      rival:female?(m.sg==="상관"||m.bg==="상관"):(m.sg==="겁재"||m.bg==="겁재")};
    var score=(f.spTop?2:0)+(f.spBot?1.5:0)+(f.hap?2:0)+(f.dohwa?1.5:0)+(f.banhap?0.5:0)-(f.chung?2:0)-(f.rival?0.5:0);
    var care=(f.chung?3:0)+(f.rival?2:0)+(f.hyung||f.wonjin?1:0)-(f.spTop||f.hap?1:0);
    return {m:m,i:i,f:f,score:score,care:care};});
  var good=months.filter(function(x){return x.score>=1.5}).sort(function(a,b){return b.score-a.score||a.i-b.i}).slice(0,4).sort(function(a,b){return a.i-b.i});
  if(good.length<2){months.slice().sort(function(a,b){return b.score-a.score||a.i-b.i}).forEach(function(x){if(good.length<2&&good.indexOf(x)<0&&x.score>0)good.push(x)});good.sort(function(a,b){return a.i-b.i});}
  good.forEach(function(x){var why=[],key=null;var gname=function(g){return g};
    if(x.f.spTop){why.push(lvSub(nx(LV_WHY.spTop,"wt"),x.m.sg));key="sp";}
    if(x.f.spBot){why.push(lvSub(nx(LV_WHY.spBot,"wb"),x.m.bg));key=key||"sp";}
    if(x.f.hap){why.push(LV_WHY.hap[0]);key=key||"hap";}
    if(x.f.dohwa){why.push(LV_WHY.dohwa[0]);key=key||"dohwa";}
    if(x.f.banhap&&!why.length){why.push(nx(LV_WHY.banhap,"wn"));key="banhap";}
    key=key||"banhap";if(!why.length)why.push("관계 흐름이 비교적 순하게 받쳐 주는 달");
    x.why=why.join(", ");x.solo=nx(LV_SOLO[key],"s"+key);x.couple=nx(LV_COUPLE[key],"c"+key);
    if(x.f.chung)x.note="같은 달에 배우자 자리와 충도 겹쳐요. 설렘과 변화가 함께 오기 쉬우니 큰 약속은 한 번 더 확인하세요.";
    else if(x.f.rival)x.note=female?"같은 달에 말의 별(상관)도 들어와요. 좋은 흐름일수록 말투를 한 번 고르세요.":"같은 달에 경쟁의 별(겁재)도 들어와요. 좋은 흐름일수록 돈 약속은 선을 분명히 하세요.";});
  var care=months.filter(function(x){return good.indexOf(x)<0&&x.care>0}).sort(function(a,b){return b.care-a.care||a.i-b.i}).slice(0,2).sort(function(a,b){return a.i-b.i});
  care.forEach(function(x){var t=[];if(x.f.chung)t.push(LV_CARE.chung);else if(x.f.hyung)t.push(LV_CARE.hyung);else if(x.f.wonjin)t.push(LV_CARE.wonjin);
    if(x.f.rival)t.push(nx(female?LV_CARE.rivalF:LV_CARE.rivalM,"cr"));x.txt=t.join(" ");});
  // 가장 많은 별 무리 (일간 제외, 지지는 본기)
  var gc={},go=[];["년","월","일","시"].forEach(function(k){var p=r.pillars[k];if(!p)return;[k==="일"?null:p.stemGod,p.branchGod].forEach(function(g){if(!g)return;var q=LV_G5[g];if(!(q in gc)){gc[q]=0;go.push(q)}gc[q]++})});
  var dom=go.slice().sort(function(a,b){return gc[b]-gc[a]||go.indexOf(a)-go.indexOf(b)})[0];
  // 계절별 연애 온도
  var SN=["봄","여름","가을","겨울"];var socc={};var seasons=SN.map(function(n,s){var ms=months.slice(s*3,s*3+3);var sig=0;ms.forEach(function(x){sig+=(x.f.spTop||x.f.spBot?1:0)+(x.f.hap?1:0)+(x.f.dohwa?1:0)});
    var lvl=sig>=2?"hot":sig===1?"warm":"calm";socc[lvl]=(socc[lvl]||0)+1;var t=lvSub(LV_SEASON[lvl][(socc[lvl]-1)%4],n);
    var cm=ms.filter(function(x){return care.indexOf(x)>=0}).map(function(x){return x.m.label==="1월"?"2028년 1월":x.m.label});if(cm.length)t+=" 다만 "+cm.join("·")+"은 아래 '조심할 달'을 함께 보세요.";
    return {name:n,range:ms[0].m.range.split("~")[0]+"~"+ms[2].m.range.split("~")[1],lvl:lvl,txt:t};});
  // 궁합 힌트
  var pStem=(ds+5)%10;var pBr=LV_HAP6[dayBr];var sam=LV_SAM.filter(function(g){return g.indexOf(dayBr)>=0})[0].filter(function(b){return b!==dayBr});
  var BN=function(b){return BR_FULL[b]+"("+BRANCHES_H[b]+")"};
  var compat=[
    "일간이 "+STEMS[pStem]+ELEM[STEM_ELEM[pStem]]+"("+STEMS_H[pStem]+")인 사람과는 천간합이에요. 전통 궁합에서 서로 끌리고 묶이는 조합으로 봐요.",
    "일지(배우자 자리)가 "+BN(pBr)+"인 사람과는 배우자 자리끼리 육합이고, "+BN(sam[0])+"·"+BN(sam[1])+"인 사람과는 삼합으로 한 무리를 이뤄요. 생활 리듬이 맞기 쉬운 조합으로 읽어요.",
    "내 배우자 별의 오행은 "+ELEM[spEl]+"("+ELEM_H[spEl]+")"+lvE(ELEM[spEl])+". 이 기운이 강한 사람, 말하자면 "+LV_ELEM_PERSON[spEl]+"에게 마음이 가기 쉬운 구조예요."];
  // 정리
  var gl=good.map(function(x){return x.m.label==="1월"?"2028년 1월":x.m.label}).join("·");var cl=care.map(function(x){return x.m.label==="1월"?"2028년 1월":x.m.label}).join("·");
  var sum={solo:"솔로라면 "+gl+"에 사람 만나는 일정을 먼저 넣어 두세요."+(cl?" "+cl+"에는 새 관계를 급히 정하기보다 천천히 알아 가는 쪽이 좋아요.":""),
    couple:"연애 중이라면 "+gl+"에 두 사람의 다음 단계를 이야기해 보세요."+(cl?" "+cl+"에는 큰 결정을 미루고 서운한 일은 그날 풀어 두세요.":"")};
  return {read:LV_READ,dom:LV_DOM[dom],seasons:seasons,style:LV_STYLE[ds],seat:LV_SEAT[seatGod],star:star,pos:pos,dohwa:dohwa,year:{top:yTop,bot:yBot,rel:yRelTxt},good:good,care:care,compat:compat,sum:sum,dayBr:BN(dayBr),dayStem:STEMS[ds]+ELEM[dayEl]+"("+STEMS_H[ds]+")"};
}
if(typeof module!=="undefined")module.exports={buildLove:buildLove};
