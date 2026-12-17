import { EvidenceTag } from '../types/iching';

export type GlossaryCategory =
  | '기초 원리'
  | '팔괘·구궁'
  | '64괘·변역'
  | '오행·생극'
  | '부위·오관'
  | '기색·관찰';

export interface GlossaryEntry {
  id: string;
  term: string;
  hanja: string;
  aliases?: string[];
  category: GlossaryCategory;
  tag: EvidenceTag;
  shortDef: string;
  detail: string;
  relatedIds: string[];
  source: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'geunchwijusin',
    term: '근취저신',
    hanja: '近取諸身',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '가까이 자신의 몸에서 이치를 취하여 살핀다는 주역의 원리',
    detail:
      '『주역』 계사전(繫辭傳)에 나오는 말로, 멀리 천지 만물에서 도(道)를 구할 뿐 아니라 가까이 인간의 신체와 얼굴에서 음양·팔괘의 이치를 발견한다는 뜻입니다. 역학관상법의 가장 기본이 되는 철학적 출발점입니다.',
    relatedIds: ['seolgwaejeon', 'taiji', 'zhonghe'],
    source: '『주역』 계사하전',
  },
  {
    id: 'taiji',
    term: '태극',
    hanja: '太極',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '음양이 나뉘기 전의 근원적 통일체이자 균형의 기준점',
    detail:
      '관상학에서는 얼굴 전체가 조화롭게 어우러진 중심 상태를 뜻합니다. 태극에서 음(정·함몰·부드러움)과 양(동·돌출·단단함)이 나뉘며, 어느 한쪽에 치우치지 않고 중심을 잡을 때 귀한 상으로 봅니다.',
    relatedIds: ['yinyang', 'zhonghe', 'taiguo', 'buji'],
    source: '『주역』 계사전 · 『신상전편』',
  },
  {
    id: 'yinyang',
    term: '음양',
    hanja: '陰陽',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '만물을 이루는 상반되면서도 상호 보완적인 두 기운',
    detail:
      '얼굴 관찰에서는 돌출(양)/함몰(음), 밝음(양)/어두움(음), 단단함(양)/부드러움(음), 움직임(동·양)/고요함(정·음)으로 구분합니다. 양이 좋거나 음이 나쁜 것이 아니라 서로 짝을 이루어 조화(중화)를 이루어야 길합니다.',
    relatedIds: ['taiji', 'zhonghe', 'dong_jing'],
    source: '『주역』 · 『신상전편』 제5장 음양의 기',
  },
  {
    id: 'taiguo',
    term: '태과',
    hanja: '太過',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '특정 부위나 기운이 기준을 넘어 지나치게 과도한 상태',
    detail:
      '뼈가 살을 뚫고 나올 듯 너무 솟거나(노골), 기색이 지나치게 붉고 들떠 있거나, 한 부위만 도드라져 주변과 조화를 잃은 상태를 말합니다. 과도하면 꺾이거나 충돌하기 쉽다고 봅니다.',
    relatedIds: ['buji', 'zhonghe', 'shengduo'],
    source: '『신상전편』 · 오행 생극제화론',
  },
  {
    id: 'buji',
    term: '불급',
    hanja: '不及',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '특정 부위나 기운이 기준에 못 미쳐 모자라고 꺼진 상태',
    detail:
      '이마나 턱이 좁고 함몰되었거나, 기색이 메마르고 힘이 없어 제 역할을 다하지 못하는 상태입니다. 태과와 마찬가지로 균형(중화)에서 벗어난 상태이므로 보완할 점을 살핍니다.',
    relatedIds: ['taiguo', 'zhonghe', 'xieqi'],
    source: '『신상전편』 · 오행 생극제화론',
  },
  {
    id: 'zhonghe',
    term: '중화',
    hanja: '中和',
    category: '기초 원리',
    tag: 'classical',
    shortDef: '치우침 없이 알맞게 조화를 이룬 가장 이상적인 균형 상태',
    detail:
      '상·중·하 삼정이 고르게 배분되고 오관이 단정하며 기색이 은은하게 윤기를 띠는 상태입니다. 고전 관상학에서는 한 부위가 특출난 것보다 전체의 중화를 훨씬 높게 평가합니다.',
    relatedIds: ['taiguo', 'buji', 'samjung'],
    source: '『신상전편』 · 『마의상법』',
  },
  {
    id: 'seolgwaejeon',
    term: '설괘전',
    hanja: '說卦傳',
    category: '팔괘·구궁',
    tag: 'classical',
    shortDef: '팔괘의 성정과 인체·자연물 취상을 정리한 주역의 전(傳)',
    detail:
      '『주역』 십익(十翼) 중 하나로, 건=머리(首), 곤=배(腹), 진=발(足), 손=넓적다리(股), 감=귀(耳), 리=눈(目), 간=손(手), 태=입(口)이라는 신체 취상 배속의 고전적 근거를 제공합니다.',
    relatedIds: ['geunchwijusin', 'huchonbagua', 'guju'],
    source: '『주역』 설괘전',
  },
  {
    id: 'huchonbagua',
    term: '후천팔괘',
    hanja: '後天八卦',
    category: '팔괘·구궁',
    tag: 'classical',
    shortDef: '변화와 운행의 질서를 방위(동서남북)로 배치한 팔괘 체계',
    detail:
      '문왕 팔괘라고도 하며 남쪽 리(9), 북쪽 감(1), 동쪽 진(3), 서쪽 태(7)를 중심으로 시간·공간·기색의 변화를 살핍니다. 얼굴 구궁에서는 피관찰자 기준 정남(위·이마)~정북(아래·턱)으로 펼쳐 적용합니다.',
    relatedIds: ['luoshu', 'guju', 'seolgwaejeon'],
    source: '『주역』 설괘전 · 『신상전편』',
  },
  {
    id: 'luoshu',
    term: '낙서구궁',
    hanja: '洛書九宮',
    aliases: ['구궁'],
    category: '팔괘·구궁',
    tag: 'classical',
    shortDef: '1부터 9까지의 수를 3×3 방위 격자에 배치한 고대 수리 도식',
    detail:
      '중앙 5(중궁)를 중심으로 가로·세로·대각선의 합이 모두 15가 되는 마방진 구조입니다. 후천팔괘와 결합하여 얼굴의 9개 구역(감1·곤2·진3·손4·중5·건6·태7·간8·리9)을 체계적으로 살피는 틀이 됩니다.',
    relatedIds: ['huchonbagua', 'guju'],
    source: '『신상전편』 하권 제33장',
  },
  {
    id: 'guju',
    term: '구주팔괘간지도',
    hanja: '九州八卦干支圖',
    aliases: ['구주팔괘', '구주'],
    category: '팔괘·구궁',
    tag: 'classical',
    shortDef: '고대 중국 9주(九州)와 팔괘 방위를 얼굴에 대응시킨 고전 도해',
    detail:
      '『신상전편』 하권 제33장에 수록된 전통 도식으로, 옹주(건·좌측 턱), 기주(감·아랫입술 아래), 연주(간·우측 턱), 청주(진·우측 관골), 서주(손·우측 눈끝), 양주(리·인당 위), 형주(곤·좌측 눈끝), 양주(태·좌측 관골), 예주(중궁·콧등)의 기색 길흉을 봅니다.',
    relatedIds: ['huchonbagua', 'luoshu', 'gisaek'],
    source: '『신상전편』 하권 제33장 (p.250~254)',
  },
  {
    id: 'samjung',
    term: '삼정',
    hanja: '三停',
    aliases: ['삼재'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '얼굴을 상정(초년)·중정(중년)·하정(말년) 세 구간으로 나누는 기준',
    detail:
      '천·지·인 삼재(三才) 사상에 따라 이마~눈썹을 상정(15~30세), 눈썹~코끝을 중정(31~50세), 코끝~턱끝을 하정(51세~)으로 나눕니다. 세 구간의 길이와 균형이 고른 것을 이상적으로 봅니다.',
    relatedIds: ['sangjung', 'jungjung', 'hajung', 'zhonghe'],
    source: '『신상전편』 상권 · 십관 6. 삼정',
  },
  {
    id: 'sangjung',
    term: '상정',
    hanja: '上停',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '이마에서 눈썹까지, 초년운(15~30세)과 지능·조상운을 보는 구간',
    detail:
      '하늘(天)에 해당하며 윗사람과의 인연, 학업운, 사고력을 살핍니다. 넓고 둥글며 윤기가 돌고 흉터가 없는 것이 좋습니다.',
    relatedIds: ['samjung', 'jungjung', 'hajung', 'indang'],
    source: '『신상전편』 상권 6. 삼정',
  },
  {
    id: 'jungjung',
    term: '중정',
    hanja: '中停',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '눈썹에서 코끝까지, 중년운(31~50세)과 실행력·재물운을 보는 구간',
    detail:
      '사람(人)에 해당하며 눈·코·관골을 통해 사회적 활동력, 의지력, 재물 성취를 살핍니다.',
    relatedIds: ['samjung', 'sangjung', 'hajung', 'gwangol'],
    source: '『신상전편』 상권 6. 삼정',
  },
  {
    id: 'hajung',
    term: '하정',
    hanja: '下停',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '코끝에서 턱끝까지, 말년운(51세~)과 생활력·부하운을 보는 구간',
    detail:
      '땅(地)에 해당하며 인중·입·턱(지각)을 통해 만년의 안정, 건강, 자손·아랫사람과의 인연을 살핍니다.',
    relatedIds: ['samjung', 'sangjung', 'jungjung', 'jigak'],
    source: '『신상전편』 상권 6. 삼정',
  },
  {
    id: 'yunyeondo',
    term: '유년운기',
    hanja: '流年運氣',
    aliases: ['유년운기부위'],
    category: '기색·관찰',
    tag: 'classical',
    shortDef: '1세부터 말년까지 나이별로 얼굴의 어느 부위를 중점 관찰하는지 정한 법칙',
    detail:
      '유년기(1~14세)에는 귀, 15~30세는 이마, 31~34세는 눈썹, 35~40세는 눈, 41~50세는 코와 광대, 51~60세는 인중·입, 61세 이후는 턱과 외곽으로 흐름을 따라가며 해당 시기의 기색과 형상을 살핍니다.',
    relatedIds: ['samjung', 'gisaek'],
    source: '『신상전편』 상권 제7장 유년운기부위',
  },
  {
    id: 'yukhyo',
    term: '육효',
    hanja: '六爻',
    category: '64괘·변역',
    tag: 'research',
    shortDef: '아래(초효)부터 위(상효)까지 여섯 단계로 쌓아 올린 64괘의 구성 단위',
    detail:
      '연구 모형에서는 얼굴을 아래에서 위로 6개 층(초효 턱 → 이효 입·인중 → 삼효 코 → 사효 눈·관골 → 오효 인당·눈썹 → 상효 이마)으로 대응시켜 본괘와 변괘의 입체적 변화를 학습합니다.',
    relatedIds: ['bongua', 'biangua', 'donghyo'],
    source: '주역 64괘 원리 · 연구 모형',
  },
  {
    id: 'bongua',
    term: '본괘',
    hanja: '本卦',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '변화가 일어나기 전, 현재 기준이 되는 원래의 64괘',
    detail:
      '관상 학습에서는 개인이 타고난 기본 골격과 정지 상태(정)의 안정된 인상을 본괘(선천상 기준)로 삼아 변화(변괘)와 비교합니다.',
    relatedIds: ['hugua', 'biangua', 'cuogua', 'zonggua'],
    source: '『주역』 변역 원리',
  },
  {
    id: 'hugua',
    term: '호괘',
    hanja: '互卦',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '본괘의 2·3·4효(하괘)와 3·4·5효(상괘)를 뽑아 만든 내부 관계의 괘',
    detail:
      '겉으로 드러난 상하괘 이면에 숨어 있는 중간 과정과 내면적 연결 고리를 보여 줍니다. 얼굴에서는 눈·코·입 등 중정과 하정의 숨은 조화를 살피는 데 활용합니다.',
    relatedIds: ['bongua', 'biangua', 'yukhyo'],
    source: '『주역』 호체(互體) 이론',
  },
  {
    id: 'biangua',
    term: '변괘',
    hanja: '變卦',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '본괘에서 동효(움직인 효)의 음양이 반전되어 도달하는 변화 후의 괘',
    detail:
      '기색의 변화나 생활 습관·마음가짐의 변화로 인해 특정 부위의 상태가 달라졌을 때(후천상) 앞으로 전개될 방향을 시뮬레이션합니다.',
    relatedIds: ['bongua', 'donghyo', 'hugua'],
    source: '『주역』 변역 원리',
  },
  {
    id: 'cuogua',
    term: '착괘',
    hanja: '錯卦',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '본괘의 여섯 효 모두를 음은 양으로, 양은 음으로 반전시킨 대립·보완의 괘',
    detail:
      '예컨대 지천태(地天泰)의 착괘는 천지비(天地否)입니다. 현재 상태와 정반대되는 성향이나 부족한 보완 요소를 파악할 때 참고합니다.',
    relatedIds: ['bongua', 'zonggua'],
    source: '『주역』 괘변 이론',
  },
  {
    id: 'zonggua',
    term: '종괘',
    hanja: '綜卦',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '본괘를 위아래로 거꾸로 뒤집어(6효→1효) 바라본 역지사지의 괘',
    detail:
      '관찰자의 시선에서 피관찰자(상대방)의 시선으로 입장을 바꾸어 보거나, 상정과 하정의 주객이 바뀌었을 때의 흐름을 살피는 데 씁니다.',
    relatedIds: ['bongua', 'cuogua'],
    source: '『주역』 괘변 이론',
  },
  {
    id: 'donghyo',
    term: '동효',
    hanja: '動爻',
    category: '64괘·변역',
    tag: 'classical',
    shortDef: '6효 중 음에서 양으로, 또는 양에서 음으로 변화가 일어난 핵심 지점',
    detail:
      '얼굴 관찰에서는 평상시와 다르게 유독 기색이 밝아지거나 어두워진 부위, 혹은 표정·살결 변화가 뚜렷한 부위를 동효로 보며 일시적 조명·표정 오차를 먼저 걸러내야 합니다.',
    relatedIds: ['biangua', 'bongua', 'yukhyo'],
    source: '『주역』 변역 원리',
  },
  {
    id: 'shengzhu',
    term: '생조',
    hanja: '生助',
    category: '오행·생극',
    tag: 'classical',
    shortDef: '상생 원리에 따라 한 오행이 다른 오행에 기운을 보태어 돕는 작용',
    detail:
      '목→화→토→금→수→목의 순환에서 앞 오행이 뒤 오행을 적당히 뒷받침할 때 해당 부위의 기색과 형상이 자연스럽게 살아납니다.',
    relatedIds: ['shengduo', 'xieqi', 'tongguan'],
    source: '오행 상생 이론',
  },
  {
    id: 'shengduo',
    term: '생다',
    hanja: '生多',
    category: '오행·생극',
    tag: 'research',
    shortDef: '도와주는 기운이 너무 지나쳐 오히려 받는 쪽이 묻히거나 부담이 되는 상태',
    detail:
      '예컨대 토(살)가 지나치게 많으면 금(골격)이 묻혀 윤곽이 둔해지는 것처럼, 과도한 생조가 오히려 균형을 해치는 경우를 말합니다.',
    relatedIds: ['shengzhu', 'taiguo'],
    source: '명리·역학 오행론',
  },
  {
    id: 'xieqi',
    term: '설기',
    hanja: '洩氣',
    category: '오행·생극',
    tag: 'research',
    shortDef: '다른 부위를 생하느라 기준 부위의 에너지가 밖으로 빠져나가 약해지는 현상',
    detail:
      '기준 부위 자체는 약한데 자식 오행 부위가 과도하게 왕성할 때 기운이 소모되어 지치고 메마른 신호로 나타날 수 있습니다.',
    relatedIds: ['shengzhu', 'buji'],
    source: '명리·역학 오행론',
  },
  {
    id: 'zhiyu',
    term: '제어',
    hanja: '制御',
    category: '오행·생극',
    tag: 'classical',
    shortDef: '상극 작용을 통해 지나치게 날뛰는 기운을 알맞게 다듬고 통제하는 힘',
    detail:
      '상극이 무조건 나쁜 것이 아니라, 넘치는 기운(태과)을 적당히 깎아내어 균형(중화)을 맞추는 긍정적 조절 기능도 수행합니다.',
    relatedIds: ['tongguan', 'zhonghe', 'taiguo'],
    source: '오행 상극 이론',
  },
  {
    id: 'tongguan',
    term: '통관',
    hanja: '通關',
    category: '오행·생극',
    tag: 'research',
    shortDef: '서로 극하는 두 오행 사이를 중재하여 충돌을 상생으로 연결하는 역할',
    detail:
      '예를 들어 수(턱)와 화(이마)가 대립할 때 목(눈썹·중정)이나 토(코)가 중간에서 기운을 부드럽게 이어주면 부조화가 해소됩니다.',
    relatedIds: ['zhiyu', 'shengzhu'],
    source: '명리·역학 오행론',
  },
  {
    id: 'chaechunggwan',
    term: '채청관',
    hanja: '採聽官',
    aliases: ['귀'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '오관(五官) 중 소리를 듣고 지혜와 초년운을 살피는 귀(耳)',
    detail:
      '『신상전편』에서 귀는 수(水)에 속하며 두텁고 둥글며 윤곽이 분명하고 얼굴보다 희고 윤기가 흐르는 것을 길하게 봅니다.',
    relatedIds: ['bosugwan', 'gamchalgwan', 'simbyeongwan', 'chulnapgwan'],
    source: '『신상전편』 상권 제12장 1. 채청관',
  },
  {
    id: 'bosugwan',
    term: '보수관',
    hanja: '保壽官',
    aliases: ['눈썹'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '오관(五官) 중 수명과 형제·대인관계를 보전하는 눈썹(眉)',
    detail:
      '목(木)에 속하며 초승달처럼 길고 털이 고르며 눈을 덮을 만큼 여유 있고 미간이 트여야 좋습니다.',
    relatedIds: ['chaechunggwan', 'gamchalgwan', 'indang'],
    source: '『신상전편』 상권 제12장 2. 보수관',
  },
  {
    id: 'gamchalgwan',
    term: '감찰관',
    hanja: '監察官',
    aliases: ['눈'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '오관(五官) 중 사물을 살피고 마음의 신기(神氣)를 드러내는 눈(目)',
    detail:
      '화(火)에 속하며 흑백이 분명하고 눈빛이 맑고 그윽하며(장신) 쉽게 흔들리지 않는 것을 최상으로 칩니다.',
    relatedIds: ['singi', 'bosugwan', 'simbyeongwan'],
    source: '『신상전편』 상권 제12장 3. 감찰관',
  },
  {
    id: 'simbyeongwan',
    term: '심변관',
    hanja: '審辨官',
    aliases: ['코'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '오관(五官) 중 시비와 재물을 분별하는 얼굴의 중심, 코(鼻)',
    detail:
      '상학에서는 중앙 토(土)에 배속하며(한의학 폐·금 배속과 구분), 산근에서 준두까지 대나무처럼 곧고 콧방울이 단단히 감싸야 길합니다.',
    relatedIds: ['sangeun', 'jundu', 'samjung'],
    source: '『신상전편』 상권 제12장 4. 심변관',
  },
  {
    id: 'chulnapgwan',
    term: '출납관',
    hanja: '出納官',
    aliases: ['입'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '오관(五官) 중 말과 음식이 드나들며 복록을 살피는 입(口)',
    detail:
      '상학 오관론에서는 수(水)에 배속하며(설괘전은 태·금), 모가 나고 단정하며 입술 선이 뚜렷하고 입꼬리가 살짝 올라간 상을 길하게 봅니다.',
    relatedIds: ['jigak', 'seolgwaejeon'],
    source: '『신상전편』 상권 제12장 5. 출납관',
  },
  {
    id: 'indang',
    term: '인당',
    hanja: '印堂',
    aliases: ['명궁'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '양 눈썹 사이(명궁)로, 현재의 기색과 운의 막힘·트임을 가장 먼저 보는 핵심 부위',
    detail:
      '십이궁의 명궁(命宮)이자 구주팔괘의 남방 이궁(양주) 바로 아래입니다. 손가락 두 개가 들어갈 정도로 넓고 맑으며 윤기가 돌아야 길합니다.',
    relatedIds: ['sangjung', 'gisaek', 'guju'],
    source: '『신상전편』 상권 제8장 · 제15장 9. 인당의 상',
  },
  {
    id: 'sangeun',
    term: '산근',
    hanja: '山根',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '양 눈 사이 콧대가 시작되는 지점으로, 초년에서 중년으로 이어지는 관문',
    detail:
      '뿌리가 끊어지거나 푹 꺼지지 않고 은은히 이어져야 40대 초반의 건강과 가업·인연이 순탄합니다. 청색이나 흑색 띠가 비치면 피로·근심을 경계합니다.',
    relatedIds: ['simbyeongwan', 'jundu', 'yunyeondo'],
    source: '『신상전편』 상권 제15장 10. 산근의 상',
  },
  {
    id: 'jundu',
    term: '준두',
    hanja: '準頭',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '코끝의 둥근 부분으로 재백궁과 중년 말(48세 전후)의 재물운을 살피는 부위',
    detail:
      '살이 두툼하고 둥글며 맑은 황명색 윤기가 돌면 재물이 모이고, 붉거나 검게 탁하면 지출과 건강 부담을 살핍니다.',
    relatedIds: ['simbyeongwan', 'sangeun', 'jungjung'],
    source: '『신상전편』 상권 · 하권 제33장',
  },
  {
    id: 'gwangol',
    term: '관골',
    hanja: '顴骨',
    category: '부위·오관',
    tag: 'classical',
    shortDef: '양 볼의 광대뼈 부위로, 권력·추진력·대인 지지를 살피는 부위',
    detail:
      '살이 적당히 감싸며 둥글게 솟아 코를 호위해야 길합니다. 피관찰자 오른쪽 관골은 동방 진궁(청주), 왼쪽 관골은 서방 태궁(양주)에 해당합니다.',
    relatedIds: ['jungjung', 'guju', 'taiguo'],
    source: '『신상전편』 · 『마의상법』',
  },
  {
    id: 'jigak',
    term: '지각',
    hanja: '地閣',
    aliases: ['턱'],
    category: '부위·오관',
    tag: 'classical',
    shortDef: '얼굴 맨 아래 턱 부위로, 말년운과 주거·자손·안정감을 보는 자리',
    detail:
      '천정(이마)에 대칭되는 땅의 자리로, 넓고 두툼하며 둥글게 받쳐줄수록 말년이 편안합니다. 구주팔괘에서는 정북 감중(기주)에 해당합니다.',
    relatedIds: ['hajung', 'guju', 'chulnapgwan'],
    source: '『신상전편』 · 『마의상법』',
  },
  {
    id: 'singi',
    term: '신기',
    hanja: '神氣',
    aliases: ['신', '기'],
    category: '기색·관찰',
    tag: 'classical',
    shortDef: '눈빛의 맑고 깊은 정신(神)과 피부 속에 흐르는 생명력(氣)',
    detail:
      '『신상전편』에서는 외형(형)보다 내면의 신기를 훨씬 중시합니다. 신과 기가 맑고 안정적이면 형체의 부족함도 보완된다고 봅니다.',
    relatedIds: ['gamchalgwan', 'gisaek', 'dong_jing'],
    source: '『신상전편』 상권 제14장 · 하권 제33장',
  },
  {
    id: 'gisaek',
    term: '기색',
    hanja: '氣色',
    aliases: ['오색', '정색'],
    category: '기색·관찰',
    tag: 'classical',
    shortDef: '피부 속의 기(氣)와 겉으로 드러난 색(色)·윤기를 함께 살피는 관찰법',
    detail:
      '색이 맑고 피부에 착 달라붙어 윤기가 돌면 정색(正色·길상)이라 하고, 연기·안개처럼 뜨거나 뭉치고 탁하면 병색·우환으로 살핍니다.',
    relatedIds: ['singi', 'guju', 'yunyeondo'],
    source: '『신상전편』 하권 제33장 3~4',
  },
  {
    id: 'dong_jing',
    term: '동정',
    hanja: '動靜',
    category: '기색·관찰',
    tag: 'classical',
    shortDef: '말하고 움직일 때(動)와 가만히 멈춰 있을 때(靜)의 태도와 균형',
    detail:
      '가만히 있을 때는 산처럼 묵직하고(정), 움직일 때는 자연스럽고 위엄이 있어야(동) 길합니다. 변괘를 볼 때도 무표정(정) 기준과 일시적 표정(동)을 구분해야 합니다.',
    relatedIds: ['yinyang', 'donghyo', 'singi'],
    source: '『신상전편』 상권 제1장 5. 동정',
  },
];
