// صفحات اصلی

const welcomePage = document.getElementById("welcomePage");
const gradePage = document.getElementById("gradePage");
const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");

const contentArea = document.getElementById("contentArea");


// -------------------------
// جابجایی صفحات
// -------------------------

function hideAllPages(){

welcomePage.classList.remove("active");
gradePage.classList.remove("active");
loginPage.classList.remove("active");
dashboardPage.classList.remove("active");

}

function openGrades(){

hideAllPages();
gradePage.classList.add("active");

}

function openLogin(){

hideAllPages();
loginPage.classList.add("active");

}

function openDashboard(){

hideAllPages();
dashboardPage.classList.add("active");

showHome();

}


// -------------------------
// خانه
// -------------------------

function showHome(){

contentArea.innerHTML = `

<div class="welcome-dashboard">

<h1>به سامانه هوشمند آموزش ریاضی خوش آمدید</h1>

<p>
این نسخه نمایشی سامانه آموزشی ریاضی است.
</p>

<br>

<h3>
پایه هفتم فعال است.
</h3>

<p>
پایه های هشتم تا دوازدهم در نسخه های بعدی سامانه فعال خواهند شد.
</p>

<br>

<h3>
طراحی و گردآوری:
</h3>

<p>
انس ریگی
</p>

</div>

`;

}


// -------------------------
// آموزش
// -------------------------

function showEducation(){

let html = `
<h1>آموزش ریاضی پایه هفتم</h1>
<br>
`;

lessons.forEach(chapter=>{

html += `

<div class="chapter-card"
onclick="openLesson(${chapter.id})">

<h3>${chapter.title}</h3>

<p>
برای مشاهده آموزش کلیک کنید
</p>

</div>

`;

});

contentArea.innerHTML = html;

}


function openLesson(id){

const lesson = lessons.find(item => item.id === id);

contentArea.innerHTML = `

<div class="lesson-box">

<h2>${lesson.title}</h2>

<h3>آموزش فصل</h3>

<p>${lesson.lesson}</p>

<br>

<h3>نمونه سوال حل شده</h3>

<p>${lesson.example}</p>

<br>

<button onclick="showEducation()">
بازگشت
</button>

</div>

`;

}


// -------------------------
// تشریحی
// -------------------------

function showDescriptive(){

let html = `
<h1>ارزشیابی تشریحی</h1>
<br>
`;

lessons.forEach(chapter=>{

html += `

<div class="chapter-card"
onclick="openDescriptive(${chapter.id})">

<h3>${chapter.title}</h3>

<p>
مشاهده سوالات تشریحی
</p>

</div>

`;

});

contentArea.innerHTML = html;

}


function openDescriptive(id){

const lesson = lessons.find(item => item.id === id);

let html = `

<div class="lesson-box">

<h2>${lesson.title}</h2>

<h3>سوالات تشریحی</h3>

`;

lesson.descriptive.forEach(question=>{

html += `
<p style="margin-top:15px;">
${question}
</p>

<hr style="margin:15px 0;">
`;

});

html += `

<button onclick="showDescriptive()">
بازگشت
</button>

</div>

`;

contentArea.innerHTML = html;

}


// -------------------------
// تستی
// -------------------------

function showTest(){

let html = `
<h1>ارزشیابی تستی</h1>
<br>
`;

lessons.forEach(chapter=>{

html += `

<div class="chapter-card"
onclick="openTest(${chapter.id})">

<h3>${chapter.title}</h3>

<p>
مشاهده سوالات تستی
</p>

</div>

`;

});

contentArea.innerHTML = html;

}


function openTest(id){

const lesson = lessons.find(item => item.id === id);

let html = `

<div class="lesson-box">

<h2>${lesson.title}</h2>

<h3>سوالات تستی</h3>

<br>

`;

lesson.test.forEach((q,index)=>{

html += `

<div class="question-box">

<h4>
${index+1} - ${q.q}
</h4>

`;

q.options.forEach(option=>{

html += `

<label>

<input
type="radio"
name="question${index}"
disabled>

${option}

</label>

`;

});

html += `

</div>

`;

});

html += `

<button class="disabled-btn">

📊 محاسبه درصد
(نسخه آینده)

</button>

<br><br>

<button onclick="showTest()">

بازگشت

</button>

</div>

`;

contentArea.innerHTML = html;

}


// -------------------------
// درباره طراح
// -------------------------

function showAbout(){

contentArea.innerHTML = `

<div class="lesson-box">

<h2>درباره طراح</h2>

<p>

طراحی و گردآوری:

<br><br>

انس ریگی

<br><br>

دانشجو معلم رشته آموزش ریاضی

<br><br>

هدف از طراحی این سامانه ایجاد محیطی تعاملی برای آموزش و ارزشیابی ریاضی دانش آموزان می باشد.

</p>

</div>

`;

}