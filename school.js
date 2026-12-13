const number = value => new Intl.NumberFormat('ar-OM-u-nu-arab').format(value);
const grades = [
  // Grade, students, sections, boys, girls.
  ['الأول',98,4,48,50],['الثاني',110,4,56,54],['الثالث',128,5,69,59],['الرابع',103,4,58,45],
  ['الخامس',66,2,0,66],['السادس',48,2,0,48],['السابع',63,2,0,63],['الثامن',53,2,0,53]
];
const rooms = [
  ['الفصول الدراسية',27],['الغرف الإدارية',7],['غرف المعلمين',4],['غرف الأنشطة',2],
  ['فصل صعوبات التعلم',1],['مختبر الحاسوب',1],['مختبر العلوم',1],['مركز مصادر التعلم',1],
  ['غرفة متعددة الأغراض',1],['غرفة التوجيه المهني',1]
];
const staff = [
 ['المجال الأول',14,[
'أميرة عبدالله مسعود علي الشبيبي','الغالية علي محمد الوهيبي','ثريا عامر علي الهاشمي','ثرياء سالم هدوب المغيري','حورية حمد حميد سعيد الشبيبي','خالصة حمد حميد سعيد الشبيبي','رحمة راشد صالح الكاسبي','زينة غانمي سليم حميد القنوبي','سمية أحمد محمد أحمد النعماني','سهام أحمد محسن أحمد الشبيبي','عبير عبدالله علي الشبيبي','ليلى مسعود جمعة جميع العامري','مريم خليفة سليمان حمد الدويكي','وصايف سعيد ناصر الخميسي']],
 ['المجال الثاني',9,[
'أنيسة سعيد حاكم الشبيبي','أفراح شافي قشروف سيف الشرجي','بلقيس حمد خلفان المبسلي','رحمة سليمان حمود علي الشبيبي','طرفة علي الصغير حمدان الوهيبي','عايدة راشد محمد حمد الشبيبي','ميمونة حسين سعيد سيف الشبيبي','نوف حمد سعيد حمد الشبيبي','وداد خالد سالم سيف الهاشمي']],
 ['اللغة الإنجليزية',9,[
'أماني عبدالله سليمان ناصر الشبيبي','ابتسام عبدالله سليمان ناصر الشبيبي','تحية حمد حميد سعيد الشبيبي','زكية سليمان حمود علي الشبيبي','سعدة سيف الصغير سيف القنوبي','عهود سليمان حمد خلفان الشبيبي','فخرية حمد حميد سعيد الشبيبي',['هدى مبارك سليم سلام الشبيبي','معلمة أولى لغة إنجليزية']]],
 ['اللغة العربية',3,['فاطمة راشد ناصر الهاشمي','فخرية سعيد خلفان حمد الهنائي','ملكة عبدالله زهران عيسى الرمحي','نادية مسعود أحمد صالح الشبيبي']],
 ['الرياضيات',3,['أزهار سليمان أحمد القنوبي','سالمة سعيد عامر سليم الشبيبي','سامية سالم حميد سعيد الشبيبي','وسيلة عبدالله حاكم خالد الشبيبي']],
 ['تقنية المعلومات',3,['جوهرة سلطان السديري حامد المسلمي','مي سالم علي خلفان النسري','نوال محمد حمد أحمد الشبيبي']],
 ['صعوبات التعلم',3,[['إيمان حمد علي صالح الشبيبي','معلمة صعوبات تعلم – مجال ثانٍ'],['فاطمة عبدالله سعيد صالح الشبيبي','معلمة صعوبات تعلم – لغة عربية']]],
 ['التربية الإسلامية',2,['رحمة سليمان أحمد صالح الشبيبي','نادية سعيد سليمان سالم الجلنداني']],
 ['الكيمياء',2,['سمية حمد سيف مسلم الزكواني','ندى عامر راشد علاي الشبيبي']],
 ['الرياضة المدرسية',2,['سالمة سعيد علي المسعودي','شمسة سيف سليمان علي الوردي']],
 ['الفنون التشكيلية',2,['ابتهاج راشد سعيد مسلم المصلحي','شمسة سالم علي عبدالله الشبيبي']],
 ['الفيزياء',1,['رقية سالم سعيد سيف الحبسي']],
 ['الأحياء',null,[]],
 ['التاريخ',1,['غدير ناصر سالم حمد الشبيبي']],
 ['الجغرافيا',1,['إيمان ناصر مسعود ناصر الرشيدي']],
 ['المهارات الموسيقية',1,['ولاء مختار عبدالمحسن عبدالمعطي']],
 ['المهارات الحياتية',1,['مها محمد حمد أحمد الشبيبي']]
];
// Page order verified against the printed teacher names.
const teacherPageNames = [
  'وصايف سعيد','خالصة حمد','أميرة عبدالله','زينة غانمي','ليلى مسعود','حورية حمد','مريم خليفة','سهام أحمد','الغالية علي','رحمة راشد',
  'ثريا عامر','عبير عبدالله','ثرياء سالم','سمية أحمد','بلقيس حمد','طرفة علي','وداد خالد','أفراح شافي','أنيسة سعيد','نوف حمد',
  'عايدة راشد','رحمة سليمان حمود','ميمونة حسين','سعدة سيف','عهود سليمان','فخرية حمد','تحية حمد','هدى مبارك','زكية سليمان','ابتسام عبدالله',
  'أماني عبدالله','اليقين الشبيبي','نادية سعيد','رحمة سليمان أحمد','فخرية سعيد','نادية مسعود','ملكة عبدالله','سمية حمد','رقية سالم','ندى عامر',
  'سالمة سعيد عامر','وسيلة عبدالله','نور محمد الصغير القنوبي','سامية سالم','إيمان ناصر','غدير ناصر','ولاء مختار','شمسة سيف','سالمة سعيد علي','شمسة سالم',
  'ابتهاج راشد','مها محمد','مي سالم','نوال محمد','جوهرة سلطان'
];
const groupsBySpecialty = {
  'الكيمياء':'العلوم','الفيزياء':'العلوم','الأحياء':'العلوم',
  'التاريخ':'الدراسات الاجتماعية','الجغرافيا':'الدراسات الاجتماعية'
};
if (typeof document !== 'undefined') {
  const roomsGrid = document.querySelector('#rooms');
  roomsGrid.innerHTML = rooms.map(([name,count]) => `<article><b>${number(count)}</b><h3>${name}</h3></article>`).join('');
  const gradeGrid = document.querySelector('#grades');
  const gradeButtons = [...document.querySelectorAll('[data-group]')];
  const gradePanel = document.querySelector('#grade-panel');
  let activeGrade = 0;
  let activeBand = 'all';
  function renderGrades(group) {
    activeBand = group;
    const visible = {all: grades, lower: grades.slice(0,4), upper: grades.slice(4)}[group];
    if (!visible.includes(grades[activeGrade])) activeGrade = grades.indexOf(visible[0]);
    gradeGrid.innerHTML = visible.map(grade => {
      const [name,students] = grade;
      const index = grades.indexOf(grade);
      return `<button type="button" class="grade-row" data-class-grade="${index}" aria-pressed="${index === activeGrade}"><span>الصف ${name}</span><meter min="0" max="128" value="${students}" aria-label="عدد الطلبة مقارنة بأكبر صف"></meter><strong>${number(students)}</strong></button>`;
    }).join('');
    const [name,students,sections,boys,girls] = grades[activeGrade];
    gradePanel.innerHTML = `<h3>الصف ${name}</h3><p>إجمالي الطلبة ${number(students)} · عدد الشعب ${number(sections)}</p><p>الذكور ${number(boys)} · الإناث ${number(girls)}</p><div class="section-links">${Array.from({length:sections},(_,index)=>`<button type="button" data-open-section="${index+1}">جدول الشعبة ${number(index+1)}</button>`).join('')}</div>`;
    gradeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.group === group)));
  }
  gradeButtons.forEach(button => button.addEventListener('click', () => renderGrades(button.dataset.group)));
  renderGrades('all');

  const viewer = document.querySelector('#viewer');
  const viewerImage = document.querySelector('#viewer-image');
  const imageScroll = document.querySelector('#viewer-scroll');
  const zoomOut = document.querySelector('#zoom-out');
  const zoomIn = document.querySelector('#zoom-in');
  let zoom = 100;
  function setZoom(value) {
    zoom = Math.min(300,Math.max(100,value));
    viewerImage.style.width = zoom + '%';
    zoomOut.disabled = zoom === 100;
    zoomIn.disabled = zoom === 300;
  }
  zoomIn.addEventListener('click',()=>setZoom(zoom + 50));
  zoomOut.addEventListener('click',()=>setZoom(zoom - 50));
  function openViewer(title,url,meta='') {
    document.querySelector('#viewer-title').textContent = title;
    document.querySelector('#viewer-meta').innerHTML = meta;
    document.querySelector('#open-original').href = url;
    viewerImage.src = url;
    viewerImage.alt = title;
    setZoom(100);
    viewer.showModal();
    imageScroll.scrollTop = 0;
    imageScroll.scrollLeft = 0;
  }

  const gradeSelect = document.querySelector('#schedule-grade');
  const sectionSelect = document.querySelector('#schedule-section');
  grades.forEach(([name],index)=>gradeSelect.add(new Option('الصف ' + name,index)));
  function populateSections() {
    sectionSelect.replaceChildren();
    const sections = grades[Number(gradeSelect.value)][2];
    for (let section=1; section<=sections; section++) sectionSelect.add(new Option('الشعبة ' + number(section),section));
  }
  gradeSelect.addEventListener('change',populateSections);
  populateSections();
  function openClass(index,section) {
    const page = grades.slice(0,index).reduce((sum,grade)=>sum+grade[2],section);
    openViewer('جدول الصف ' + grades[index][0] + ' · الشعبة ' + number(section),`timetables/class-${page}.webp`);
  }
  document.querySelector('#show-class').addEventListener('click',()=>openClass(Number(gradeSelect.value),Number(sectionSelect.value)));
  gradeGrid.addEventListener('click',event=>{
    const button = event.target.closest('[data-class-grade]');
    if (!button) return;
    activeGrade = Number(button.dataset.classGrade);
    renderGrades(activeBand);
    gradeGrid.querySelector(`[data-class-grade="${activeGrade}"]`).focus();
  });
  gradePanel.addEventListener('click',event=>{
    const button = event.target.closest('[data-open-section]');
    if (button) openClass(activeGrade,Number(button.dataset.openSection));
  });

  const floorButtons = [...document.querySelectorAll('[data-floor]')];
  const floorImage = document.querySelector('#floor-image');
  const floorPins = document.querySelector('#floor-pins');
  const floorPlaces = document.querySelector('#floor-places');
  const floorStatus = document.querySelector('#floor-status');
  const plans = {
    ground:[['مركز مصادر التعلم',14,60],['مختبر الحاسوب',35,64],['مختبر العلوم (الكيمياء)',15,74],['متعددة الأغراض',76,79],['غرفة التوجيه المهني',47,79]],
    first:[['غرفة الأنشطة الأولى',22,57],['غرفة الأنشطة الثانية',22,64]]
  };
  let floor = 'ground';
  function selectPlace(index) {
    for (const container of [floorPins,floorPlaces]) {
      container.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.place)===index)));
    }
    floorStatus.textContent = index < 0 ? '' : plans[floor][index][0];
  }
  function renderFloor(button) {
    floor = button.dataset.floor;
    floorButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    floorImage.src = floor + '-floor.jpg';
    floorImage.alt = 'مخطط ' + button.textContent + ' لمدرسة لزق';
    floorPins.innerHTML = plans[floor].map(([label,x,y],index)=>`<button type="button" data-place="${index}" style="left:${x}%;top:${y}%" aria-label="${label}">${number(index+1)}</button>`).join('');
    floorPlaces.innerHTML = plans[floor].map(([label],index)=>`<button type="button" data-place="${index}"><span>${number(index+1)}</span>${label}</button>`).join('');
    selectPlace(-1);
  }
  floorButtons.forEach(button=>button.addEventListener('click',()=>renderFloor(button)));
  for (const container of [floorPins,floorPlaces]) {
    container.addEventListener('click',event=>{
      const button = event.target.closest('[data-place]');
      if (button) selectPlace(Number(button.dataset.place));
    });
  }
  renderFloor(floorButtons[0]);
  document.querySelector('#open-floor').addEventListener('click',()=>openViewer(floorImage.alt,floorImage.src));

  const titles = {'المجال الأول':'مجال أول','المجال الثاني':'مجال ثانٍ','اللغة الإنجليزية':'لغة إنجليزية','اللغة العربية':'لغة عربية','الرياضة المدرسية':'رياضة مدرسية','الفنون التشكيلية':'فنون تشكيلية','التربية الإسلامية':'تربية إسلامية','المهارات الموسيقية':'مهارات موسيقية','المهارات الحياتية':'مهارات حياتية'};
  const select = document.querySelector('#specialty');
  const search = document.querySelector('#query');
  const directory = document.querySelector('#directory');
  const count = document.querySelector('#matches');
  const subjects = document.querySelector('#subjects');
  const normalize = text => text.replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064B-\u065F]/g,'').replace(/\s+/g,' ').trim();
  const roster = staff.flatMap(([specialty,,names]) => names.map(entry => {
    const [name,job] = Array.isArray(entry) ? entry : [entry,`معلمة ${titles[specialty] ?? specialty}`];
    const page = teacherPageNames.findIndex(prefix=>name.startsWith(prefix + ' ')) + 1;
    return {name,job,specialty,group:groupsBySpecialty[specialty] ?? specialty,page};
  })).sort((first,second) => first.name.localeCompare(second.name,'ar'));
  const extra = [
    {name:'اليقين الشبيبي',job:'اللغة الإنجليزية · بحسب الجدول المرفق',specialty:'اللغة الإنجليزية',group:'اللغة الإنجليزية',page:32},
    {name:'نور محمد الصغير القنوبي',job:'جدول فارغ · التخصص غير مبيّن في الصفحة',specialty:'',group:'',page:43}
  ];
  const subjectGroups = [...new Set(staff.map(([specialty])=>groupsBySpecialty[specialty] ?? specialty))];
  subjects.innerHTML = ['',...subjectGroups].map(group=>{
    const total = group ? roster.filter(person=>person.group===group).length : roster.length;
    return `<button type="button" data-subject="${group}" aria-pressed="${!group}">${group || 'جميع المواد'} <span>${number(total)}</span></button>`;
  }).join('');
  let activeGroup = '';
  function renderOptions() {
    select.replaceChildren(new Option('جميع التخصصات'));
    select.options[0].value = '';
    staff.filter(([specialty])=>!activeGroup || (groupsBySpecialty[specialty] ?? specialty)===activeGroup)
      .forEach(([specialty,,names])=>select.add(new Option(`${specialty} (${number(names.length)})`,specialty)));
  }
  document.querySelector('#comparison').innerHTML = staff.map(([specialty,approved,names]) => `<tr><th scope="row">${specialty}</th><td>${approved === null ? '—' : number(approved)}</td><td>${number(names.length)}</td></tr>`).join('');
  function card({name,job,page}) {
    const total = page ? teacherLessons[page].reduce((sum,value)=>sum+value,0) : null;
    return `<article><h3>${name}</h3><span>${job}</span><p class="load">${total === null ? 'الجدول والنصاب غير متاحين في الملف المرفق' : `<span>النصاب الأسبوعي</span><strong>${number(total)} حصة</strong>`}</p>${page ? `<button type="button" class="schedule-link" data-teacher="${page}">عرض جدول المعلمة</button>` : ''}</article>`;
  }
  function renderDirectory() {
    const query = normalize(search.value);
    const results = roster.filter(person => (!activeGroup || person.group===activeGroup) && (!select.value || person.specialty === select.value) && normalize(person.name).includes(query));
    count.textContent = results.length ? `عدد المعلمات في الحصر المحدّث ${number(results.length)}` : 'لا توجد معلمات مطابقات في الحصر المحدّث.';
    directory.innerHTML = results.map(card).join('');
  }
  subjects.addEventListener('click',event=>{
    const button = event.target.closest('[data-subject]');
    if (!button) return;
    activeGroup = button.dataset.subject;
    subjects.querySelectorAll('button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    renderOptions();
    renderDirectory();
  });
  const days = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
  document.querySelector('#teachers').addEventListener('click',event=>{
    const button = event.target.closest('[data-teacher]');
    if (!button) return;
    const page = Number(button.dataset.teacher);
    const person = [...roster,...extra].find(item=>item.page===page);
    const daily = teacherLessons[page];
    const total = daily.reduce((sum,value)=>sum+value,0);
    const summary = `<p><strong>النصاب الأسبوعي · ${number(total)} حصة</strong></p><div class="daily">${daily.map((value,index)=>`<span>${days[index]} <b>${number(value)}</b><meter min="0" max="8" value="${value}" aria-label="عدد الحصص"></meter></span>`).join('')}</div>`;
    openViewer('جدول ' + person.name,`timetables/teacher-${page}.webp`,summary);
  });
  select.addEventListener('change',renderDirectory);
  search.addEventListener('input',renderDirectory);
  document.querySelector('#additional-timetables').innerHTML = extra.map(card).join('');
  renderOptions();
  renderDirectory();
}
