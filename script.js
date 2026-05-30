const story = document.getElementById("story");
const choices = document.getElementById("choices");

let day = 1;

let favor = {

    jiyoon:30,
    yewon:30,
    yoonyoung:30,
    jiseon:30
};

function updateUI(){

    document.getElementById("day").innerText = day;

    document.getElementById("jiyoonScore")
    .innerText = favor.jiyoon;

    document.getElementById("yewonScore")
    .innerText = favor.yewon;

    document.getElementById("yoonyoungScore")
    .innerText = favor.yoonyoung;

    document.getElementById("jiseonScore")
    .innerText = favor.jiseon;

    document.getElementById("progressBar")
    .style.width = (day * 20) + "%";
}

startDay();

function startDay(){

    updateUI();

    let title = "";

    if(day === 1) title = "🎓 OT";
    if(day === 2) title = "☁️ 공강";
    if(day === 3) title = "📚 중간고사";
    if(day === 4) title = "🎉 축제";
    if(day === 5) title = "☕ 데이트";

    story.innerHTML =
    `
    <h2>${title}</h2>
    오늘은 누구와 시간을 보낼까?
    `;

    choices.innerHTML =

    `
    <button onclick="characterEvent('jiyoon')">
    🌸 지윤
    </button>

    <button onclick="characterEvent('yewon')">
    💖 예원
    </button>

    <button onclick="characterEvent('yoonyoung')">
    😎 윤영
    </button>

    <button onclick="characterEvent('jiseon')">
    ☀️ 지선
    </button>
    `;
}

