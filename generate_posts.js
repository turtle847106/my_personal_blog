const fs = require('fs');

const posts = [];
const titles = [
    "기호학의 궁극: 언어로 실체를 주조하다", "플라톤의 이데아와 객체 지향 프로그래밍", 
    "루프(Loop), 순환하는 시간성과 영원회귀", "디버깅: 불안과 자아 성찰의 또 다른 이름", 
    "모놀리틱에서 마이크로서비스로: 사회 구조의 은유", "멈춰버린 에러 코드 안에서 발견하는 자유",
    "결론: 가장 이성적인 도구로 적어 내리는 서정시", "변수(Variable): 기억할 만한 모든 것들의 공간",
    "상수(Constant): 삶의 기준을 붙잡는 닻", "함수(Function): 입력과 출력, 카르마의 톱니바퀴",
    "클로저(Closure): 지나간 시간을 품고 사는 존재", "스코프(Scope): 내가 허락된 세계의 경계선",
    "재귀 함수(Recursion): 끝없이 나를 마주하는 거울 방", "배열(Array): 연대하는 데이터들의 행진",
    "트리(Tree): 뿌리부터 우주로 뻗어나가는 생명력", "해시(Hash): 카오스 속에서 찾는 완벽한 질서",
    "이벤트(Event): 고요한 우주를 깨우는 단 한 번의 외침", "DOM: 문서를 지탱하는 거대한 생명수",
    "렌더링(Rendering): 추상이 물리적 빛으로 환생하는 순간", "캐싱(Caching): 가장 소중한 것을 곁에 두려는 욕망",
    "가비지 컬렉터(Garbage Collector): 망각의 평온함", "비동기(Async): 각자의 시간선에서 흐르는 자유",
    "프로미스(Promise): 반드시 지켜질 내일의 약속", "API: 타인의 섬과 소통하는 은빛 다리",
    "레거시(Legacy): 어느 위대한 선구자의 화석화된 땀", "리팩토링(Refactoring): 보이지 않는 곳을 깎는 예술",
    "버전 관리(Git): 끊임없이 나뉘고 합쳐지는 평행 우주", "커밋(Commit): 시간의 모래밭에 꽂는 확신의 깃발",
    "브랜치(Branch): 또 다른 내가 선택할 수 있었던 삶", "머지(Merge): 두 세계의 아름다운 융합과 충돌",
    "오픈 소스(Open Source): 조건 없는 사랑과 연대의 인류애", "보안(Security): 경계에 선 파수꾼의 고독",
    "알고리즘(Algorithm): 혼돈 속에서 가장 우아한 길을 찾는 탐험", "다형성(Polymorphism): 하나의 형태가 천 가지로 화답하는 축제",
    "추상화(Abstraction): 복잡함을 덮고 본질만 남기는 미니멀리즘", "캡슐화(Encapsulation): 연약한 내면을 보호하는 기사의 갑옷",
    "상속(Inheritance): 세대를 관통하며 이어지는 지혜의 핏줄", "타입(Type) 시스템: 이성과 논리로 지어 올린 안전망",
    "스레드(Thread): 한 사람 안에 깃든 수많은 자아의 질주", "디펜던시(Dependency): 우리는 누구도 완벽히 혼자일 수 없다",
    "프레임워크(Framework): 거인의 어깨 위에서 바라보는 새로운 지평", "디자인 패턴(Design Pattern): 선인들이 남긴 은하수 지시등",
    "제로 인덱스(0-Index): 시작을 아무것도 없는 '무(無)'에서 정의하는 자세", "데드라인(Deadline): 기적을 낳는 창조의 촉매",
    "샌드박스(Sandbox): 천 번을 죽어도 다시 살아나는 불멸의 놀이터", "오버플로우(Overflow): 허용된 그릇을 넘쳐흐를 때의 붕괴",
    "정규식(Regex): 어지러움 속에서 오직 한 줌의 진실만을 건지는 그물", "파이프라인(Pipeline): 멈추지 않고 흘러야만 하는 창조의 강",
    "클린 코드(Clean Code): 후세를 향해 띄우는 가장 깨끗한 편지", "코더에서 크리에이터로: 결국 인간을 향한 찬가"
];