function characterEvent(name){

    if(day === 1){

        day1(name);
    }

    else if(day === 2){

        day2(name);
    }

    else if(day === 3){

        day3(name);
    }

    else if(day === 4){

        day4(name);
    }

    else{

        dateEvent(name);
    }
}
function day1(name){

    let text = "";

    if(name==="jiyoon")
        text="지윤 : 사람 많아서 조금 긴장되네...";

    if(name==="yewon")
        text="예원 : 안녕! 혹시 같은 학과야?";

    if(name==="yoonyoung")
        text="윤영 : 신입생! 같이 다니자!";

    if(name==="jiseon")
        text="지선 : OT 끝나고 뭐 할 거야?";

    showChoices(name,text);
}
function day2(name){

    let text = "";

    if(name==="jiyoon")
        text="지윤 : 도서관 갈 건데 같이 갈래?";

    if(name==="yewon")
        text="예원 : 피시방 가서 게임할래?";

    if(name==="yoonyoung")
        text="윤영 : 카페가서 이야기 할 사람!";

    if(name==="jiseon")
        text="지선 : 공강인데 놀자!";

    showChoices(name,text);
}
function day3(name){

    let text = "";

    if(name==="jiyoon")
        text="지윤 : 시험 너무 떨려...";

    if(name==="yewon")
        text="예원 : 같이 공부할래?";

    if(name==="yoonyoung")
        text="윤영 : 시험 끝나면 술 먹고 놀자!";

    if(name==="jiseon")
        text="지선 : 시험 망하면 치킨 먹자!";

    showChoices(name,text);
}
function day4(name){

    let text = "";

    if(name==="jiyoon")
        text="지윤 : 축제 사람 너무 많아...";

    if(name==="yewon")
        text="예원 : 같이 사진 찍자!";

    if(name==="yoonyoung")
        text="윤영 : 게임 부스 가자!";

    if(name==="jiseon")
        text="지선 : 불꽃놀이 보러 가자!";

    showChoices(name,text);
}
function showChoices(name,text){

    story.innerHTML = text;

    choices.innerHTML =

    `
    <button onclick="result('${name}',15)">
    좋아!! (+15)
    </button>

    <button onclick="result('${name}',5)">
    음 그럴까? ㅎ (+5)
    </button>

    <button onclick="result('${name}',-10)">
    아 싫어.... (-10)
    </button>
    `;
}
function result(name, point){

    favor[name] += point;

    if(day < 5){

        day++;

        startDay();
    }
    else{

        dateEvent(name);
    }
}
function dateEvent(name){

    story.innerHTML =
    `
    데이트 장소를 선택하세요!
    `;

    choices.innerHTML =

    `
    <button onclick="dateResult('${name}',65)">
    ☕ 카페
    </button>

    <button onclick="dateResult('${name}',25)">
    🎬 영화관
    </button>

    <button onclick="dateResult('${name}',35)">
    🍜 맛집
    </button>

    <button onclick="dateResult('${name}',45)">
    🌳 산책
    </button>
    `;
}
function dateResult(name, point){

    favor[name] += point;

    ending();
}
function dateEvent(name){

    story.innerHTML =

    `
    <h2>☕ 데이트 신청</h2>

    어디로 갈까?
    `;

    choices.innerHTML =

    `
    <button onclick="dateResult('${name}','cafe')">
    ☕ 카페
    </button>

    <button onclick="dateResult('${name}','movie')">
    🎬 영화관
    </button>

    <button onclick="dateResult('${name}','restaurant')">
    🍜 맛집
    </button>

    <button onclick="dateResult('${name}','walk')">
    🌳 산책
    </button>
    `;
}
function dateResult(name, place){

    let text = "";

    if(place === "cafe"){

        text =
        "즐거운 카페 데이트를 했다!";

        favor[name] += 15;
    }

    if(place === "movie"){

        text =
        "영화를 보며 가까워졌다!";

        favor[name] += 15;
    }

    if(place === "restaurant"){

        text =
        "맛있는 음식을 함께 먹었다!";

        favor[name] += 15;
    }

    if(place === "walk"){

        text =
        "산책하며 많은 이야기를 나눴다!";

        favor[name] += 15;
    }

    updateUI();

    story.innerHTML = text;

    choices.innerHTML =

    `
    <button onclick="ending()">
    엔딩 보기
    </button>
    `;
}
function ending(){

    let bestName = "";
    let bestScore = 0;

    for(let key in favor){

        if(favor[key] > bestScore){

            bestScore = favor[key];
            bestName = key;
        }
    }

    let name = "";

    if(bestName==="jiyoon")
        name="지윤";

    if(bestName==="yewon")
        name="예원";

    if(bestName==="yoonyoung")
        name="윤영";

    if(bestName==="jiseon")
        name="지선";

    let message = "";

    if(bestScore >= 80){

        if(bestName==="jiyoon")
            message="❤️ 연인 엔딩 ❤️<br><br>지윤 : 사실... 오래전부터 좋아했어.";

        if(bestName==="yewon")
            message="❤️ 연인 엔딩 ❤️<br><br>예원 : 나도 같은 마음이야.";

        if(bestName==="yoonyoung")
            message="❤️ 연인 엔딩 ❤️<br><br>윤영 : 이제 친구 말고 연인 하자.";

        if(bestName==="jiseon")
            message="❤️ 연인 엔딩 ❤️<br><br>지선 : 드디어 고백 성공!";
    }

    else if(bestScore >= 60){

        if(bestName==="jiyoon")
            message="💭 짝사랑 엔딩 💭<br><br>지윤 : 오늘부터 너 마음 변할 때까지 기다릴게...";

        if(bestName==="yewon")
            message="💭 짝사랑 엔딩 💭<br><br>예원 : 나는 너가 좋은데... 넌 아닌가봐";

        if(bestName==="yoonyoung")
            message="💭 짝사랑 엔딩 💭<br><br>윤영 : 마음 생기면 연락해 기다릴게";

        if(bestName==="jiseon")
            message="💭 짝사랑 엔딩 💭<br><br>지선 : 아.... 너 좋은데...";
    }

    else{

        message =
        "😭 솔로 엔딩 😭<br><br>이번 학기에도 연애는 실패... 히잉 ㅠㅠ ";
    }

    story.innerHTML = message;

    choices.innerHTML =

    `
    <button onclick="location.reload()">
    🔄 다시 하기
    </button>
    `;
}