for (let i = 1; i <= 50; i++) {
    posts.push({
        id: i,
        title: titles[i-1],
        summary: '이 글은 코딩이 지닌 철학적 기호성과 인문학적 연결고리를 탐구하는 ' + i + '번째 섹션입니다. 기계어 사이로 엿보이는 아름다운 은유를 기록합니다.',
        content: '<p>우리가 모니터 앞에서 키보드를 두드리는 순간은 단순히 연산 장치에 신호를 보내는 기계적 노동이 아닙니다. 이 순간, 텅 빈 메모리 공간에는 오직 개발자의 설계와 논리로 지어진 새로운 세계가 숨쉬기 시작합니다.</p><h2 class="text-2xl font-bold mt-12 mb-6">코딩의 철학 : ' + titles[i-1] + '</h2><p>언어(Language)가 현실을 주조하듯 코드는 가상 환경 내에서 완벽한 실체를 만들어냅니다. 숫자 ' + i + '라는 차원에서 우리는 객체 지향과 함수형 프로그래밍, 그리고 그것을 지탱하는 거대한 소프트웨어 아키텍처가 결국 인간 세계의 정치, 경제, 사회 구조를 그대로 빼다 박은 은유라는 것을 깨닫게 됩니다.</p><div class="my-8 rounded-xl overflow-hidden shadow-2xl border border-white/10 not-prose"><div class="bg-surface-container px-4 py-2 flex gap-2 border-b border-white/5"><div class="w-3 h-3 rounded-full bg-red-400"></div><div class="w-3 h-3 rounded-full bg-yellow-400"></div><div class="w-3 h-3 rounded-full bg-green-400"></div></div><pre class="bg-surface-container-low p-6 overflow-x-auto text-sm font-mono text-slate-300 leading-relaxed m-0 rounded-none"><code>// 철학적 단상 ' + i + '\nfunction seekUltimateTruth() {\n    let wisdom = 0;\n    while(wisdom < ' + (100 * i) + ') {\n        wisdom += reflectOnCode();\n    }\n    return "Enlightenment ' + i + '";\n}</code></pre></div><p>수많은 컴포넌트가 모여 거대한 파이프라인을 이루듯, ' + i + '장의 제목에서 알 수 있듯 우리는 매일 코드와 함께 살아가며 세계의 진리를 조금씩 증명합니다.</p>',
        date: '2026. 04. ' + (14 + i > 30 ? (14+i)%30+1 : 14 + i)
    });
}

const postTemplate = fs.readFileSync('post.html', 'utf8');
let indexCardsHTML = '';

const proseOpen = '<div class="prose prose-invert prose-lg max-w-none prose-headings:font-[\'Manrope\'] prose-headings:text-on-surface prose-p:text-on-surface-variant prose-p:leading-relaxed prose-a:text-primary hover:prose-a:text-cyan-300 prose-pre:bg-surface-container-low prose-pre:border prose-pre:border-white/5">';
const articleClose = '</article>';

posts.forEach(post => {
    let fileName = 'post-' + post.id + '.html';
    
    // Replace Title
    let html = postTemplate.replace(/<title>.*?<\/title>/, '<title>' + post.title + ' | 신택틱 딥</title>');
    // Replace H1
    html = html.replace(/<h1[^>]*>[\s\S]*?<\/h1>/, '<h1 class="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-on-surface mb-6 font-[\'Manrope\']">' + post.title + '</h1>');
    // Replace Date
    html = html.replace(/<span class="text-xs font-mono text-primary font-bold tracking-wider">.*?<\/span>/, '<span class="text-xs font-mono text-primary font-bold tracking-wider">' + post.date + '</span>');
    
    // Replace Content
    let parts = html.split(proseOpen);
    if(parts.length > 1) {
        let endParts = parts[1].split(articleClose);
        html = parts[0] + proseOpen + '\n' + post.content + '\n    </div>\n  ' + articleClose + endParts.slice(1).join(articleClose);
    }

    fs.writeFileSync(fileName, html);
    
    indexCardsHTML += '\n      <!-- Card ' + post.id + ' -->\n      <article class="bg-surface-container-low p-8 rounded-2xl flex flex-col justify-between group hover:bg-surface-container-high transition-colors border border-white/5 hover:border-primary/30">\n        <div>\n          <span class="text-xs font-mono text-primary font-bold tracking-wider block mb-4">' + post.date + '</span>\n          <h3 class="text-2xl font-bold mb-4 text-on-surface group-hover:text-cyan-300 transition-colors">\n            <a href="' + fileName + '">' + post.title + '</a>\n          </h3>\n          <p class="text-on-surface-variant leading-relaxed mb-8 text-sm">\n            ' + post.summary + '\n          </p>\n        </div>\n        <a href="' + fileName + '" class="inline-flex items-center gap-2 text-sm font-bold text-secondary group-hover:text-primary transition-colors mt-auto">\n          Read More \n          <span class="material-symbols-outlined text-[18px]">arrow_forward</span>\n        </a>\n      </article>\n';
});

// Update index.html
let indexFile = fs.readFileSync('index.html', 'utf8');
let gridOpen = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">';
let parts2 = indexFile.split(gridOpen);
if(parts2.length > 1) {
    let endParts2 = parts2[1].split('</section>');
    let newIndexHtml = parts2[0] + gridOpen + '\n' + indexCardsHTML + '    </div>\n  </section>' + endParts2.slice(1).join('</section>');
    fs.writeFileSync('index.html', newIndexHtml);
}

console.log('Successfully generated 50 HTML post files and updated index.html grid.');
