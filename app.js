// Studio BT Замер / ТЗ — общий код двух страниц: index.html (замер, роль «z») и tz.html (ТЗ, роль «m»)
const APP = document.documentElement.dataset.app === 't' ? 't' : 'z';
{
const L = {
  ttl:['Замер','O‘lchov'], ord:['Заказ','Buyurtma'], list:['Замеры','O‘lchovlar'], nw:['+ Новый','+ Yangi'],
  order:['Заказ №','Buyurtma №'], product:['Изделие','Buyum'], client:['Ф.И.О. заказчика','Buyurtmachining F.I.Sh.'], phone:['Телефон','Telefon'],
  address:['Адрес объекта','Obyekt manzili'], measurer:['Замерщик','O‘lchovchi'], date:['Дата замера','O‘lchov sanasi'],
  plan:['План помещения','Xona rejasi'], room:['Помещение','Xona'], height:['Высота потолка, мм','Ship balandligi, mm'], thick:['Толщина стен, мм','Devor qalinligi, mm'], plinth:['Плинтус (по всей комнате, кроме дверей и проёмов от пола)','Plintus (butun xona bo‘ylab, eshik va poldan boshlanadigan o‘yiqlardan tashqari)'], plh:['Высота плинтуса, мм','Plintus balandligi, mm'], plt:['Толщина плинтуса, мм','Plintus qalinligi, mm'],
  nwalls:['Стен','Devorlar soni'], walls:['Стены','Devorlar'],
  wallsH:['По порядку: каждая следующая стена — справа от предыдущей, если стоять к ней лицом. Длина в 3 местах — в Базис идёт меньшая. Все размеры — в мм.','Tartib bilan: har bir keyingi devor oldingisidan o‘ngda (unga qarab turganda). 3 joydagi uzunlikdan Bazisga eng kichigi o‘tadi. Barcha o‘lchamlar mm da.'],
  wall:['Стена','Devor'], front:['Лицевая стена (вдоль неё мебель)','Asosiy devor (mebel shu devor bo‘ylab)'],
  len:['Длина, мм','Uzunlik, mm'], len3:['Длина в 3 местах: верх, середина, низ','Uzunlik 3 joyda: yuqori, o‘rta, past'],
  wh:['Высота стены, мм','Devor balandligi, mm'],
  lean:['Завал, мм','Og‘ish, mm'], leanP:['на всю высоту','butun bo‘yiga'], leanD:['Верх стены уходит','Devor tepasi'],
  leanIn:['в комнату','xona tomonga'], leanOut:['от комнаты','xonadan tashqariga'], ang:['Угол со следующей, °','Keyingisi bilan burchak, °'],
  elems:['Элементы на стене','Devordagi elementlar'], add:['+ Добавить элемент','+ Element qo‘shish'], noel:['На этой стене ничего не отмечено','Bu devorda hech narsa belgilanmagan'],
  w:['Ширина, мм','Eni, mm'], h:['Высота, мм','Balandligi, mm'], x:['От угла, мм','Burchakdan, mm'], xc:['От угла до центра, мм','Burchakdan markazgacha, mm'],
  y:['От пола, мм','Poldan, mm'], yc:['От пола до центра, мм','Poldan markazgacha, mm'], d:['Выступ из стены, мм','Devordan chiqishi, mm'],
  fromR:['Мерил от правого угла','O‘ng burchakdan o‘lchandi'], top:['Под потолок','Shipgacha'], full:['Во всю высоту','Butun balandlikda'],
  cnt:['Количество в блоке','Blokdagi soni'], tLen:['Длина трека, мм','Trek uzunligi, mm'], plMk:['Плинтус','Plintus'], plTh:['Толщина','Qalinligi'], plMake:['Изготовить','Tayyorlash'], plHave:['Уже есть','Allaqachon bor'], plLen:['Длина, мм','Uzunligi, mm'], plAll:['На всю стену','Butun devorga'], tOff:['От стены до трека, мм','Devordan trekkacha, mm'], plN:['нет','yo‘q'], plT:['Плинтус, толщина','Plintus qalinligi'],
  sill:['Выступ подоконника от стены, мм','Podokonnikning devordan chiqishi, mm'], enote:['Примечание','Izoh'],
  done:['Готово','Tayyor'], del:['Удалить','O‘chirish'], cancel:['Отмена','Bekor qilish'], pick:['Что на стене?','Devorda nima bor?'],
  send:['Отправить в бот','Botga yuborish'],
  fL:['От левого угла, мм','Chap burchakdan, mm'], fR:['От правого угла, мм','O‘ng burchakdan, mm'], fW:['Ширина, мм (пусто — между отступами)','Eni, mm (bo‘sh — chekinishlar orasida)'],
  fY:['От пола, мм (цоколь / ножки)','Poldan, mm (sokol / oyoqchalar)'], fH:['Высота, мм','Balandligi, mm'], fD:['Глубина, мм','Chuqurligi, mm'], fG:['Зазор до потолка, мм','Shiftgacha bo‘shliq, mm'],
  fTop:['До потолка','Shiftgacha'], fOff:['Отступ от стены, мм (остров, стол)','Devordan chekinish, mm (orol, stol)'],
  fTopH:['До потолка: укажите либо высоту (висит у потолка), либо «От пола» (стоит от пола до потолка) — одно стирает другое','Shiftgacha: yo balandlikni (shiftga osilgan), yo «Poldan»ni (poldan shiftgacha) kiriting — biri ikkinchisini o‘chiradi'],
  more:['+ Ещё такой же','+ Yana shunday'], fAll:['Во всю стену','Butun devor bo‘ylab'], fMiss:['не указана ширина или место','eni yoki joyi ko‘rsatilmagan'],
  big:['Замер слишком большой для кнопки — сохраните файл и перешлите его боту','O‘lchov tugma uchun juda katta — faylni saqlang va botga yuboring'],
  tgonly:['Кнопка работает, только если приложение открыто кнопкой «📐 Замер» в боте','Tugma faqat ilova botdagi «📐 Замер» tugmasi orqali ochilganda ishlaydi'],
  notes:['Примечания','Izohlar'], save:['Сохранить файл','Faylni saqlash'], copy:['Копировать','Nusxa olish'],
  closed:['Контур сходится','Kontur yopiladi'], gap:['Контур не сходится на','Kontur yopilmaydi:'], nolen:['не указана длина','uzunlik ko‘rsatilmagan'],
  miss:['нет размеров или положения — в Базис не попадёт','o‘lcham yoki joyi yo‘q — Bazisga tushmaydi'],
  saved:['Файл сохранён — перешлите его боту Studio BT в Telegram','Fayl saqlandi — uni Telegramdagi Studio BT botiga yuboring'],
  copied:['Скопировано — вставьте текст в чат с ботом Studio BT','Nusxa olindi — matnni Studio BT boti chatiga joylang'],
  nosave:['Не сохранилось — нажмите «Копировать» и вставьте боту','Saqlanmadi — «Nusxa olish»ni bosing va botga joylang'],
  needord:['Укажите номер заказа и изделие','Buyurtma raqami va buyumni kiriting'],
  store:['Замеры хранятся только в этом телефоне. После замера нажмите «Отправить в бот» — или сохраните файл и перешлите его боту.','O‘lchovlar faqat shu telefonda saqlanadi. O‘lchovdan so‘ng «Botga yuborish»ni bosing — yoki faylni saqlab, botga yuboring.'],
  sure:['Удалить замер?','O‘lchov o‘chirilsinmi?'], open:['Открыть','Ochish'], dup:['Копия','Nusxa'], close:['Закрыть','Yopish'],
  example:['пример','namuna'], mm:['мм','mm'], fl:['лицевая','asosiy']
};
const G = [
  ['Проёмы','Ochiq joylar','#16171a',[['window','Окно','Deraza','o'],['door','Дверь','Eshik','o'],['arch','Проём','O‘tish joyi','o'],['balcony','Балконный блок','Balkon bloki','o']]],
  ['Электрика','Elektr','#d29a1e',[['socket','Розетка','Rozetka','p'],['switch','Выключатель','O‘chirgich','p'],['lamp','Вывод света','Yoritish chiqishi','p'],['lan','ТВ / интернет','TV / internet','p'],['cable','Вывод кабеля','Kabel chiqishi','p'],['panel','Электрощит','Elektr shchiti','b'],['track','Трековый свет','Trek yoritgich','t']]],
  ['Вода','Suv','#2a7fb8',[['cold','Холодная вода','Sovuq suv','p'],['hot','Горячая вода','Issiq suv','p'],['drain','Канализация','Kanalizatsiya','p'],['riser','Стояк','Stoyak','b'],['wmeter','Счётчик воды','Suv hisoblagichi','b']]],
  ['Газ','Gaz','#c8402a',[['gaspipe','Газовая труба','Gaz quvuri','b'],['gasmeter','Газовый счётчик','Gaz hisoblagichi','b'],['gasvalve','Газовый кран','Gaz krani','p'],['boiler','Котёл / колонка','Qozon / kolonka','b']]],
  ['Отопление и вентиляция','Isitish va ventilyatsiya','#8a5a9e',[['radiator','Радиатор','Radiator','b'],['heatpipe','Труба отопления','Isitish quvuri','b'],['vent','Вентканал','Ventilyatsiya','b'],['ventbox','Короб вентиляции','Ventilyatsiya qutisi','b']]],
  ['Конструкции','Konstruksiyalar','#7a7266',[['beam','Ригель','Rigel','b'],['column','Колонна','Kolonna','b'],['box','Короб','Quti','b'],['ledge','Выступ','Chiqiq','b'],['niche','Ниша','Tokcha','b'],['apron','Фартук','Fartuk','b'],['other','Другое','Boshqa','b']]],
  ["Мебель: кухня","Mebel: oshxona","#b8793a",[["k_kitchen","Кухня","Oshxona",'f'],["k_base","Кухня: нижний ярус","Oshxona: pastki qator",'f'],["k_wall","Кухня: верхний ярус","Oshxona: yuqori qator",'f'],["k_mezz","Кухня: антресоли","Oshxona: antresol",'f'],["k_tall","Кухня: пенал","Oshxona: penal",'f'],["k_fridge","Холодильник","Muzlatgich",'f'],["k_stove","Плита","Plita",'f'],["k_sink","Мойка","Yuvish joyi",'f'],["k_island","Остров","Orol",'f']]],
  ["Мебель: шкафы","Mebel: shkaflar","#5f8a45",[["w_slide","Шкаф-купе","Kupe shkaf",'f'],["w_swing","Распашной шкаф","Ochiladigan shkaf",'f'],["w_dress","Гардеробная","Garderob",'f'],["w_hall","Прихожая","Dahliz mebeli",'f']]],
  ["Мебель: комнаты","Mebel: xonalar","#3f7aa0",[["r_tv","ТВ-зона","TV zonasi",'f'],["r_shelf","Стеллаж","Stellaj",'f'],["r_bed","Кровать","Karavot",'f'],["r_night","Тумба","Tumba",'f'],["r_desk","Стол","Stol",'f'],["r_kids","Детская","Bolalar mebeli",'f']]],
  ["Мебель: двери","Mebel: eshiklar","#8a6a4a",[["d_door","Дверь межкомнатная","Xona eshigi",'f']]],
  ["Плинтус","Plintus","#9a7b5a",[["plinth","Плинтус","Plintus",'l']]],
  ["Мебель: ванная","Mebel: hammom","#7f62a8",[["b_vanity","Тумба под раковину","Rakovina tumbasi",'f'],["b_tall","Пенал (ванная)","Penal (hammom)",'f'],["b_mirror","Зеркало","Oyna",'f'],["b_inst","Инсталляция","Installyatsiya",'f']]]
];
const L2 = {"tLen": ["Trekin uzunluğu, mm", "Track length, mm"], "plMk": ["Plintus", "Skirting"], "plTh": ["Qalınlıq", "Thickness"], "plMake": ["Hazırlamaq", "Make"], "plHave": ["Artıq var", "Already there"], "plLen": ["Uzunluq, mm", "Length, mm"], "plAll": ["Bütün divara", "Whole wall"], "tOff": ["Divardan trekə, mm", "Wall to track, mm"], "plN": ["yox", "none"], "plT": ["Plintus, qalınlıq", "Skirting, thickness"], "fOff": ["Divardan aralıq, mm (ada, masa)", "Gap from wall, mm (island, table)"], "fTopH": ["Tavana qədər: ya hündürlüyü (tavandan asılır), ya da «Döşəmədən» (döşəmədən tavana) yazın — biri digərini silir", "To ceiling: enter either the height (hangs at the ceiling) or «From floor» (floor to ceiling) — one clears the other"], "more": ["+ Daha biri", "+ One more like this"], "ttl": ["Ölçü", "Measure"], "ord": ["Sifariş", "Order"], "list": ["Ölçülər", "Measurements"], "nw": ["+ Yeni", "+ New"], "order": ["Sifariş №", "Order No."], "product": ["Məmulat", "Item"], "client": ["Sifarişçinin A.S.A.", "Client name"], "phone": ["Telefon", "Phone"], "address": ["Obyektin ünvanı", "Site address"], "measurer": ["Ölçən", "Measured by"], "date": ["Ölçü tarixi", "Date"], "plan": ["Otağın planı", "Room plan"], "room": ["Otaq", "Room"], "height": ["Tavanın hündürlüyü, mm", "Ceiling height, mm"], "thick": ["Divarların qalınlığı, mm", "Wall thickness, mm"], "plinth": ["Plintus (bütün otaq boyu, qapılar və döşəmədən başlayan açırımlar istisna)", "Skirting board (whole room, except doors and floor-level openings)"], "plh": ["Plintusun hündürlüyü, mm", "Skirting height, mm"], "plt": ["Plintusun qalınlığı, mm", "Skirting thickness, mm"], "nwalls": ["Divarlar", "Walls"], "walls": ["Divarlar", "Walls"], "wallsH": ["Ardıcıllıqla: hər növbəti divar əvvəlkindən sağdadır (ona üzü dayananda). 3 yerdəki uzunluqdan Bazisə ən kiçiyi gedir. Bütün ölçülər mm ilə.", "In order: each next wall is to the right of the previous one when you face it. Of the 3 lengths, the smallest goes to Bazis. All sizes in mm."], "wall": ["Divar", "Wall"], "front": ["Əsas divar (mebel bu divar boyunca)", "Front wall (furniture along it)"], "len": ["Uzunluq, mm", "Length, mm"], "len3": ["3 yerdə uzunluq: yuxarı, orta, aşağı", "Length at 3 points: top, middle, bottom"], "wh": ["Divarın hündürlüyü, mm", "Wall height, mm"], "lean": ["Əyilmə, mm", "Lean, mm"], "leanP": ["bütün hündürlüyə", "over full height"], "leanD": ["Divarın yuxarısı", "Top of wall leans"], "leanIn": ["otağa doğru", "into the room"], "leanOut": ["otaqdan kənara", "away from room"], "ang": ["Növbəti ilə bucaq, °", "Angle to next, °"], "elems": ["Divardakı elementlər", "Items on the wall"], "add": ["+ Element əlavə et", "+ Add item"], "noel": ["Bu divarda heç nə qeyd olunmayıb", "Nothing marked on this wall"], "w": ["En, mm", "Width, mm"], "h": ["Hündürlük, mm", "Height, mm"], "x": ["Küncdən, mm", "From corner, mm"], "xc": ["Küncdən mərkəzə, mm", "Corner to centre, mm"], "y": ["Döşəmədən, mm", "From floor, mm"], "yc": ["Döşəmədən mərkəzə, mm", "Floor to centre, mm"], "d": ["Divardan çıxıntı, mm", "Projection from wall, mm"], "fromR": ["Sağ küncdən ölçülüb", "Measured from right corner"], "top": ["Tavana qədər", "Up to ceiling"], "full": ["Bütün hündürlükdə", "Full height"], "cnt": ["Blokda sayı", "Count in block"], "sill": ["Pəncərə altlığının divardan çıxıntısı, mm", "Sill projection from wall, mm"], "enote": ["Qeyd", "Note"], "done": ["Hazır", "Done"], "del": ["Sil", "Delete"], "cancel": ["Ləğv et", "Cancel"], "pick": ["Divarda nə var?", "What is on the wall?"], "send": ["Bota göndər", "Send to bot"], "big": ["Ölçü düymə üçün çox böyükdür — faylı saxlayın və bota göndərin", "Too large for the button — save the file and send it to the bot"], "tgonly": ["Düymə yalnız tətbiq botdakı «📐 Замер» düyməsi ilə açılanda işləyir", "The button works only when the app is opened with «📐 Замер» in the bot"], "notes": ["Qeydlər", "Notes"], "save": ["Faylı saxla", "Save file"], "copy": ["Kopyala", "Copy"], "closed": ["Kontur bağlanır", "Outline closes"], "gap": ["Kontur bağlanmır:", "Outline is off by"], "nolen": ["uzunluq göstərilməyib", "length missing"], "miss": ["ölçü və ya yer yoxdur — Bazisə düşməyəcək", "no size or position — will not go to Bazis"], "saved": ["Fayl saxlanıldı — onu Telegramda Studio BT botuna göndərin", "File saved — send it to the Studio BT bot in Telegram"], "copied": ["Kopyalandı — mətni Studio BT botunun çatına yapışdırın", "Copied — paste the text into the Studio BT bot chat"], "nosave": ["Saxlanılmadı — «Kopyala» düyməsini basıb bota yapışdırın", "Not saved — tap «Copy» and paste it to the bot"], "needord": ["Sifariş nömrəsini və məmulatı daxil edin", "Enter the order number and item"], "store": ["Ölçülər yalnız bu telefonda saxlanılır. Ölçüdən sonra «Bota göndər» düyməsini basın — və ya faylı saxlayıb bota göndərin.", "Measurements are stored only on this phone. When done, tap «Send to bot» — or save the file and send it to the bot."], "sure": ["Ölçü silinsin?", "Delete this measurement?"], "open": ["Aç", "Open"], "dup": ["Surət", "Copy"], "close": ["Bağla", "Close"], "example": ["nümunə", "example"], "mm": ["mm", "mm"], "fl": ["əsas", "front"], "fL": ["Sol küncdən, mm", "From left corner, mm"], "fR": ["Sağ küncdən, mm", "From right corner, mm"], "fW": ["En, mm (boş — künclər arası)", "Width, mm (empty — between offsets)"], "fY": ["Döşəmədən, mm (sokl / ayaqlar)", "From floor, mm (plinth / legs)"], "fH": ["Hündürlük, mm", "Height, mm"], "fD": ["Dərinlik, mm", "Depth, mm"], "fG": ["Tavana qədər boşluq, mm", "Gap to ceiling, mm"], "fTop": ["Tavana qədər", "Up to ceiling"], "fAll": ["Bütün divar boyu", "Full wall length"], "fMiss": ["en və ya yer göstərilməyib", "no width or position"]};
const G2 = [["Açıqlıqlar", "Openings"], ["Elektrik", "Electrical"], ["Su", "Water"], ["Qaz", "Gas"], ["İstilik və ventilyasiya", "Heating & ventilation"], ["Konstruksiyalar", "Structure"], ["Mebel: mətbəx", "Furniture: kitchen"], ["Mebel: şkaflar", "Furniture: wardrobes"], ["Mebel: otaqlar", "Furniture: rooms"], ["Mebel: vanna otağı", "Furniture: bathroom"]];
const T2 = {"k_kitchen": ["Mətbəx", "Kitchen"], "window": ["Pəncərə", "Window"], "door": ["Qapı", "Door"], "arch": ["Keçid", "Opening"], "balcony": ["Balkon bloku", "Balcony block"], "socket": ["Rozetka", "Socket"], "switch": ["Açar", "Switch"], "lamp": ["İşıq çıxışı", "Light outlet"], "lan": ["TV / internet", "TV / internet"], "cable": ["Kabel çıxışı", "Cable outlet"], "panel": ["Elektrik şiti", "Electrical panel"], "track": ["Trek işığı", "Track light"], "cold": ["Soyuq su", "Cold water"], "hot": ["İsti su", "Hot water"], "drain": ["Kanalizasiya", "Drain"], "riser": ["Stoyak", "Riser pipe"], "wmeter": ["Su sayğacı", "Water meter"], "gaspipe": ["Qaz borusu", "Gas pipe"], "gasmeter": ["Qaz sayğacı", "Gas meter"], "gasvalve": ["Qaz kranı", "Gas valve"], "boiler": ["Qazan / kolonka", "Boiler / water heater"], "radiator": ["Radiator", "Radiator"], "heatpipe": ["İstilik borusu", "Heating pipe"], "vent": ["Ventilyasiya kanalı", "Vent duct"], "ventbox": ["Ventilyasiya qutusu", "Vent box"], "beam": ["Tir", "Beam"], "column": ["Sütun", "Column"], "box": ["Qutu", "Box-in"], "ledge": ["Çıxıntı", "Ledge"], "niche": ["Taxça", "Niche"], "apron": ["Fartuk", "Backsplash"], "other": ["Digər", "Other"], "k_base": ["Mətbəx: alt sıra", "Kitchen: base units"], "k_wall": ["Mətbəx: üst sıra", "Kitchen: wall units"], "k_mezz": ["Mətbəx: antresol", "Kitchen: top units"], "k_tall": ["Mətbəx: penal", "Kitchen: tall unit"], "k_fridge": ["Soyuducu", "Fridge"], "k_stove": ["Plita", "Cooker"], "k_sink": ["Yuyucu", "Sink"], "k_island": ["Ada", "Island"], "w_slide": ["Kupe şkaf", "Sliding wardrobe"], "w_swing": ["Qapılı şkaf", "Hinged wardrobe"], "w_dress": ["Qarderob", "Walk-in closet"], "w_hall": ["Dəhliz mebeli", "Hallway unit"], "r_tv": ["TV zonası", "TV unit"], "r_shelf": ["Rəf", "Shelving"], "r_bed": ["Çarpayı", "Bed"], "r_night": ["Tumba", "Bedside table"], "r_desk": ["Masa", "Desk"], "r_kids": ["Uşaq mebeli", "Kids furniture"], "b_vanity": ["Lavabo tumbası", "Vanity unit"], "b_tall": ["Penal (vanna)", "Tall unit (bath)"], "b_mirror": ["Güzgü", "Mirror"], "b_inst": ["İnstalyasiya", "WC frame"], "d_door": ["Otaq qapısı", "Interior door"], "plinth": ["Plintus", "Skirting board"]};
const LANGS = ['ru', 'uz', 'az', 'en'];
const LI = () => Math.max(0, LANGS.indexOf(S.lang));
const TY = {}; G.forEach(g => g[3].forEach(t => TY[t[0]] = { ru: t[1], uz: t[2], k: t[3], c: g[2] }));
const DEF = { window:[1200,1400,0,850], door:[800,2050,0,0], arch:[900,2100,0,0], balcony:[1600,2200,0,0], socket:[80,80,0,300], switch:[80,80,0,900], lamp:[80,80,0,2600], lan:[80,80,0,300], cable:[60,60,0,300], cold:[40,40,0,500], hot:[40,40,0,500], drain:[50,50,0,400], gasvalve:[60,60,0,1000] };
// 18.12.2026: в «Мебель: кухня» — только «Кухня» и «Остров»; старые типы остаются для уже сделанных замеров, в выборе их нет
const HIDE_T = { k_base: 1, k_wall: 1, k_mezz: 1, k_tall: 1, k_fridge: 1, k_stove: 1, k_sink: 1 };
const FDEF = { k_kitchen:['','','',0], k_base:[1800,860,600,0], k_wall:[1800,720,320,1400], k_mezz:[1800,360,320,'',1], k_tall:[600,2100,600,0], k_fridge:[600,1850,650,0], k_stove:[600,860,600,0], k_sink:[800,860,600,0], k_island:[1800,900,900,0],
  w_slide:[1800,'',600,0,1], w_swing:[1600,'',580,0,1], w_dress:[2000,'',500,0,1], w_hall:[1200,2200,400,0],
  r_tv:[1800,500,400,0], r_shelf:[800,2000,350,0], r_bed:[1600,450,2000,0], r_night:[450,500,400,0], r_desk:[1200,750,600,0], r_kids:[2000,2000,500,0],
  b_vanity:[800,850,450,0], b_tall:[400,1800,300,0], b_mirror:[800,800,30,1100], b_inst:[500,1120,200,0] };
const WALL_TH = 120;   // толщина стен — всегда 120 мм (не регулируется)
const KEY = 'studiobt.zamer.v2';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const num = v => { const n = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : null; };
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => { const d = new Date(), z = n => (n < 10 ? '0' : '') + n; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
const fdate = d => d ? String(d).slice(0, 10).split('-').reverse().join('.') : '';

// ---------- справочник: тип объекта → помещения → мебель → что замерить (из программы через tz.json; это — запасной)
const SITES0 = {"obj":[["Квартира",["Кухня","Кухня-гостиная","Гостиная","Спальня","Детская","Прихожая","Коридор","Гардеробная","Ванная","Санузел","Кабинет","Балкон / лоджия","Кладовая"]],["Частный дом / коттедж",["Кухня","Кухня-гостиная","Гостиная","Столовая","Спальня","Гостевая спальня","Детская","Прихожая","Холл","Коридор","Лестница / подлестничное","Гардеробная","Ванная","Санузел","Постирочная","Котельная","Кабинет","Мансарда","Терраса","Кладовая"]],["Офис",["Ресепшн","Кабинет руководителя","Рабочий зал (open space)","Переговорная","Кухня для персонала","Архив","Гардероб / раздевалка","Санузел"]],["Магазин / шоурум",["Торговый зал","Прикассовая зона","Витрина","Примерочная","Склад","Подсобка"]],["Кафе / ресторан",["Зал","Барная зона","Раздача","Кухня (профессиональная)","VIP-зал","Гардероб","Санузел","Подсобка"]],["Салон красоты / клиника",["Ресепшн","Зона ожидания","Кабинет","Процедурная","Маникюрная зона","Комната персонала","Санузел"]],["Гостиница",["Номер","Холл / ресепшн","Коридор","Ресторан","Служебное помещение"]],["Другое",[]]],"furn":[["Кухня",["Кухня прямая","Кухня угловая левая","Кухня угловая правая","Кухня П-образная","Кухонный остров","Пенал","Барная стойка","Стеновая панель","Стол обеденный"]],["Кухня для персонала",["Кухня прямая","Кухня угловая левая","Кухня угловая правая","Пенал","Стол обеденный"]],["Гостиная",["ТВ-зона","ТВ-тумба","Стеллаж","Шкаф распашной","Комод","Полка навесная","Стеновая панель","Стол обеденный"]],["Столовая",["Стол обеденный","Буфет","Стеллаж","Стеновая панель"]],["Спальня",["Шкаф-купе","Шкаф распашной","Кровать двуспальная","Тумба прикроватная","Комод","Туалетный столик","Стеновая панель"]],["Гостевая спальня",["Шкаф распашной","Шкаф-купе","Кровать двуспальная","Тумба прикроватная","Комод"]],["Детская",["Детская мебель","Шкаф распашной","Шкаф-купе","Кровать односпальная","Стол письменный","Стеллаж","Полка навесная"]],["Прихожая",["Прихожая","Шкаф-купе","Шкаф распашной","Обувница","Зеркало","Банкетка"]],["Холл",["Прихожая","Шкаф-купе","Шкаф распашной","Обувница","Зеркало","Банкетка"]],["Коридор",["Шкаф-купе","Шкаф распашной","Антресоль","Стеллаж","Зеркало"]],["Гардеробная",["Гардеробная","Шкаф распашной","Шкаф-купе","Островной комод"]],["Ванная",["Тумба под раковину","Пенал для ванной","Зеркало","Шкаф навесной","Шкаф над инсталляцией"]],["Санузел",["Тумба под раковину","Пенал для ванной","Зеркало","Шкаф над инсталляцией"]],["Постирочная",["Шкаф под стиральную и сушильную машины","Пенал","Стеллаж","Тумба под раковину"]],["Кабинет",["Стол рабочий","Шкаф для документов","Стеллаж","Тумба","Шкаф распашной"]],["Балкон",["Шкаф распашной","Стеллаж","Тумба"]],["Кладовая",["Стеллаж","Шкаф распашной"]],["Лестница",["Шкаф под лестницей","Стеллаж"]],["Мансарда",["Шкаф распашной","Стеллаж","Кровать двуспальная","Стол рабочий"]],["Котельная",["Шкаф распашной","Стеллаж"]],["Терраса",["Шкаф распашной","Стеллаж","Барная стойка"]],["Ресепшн",["Ресепшн","Стеновая панель","Шкаф для документов","Стеллаж"]],["Холл / ресепшн",["Ресепшн","Стеновая панель","Шкаф для документов","Стеллаж"]],["Кабинет руководителя",["Стол руководителя","Стол переговорный","Шкаф для документов","Шкаф для одежды","Стеллаж","Тумба"]],["Рабочий зал",["Рабочее место","Тумба","Шкаф для документов","Стеллаж","Перегородка"]],["Переговорная",["Стол переговорный","ТВ-зона","Шкаф для документов","Стеновая панель"]],["Архив",["Стеллаж","Шкаф для документов"]],["Гардероб",["Гардеробная стойка","Шкафчики для персонала","Шкаф распашной"]],["Комната персонала",["Шкафчики для персонала","Кухня прямая","Стол обеденный"]],["Торговый зал",["Витрина","Стеллаж торговый","Прилавок","Островная витрина","Стеновая панель"]],["Прикассовая зона",["Кассовая стойка","Прилавок","Стеллаж торговый"]],["Витрина",["Витрина","Подиум"]],["Примерочная",["Примерочная кабина","Зеркало","Банкетка"]],["Склад",["Стеллаж"]],["Подсобка",["Стеллаж","Шкаф распашной"]],["Зал",["Барная стойка","Стеновая панель","Перегородка","Стеллаж","Хостес-стойка"]],["Барная зона",["Барная стойка","Шкаф для посуды","Стеллаж"]],["Раздача",["Стойка раздачи","Стеллаж"]],["VIP-зал",["Стеновая панель","Стеллаж","ТВ-зона"]],["Зона ожидания",["Стеллаж","Стеновая панель","Банкетка"]],["Процедурная",["Шкаф медицинский","Тумба","Стеллаж"]],["Маникюрная зона",["Маникюрный стол","Стеллаж","Тумба"]],["Номер",["Шкаф распашной","Кровать двуспальная","Тумба прикроватная","ТВ-тумба","Мини-бар","Багажница","Стол письменный"]],["Служебное",["Стеллаж","Шкаф распашной"]],["*",["Шкаф распашной","Шкаф-купе","Стеллаж","Тумба","Стол","Стеновая панель"]]],"checks":[[["кухн","остров","барная"],["Каждую стену — в 3 местах (верх, середина, низ) и высоту потолка","Окно: высота подоконника от пола, вылет, откосы; батарея под окном","Вода и канализация: от угла и от пола, диаметр трубы","Газ: труба, счётчик, кран — можно ли переносить","Вентиляция: где канал, размер, куда выводить вытяжку","Розетки и выводы под технику: где есть, где нужны","Модели встраиваемой техники, если уже куплена (холодильник, духовка, ПММ, варочная, вытяжка, мойка)","Фартук: плитка уже есть или будет панель","Пол: перепад по длине кухни; потолок: натяжной / короб","Стена под навесные шкафы: бетон, кирпич, газоблок или гипсокартон"]],[["шкаф","гардероб","прихож","пенал","антресол","обувниц","стеллаж"],["Ниша: ширина в 3 местах (верх, середина, низ)","Высота в 3 местах (слева, центр, справа), глубина","Перекос пола и потолка; натяжной потолок / карниз","Плинтус: высота и толщина; можно ли снять","Розетки, выключатели, батареи, двери рядом — не мешают ли","Как занести детали: ширина дверей, лестница, лифт"]],[["ванн","раковин","инсталляц","санузел"],["Выводы воды и канализации: от угла и от пола","Раковина: тип (накладная / встраиваемая), смеситель — из стены или на раковине","Инсталляция: размер короба, где кнопка","Зеркало и свет: выводы под подсветку, розетка"]],[["тв","медиа"],["Диагональ телевизора, где выводы ТВ / интернет / розетки","Высота центра экрана от пола"]],[["кроват"],["Размер матраса, подъёмный механизм нужен?","Розетки и выключатели у изголовья"]],[["стол","рабочее место"],["Сколько человек / рабочих мест, техника на столе","Розетки и кабели: где выводы"]],[["ресепшн","витрин","прилав","кассов","стойк","торгов","хостес"],["Электрика: подсветка, касса, терминал, слаботочка — где выводы","Проходы и пожарные выходы — не перекрыть","Когда можно делать монтаж (часы работы, ТЦ, пропуска)","Вывеска / логотип на мебели — размеры и материал"]],[["стеновая панель"],["Стена ровная? отклонение по уровню","Розетки и выключатели в зоне панели"]]],"site":["Фото каждой стены и коммуникаций — пришлите боту после замера","Состояние ремонта: черновая / чистовая отделка / жилое помещение","Из чего стены: бетон, кирпич, газоблок, гипсокартон","Занос: этаж, лифт (размер кабины), ширина дверей и лестницы"],"repair":["Черновая отделка","Чистовая отделка","Жилое, с мебелью","Идёт ремонт","Строится"]};
const SITES = () => (TL && TL.sites) || SITES0;
const objTypes = () => SITES().obj.map(x => x[0]);
const roomsFor = obj => { const s = SITES(), o = s.obj.find(x => x[0] === obj); const all = [...new Set(s.obj.flatMap(x => x[1]))]; return o && o[1].length ? o[1] : all; };
const furnFor = room => { const r = String(room || '').toLowerCase(); let best = null; SITES().furn.forEach(([k, v]) => { if (k !== '*' && r.startsWith(k.toLowerCase()) && (!best || k.length > best[0].length)) best = [k, v]; }); return (best || SITES().furn.find(x => x[0] === '*') || ['', []])[1]; };
const checksFor = items => { const out = []; const names = items.map(i => String(i.name || '').toLowerCase()); SITES().checks.forEach(([w, c]) => { if (names.some(n => w.some(x => n.includes(x)))) c.forEach(x => { if (!out.includes(x)) out.push(x); }); }); return out; };
const SITE_F = [['obj', 'sObj'], ['floor', 'sFloor'], ['entr', 'sEntr'], ['code', 'sCode'], ['lift', 'sLift'], ['repair', 'sRepair'], ['walls', 'sWalls'], ['park', 'sPark'], ['land', 'sLand'], ['note', 'sNote']];
const siteLine = s => { s = s || {}; const a = [s.floor ? s.floor + ' ' + tx('flr') : '', s.entr ? tx('ent') + ' ' + s.entr : '', s.code ? tx('cod') + ' ' + s.code : ''].filter(Boolean).join(', ');
  return [s.obj, a, s.lift ? tx('sLift').toLowerCase() + ': ' + s.lift : '', s.repair, s.walls ? tx('sWalls').toLowerCase() + ': ' + s.walls : '', s.park ? tx('sPark').toLowerCase() + ': ' + s.park : '', s.land, s.note].filter(Boolean).join(' · '); };

// ---------- строки интерфейса (ru, uz, az, en)
const LX = {
  jobs: ['Мои замеры', 'Mening o‘lchovlarim', 'Ölçülərim', 'My jobs'], job: ['Задание на замер', 'O‘lchov topshirig‘i', 'Ölçü tapşırığı', 'Measuring job'],
  nojob: ['Заданий на замер нет', 'O‘lchov topshiriqlari yo‘q', 'Ölçü tapşırığı yoxdur', 'No measuring jobs'],
  nojobH: ['Когда менеджер или салон назначит вам замер, задание придёт в Telegram и появится здесь — с адресом, телефоном клиента и списком помещений.',
    'Menejer yoki salon sizga o‘lchov tayinlaganda, topshiriq Telegramga keladi va shu yerda paydo bo‘ladi — manzil, mijoz telefoni va xonalar ro‘yxati bilan.',
    'Menecer və ya salon sizə ölçü təyin edəndə tapşırıq Telegrama gələcək və burada görünəcək — ünvan, müştərinin telefonu və otaqların siyahısı ilə.',
    'When a manager or the office assigns you a job, it arrives in Telegram and appears here — with the address, client phone and list of rooms.'],
  noacc: ['Нет доступа', 'Ruxsat yo‘q', 'Giriş yoxdur', 'No access'],
  noaccH: ['Откройте приложение кнопкой в боте Studio BT. Что вам доступно — замер или ТЗ — решает ваша роль в программе (Сотрудники → роль и Telegram ID).',
    'Ilovani Studio BT botidagi tugma orqali oching. Nima ochiq — o‘lchov yoki TT — dasturdagi rolingizga bog‘liq.',
    'Tətbiqi Studio BT botundakı düymə ilə açın. Nəyin açıq olduğunu proqramdakı rolunuz həll edir.',
    'Open the app with the button in the Studio BT bot. What you can use — measuring or brief — depends on your role in the office program.'],
  call: ['📞 Позвонить', '📞 Qo‘ng‘iroq', '📞 Zəng', '📞 Call'], map: ['🗺 Карта', '🗺 Xarita', '🗺 Xəritə', '🗺 Map'],
  cli: ['Клиент', 'Mijoz', 'Müştəri', 'Client'], adr: ['Адрес', 'Manzil', 'Ünvan', 'Address'],
  mgr: ['Менеджер', 'Menejer', 'Menecer', 'Manager'], wish: ['Пожелания', 'Istaklar', 'İstəklər', 'Wishes'],
  obj: ['Объект', 'Obyekt', 'Obyekt', 'Site'], sObj: ['Тип объекта', 'Obyekt turi', 'Obyektin növü', 'Site type'], sFloor: ['Этаж', 'Qavat', 'Mərtəbə', 'Floor'],
  sEntr: ['Подъезд', 'Podyezd', 'Giriş', 'Entrance'], sCode: ['Домофон / код', 'Domofon / kod', 'Domofon / kod', 'Intercom / code'], sLift: ['Лифт', 'Lift', 'Lift', 'Lift'],
  sRepair: ['Ремонт', 'Ta’mir', 'Təmir', 'Finish'], sWalls: ['Стены', 'Devorlar', 'Divarlar', 'Walls'], sPark: ['Парковка', 'Avtoturargoh', 'Parkinq', 'Parking'],
  sLand: ['Ориентир', 'Mo‘ljal', 'Oriyentir', 'Landmark'], sNote: ['Ещё по объекту', 'Obyekt haqida', 'Obyekt haqqında', 'More about the site'],
  flr: ['этаж', 'qavat', 'mərtəbə', 'floor'], ent: ['подъезд', 'podyezd', 'giriş', 'entrance'], cod: ['код', 'kod', 'kod', 'code'],
  wallsPh: ['бетон, кирпич, газоблок, гипсокартон', 'beton, g‘isht, gazoblok, gipsokarton', 'beton, kərpic, qazoblok, gipskarton', 'concrete, brick, block, drywall'],
  chkSite: ['На объекте проверить', 'Obyektda tekshiring', 'Obyektdə yoxlayın', 'Check on site'],
  rooms: ['Помещения', 'Xonalar', 'Otaqlar', 'Rooms'], addRoom: ['+ Помещение', '+ Xona', '+ Otaq', '+ Room'],
  pickRoom: ['Какое помещение добавить?', 'Qaysi xonani qo‘shamiz?', 'Hansı otağı əlavə edək?', 'Which room to add?'],
  roomName: ['Название помещения', 'Xona nomi', 'Otağın adı', 'Room name'], roomType: ['Тип помещения', 'Xona turi', 'Otağın növü', 'Room type'],
  roomOther: ['Другое — впишите название', 'Boshqa — nomini yozing', 'Digər — adını yazın', 'Other — type a name'],
  added: ['добавлено на замере', 'o‘lchovda qo‘shilgan', 'ölçüdə əlavə edilib', 'added on site'],
  furn: ['Мебель в помещении', 'Xonadagi mebel', 'Otaqdakı mebel', 'Furniture in the room'], addItem: ['+ Изделие', '+ Buyum', '+ Məmulat', '+ Item'],
  itemPh: ['выберите или впишите изделие', 'buyumni tanlang yoki yozing', 'məmulatı seçin və ya yazın', 'pick or type an item'],
  noItems: ['Изделий нет — добавьте, что заказывает клиент', 'Buyum yo‘q — mijoz buyurtma qilayotganini qo‘shing', 'Məmulat yoxdur — müştərinin sifarişini əlavə edin', 'No items — add what the client orders'],
  toMeasure: ['Что замерить', 'Nimani o‘lchash', 'Nəyi ölçmək', 'What to measure'], delRoom: ['Убрать помещение', 'Xonani olib tashlash', 'Otağı sil', 'Remove room'],
  sendZ: ['Отправить замер в бот', 'O‘lchovni botga yuborish', 'Ölçünü bota göndər', 'Send to bot'],
  noPl: ['Плинтус не выбран (толщина и высота): ', 'Plintus tanlanmagan (qalinlik va balandlik): ', 'Plintus seçilməyib (qalınlıq və hündürlük): ', 'Skirting not set (thickness and height): '],
  noWalls: ['Не замерены стены: ', 'Devorlar o‘lchanmagan: ', 'Divarlar ölçülməyib: ', 'Walls not measured: '],
  again: [' — нажмите «Отправить» ещё раз, чтобы отправить как есть', ' — shundayligicha yuborish uchun yana bosing', ' — olduğu kimi göndərmək üçün yenə basın', ' — tap Send again to send as is'],
  part: ['Замер большой — уходит по помещениям. Сейчас: «{r}» ({a} из {n}). Потом откройте «📐 Замер» снова и нажмите «Отправить» — уйдёт следующее.',
    'O‘lchov katta — xonalar bo‘yicha yuboriladi. Hozir: «{r}» ({a}/{n}). Keyin ilovani qayta ochib, «Yuborish»ni bosing.',
    'Ölçü böyükdür — otaqlar üzrə göndərilir. İndi: «{r}» ({a}/{n}). Sonra tətbiqi yenidən açıb «Göndər» basın.',
    'Large — sent room by room. Now: «{r}» ({a} of {n}). Then reopen the app and tap Send for the next.'],
  partLast: ['Отправлено последнее помещение ({n} из {n}) — замер у конструктора.', 'Oxirgi xona yuborildi ({n}/{n}).', 'Son otaq göndərildi ({n}/{n}).', 'Last room sent ({n} of {n}).'],
  gone: ['снят или уже выполнен', 'olib tashlangan yoki bajarilgan', 'götürülüb və ya icra olunub', 'withdrawn or done'],
  sentL: ['отправлен', 'yuborilgan', 'göndərilib', 'sent'], newL: ['новый', 'yangi', 'yeni', 'new'], workL: ['в работе', 'jarayonda', 'işdə', 'in progress'],
  from: ['Данные из программы от', 'Dasturdan ma’lumot', 'Proqramdan məlumat', 'Office data as of'],
  mdate: ['Дата замера', 'O‘lchov sanasi', 'Ölçü tarixi', 'Measuring date'], mtime: ['Время', 'Vaqt', 'Vaxt', 'Time'],
  newOrd: ['Новый заказ', 'Yangi buyurtma', 'Yeni sifariş', 'New order'], existOrd: ['Заказ уже есть в базе', 'Buyurtma bazada bor', 'Sifariş bazada var', 'Existing order'],
  lastIn: ['последний в базе', 'bazadagi oxirgisi', 'bazada sonuncu', 'last in the base'],
  numH: ['Номер взят по базе на компьютере. Если его успеют занять, программа даст следующий свободный, и бот сообщит.',
    'Raqam kompyuterdagi bazadan olingan. Agar band bo‘lsa, dastur keyingisini beradi va bot xabar qiladi.',
    'Nömrə kompüterdəki bazadan götürülüb. Tutulsa, proqram növbətini verəcək və bot xəbər verəcək.',
    'Number comes from the office base. If it gets taken meanwhile, the program gives the next one and the bot tells you.'],
  pickOrd: ['Выберите заказ из списка', 'Ro‘yxatdan buyurtmani tanlang', 'Siyahıdan sifarişi seçin', 'Pick the order from the list'],
  msr: ['Замер', 'O‘lchov', 'Ölçü', 'Measuring'], msrWho: ['Замерщик', 'O‘lchovchi', 'Ölçən', 'Measurer'],
  msrNone: ['— назначат в салоне —', '— salonda tayinlanadi —', '— salonda təyin olunacaq —', '— the office will assign —'],
  msrH: ['Выберите замерщика — задание сразу уйдёт ему в Telegram. Не знаете кого — оставьте, назначат в салоне.',
    'O‘lchovchini tanlang — topshiriq unga darhol Telegramga ketadi. Bilmasangiz — salonda tayinlashadi.',
    'Ölçəni seçin — tapşırıq dərhal ona Telegramda gedəcək. Bilmirsinizsə — salonda təyin edəcəklər.',
    'Pick a measurer — the job goes to them in Telegram at once. Not sure — leave it, the office will assign.'],
  tzNoRoom: ['Добавьте помещение и в нём изделие', 'Xona va unda buyum qo‘shing', 'Otaq və orada məmulat əlavə edin', 'Add a room and an item in it'],
  tzNoNum: ['Укажите номер заказа', 'Buyurtma raqamini kiriting', 'Sifariş nömrəsini daxil edin', 'Enter the order number'],
  tzNoCli: ['Укажите клиента и телефон', 'Mijoz va telefonni kiriting', 'Müştəri və telefonu daxil edin', 'Enter the client and phone'],
  // 10.12: замер без задания — замерщик начинает сам; номер даёт программа, менеджер увязывает с заказом
  newM: ['+ Новый замер', '+ Yangi o‘lchov', '+ Yeni ölçü', '+ New measuring'], newMT: ['Новый замер', 'Yangi o‘lchov', 'Yeni ölçü', 'New measuring'],
  newMH: ['Замер без задания: впишите клиента и адрес. Номер замера присвоит программа, а менеджер в офисе увяжет его с заказом.',
    'Topshiriqsiz o‘lchov: mijoz va manzilni yozing. Raqamni dastur beradi, ofisdagi menejer uni buyurtma bilan bog‘laydi.',
    'Tapşırıqsız ölçü: müştərini və ünvanı yazın. Nömrəni proqram verəcək, ofisdəki menecer onu sifarişlə əlaqələndirəcək.',
    'Measuring without a job: enter the client and address. The office program gives it a number and a manager links it to an order.'],
  needCli: ['Впишите клиента или телефон', 'Mijoz yoki telefonni yozing', 'Müştərini və ya telefonu yazın', 'Enter the client or phone'],
  selfL: ['без заказа', 'buyurtmasiz', 'sifarişsiz', 'no order yet'], numLater: ['номер — после отправки', 'raqam — yuborilgandan keyin', 'nömrə — göndəriləndən sonra', 'number after sending'],
  linkedL: ['увязан с заказом', 'buyurtmaga bog‘langan', 'sifarişlə əlaqələndirilib', 'linked to order'], refusedL: ['клиент отказался', 'mijoz voz kechdi', 'müştəri imtina etdi', 'client declined'],
  create: ['Начать замер', 'O‘lchovni boshlash', 'Ölçüyə başla', 'Start']
};
const tx = k => (LX[k] || [k])[LI()] || (LX[k] || [k])[0];

// ---------- состояние: задания на замер (замерщик) — в этом телефоне
let S = null;
function load() {
  let v = null; try { v = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
  if (!v) { let old = null; try { old = JSON.parse(localStorage.getItem('studiobt.zamer.v1') || 'null'); } catch (e) { } v = { lang: old && old.lang || 'ru', measurer: old && old.measurer || '' }; }
  v.jobs = v.jobs || []; v.me = v.me || null; v.ctx = v.ctx || {}; v.room = v.room || 0; v.wall = v.wall || 0;
  return v;
}
function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
S = load();
const blankPlan = () => ({ height: 2700, thick: WALL_TH, pl: null, plh: '', plt: '', front: 0, note: '', walls: [0, 1, 2, 3].map(() => ({ len: '', len3: ['', '', ''], h: 2700, angle: 90, items: [] })) });
const J = () => { let j = S.jobs.find(x => x.id === S.cur); if (!j && S.jobs.length) { j = S.jobs[0]; S.cur = j.id; } return j || null; };
const R = () => { const j = J(); if (!j || !j.rooms.length) return null; if (S.room >= j.rooms.length) S.room = 0; return j.rooms[S.room]; };
const M = () => { const r = R(); if (!r) return blankPlan(); if (!r.plan) r.plan = blankPlan(); return r.plan; };
const t = k => { const i = LI(); if (i < 2) return (L[k] || [k, k])[i]; return (L2[k] || [])[i - 2] || (L[k] || [k])[0]; };
const tName = (key, ru, uz) => { const i = LI(); return i === 0 ? ru : i === 1 ? uz : ((T2[key] || [])[i - 2] || ru); };
const gName = (gi) => { const i = LI(), g = G[gi]; return i < 2 ? g[i] : ((G2[gi] || [])[i - 2] || g[0]); };
const tn = ty => TY[ty] ? tName(ty, TY[ty].ru, TY[ty].uz) : ty;

// ---------- данные от бота: роль, задания, номер заказа (после «#tg=» в адресе)
async function readHash() {
  const m = /[#&]tg=([JZ])([\w-]+)/.exec(location.hash || ''); if (!m) return null;
  try {
    const b = atob(m[2].replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((m[2].length + 3) % 4));
    let u8 = Uint8Array.from(b, c => c.charCodeAt(0));
    if (m[1] === 'Z') u8 = new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    return JSON.parse(new TextDecoder().decode(u8));
  } catch (e) { return null; }
}
function jobFromBot(b) {
  return { id: uid(), order: b.o, client: b.c || '', phone: b.p || '', address: b.a || '', date: b.d || '', time: b.t || '', site: Object.assign({}, b.s || {}),
    mgr: b.m || '', mphone: b.mp || '', wish: b.n || '', got: Date.now(), sent: false, gone: false, chk: {},
    rooms: (b.r || []).map(([name, items]) => ({ id: uid(), name, type: name, items: (items || []).map(i => ({ name: i[0], qty: i[1] || 1, wish: i[2] || '' })), chk: {}, plan: null, sent: false })) };
}
function mergeBot(d) {
  S.me = { r: d.r || '', n: d.n || '', uid: d.uid || 0, at: d.at || 0 };
  S.ctx = { nx: d.nx || '', last: d.last || '', ms: d.ms || [], ord: d.ord || [] };
  if (d.r && d.r.includes('z')) {
    const list = d.jobs || [], seen = new Set();
    list.forEach(b => {
      seen.add(b.o);
      const j = S.jobs.find(x => x.order === b.o);
      if (!j) { S.jobs.unshift(jobFromBot(b)); return; }
      Object.assign(j, { client: b.c || j.client, phone: b.p || j.phone, address: b.a || j.address, date: b.d || '', time: b.t || '', mgr: b.m || j.mgr, mphone: b.mp || j.mphone, wish: b.n || '', gone: false });
      j.site = Object.assign({}, b.s || {}, j.site || {});
      (b.r || []).forEach(([name, items]) => {
        let r = j.rooms.find(x => x.name.toLowerCase() === String(name).toLowerCase());
        if (!r) { r = { id: uid(), name, type: name, items: [], chk: {}, plan: null, sent: false }; j.rooms.push(r); }
        (items || []).forEach(i => { const x = r.items.find(y => y.name.toLowerCase() === String(i[0]).toLowerCase()); if (x) { x.qty = i[1] || x.qty; x.wish = i[2] || x.wish; } else r.items.push({ name: i[0], qty: i[1] || 1, wish: i[2] || '' }); });
      });
    });
    S.jobs.forEach(j => { if (!j.self && !seen.has(j.order)) j.gone = true; });
    (d.mz || []).forEach(([mid, num, st, onum]) => { const j = S.jobs.find(x => x.self && x.mid === mid); if (j) { j.mnum = num; j.mst = st; j.monum = onum || ''; } });
    // старое (отправлено и снято) — через 30 дней убираем
    S.jobs = S.jobs.filter(j => !((j.gone || (j.self && (j.mst === 'linked' || j.mst === 'refused'))) && j.sent && Date.now() - (j.sentAt || j.got || 0) > 30 * 864e5));
    if (!J() || J().gone) { const a = S.jobs.find(j => !j.gone && !j.sent) || S.jobs.find(j => !j.gone); if (a) { S.cur = a.id; S.room = 0; S.wall = 0; } }
  }
  store();
}
const ROLE = () => (S.me && S.me.r) || '';

// ---------- экран замерщика
const jobNo = j => j.order ? '№ ' + j.order : j.mnum ? j.mnum : tx('newMT');
function jobState(j) {
  if (j.self && j.mst === 'linked') return tx('linkedL') + (j.monum ? ' ' + j.monum : '');
  if (j.self && j.mst === 'refused') return tx('refusedL');
  return jobState0(j);
}
function jobState0(j) { return j.gone ? tx('gone') : j.sent ? tx('sentL') : j.rooms.some(r => r.plan && r.plan.walls.some(w => wallL(w))) ? tx('workL') : tx('newL'); }
function siteFields(pre, s) {
  const o = objTypes(), rp = SITES().repair || [];
  return '<div class="grid">' + SITE_F.map(([k, lk]) => {
    const v = s[k] || '';
    if (k === 'obj') return '<label class="f"><span>' + esc(tx(lk)) + '</span><select data-s="' + k + '" id="' + pre + k + '"><option></option>' + o.map(x => '<option' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>';
    if (k === 'lift') return '<label class="f"><span>' + esc(tx(lk)) + '</span><select data-s="' + k + '" id="' + pre + k + '">' + ['', 'есть', 'есть грузовой', 'нет'].map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join('') + '</select></label>';
    if (k === 'repair') return '<label class="f"><span>' + esc(tx(lk)) + '</span><select data-s="' + k + '" id="' + pre + k + '"><option></option>' + rp.map(x => '<option' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>';
    return '<label class="f"' + (k === 'land' || k === 'note' ? ' style="grid-column:1/-1"' : '') + '><span>' + esc(tx(lk)) + '</span><input data-s="' + k + '" id="' + pre + k + '" value="' + esc(v) + '"' + (k === 'floor' ? ' inputmode="numeric"' : '') + (k === 'walls' ? ' placeholder="' + esc(tx('wallsPh')) + '"' : '') + '></label>';
  }).join('') + '</div>';
}
function bindSite(box, s, after) { box.querySelectorAll('[data-s]').forEach(e => { e.oninput = e.onchange = () => { const v = e.value.trim(); if (v) s[e.dataset.s] = v; else delete s[e.dataset.s]; after && after(); }; }); }
function checkList(list, state, after) {
  return '<div class="ck">' + list.map((c, i) => '<label class="chk"><input type="checkbox" data-c="' + i + '"' + (state[c] ? ' checked' : '') + '><span>' + esc(c) + '</span></label>').join('') + '</div>';
}
function bindChecks(box, list, state, after) { box.querySelectorAll('[data-c]').forEach(e => e.onchange = () => { const c = list[+e.dataset.c]; if (e.checked) state[c] = 1; else delete state[c]; store(); after && after(); }); }
const cnt = (list, st) => list.filter(c => st[c]).length + '/' + list.length;
const openUrl = u => { try { if (IN_TG && /^https?:/.test(u)) { TG.openLink(u); return; } } catch (e) { } window.open(u, '_blank'); };

function renderJob() {
  const j = J(), has = !!j;
  $('zNone').hidden = has; $('zJob').hidden = !has;
  $('bJobs').hidden = !S.jobs.length;
  $('hJob').textContent = tx('job'); $('bJobs').textContent = tx('jobs') + (S.jobs.filter(x => !x.gone && !x.sent).length ? ' (' + S.jobs.filter(x => !x.gone && !x.sent).length + ')' : '');
  $('zNone').innerHTML = '<h2>' + esc(tx('nojob')) + '</h2><p class="hint" style="font-size:15px">' + esc(tx('nojobH')) + '</p>' +
    '<p><button class="btn pri" id="bNew0">' + esc(tx('newM')) + '</button></p><p class="hint">' + esc(tx('newMH')) + '</p>' +
    (S.me && S.me.at ? '<p class="hint">' + esc(tx('from')) + ' ' + new Date(S.me.at * 1000).toLocaleString() + '</p>' : '');
  $('bNew0').onclick = newDlg; $('bNew').textContent = tx('newM'); $('bNew').onclick = newDlg;
  if (!has) return;
  const tel = String(j.phone || '').replace(/[^\d+]/g, ''), ck = SITES().site || [];
  $('jobCard').innerHTML =
    '<div class="jh"><b>' + esc(jobNo(j)) + '</b>' + (j.self ? '<span class="tag">' + esc(tx('selfL')) + (j.mnum ? '' : ' · ' + tx('numLater')) + '</span>' : '') + (j.date ? '<span class="dt">📅 ' + esc(fdate(j.date)) + (j.time ? ' · ' + esc(j.time) : '') + '</span>' : '') + (j.gone ? '<span class="tag bad">' + esc(tx('gone')) + '</span>' : j.sent ? '<span class="tag ok">' + esc(tx('sentL')) + '</span>' : '') + '</div>' +
    (j.self ? '<div class="grid" style="margin:6px 0"><label class="f"><span>' + esc(tx('cli')) + '</span><input id="jCli" value="' + esc(j.client || '') + '"></label>' +
      '<label class="f"><span>' + esc(t('phone')) + '</span><input id="jPh" type="tel" inputmode="tel" value="' + esc(j.phone || '') + '"></label>' +
      '<label class="f" style="grid-column:1/-1"><span>' + esc(tx('adr')) + '</span><input id="jAdr" value="' + esc(j.address || '') + '"></label></div>' : '') +
    (j.self ? '' : '<div class="kv"><span>' + esc(tx('cli')) + '</span><b>' + esc(j.client || '—') + '</b></div>') +
    (j.phone && !j.self ? '<div class="kv"><span>' + esc(t('phone')) + '</span><b>' + esc(j.phone) + '</b><a class="btn sm" href="tel:' + esc(tel) + '">' + esc(tx('call')) + '</a></div>' : '') +
    (j.self ? '' : '<div class="kv"><span>' + esc(tx('adr')) + '</span><b>' + esc(j.address || '—') + '</b>' + (j.address ? '<button class="btn sm" id="jMap">' + esc(tx('map')) + '</button>' : '') + '</div>') +
    (j.mgr ? '<div class="kv"><span>' + esc(tx('mgr')) + '</span><b>' + esc(j.mgr) + (j.mphone ? ' · ' + esc(j.mphone) : '') + '</b>' + (j.mphone ? '<a class="btn sm" href="tel:' + esc(String(j.mphone).replace(/[^\d+]/g, '')) + '">📞</a>' : '') + '</div>' : '') +
    (j.wish ? '<div class="wish">💬 ' + esc(j.wish) + '</div>' : '') +
    '<details class="sec" id="jSite"' + (siteLine(j.site) ? '' : ' open') + '><summary>' + esc(tx('obj')) + ': <span class="mu" id="jSiteL">' + esc(siteLine(j.site) || '—') + '</span></summary>' + siteFields('js_', j.site) + '</details>' +
    '<details class="sec" id="jChk"><summary>' + esc(tx('chkSite')) + ' <span class="mu" id="jChkN">' + cnt(ck, j.chk) + '</span></summary>' + checkList(ck, j.chk) + '</details>';
  if ($('jMap')) $('jMap').onclick = () => openUrl('https://yandex.uz/maps/?text=' + encodeURIComponent(j.address));
  [['jCli', 'client'], ['jPh', 'phone'], ['jAdr', 'address']].forEach(([id, k]) => { if ($(id)) $(id).oninput = e => { j[k] = e.target.value; j.sent = false; store(); msg(); }; });
  bindSite($('jSite'), j.site, () => { $('jSiteL').textContent = siteLine(j.site) || '—'; store(); });
  bindChecks($('jChk'), ck, j.chk, () => $('jChkN').textContent = cnt(ck, j.chk));
  renderRooms();
}
const roomDone = r => r.plan && r.plan.walls.length && r.plan.walls.every(w => wallL(w) > 0);
function renderRooms() {
  const j = J(); if (!j) return;
  $('hRooms').textContent = tx('rooms');
  $('rtabs').innerHTML = j.rooms.map((r, i) => '<button data-i="' + i + '" class="' + (i === S.room ? 'on' : '') + '">' + esc(r.name) + (r.sent ? ' ✓' : roomDone(r) ? ' •' : '') + '</button>').join('') +
    '<button id="rAdd" class="add">' + esc(tx('addRoom')) + '</button>';
  $('rtabs').querySelectorAll('[data-i]').forEach(b => b.onclick = () => { S.room = +b.dataset.i; S.wall = 0; EDIT = null; store(); renderRooms(); });
  $('rAdd').onclick = addRoomDlg;
  const r = R(); $('roomBody').hidden = !r;
  if (!r) { $('roomTop').innerHTML = '<p class="hint" style="margin:0">' + esc(tx('pickRoom')) + '</p>'; return; }
  const fl = furnFor(r.type || r.name), cl = checksFor(r.items);
  r.chk = r.chk || {};
  $('roomTop').innerHTML =
    '<div class="row" style="justify-content:space-between"><h3 style="margin:0;font-size:19px">' + esc(r.name) + (r.added ? ' <small class="mu" style="font-size:13px;font-weight:400">· ' + esc(tx('added')) + '</small>' : '') + '</h3>' +
    (r.added ? '<button class="btn dang sm" id="rDel">' + esc(tx('delRoom')) + '</button>' : '') + '</div>' +
    (r.added ? '<label class="f" style="margin-top:8px"><span>' + esc(tx('roomName')) + '</span><input id="rName" value="' + esc(r.name) + '"></label>' : '') +
    '<div class="tl" style="margin-top:10px">' + esc(tx('furn')) + '</div><ul class="items" id="rItems">' +
    (r.items.length ? r.items.map((it, k) => '<li><span class="t">' + esc(it.name) + (it.qty > 1 ? ' ×' + it.qty : '') + (it.added ? ' <small class="mu" style="display:inline">· ' + esc(tx('added')) + '</small>' : '') + (it.wish ? '<small>' + esc(it.wish) + '</small>' : '') + '</span>' +
      (it.added ? '<button class="btn dang sm" data-x="' + k + '">✕</button>' : '') + '</li>').join('') : '<li><span class="t mu">' + esc(tx('noItems')) + '</span></li>') + '</ul>' +
    '<div class="row" style="margin-top:6px"><input id="rItemIn" list="' + dlist(fl) + '" placeholder="' + esc(tx('itemPh')) + '" style="flex:1 1 180px"><button class="btn" id="rItemAdd">' + esc(tx('addItem')) + '</button></div>' +
    (cl.length ? '<details class="sec" id="rChk" open><summary>' + esc(tx('toMeasure')) + ' <span class="mu" id="rChkN">' + cnt(cl, r.chk) + '</span></summary>' + checkList(cl, r.chk) + '</details>' : '');
  if ($('rDel')) $('rDel').onclick = e => { const b = e.target; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = tx('delRoom') + '?'; return; } j.rooms.splice(S.room, 1); S.room = 0; store(); renderRooms(); };
  if ($('rName')) $('rName').oninput = e => { r.name = e.target.value; store(); const b = $('rtabs').children[S.room]; if (b) b.textContent = r.name; };
  if ($('rName')) $('rName').onchange = () => renderRooms();
  $('rItems').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { r.items.splice(+b.dataset.x, 1); store(); renderRooms(); });
  const addIt = () => { const v = $('rItemIn').value.trim(); if (!v) { $('rItemIn').focus(); return; } r.items.push({ name: v, qty: 1, added: true }); store(); renderRooms(); };
  $('rItemAdd').onclick = addIt; $('rItemIn').onkeydown = e => { if (e.key === 'Enter') addIt(); };
  if ($('rChk')) bindChecks($('rChk'), cl, r.chk, () => $('rChkN').textContent = cnt(cl, r.chk));
  renderOrd(); renderWalls(); draw(); msg();
}
function addRoomDlg() {
  const j = J(), list = roomsFor(j.site && j.site.obj);
  openDlg('<h3 style="margin-top:0">' + esc(tx('pickRoom')) + '</h3><div class="types">' + list.map(x => '<button data-r="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div>' +
    '<label class="f" style="margin-top:12px"><span>' + esc(tx('roomOther')) + '</span><input id="dRoom"></label>' +
    '<div class="row" style="margin-top:10px"><button class="btn pri" id="dOk">' + esc(t('done')) + '</button><button class="btn" id="dX">' + esc(t('cancel')) + '</button></div>');
  const add = (name, type) => {
    name = String(name || '').trim(); if (!name) return;
    let nm = name, k = 2; while (j.rooms.some(r => r.name.toLowerCase() === nm.toLowerCase())) nm = name + ' ' + k++;
    j.rooms.push({ id: uid(), name: nm, type: type || name, items: [], chk: {}, plan: null, sent: false, added: true });
    S.room = j.rooms.length - 1; S.wall = 0; j.sent = false; store(); closeDlg(); renderRooms(); $('rItemIn') && $('rItemIn').focus();
  };
  $('dlgBox').querySelectorAll('[data-r]').forEach(b => b.onclick = () => add(b.dataset.r, b.dataset.r));
  $('dOk').onclick = () => add($('dRoom').value); $('dX').onclick = closeDlg;
}
function newDlg() {
  const o = objTypes();
  openDlg('<h3 style="margin-top:0">' + esc(tx('newMT')) + '</h3><p class="hint">' + esc(tx('newMH')) + '</p><div class="grid">' +
    '<label class="f"><span>' + esc(tx('cli')) + '</span><input id="nCli" autocomplete="off"></label>' +
    '<label class="f"><span>' + esc(t('phone')) + '</span><input id="nPh" type="tel" inputmode="tel" placeholder="+998"></label>' +
    '<label class="f" style="grid-column:1/-1"><span>' + esc(tx('adr')) + '</span><input id="nAdr"></label>' +
    '<label class="f"><span>' + esc(tx('sObj')) + '</span><select id="nObj"><option></option>' + o.map(x => '<option>' + esc(x) + '</option>').join('') + '</select></label></div>' +
    '<div class="row" style="margin-top:12px"><button class="btn pri" id="nOk">' + esc(tx('create')) + '</button><button class="btn" id="dX">' + esc(t('cancel')) + '</button></div><p class="hint" id="nErr" style="color:var(--ac)"></p>');
  $('dX').onclick = closeDlg; setTimeout(() => $('nCli').focus(), 50);
  $('nOk').onclick = () => {
    const c = $('nCli').value.trim(), p = $('nPh').value.trim();
    if (!c && !p) { $('nErr').textContent = tx('needCli'); $('nCli').focus(); return; }
    const d = new Date(), iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const j = { id: uid(), self: true, mid: 'm' + Date.now().toString(36) + uid(), order: '', mnum: '', client: c, phone: p, address: $('nAdr').value.trim(), date: iso, time: '',
      site: $('nObj').value ? { obj: $('nObj').value } : {}, mgr: '', mphone: '', wish: '', got: Date.now(), sent: false, gone: false, chk: {}, rooms: [] };
    S.jobs.unshift(j); S.cur = j.id; S.room = 0; S.wall = 0; store(); closeDlg(); all(); window.scrollTo(0, 0);
    setTimeout(addRoomDlg, 150);      // сразу — выбор помещения
  };
}
function jobsDlg() {
  openDlg('<h3 style="margin-top:0">' + esc(tx('jobs')) + '</h3><ul class="list">' + S.jobs.map(j => '<li class="' + (j.id === S.cur ? 'on' : '') + '"><span class="t">' +
    esc(jobNo(j) + ' · ' + (j.client || '')) + '<br><small class="mu">' + esc([j.date ? fdate(j.date) + (j.time ? ' ' + j.time : '') : '', j.address, j.rooms.map(r => r.name).join(', '), jobState(j)].filter(Boolean).join(' · ')) + '</small></span>' +
    '<button class="btn" data-o="' + j.id + '">' + esc(t('open')) + '</button>' + (j.gone || (j.self && !j.sent && !j.mnum) ? '<button class="btn dang" data-d="' + j.id + '">✕</button>' : '') + '</li>').join('') +
    '</ul><div class="row" style="margin-top:10px"><button class="btn pri" id="dNew">' + esc(tx('newM')) + '</button><button class="btn" id="dX">' + esc(t('close')) + '</button></div>');
  $('dX').onclick = closeDlg; $('dNew').onclick = newDlg;
  $('dlgBox').querySelectorAll('[data-o]').forEach(b => b.onclick = () => { S.cur = b.dataset.o; S.room = 0; S.wall = 0; EDIT = null; store(); closeDlg(); all(); window.scrollTo(0, 0); });
  $('dlgBox').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = t('sure'); return; }
    S.jobs = S.jobs.filter(j => j.id !== b.dataset.d); if (!J()) S.cur = (S.jobs[0] || {}).id; store(); jobsDlg(); all();
  });
}

// ---------- список мебели из Google-таблицы «Studio BT. Изделия для замера» ----------
// Столбцы: Группа | Изделие | Ширина | Высота | Глубина | От пола | До потолка | Узбекский | Азербайджанский | Английский.
// Список берётся при каждом открытии; без интернета — последний загруженный (или встроенный).
const CAT_URL = 'https://docs.google.com/spreadsheets/d/1DJTgWXeUwpH2jwC5vhH0Z0pQV8nzXDt28b_mSQKeRB8/gviz/tq?tqx=out:csv&gid=0';
const CAT_KEY = 'studiobt.zamer.cat';
const NF = G.findIndex(g => g[3].some(x => x[3] === 'f'));        // с этой группы в G — мебель
const FG = { 'кухня': ['Oshxona', 'Mətbəx', 'Kitchen', '#b8793a'], 'шкафы': ['Shkaflar', 'Şkaflar', 'Wardrobes', '#5f8a45'], 'комнаты': ['Xonalar', 'Otaqlar', 'Rooms', '#3f7aa0'], 'ванная': ['Hammom', 'Vanna otağı', 'Bathroom', '#7f62a8'] };
const FPAL = ['#a0603a', '#4f7f7a', '#8a6f2a', '#6a5a9a', '#9a4f6a'];
function csvRows(txt) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter(r => r.some(v => String(v).trim()));
}
function fkey(grp, name) { let h = 5381; const s = (grp + '/' + name).toLowerCase(); for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return 'f_' + h.toString(36); }
function applyCat(rows) {
  if (!rows || rows.length < 2) return false;
  const hd = rows[0].map(v => String(v).toLowerCase()), col = re => hd.findIndex(v => re.test(v));
  const c = { g: col(/групп/), n: col(/издел|назв/), w: col(/шир/), h: col(/выс/), d: col(/глуб/), y: col(/пол[ау]?$|от пола/), t: col(/потол/), uz: col(/узб/), az: col(/азерб/), en: col(/англ/) };
  if (c.g < 0 || c.n < 0) return false;
  const groups = [], gi = {};
  rows.slice(1).forEach(r => {
    const v = i => i >= 0 ? String(r[i] == null ? '' : r[i]).trim() : '', grp = v(c.g), name = v(c.n); if (!grp || !name) return;
    const gk = grp.toLowerCase(); if (!(gk in gi)) { gi[gk] = groups.length; groups.push({ name: grp, items: [] }); }
    const n = x => { const q = parseFloat(String(x).replace(',', '.').replace(/\s/g, '')); return isFinite(q) ? q : ''; };
    groups[gi[gk]].items.push({ name, uz: v(c.uz), az: v(c.az), en: v(c.en), w: n(v(c.w)), h: n(v(c.h)), d: n(v(c.d)), y: n(v(c.y)), top: /^(да|yes|ha|1|\+)/i.test(v(c.t)) });
  });
  if (!groups.length) return false;
  G.length = NF; G2.length = Math.min(G2.length, NF);
  groups.forEach((g, k) => {
    const fg = FG[g.name.toLowerCase()] || [g.name, g.name, g.name, FPAL[k % FPAL.length]];
    G.push(['Мебель: ' + g.name.toLowerCase(), 'Mebel: ' + fg[0].toLowerCase(), fg[3], g.items.map(x => {
      const key = fkey(g.name, x.name);
      TY[key] = { ru: x.name, uz: x.uz || x.name, k: 'f', c: fg[3], grp: g.name };
      T2[key] = [x.az || x.name, x.en || x.name];
      FDEF[key] = [x.w, x.h, x.d, x.y === '' ? (x.top ? '' : 0) : x.y, x.top ? 1 : 0];
      return [key, x.name, x.uz || x.name, 'f'];
    })]);
    G2[NF + k] = ['Mebel: ' + fg[1].toLowerCase(), 'Furniture: ' + fg[2].toLowerCase()];
  });
  return true;
}
try { applyCat(JSON.parse(localStorage.getItem(CAT_KEY) || 'null')); } catch (e) { }
function loadCat() {
  fetch(CAT_URL + '&t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(txt => {
    if (/^\s*</.test(txt)) return;                                  // не CSV (таблица закрыта)
    const rows = csvRows(txt);
    if (applyCat(rows)) { try { localStorage.setItem(CAT_KEY, JSON.stringify(rows)); } catch (e) { } if (EDIT && EDIT.pick) renderEdit(); }
  }).catch(() => { });
}
// ---------- геометрия: как в «Замер в Базис» ----------
function wallL(w) { const v = [w.len, ...(w.len3 || [])].map(num).filter(x => x > 0); return v.length ? Math.min(...v) : 0; }   // меньшая из всех длин
function order(m) { const n = m.walls.length, f = Math.min(Math.max(m.front || 0, 0), n - 1); return m.walls.map((w, i) => m.walls[(i + f) % n]); }
function pts(ws) { const p = [[0, 0]]; let a = 0, x = 0, y = 0; ws.forEach(w => { const l = wallL(w) || 0; x += l * Math.cos(a); y += l * Math.sin(a); p.push([x, y]); a += (180 - (num(w.angle) ?? 90)) * Math.PI / 180; }); return p; }
// мебель: по горизонтали — ширина и/или отступы от углов; по вертикали — от пола, высота и/или «до потолка» с зазором
function fgeom(it, Lw, Hw) {
  const l = num(it.x), r = num(it.xr), w = num(it.w), y = num(it.y), h = num(it.h), gt = num(it.gt) || 0;
  let x0 = null, ww = null;
  if (w > 0 && l != null) { x0 = l; ww = w; } else if (w > 0 && r != null) { x0 = Lw - r - w; ww = w; } else if (l != null && r != null) { x0 = l; ww = Lw - l - r; }
  let y0 = null, hh = null;
  if (it.top) { if (h > 0) { hh = h; y0 = Hw - gt - h; } else if (y != null) { y0 = y; hh = Hw - gt - y; } }
  else if (h > 0) { y0 = y || 0; hh = h; }
  return { x0: x0 ?? 0, y0: y0 ?? 0, w: ww > 0 ? ww : 0, h: hh > 0 ? hh : 0, d: num(it.d) || 0 };
}
function geom(it, Lw, Hw) {
  if ((TY[it.type] || {}).k === 'f') return fgeom(it, Lw, Hw);
  const k = (TY[it.type] || {}).k, u = num(it.w) || 0, h = num(it.h) || 0, x = num(it.x) || 0; let y = num(it.y) || 0;
  if (k === 'l') { const ww = it.whole ? Lw : u; return { x0: it.whole ? 0 : it.fromRight ? Lw - x - u : x, y0: 0, w: ww, h: num(it.h) || 0 }; }
  if (k === 't') { const hh = 40; return { x0: it.fromRight ? Lw - x - u : x, y0: Hw - hh, w: u, h: hh }; }
  if (k === 'p') { const c = Math.max(1, Math.round(num(it.count) || 1)), w = u * c, cx = it.fromRight ? Lw - x : x; return { x0: cx - w / 2, y0: y - h / 2, w, h }; }
  if (it.top) y = Hw - h;
  return { x0: it.fromRight ? Lw - x - u : x, y0: y, w: u, h };
}
const placed = it => { if ((TY[it.type] || {}).k === 'f') { const w = M().walls.find(v => v.items.indexOf(it) >= 0) || {}, g = fgeom(it, wallL(w) || 3000, num(w.h) || num(M().height) || 2700); return g.w > 0 && g.h > 0; }
  if ((TY[it.type] || {}).k === 'l') return [10, 16, 18].indexOf(num(it.d)) >= 0 && num(it.h) > 0 && (it.make === 0 || it.make === 1) && (it.whole || (num(it.x) != null && num(it.w) > 0));
  if ((TY[it.type] || {}).k === 't') return num(it.x) != null && num(it.w) > 0 && num(it.d) != null;
  return num(it.x) != null && (num(it.y) != null || it.top) && num(it.w) > 0 && num(it.h) > 0; };
function wname(i, n) { if (i === 0) return t('fl'); return t('wall') + ' ' + (i + 1); }
// ---------- параметры помещения (высота, число стен, плинтус) и примечание
function fld(id, key, val, type, wide) { return '<label class="f"' + (wide ? ' style="grid-column:1/-1"' : '') + '><span>' + esc(t(key)) + '</span><input id="' + id + '" ' + (type || '') + ' value="' + esc(val) + '"></label>'; }
function renderOrd() {
  const m = M();
  $('fRoom').innerHTML = fld('r_h', 'height', m.height, 'inputmode="decimal"') +
    '<label class="f"><span>' + esc(t('nwalls')) + '</span><select id="r_n">' + [2, 3, 4, 5, 6, 7, 8].map(n => '<option' + (n === m.walls.length ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></label>' +
    '';
  $('r_h').oninput = e => { const old = String(m.height == null ? '' : m.height); m.height = e.target.value; m.walls.forEach(w => { if (w.h === '' || w.h == null || String(w.h) === old) w.h = m.height; }); touch(); draw(); drawEl(); if ($('w_h')) $('w_h').value = (M().walls[S.wall] || {}).h || ''; };
  $('r_n').onchange = e => { const n = +e.target.value; while (m.walls.length < n) m.walls.push({ len: '', len3: ['', '', ''], h: m.height || '', angle: 90, items: [] }); m.walls.length = n; if (m.front >= n) m.front = 0; if (S.wall >= n) S.wall = 0; touch(); renderWalls(); draw(); msg(); };
  $('note').value = m.note || ''; $('note').oninput = e => { m.note = e.target.value; touch(); };
}
// замер поменялся — помещение снова «не отправлено»
function touch() { const r = R(), j = J(); if (r) { r.sent = false; if (!r.plan) r.plan = M(); } if (j) j.sent = false; store(); }

// ---------- план ----------
function draw() {
  const s = $('plan'), W = s.clientWidth, H = s.clientHeight, m = M(); if (!W || !H) return;
  const ws = order(m), p = pts(ws), n = ws.length, TH = WALL_TH;
  const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
  const mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
  const pad = 56, sc = Math.min((W - 2 * pad) / Math.max(mxx - mnx, 500), (H - 2 * pad) / Math.max(mxy - mny, 500));
  const ox = (W - (mxx - mnx) * sc) / 2 - mnx * sc, oy = (H - (mxy - mny) * sc) / 2 - mny * sc;
  const P = q => [ox + q[0] * sc, oy + q[1] * sc];
  let g = '<defs><pattern id="gp" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--grid)" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#gp)"/>';
  const poly = p.slice(0, n).map(P).map(q => q.join(',')).join(' ');
  g += '<polygon points="' + poly + '" fill="var(--pn)" opacity=".7"/>';
  const wi = S.wall, fi = Math.min(Math.max(m.front || 0, 0), n - 1);
  ws.forEach((w, k) => {
    const i = (k + fi) % n, a = P(p[k]), b = P(p[k + 1]), Lw = wallL(w), Hw = num(w.h) || num(m.height) || 2700;
    const dx = b[0] - a[0], dy = b[1] - a[1], ln = Math.hypot(dx, dy) || 1, ux = dx / ln, uy = dy / ln, nx = uy, ny = -ux;
    const tw = Math.max(4, TH * sc), sel = i === wi, fr = k === 0;
    g += '<polygon points="' + [a, b, [b[0] + nx * tw, b[1] + ny * tw], [a[0] + nx * tw, a[1] + ny * tw]].map(q => q.join(',')).join(' ') + '" fill="' + (fr ? 'var(--ac)' : 'var(--ink)') + '" opacity="' + (sel ? 1 : .78) + '"/>';
    (w.items || []).forEach(it => {
      if (!placed(it) || !Lw) return; const T = TY[it.type] || {}, gg = geom(it, Lw, Hw);
      const s0 = Math.max(0, gg.x0) * sc, s1 = Math.min(Lw, gg.x0 + gg.w) * sc; if (s1 <= s0) return;
      const q0 = [a[0] + ux * s0, a[1] + uy * s0], q1 = [a[0] + ux * s1, a[1] + uy * s1];
      if (T.k === 'f') { const dd = Math.max(3, (gg.d || 300) * sc), oo = Math.max(0, num(it.off) || 0) * sc, r0 = [q0[0] - nx * oo, q0[1] - ny * oo], r1 = [q1[0] - nx * oo, q1[1] - ny * oo]; g += '<polygon points="' + [r0, r1, [r1[0] - nx * dd, r1[1] - ny * dd], [r0[0] - nx * dd, r0[1] - ny * dd]].map(q => q.join(',')).join(' ') + '" fill="' + T.c + '" fill-opacity=".28" stroke="' + T.c + '" stroke-width="1.5" stroke-dasharray="4 3"/>'; }
      else if (T.k === 't' || T.k === 'l') { const oo = T.k === 'l' ? 0 : Math.max(0, num(it.d) || 0) * sc, r0 = [q0[0] - nx * oo, q0[1] - ny * oo], r1 = [q1[0] - nx * oo, q1[1] - ny * oo]; g += '<line x1="' + r0[0] + '" y1="' + r0[1] + '" x2="' + r1[0] + '" y2="' + r1[1] + '" stroke="' + T.c + '" stroke-width="4" stroke-linecap="round"/>'; }
      else if (T.k === 'o') g += '<polygon points="' + [q0, q1, [q1[0] + nx * tw, q1[1] + ny * tw], [q0[0] + nx * tw, q0[1] + ny * tw]].map(q => q.join(',')).join(' ') + '" fill="var(--bg)" stroke="' + T.c + '" stroke-width="1.5"/>';
      else g += '<circle cx="' + ((q0[0] + q1[0]) / 2 - nx * 7) + '" cy="' + ((q0[1] + q1[1]) / 2 - ny * 7) + '" r="5" fill="' + T.c + '"/>';
    });
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, lx = mx - nx * 24, ly = my - ny * 24, ang = Math.atan2(dy, dx) * 180 / Math.PI, up = ang > 90 || ang < -90 ? ang + 180 : ang;
    g += '<g class="wl" data-i="' + i + '" style="cursor:pointer"><rect x="' + (mx + nx * (tw + 16) - 13) + '" y="' + (my + ny * (tw + 16) - 13) + '" width="26" height="26" rx="13" fill="' + (sel ? 'var(--ink)' : 'var(--bg)') + '" stroke="var(--ink)"/>' +
      '<text x="' + (mx + nx * (tw + 16)) + '" y="' + (my + ny * (tw + 16) + 5) + '" text-anchor="middle" font-size="14" font-weight="600" fill="' + (sel ? 'var(--bg)' : 'var(--ink)') + '">' + (i + 1) + '</text></g>';
    g += '<text x="' + lx + '" y="' + ly + '" text-anchor="middle" dominant-baseline="middle" font-size="14" fill="' + (Lw ? 'var(--ink)' : 'var(--ac)') + '" transform="rotate(' + up + ' ' + lx + ' ' + ly + ')" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">' + (Lw ? Math.round(Lw) : '?') + '</text>';
    const ag = num(w.angle) ?? 90; if (Math.abs(ag - 90) > .5 && k < n - 1 + (n >= 3 ? 1 : 0)) g += '<text x="' + (b[0] - nx * 14 - ux * 14) + '" y="' + (b[1] - ny * 14 - uy * 14) + '" font-size="13" fill="var(--mu)" text-anchor="middle">' + ag + '°</text>';
  });
  const gap = n >= 3 ? Math.hypot(p[n][0], p[n][1]) : 0;
  if (n >= 3 && gap >= 5) { const e = P(p[n]), o = P(p[0]); g += '<line x1="' + e[0] + '" y1="' + e[1] + '" x2="' + o[0] + '" y2="' + o[1] + '" stroke="var(--ac)" stroke-width="2" stroke-dasharray="5 4"/>'; }
  s.innerHTML = g;
  s.querySelectorAll('.wl').forEach(el => el.onclick = () => { S.wall = +el.dataset.i; store(); renderWalls(); draw(); });
  const miss = m.walls.map((w, i) => wallL(w) ? '' : (i + 1)).filter(Boolean);
  $('stPlan').innerHTML = miss.length ? '<b class="bad">' + esc(t('wall')) + ' ' + miss.join(', ') + ': ' + esc(t('nolen')) + '</b>' :
    n < 3 ? '' : gap < 5 ? '<b class="good">' + esc(t('closed')) + '</b>' : '<b class="bad">' + esc(t('gap')) + ' ' + Math.round(gap) + ' ' + esc(t('mm')) + '</b>';
}
const ro = new ResizeObserver(() => { draw(); drawEl(); }); ro.observe($('fig'));
// ---------- стены ----------
let EDIT = null;
function renderWalls() {
  const m = M(), n = m.walls.length; if (S.wall >= n) S.wall = 0;
  $('tabs').innerHTML = m.walls.map((w, i) => '<button data-i="' + i + '" class="' + (i === S.wall ? 'on ' : '') + (i === m.front ? 'fr' : '') + '">' + (i + 1) + (wallL(w) ? ' · ' + Math.round(wallL(w)) : '') + '</button>').join('');
  $('tabs').querySelectorAll('button').forEach(b => b.onclick = () => { S.wall = +b.dataset.i; EDIT = null; store(); renderWalls(); draw(); });
  const w = m.walls[S.wall], i = S.wall;
  $('wall').innerHTML = '<div class="row" style="justify-content:space-between"><h3 style="margin:0;font-size:18px">' + esc(t('wall')) + ' ' + (i + 1) + '</h3>' +
    '<label class="chk"><input type="checkbox" id="w_fr"' + (m.front === i ? ' checked' : '') + '>' + esc(t('front')) + '</label></div>' +
    '<label class="f" style="margin-top:8px"><span>' + esc(t('len3')) + '</span></label><div class="l3">' + [0, 1, 2].map(k => '<input id="w_l' + k + '" inputmode="decimal" value="' + esc(w.len3[k]) + '" aria-label="' + esc(t('len')) + ' ' + (k + 1) + '">').join('') + '</div>' +
    '<div class="grid" style="margin-top:10px">' + fld('w_len', 'len', w.len, 'inputmode="decimal"') + fld('w_h', 'wh', w.h, 'inputmode="decimal" placeholder="' + esc(m.height) + '"') + fld('w_a', 'ang', w.angle, 'inputmode="decimal"') + '</div>' +
    '<div class="grid" style="margin-top:10px">' + fld('w_ln', 'lean', w.lean || '', 'inputmode="decimal" placeholder="' + esc(t('leanP')) + '"') +
    '<label class="f"><span>' + esc(t('leanD')) + '</span><select id="w_ld"><option value="in"' + (w.leanOut ? '' : ' selected') + '>' + esc(t('leanIn')) + '</option><option value="out"' + (w.leanOut ? ' selected' : '') + '>' + esc(t('leanOut')) + '</option></select></label></div>' +
    '<div class="fig el" id="elf"><svg id="el"></svg></div>' +
    '<h3 style="margin:14px 0 0;font-size:16px">' + esc(t('elems')) + '</h3><ul class="items" id="its"></ul>' +
    '<div class="row" style="margin-top:8px"><button class="btn" id="bAdd">' + esc(t('add')) + '</button></div><div id="edit"></div>';
  $('w_fr').onchange = e => { if (e.target.checked) m.front = i; else if (m.front === i) m.front = 0; touch(); renderWalls(); draw(); };
  [0, 1, 2].forEach(k => $('w_l' + k).oninput = e => { w.len3[k] = e.target.value; upd(); });
  $('w_len').oninput = e => { w.len = e.target.value; upd(); };
  $('w_h').oninput = e => { w.h = e.target.value; touch(); drawEl(); };
  $('w_ln').oninput = e => { w.lean = e.target.value; touch(); };
  $('w_ld').onchange = e => { w.leanOut = e.target.value === 'out'; touch(); };
  $('w_a').oninput = e => { w.angle = num(e.target.value) ?? 90; touch(); draw(); };
  function upd() { delete m.sample; touch(); draw(); drawEl(); const b = $('tabs').children[i]; if (b) b.textContent = (i + 1) + (wallL(w) ? ' · ' + Math.round(wallL(w)) : ''); msg(); }
  $('bAdd').onclick = () => { EDIT = { pick: true }; renderEdit(); };
  new ResizeObserver(drawEl).observe($('elf'));
  renderItems(); renderEdit();
}
function renderItems() {
  const w = M().walls[S.wall];
  $('its').innerHTML = w.items.length ? w.items.map((it, k) => {
    const T = TY[it.type] || {}, ok = placed(it);
    if (T.k === 'f') {
      const w0 = M().walls[S.wall], Lw0 = wallL(w0) || 3000, Hw0 = num(w0.h) || num(M().height) || 2700, fg = fgeom(it, Lw0, Hw0);
      const sub = ok ? Math.round(fg.w) + '×' + Math.round(fg.h) + '×' + (Math.round(fg.d) || '?') + ' · ← ' + Math.round(fg.x0) + ' · → ' + Math.round(Lw0 - fg.x0 - fg.w) + ' · ↑ ' + Math.round(fg.y0) + (it.top ? ' · ⤒ ' + (num(it.gt) || 0) : '') + (num(it.off) > 0 ? ' · ⟂ ' + Math.round(num(it.off)) : '') + (it.note ? ' · ' + it.note : '') : t('fMiss');
      return '<li class="' + (ok ? '' : 'miss') + '"><span class="sw" style="background:' + T.c + ';opacity:.6"></span><span class="t">' + esc(tn(it.type)) + '<small>' + esc(sub) + '</small></span><button class="btn" data-k="' + k + '">✎</button></li>';
    }
    if (T.k === 'l') {
      const sub = ok ? (num(it.d) + ' ' + t('mm') + ' · ↑ ' + num(it.h) + ' · ' + (it.whole ? t('plAll').toLowerCase() : (it.fromRight ? '← ' : '') + num(it.x) + ' · ' + num(it.w)) + ' · ' + (it.make === 1 ? t('plMake') : t('plHave')) + (it.note ? ' · ' + it.note : '')) : t('miss');
      return '<li class="' + (ok ? '' : 'miss') + '"><span class="sw" style="background:' + T.c + '"></span><span class="t">' + esc(tn(it.type)) + '<small>' + esc(sub) + '</small></span><button class="btn" data-k="' + k + '">✎</button></li>';
    }
    const sz = (num(it.w) || '?') + '×' + (num(it.h) || '?') + (T.k === 'p' && num(it.count) > 1 ? ' ×' + num(it.count) : '');
    const pos = it.top ? t('top').toLowerCase() : (T.k === 'p' ? t('yc') : t('y')).replace(/, мм|, mm/, '') + ' ' + (num(it.y) ?? '?');
    return '<li class="' + (ok ? '' : 'miss') + '"><span class="sw" style="background:' + T.c + '"></span><span class="t">' + esc(tn(it.type)) + ' ' + esc(sz) +
      '<small>' + (ok ? esc((it.fromRight ? '← ' : '') + (num(it.x) ?? '?') + ' · ' + pos + (it.note ? ' · ' + it.note : '')) : esc(t('miss'))) + '</small></span><button class="btn" data-k="' + k + '">✎</button></li>';
  }).join('') : '<li><span class="t" style="color:var(--mu)">' + esc(t('noel')) + '</span></li>';
  $('its').querySelectorAll('button').forEach(b => b.onclick = () => { EDIT = { k: +b.dataset.k }; renderEdit(); });
}
function renderEdit() {
  const box = $('edit'), w = M().walls[S.wall];
  if (!EDIT) { box.innerHTML = ''; return; }
  if (EDIT.pick) {
    box.innerHTML = '<div class="ed"><h3>' + esc(t('pick')) + '</h3><div class="types">' + G.map((g, gi) => '<h3>' + esc(gName(gi)) + '</h3>' +
      g[3].filter(x => !HIDE_T[x[0]]).map(x => '<button data-t="' + x[0] + '"><span class="sw" style="background:' + g[2] + '"></span>' + esc(tName(x[0], x[1], x[2])) + '</button>').join('')).join('') +
      '</div><div class="row" style="margin-top:10px"><button class="btn" id="eX">' + esc(t('cancel')) + '</button></div></div>';
    box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      const ty = b.dataset.t, d = DEF[ty] || ['', '', '', ''];
      if ((TY[ty] || {}).k === 'f') { const f = FDEF[ty] || ['', '', '', 0]; w.items.push({ id: uid(), type: ty, w: f[0], h: f[1], d: f[2], x: 0, xr: '', y: f[3], top: !!f[4], gt: f[4] ? 0 : '', note: '' }); EDIT = { k: w.items.length - 1 }; touch(); renderItems(); renderEdit(); drawEl(); draw(); return; }
      if ((TY[ty] || {}).k === 'l') { w.items.push({ id: uid(), type: ty, w: '', h: '', x: '', y: 0, d: '', whole: false, make: null, fromRight: false, count: 1, sill: '', note: '' }); EDIT = { k: w.items.length - 1 }; touch(); renderItems(); renderEdit(); drawEl(); draw(); return; }
      if ((TY[ty] || {}).k === 't') { w.items.push({ id: uid(), type: ty, w: '', h: 40, x: '', y: '', d: '', fromRight: false, count: 1, sill: '', note: '' }); EDIT = { k: w.items.length - 1 }; touch(); renderItems(); renderEdit(); drawEl(); draw(); return; }
      w.items.push({ id: uid(), type: ty, w: d[0], h: d[1], x: '', y: d[3] === 0 || d[3] ? d[3] : '', fromRight: false, top: ty === 'beam', d: '', count: 1, sill: '', note: '' });
      EDIT = { k: w.items.length - 1 }; touch(); renderItems(); renderEdit(); drawEl(); draw();
    });
    $('eX').onclick = () => { EDIT = null; renderEdit(); };
    box.scrollIntoView({ block: 'nearest' }); return;
  }
  const it = w.items[EDIT.k]; if (!it) { EDIT = null; box.innerHTML = ''; return; }
  const T = TY[it.type] || {}, p = T.k === 'p', o = T.k === 'o';
  if (T.k === 'f') { furnEdit(box, w, it, T); return; }
  if (T.k === 'l') { plinthEdit(box, w, it, T); return; }
  const f = (id, key, val) => '<label class="f"><span>' + esc(t(key)) + '</span><input id="' + id + '" inputmode="decimal" value="' + esc(val) + '"></label>';
  box.innerHTML = '<div class="ed"><h3><span class="sw" style="background:' + T.c + ';display:inline-block;margin-right:6px"></span>' + esc(tn(it.type)) + '</h3><div class="grid">' +
    (T.k === 't' ? f('e_w', 'tLen', it.w) + f('e_x', 'x', it.x) + f('e_d', 'tOff', it.d) :
    f('e_w', 'w', it.w) + f('e_h', 'h', it.h) + f('e_x', p ? 'xc' : 'x', it.x) + (it.top ? '' : f('e_y', p ? 'yc' : 'y', it.y)) +
    (!p && !o ? f('e_d', 'd', it.d) : '')) + (p ? f('e_c', 'cnt', it.count) : '') + (it.type === 'window' ? f('e_s', 'sill', it.sill) : '') +
    '<label class="f" style="grid-column:1/-1"><span>' + esc(t('enote')) + '</span><input id="e_n" value="' + esc(it.note) + '"></label></div>' +
    '<div class="row"><label class="chk"><input type="checkbox" id="e_r"' + (it.fromRight ? ' checked' : '') + '>' + esc(t('fromR')) + '</label>' +
    (!p && !o && T.k !== 't' ? '<label class="chk"><input type="checkbox" id="e_t"' + (it.top ? ' checked' : '') + '>' + esc(t('top')) + '</label><button class="btn" id="e_f">' + esc(t('full')) + '</button>' : '') + '</div>' +
    '<div class="row" style="margin-top:6px"><button class="btn pri" id="eOk">' + esc(t('done')) + '</button><button class="btn" id="eMore">' + esc(t('more')) + '</button><button class="btn dang" id="eDel">' + esc(t('del')) + '</button></div></div>';
  const bind = (id, k) => { const el = $(id); if (el) el.oninput = e => { it[k] = e.target.value; touch(); renderItems(); drawEl(); draw(); }; };
  bind('e_w', 'w'); bind('e_h', 'h'); bind('e_x', 'x'); bind('e_y', 'y'); bind('e_d', 'd'); bind('e_c', 'count'); bind('e_s', 'sill'); bind('e_n', 'note');
  $('e_r').onchange = e => { it.fromRight = e.target.checked; touch(); renderItems(); drawEl(); draw(); };
  if ($('e_t')) $('e_t').onchange = e => { it.top = e.target.checked; touch(); renderEdit(); renderItems(); drawEl(); };
  if ($('e_f')) $('e_f').onclick = () => { it.top = false; it.y = 0; it.h = num(w.h) || num(M().height) || 2700; touch(); renderEdit(); renderItems(); drawEl(); };
  $('eOk').onclick = () => { EDIT = null; renderEdit(); msg(); };
  $('eMore').onclick = () => more(w, it);
  $('eDel').onclick = () => { w.items.splice(EDIT.k, 1); EDIT = null; touch(); renderItems(); renderEdit(); drawEl(); draw(); };
  box.scrollIntoView({ block: 'nearest' });
}
// 18.12.2026: «+ Ещё такой же» — копия элемента (тип, размеры, высота), сразу открыта для правки места
function more(w, it) { const c = Object.assign({}, it, { id: uid(), note: '' }); w.items.push(c); EDIT = { k: w.items.length - 1 }; touch(); renderItems(); renderEdit(); drawEl(); draw(); const f = $('e_x') || $('f_l'); if (f) { f.focus(); f.select(); } }
// 18.12.2026: плинтус — товар: элемент стены (толщина 10/16/18, высота, вся стена или от угла + длина, «уже есть» / «изготовить»)
function plinthEdit(box, w, it, T) {
  const f = (id, key, val) => '<label class="f"><span>' + esc(t(key)) + '</span><input id="' + id + '" inputmode="decimal" value="' + esc(val == null ? '' : val) + '"></label>';
  const seg = (id, opts, cur) => '<div class="seg" id="' + id + '">' + opts.map(o => '<button class="' + (cur === o[0] ? 'on' : '') + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>').join('') + '</div>';
  box.innerHTML = '<div class="ed"><h3><span class="sw" style="background:' + T.c + ';display:inline-block;margin-right:6px"></span>' + esc(tn(it.type)) + '</h3>' +
    '<div class="f">' + seg('p_m', [[1, t('plMake')], [0, t('plHave')]], it.make) + '</div>' +
    '<div class="f" style="margin-top:8px"><span>' + esc(t('plTh')) + '</span>' + seg('p_t', [[10, '10 ' + t('mm')], [16, '16 ' + t('mm')], [18, '18 ' + t('mm')]], num(it.d)) + '</div>' +
    '<div class="grid" style="margin-top:8px">' + f('e_h', 'plh', it.h) +
    (it.whole ? '' : f('e_x', 'x', it.x) + f('e_w', 'plLen', it.w)) +
    '<label class="f" style="grid-column:1/-1"><span>' + esc(t('enote')) + '</span><input id="e_n" value="' + esc(it.note || '') + '"></label></div>' +
    '<div class="row"><label class="chk"><input type="checkbox" id="p_a"' + (it.whole ? ' checked' : '') + '>' + esc(t('plAll')) + '</label>' +
    (it.whole ? '' : '<label class="chk"><input type="checkbox" id="e_r"' + (it.fromRight ? ' checked' : '') + '>' + esc(t('fromR')) + '</label>') + '</div>' +
    '<div class="row" style="margin-top:6px"><button class="btn pri" id="eOk">' + esc(t('done')) + '</button><button class="btn" id="eMore">' + esc(t('more')) + '</button><button class="btn dang" id="eDel">' + esc(t('del')) + '</button></div></div>';
  const upd = () => { touch(); renderItems(); drawEl(); draw(); };
  [['e_h', 'h'], ['e_x', 'x'], ['e_w', 'w'], ['e_n', 'note']].forEach(q => { const el = $(q[0]); if (el) el.oninput = e => { it[q[1]] = e.target.value; upd(); }; });
  $('p_m').querySelectorAll('button').forEach(b => b.onclick = () => { it.make = +b.dataset.v; upd(); renderEdit(); });
  $('p_t').querySelectorAll('button').forEach(b => b.onclick = () => { it.d = +b.dataset.v; upd(); renderEdit(); });
  $('p_a').onchange = e => { it.whole = e.target.checked; upd(); renderEdit(); };
  if ($('e_r')) $('e_r').onchange = e => { it.fromRight = e.target.checked; upd(); };
  $('eOk').onclick = () => { EDIT = null; renderEdit(); msg(); };
  $('eMore').onclick = () => more(w, it);
  $('eDel').onclick = () => { w.items.splice(EDIT.k, 1); EDIT = null; touch(); renderItems(); renderEdit(); drawEl(); draw(); };
  box.scrollIntoView({ block: 'nearest' });
}
function furnEdit(box, w, it, T) {
  const f = (id, key, val, span) => '<label class="f"' + (span ? ' style="grid-column:1/-1"' : '') + '><span>' + esc(t(key)) + '</span><input id="' + id + '" inputmode="decimal" value="' + esc(val == null ? '' : val) + '"></label>';
  box.innerHTML = '<div class="ed"><h3><span class="sw" style="background:' + T.c + ';opacity:.6;display:inline-block;margin-right:6px"></span>' + esc(tn(it.type)) + '</h3><div class="grid">' +
    f('f_l', 'fL', it.x) + f('f_r', 'fR', it.xr) + f('f_w', 'fW', it.w, 1) + f('f_y', 'fY', it.y) + f('f_h', 'fH', it.h) + f('f_d', 'fD', it.d) + (it.top ? f('f_g', 'fG', it.gt) : '') + f('f_o', 'fOff', it.off) +
    (it.top ? '<p class="hint" style="grid-column:1/-1;margin:0">' + esc(t('fTopH')) + '</p>' : '') +
    '<label class="f" style="grid-column:1/-1"><span>' + esc(t('enote')) + '</span><input id="f_n" value="' + esc(it.note || '') + '"></label></div>' +
    '<div class="row"><label class="chk"><input type="checkbox" id="f_t"' + (it.top ? ' checked' : '') + '>' + esc(t('fTop')) + '</label><button class="btn" id="f_a">' + esc(t('fAll')) + '</button></div>' +
    '<div class="row" style="margin-top:6px"><button class="btn pri" id="eOk">' + esc(t('done')) + '</button><button class="btn" id="eMore">' + esc(t('more')) + '</button><button class="btn dang" id="eDel">' + esc(t('del')) + '</button></div></div>';
  const upd = () => { touch(); renderItems(); drawEl(); draw(); };
  [['f_l', 'x'], ['f_r', 'xr'], ['f_w', 'w'], ['f_y', 'y'], ['f_h', 'h'], ['f_d', 'd'], ['f_g', 'gt'], ['f_o', 'off'], ['f_n', 'note']].forEach(q => { const el = $(q[0]); if (el) el.oninput = e => {
    it[q[1]] = e.target.value;
    // 18.12.2026: «до потолка» — либо высота (висит у потолка), либо «от пола» (до потолка): раньше при обоих «от пола» молча терялось
    if (it.top && e.target.value.trim() !== '' && (q[1] === 'y' || q[1] === 'h')) { const o = q[1] === 'y' ? 'h' : 'y'; it[o] = ''; const oe = $(o === 'y' ? 'f_y' : 'f_h'); if (oe) oe.value = ''; }
    upd(); }; });
  $('f_t').onchange = e => { it.top = e.target.checked; if (it.top && it.gt === '') it.gt = 0; if (it.top && num(it.h) > 0 && num(it.y) != null) it.y = ''; touch(); renderEdit(); upd(); };
  $('f_a').onclick = () => { it.x = 0; it.xr = 0; it.w = ''; touch(); renderEdit(); upd(); };
  $('eOk').onclick = () => { EDIT = null; renderEdit(); msg(); };
  $('eMore').onclick = () => more(w, it);
  $('eDel').onclick = () => { w.items.splice(EDIT.k, 1); EDIT = null; touch(); renderItems(); renderEdit(); drawEl(); draw(); };
  box.scrollIntoView({ block: 'nearest' });
}
function drawEl() {
  const s = $('el'); if (!s) return; const W = s.clientWidth, H = s.clientHeight, m = M(), w = m.walls[S.wall]; if (!W || !H || !w) return;
  const Lw = wallL(w) || 3000, Hw = num(w.h) || num(m.height) || 2700, pad = 26, sc = Math.min((W - 2 * pad) / Lw, (H - 2 * pad) / Hw);
  const ox = (W - Lw * sc) / 2, oy = (H + Hw * sc) / 2, X = v => ox + v * sc, Y = v => oy - v * sc;
  let g = '<rect x="' + X(0) + '" y="' + Y(Hw) + '" width="' + Lw * sc + '" height="' + Hw * sc + '" fill="var(--pn)" stroke="var(--ink)" stroke-width="1.5"/>';
  w.items.forEach((it, k) => {
    if (!placed(it)) return; const T = TY[it.type] || {}, gg = geom(it, Lw, Hw);
    const sel = EDIT && EDIT.k === k;
    if (T.k === 'f') {
      g += '<rect x="' + X(gg.x0) + '" y="' + Y(gg.y0 + gg.h) + '" width="' + Math.max(2, gg.w * sc) + '" height="' + Math.max(2, gg.h * sc) + '" fill="' + T.c + '" fill-opacity=".22" stroke="' + T.c + '" stroke-width="' + (sel ? 3 : 1.5) + '" stroke-dasharray="6 4"/>';
      if (gg.w * sc > 40 && gg.h * sc > 16) g += '<text x="' + X(gg.x0 + gg.w / 2) + '" y="' + Y(gg.y0 + gg.h / 2) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="' + T.c + '" style="paint-order:stroke;stroke:var(--pn);stroke-width:3px">' + esc(tn(it.type).replace(/^Кухня: /, '')) + '</text>';
      return;
    }
    g += '<rect x="' + X(gg.x0) + '" y="' + Y(gg.y0 + gg.h) + '" width="' + Math.max(2, gg.w * sc) + '" height="' + Math.max(2, gg.h * sc) + '" fill="' + (T.k === 'o' ? 'var(--bg)' : T.c) + '" stroke="' + T.c + '" stroke-width="' + (sel ? 3 : 1.5) + '" opacity="' + (T.k === 'o' ? 1 : .85) + '"/>';
  });
  g += '<text x="' + (ox + Lw * sc / 2) + '" y="' + (Y(Hw) - 8) + '" text-anchor="middle" font-size="13" fill="var(--mu)">' + (wallL(w) ? Math.round(Lw) : '?') + ' × ' + Math.round(Hw) + '</text>';
  g += '<text x="' + (X(0) + 4) + '" y="' + (oy + 16) + '" font-size="12" fill="var(--mu)">0</text>';
  s.innerHTML = g;
}
// ---------- файл для Базиса (формат «Замер в Базис», одно помещение)
function exportJSON(j, r) {
  const m = r.plan || blankPlan(), ws = order(m), n = ws.length;
  const names = n === 4 ? ['Стена лицевая', 'Стена правая', 'Стена противоположная', 'Стена левая'] : ws.map((w, i) => i === 0 ? 'Стена лицевая' : i === 1 ? 'Стена правая' : i === n - 1 ? 'Стена левая' : 'Стена ' + (i + 1));
  const N = v => num(v);
  return {
    name: [j.order || j.mnum, r.name].filter(Boolean).join(' '), address: j.address, date: today(), height: N(m.height) || 2700, thick: WALL_TH, plinth: null,
    walls: ws.map((w, i) => ({ name: names[i], length: wallL(w) || null, len3: (w.len3 || []).map(N).filter(v => v != null), height: N(w.h), angle: N(w.angle) ?? 90,
      lean: Math.abs(N(w.lean) || 0) ? (w.leanOut ? -1 : 1) * Math.abs(N(w.lean)) : 0,
      items: (w.items || []).filter(it => (TY[it.type] || {}).k !== 'f' || placedIn(it, w, m)).map(it => (TY[it.type] || {}).k === 'f' ? (function () {
        const Lw = wallL(w) || 0, Hw = N(w.h) || N(m.height) || 2700, g = fgeom(it, Lw, Hw);
        return { type: it.type, w: Math.round(g.w), h: Math.round(g.h), x: Math.round(g.x0), y: Math.round(g.y0), fromRight: false, d: Math.round(g.d) || null, note: it.note || '',
          ex: { furn: 1, off: Math.max(0, Math.round(N(it.off) || 0)), name: TY[it.type] ? TY[it.type].ru : it.type, zone: TY[it.type] ? (TY[it.type].grp || (G.find(g => g[3].some(x => x[0] === it.type)) || ['Мебель: прочее'])[0].replace(/^Мебель: /, '')) : '', left: Math.round(g.x0), right: Math.round(Lw - g.x0 - g.w), floor: Math.round(g.y0), top: !!it.top, gapTop: it.top ? (N(it.gt) || 0) : Math.round(Hw - g.y0 - g.h) } };
      })() : ({ type: it.type, w: N(it.w), h: N(it.h), x: N(it.x), y: it.top ? null : N(it.y), fromRight: !!it.fromRight, d: N(it.d), note: it.note || '',
        ex: (TY[it.type] || {}).k === 'l' ? { whole: !!it.whole, make: it.make === 1 } : { top: !!it.top, count: Math.max(1, Math.round(N(it.count) || 1)), sill: N(it.sill) } })) })),
    studiobt: { v: 2, app: 'Studio BT Замер', order: j.order || j.mnum || '', product: r.name, room: r.name, items: r.items.map(i => i.name), client: j.client, phone: j.phone, measurer: (S.me && S.me.n) || '', note: m.note, front: 'Стена лицевая' }
  };
}
const placedIn = (it, w, m) => { const g = fgeom(it, wallL(w) || 3000, num(w.h) || num(m.height) || 2700); return g.w > 0 && g.h > 0; };
// весь заказ: помещения (только с замером стен — в Базис; без стен — только изделия)
function zamerPayload(j, rooms, part) {
  const p = { kind: 'zamer', v: 2, order: j.order, by: (S.me && S.me.n) || '', site: j.site || {}, rooms: rooms.map(r => {
    const cl = checksFor(r.items).filter(c => (r.chk || {})[c]);
    const o = { name: r.name, type: r.type || r.name, items: r.items.map(i => i.added ? { name: i.name, qty: i.qty || 1, added: 1 } : { name: i.name, qty: i.qty || 1 }) };
    if (r.added) o.added = 1;
    if (r.plan && r.plan.walls.some(w => wallL(w))) o.plan = exportJSON(j, r);
    if (r.plan && r.plan.note) o.note = r.plan.note;
    if (cl.length) o.checked = cl;
    return o; }) };
  if (part) { p.part = part; p.last = part[0] === part[1]; } else p.last = true;
  if (j.self) p.free = { mid: j.mid, client: j.client || '', phone: j.phone || '', address: j.address || '', date: j.date || '' };
  return p;
}
const fname = (j, r) => ('Замер ' + [j.order || j.mnum || j.client, r ? r.name : '', today()].filter(Boolean).join(' ')).replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.json';
let MSGT = null;
function msg(text, bad) {
  const el = $('msg');
  if (text) { el.textContent = text; el.style.color = bad ? 'var(--ac)' : 'var(--ok)'; return; }
  el.style.color = '';
  if (MODE === 't') { const d = TD(), n = tzItems(d).length; el.textContent = (d.order ? '№ ' + d.order + ' · ' : '') + (d.client || '') + (n ? ' · ' + tt('items').toLowerCase() + ': ' + n : ''); return; }
  const j = J(); if (!j) { el.textContent = ''; return; }
  const rs = j.rooms.filter(r => !roomDone(r)).map(r => r.name);
  el.textContent = jobNo(j) + (rs.length ? ' · ' + tx('noWalls').toLowerCase() + rs.join(', ') : ' · ' + tx('rooms').toLowerCase() + ': ' + j.rooms.length);
}
function zReady() {
  const j = J(); if (!j) return null;
  if (!j.rooms.length) { msg(tx('pickRoom'), 1); return null; }
  const miss = j.rooms.filter(r => !roomDone(r)).map(r => r.name);
  if (miss.length && !zReady.sure) { zReady.sure = true; msg(tx('noWalls') + miss.join(', ') + tx('again'), 1); return null; }
  zReady.sure = false;
  return j;
}
let DL = null;
// сохранение файла: в Claude — через downloads, на обычном сайте — обычной загрузкой
async function saveFile(name, data) {
  if (DL) { await DL.save({ filename: name, data }); return; }
  const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
async function zSave() { const j = zReady(); if (!j) return; try { await saveFile(fname(j), JSON.stringify(zamerPayload(j, j.rooms), null, 1)); msg(t('saved')); } catch (e) { msg(t('nosave'), 1); } }
// Telegram: приложение открыто кнопкой в боте — замер уходит боту сам (не больше 4096 байт; больше — по помещениям)
const TG = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData !== undefined ? window.Telegram.WebApp : null;
const IN_TG = !!(TG && TG.platform && TG.platform !== 'unknown');
const LIM = 4096, B = s => new TextEncoder().encode(s).length;
async function pack(data) {
  if (B(data) <= LIM) return data;
  if (!window.CompressionStream) return null;
  const buf = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  const z = 'Z1:' + btoa(bin); return B(z) <= LIM ? z : null;
}
function sendTG(z) { if (!IN_TG) throw new Error('not tg'); TG.sendData(z); }
async function zSend() {
  const j = zReady(); if (!j) return;
  let z = await pack(JSON.stringify(zamerPayload(j, j.rooms)));
  if (z) {
    const prev = j.rooms.map(r => r.sent);
    j.rooms.forEach(r => r.sent = true); j.sent = true; j.sentAt = Date.now(); store();
    try { sendTG(z); } catch (e) { j.rooms.forEach((r, i) => r.sent = prev[i]); j.sent = false; store(); msg(t('tgonly'), 1); }
    return;
  }
  // не помещается — по одному помещению (бот собирает их в заказ)
  const left = j.rooms.filter(r => !r.sent), n = j.rooms.length, r = left[0];
  if (!r) { j.rooms.forEach(x => x.sent = false); return zSend(); }
  const k = n - left.length + 1;
  z = await pack(JSON.stringify(zamerPayload(j, [r], [k, n])));
  if (!z) { msg(t('big'), 1); return; }
  r.sent = true; if (left.length === 1) { j.sent = true; j.sentAt = Date.now(); } store();
  msg(left.length === 1 ? tx('partLast').replace('{n}', n) : tx('part').replace('{r}', r.name).replace('{a}', k).replace('{n}', n));
  try { sendTG(z); } catch (e) { r.sent = false; j.sent = false; store(); msg(t('tgonly'), 1); }
}
async function zCopy() {
  const j = zReady(); if (!j) return; const raw = JSON.stringify(zamerPayload(j, j.rooms)), z = await pack(raw), data = z && z.startsWith('Z1:') ? z : raw;
  try { await navigator.clipboard.writeText(data); msg(t('copied')); }
  catch (e) { openDlg('<h3>' + esc(t('copy')) + '</h3><pre class="js">' + esc(data) + '</pre><div class="row"><button class="btn" id="dX">' + esc(t('close')) + '</button></div>'); $('dX').onclick = closeDlg; }
}
function openDlg(h) { $('dlgBox').innerHTML = h; $('dlg').classList.add('on'); }
function closeDlg() { $('dlg').classList.remove('on'); }
$('dlg').onclick = e => { if (e.target === $('dlg')) closeDlg(); };

// ================================================================ ТЗ (вкладка «ТЗ»)
// Форма ТЗ та же, что в программе «Studio BT. Управление предприятием»: схема и списки приходят из tz.json
// (программа выкладывает его кнопкой «Отправить списки на телефоны»). Без интернета — последние загруженные.
const LT = {
  mz: ['📐 Замер', '📐 O‘lchov', '📐 Ölçü', '📐 Measure'], mt: ['📝 ТЗ', '📝 TT', '📝 TT', '📝 Brief'],
  tttl: ['ТЗ', 'Texnik topshiriq', 'Texniki tapşırıq', 'Brief'],
  tlist: ['Все ТЗ', 'Barcha TT', 'Bütün TT', 'All briefs'], tnew: ['+ Новое ТЗ', '+ Yangi TT', '+ Yeni TT', '+ New brief'],
  tord: ['Заказ', 'Buyurtma', 'Sifariş', 'Order'], tby: ['Заполнил (менеджер / замерщик)', 'To‘ldirdi', 'Doldurdu', 'Filled by'],
  tordH: ['Номер заказа — если заказ уже есть в программе. Нет номера — впишите клиента, заказ создастся сам.',
    'Buyurtma raqami — agar dasturda bor bo‘lsa. Raqam yo‘q bo‘lsa — mijozni yozing, buyurtma o‘zi yaratiladi.',
    'Sifariş nömrəsi — proqramda varsa. Nömrə yoxdursa — müştərini yazın, sifariş özü yaradılacaq.',
    'Order number if it already exists. No number — enter the client and an order will be created.'],
  fromZ: ['Взять из замера', 'O‘lchovdan olish', 'Ölçüdən götür', 'Take from measure'],
  items: ['Изделия', 'Buyumlar', 'Məmulatlar', 'Items'], iadd: ['+ Изделие', '+ Buyum', '+ Məmulat', '+ Item'],
  iname: ['Изделие', 'Buyum', 'Məmulat', 'Item'], iroom: ['Помещение', 'Xona', 'Otaq', 'Room'], iqty: ['Кол-во', 'Soni', 'Say', 'Qty'],
  idel: ['Удалить изделие', 'Buyumni o‘chirish', 'Məmulatı sil', 'Delete item'],
  hwadd: ['+ Ещё пожелание', '+ Yana istak', '+ Daha bir istək', '+ One more wish'],
  hwT: ['Что хочет клиент', 'Mijoz nimani xohlaydi', 'Müştəri nə istəyir', 'What the client wants'],
  hwB: ['Производитель', 'Ishlab chiqaruvchi', 'İstehsalçı', 'Manufacturer'], hwN: ['Примечание', 'Izoh', 'Qeyd', 'Note'],
  grp: ['группа / толщина', 'guruh / qalinlik', 'qrup / qalınlıq', 'group / thickness'], dec: ['декор', 'dekor', 'dekor', 'decor'],
  wn: ['уточнение: например, 2 двери у холодильника', 'aniqlik: masalan, muzlatgich yonidagi 2 eshik', 'dəqiqləşdirmə', 'details'],
  brand: ['бренд', 'brend', 'brend', 'brand'], model: ['модель', 'model', 'model', 'model'],
  sign: ['Согласование с клиентом', 'Mijoz bilan kelishish', 'Müştəri ilə razılaşma', 'Client approval'],
  signH: ['Клиент проверяет ТЗ и расписывается пальцем. Подпись попадёт в документ «ТЗ, согласованное с клиентом».',
    'Mijoz TTni tekshirib, barmog‘i bilan imzo qo‘yadi.', 'Müştəri TT-ni yoxlayıb barmağı ilə imza atır.', 'The client checks the brief and signs with a finger.'],
  signer: ['Ф.И.О. клиента', 'Mijozning F.I.Sh.', 'Müştərinin A.S.A.', 'Client name'], sclear: ['Очистить', 'Tozalash', 'Təmizlə', 'Clear'],
  ssigned: ['подписано', 'imzolangan', 'imzalanıb', 'signed'],
  tsend: ['Отправить ТЗ в бот', 'TTni botga yuborish', 'TT-ni bota göndər', 'Send brief to bot'],
  tneed: ['Добавьте хотя бы одно изделие и укажите заказ или клиента', 'Kamida bitta buyum qo‘shing va buyurtma yoki mijozni kiriting', 'Ən azı bir məmulat əlavə edin', 'Add an item and the order or client'],
  tbig: ['ТЗ не помещается в кнопку — нажмите «Копировать» и вставьте текст в чат с ботом', 'TT tugmaga sig‘maydi — «Nusxa olish»ni bosing', 'TT düyməyə sığmır — «Kopyala»', 'Too big — press Copy and paste to the bot'],
  tsent: ['ТЗ отправлено. Фото «хочу вот так» пришлите боту — он подскажет.', 'TT yuborildi. Rasmlarni botga yuboring.', 'TT göndərildi. Şəkilləri bota göndərin.', 'Sent. Send photos to the bot.'],
  lists: ['Списки', 'Ro‘yxatlar', 'Siyahılar', 'Lists'], lnone: ['списки ещё не загружены — нужен интернет', 'ro‘yxatlar yuklanmagan — internet kerak', 'siyahılar yüklənməyib', 'lists not loaded — need internet'],
  lfrom: ['от', 'sanasi', 'tarixi', 'from'], lupd: ['Обновить', 'Yangilash', 'Yenilə', 'Update'],
  photosH: ['Фото «хочу вот так» (Instagram, Pinterest) пришлите боту после отправки ТЗ — бот прикрепит их к изделию.',
    'Rasmlarni TT yuborilgandan keyin botga yuboring.', 'Şəkilləri TT göndərildikdən sonra bota göndərin.', 'Send inspiration photos to the bot after sending.'],
  tdel: ['Удалить ТЗ?', 'TT o‘chirilsinmi?', 'TT silinsin?', 'Delete brief?'], tsentL: ['отправлено', 'yuborilgan', 'göndərilib', 'sent'],
  empty: ['пусто', 'bo‘sh', 'boş', 'empty']
};
const tt = k => (LT[k] || [k])[LI()] || (LT[k] || [k])[0];
const TKEY = 'studiobt.tz.v1', LKEY = 'studiobt.tz.lists';
var TL = null;
try { TL = JSON.parse(localStorage.getItem(LKEY) || 'null'); } catch (e) { TL = null; }
function loadLists(force) {
  fetch('tz.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
    if (!j || !j.schema) return;
    const fresh = !TL || TL.v !== j.v; TL = j;
    try { localStorage.setItem(LKEY, JSON.stringify(j)); } catch (e) { }
    if (fresh || force) { if (MODE === 't') renderTZ(); }
  }).catch(() => { if (force) msg(tt('lnone'), 1); });
}
const dlist = (() => { let n = 0; const cache = {}; return vals => {
  const key = (vals || []).join('\u0001'); if (cache[key]) return cache[key];
  const id = 'tdl' + (++n), dl = document.createElement('datalist'); dl.id = id;
  dl.innerHTML = (vals || []).slice(0, 900).map(v => '<option value="' + esc(v) + '">').join(''); document.body.appendChild(dl); cache[key] = id; return id; }; })();
const L_ = k => (TL && TL.lists && TL.lists[k]) || [];
const CASC = (x, g) => (TL && TL.casc && TL.casc[x] && TL.casc[x][g]) || [];
function inp(cls, val, ph, list, extra) { return '<input class="' + cls + '" value="' + esc(val || '') + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + (list ? ' list="' + list + '"' : '') + (extra || '') + '>'; }
// ---- поля изделия по схеме
function rowHTML(r, tz) {
  const [ty, k, lbl] = r, g = s => tz[k + s] || '';
  let h = '';
  if (ty === 'dims') h = '<div class="l3">' + inp('tf', g('_w'), 'Ш', '', ' data-k="' + k + '_w" inputmode="numeric"') + inp('tf', g('_h'), 'В', '', ' data-k="' + k + '_h" inputmode="numeric"') + inp('tf', g('_d'), 'Г', '', ' data-k="' + k + '_d" inputmode="numeric"') + '</div>';
  else if (ty === 'select') h = inp('tf', tz[k], '', dlist(L_(r[3])), ' data-k="' + k + '"');
  else if (ty === 'area') h = '<textarea class="tf" data-k="' + k + '">' + esc(tz[k] || '') + '</textarea>';
  else if (ty === 'mat' || ty === 'casc') {
    const x = ty === 'mat' ? 'pl' : r[4];
    h = '<div class="g2">' + inp('tf grp', g('_g'), tt('grp'), dlist(L_(r[3])), ' data-k="' + k + '_g" data-x="' + x + '"') +
      inp('tf dec', g('_d'), tt('dec'), dlist(CASC(x, g('_g'))), ' data-k="' + k + '_d"') + '</div>';
  } else if (ty === 'where') {
    const sel = (tz[k] || '').split(', ').filter(Boolean), W = (TL && TL.where) || ['Нижний ярус', 'Средний ярус', 'Верхний ярус', 'Антресоли'];
    h = '<div class="row wh">' + W.map(w => '<label class="chk"><input type="checkbox" class="tw" data-k="' + k + '" value="' + esc(w) + '"' + (sel.includes(w) ? ' checked' : '') + '>' + esc(w) + '</label>').join('') + '</div>' +
      inp('tf', tz[k + '_n'], tt('wn'), '', ' data-k="' + k + '_n"');
  } else if (ty === 'tech') {
    const tech = (TL && TL.tech && TL.tech[r[4]]) || {};
    h = '<div class="g2">' + inp('tf tb', g('_b'), tt('brand'), dlist(L_(r[3]).length ? L_(r[3]) : Object.keys(tech)), ' data-k="' + k + '_b" data-at="' + esc(r[4] || '') + '"') +
      inp('tf tm', g('_m'), tt('model'), dlist(tech[g('_b')] || []), ' data-k="' + k + '_m"') + '</div>';
  } else if (ty === 'fit') {
    h = '<div class="g2">' + inp('tf', g('_b'), tt('brand'), '', ' data-k="' + k + '_b"') + inp('tf', g('_m'), tt('model'), '', ' data-k="' + k + '_m"') + '</div>';
  } else if (ty === 'hw') {
    const rows = (tz.hw && tz.hw.length) ? tz.hw : ((TL && TL.hw) || []).slice(0, 6).map(x => ({ t: x.t, b: '', n: '' }));
    h = '<div class="hwl">' + rows.map(hwRowHTML).join('') + '</div><button class="btn hwadd" type="button">' + esc(tt('hwadd')) + '</button>';
    return '<div class="tr tr-hw">' + h + '</div>';
  } else h = inp('tf', tz[k], '', '', ' data-k="' + k + '"');
  const dep = ty === 'where' ? ' data-dep="' + esc(r[4] || '') + '"' : '';
  return '<div class="tr"' + dep + '><span class="tl">' + esc(lbl) + '</span>' + h + '</div>';
}
function hwTypes() { return ((TL && TL.hw) || []).map(x => x.t); }
function hwBrands(tp) { const x = ((TL && TL.hw) || []).find(h => h.t.toLowerCase() === String(tp || '').trim().toLowerCase()); return x ? x.b : [...new Set(((TL && TL.hw) || []).flatMap(h => h.b))].sort(); }
function hwRowHTML(x) {
  return '<div class="hwr">' + inp('hwt', x.t, tt('hwT'), dlist(hwTypes())) + inp('hwb', x.b, tt('hwB'), dlist(hwBrands(x.t))) +
    inp('hwn', x.n, tt('hwN')) + '<button class="btn dang hwx" type="button" aria-label="✕">✕</button></div>';
}
function filledN(tz) { return Object.keys(tz).filter(k => k !== 'hw' && String(tz[k] || '').trim()).length + ((tz.hw || []).filter(x => x.b || x.n).length); }
// ---- чтение формы изделия в объект
function readItem(box, it) {
  const tz = {};
  box.querySelectorAll('.tf').forEach(e => { const v = e.value.trim(); if (v) tz[e.dataset.k] = v; });
  const wh = {}; box.querySelectorAll('.tw').forEach(e => { if (e.checked) (wh[e.dataset.k] = wh[e.dataset.k] || []).push(e.value); });
  Object.keys(wh).forEach(k => tz[k] = wh[k].join(', '));
  const hw = []; box.querySelectorAll('.hwr').forEach(r => { const x = { t: r.querySelector('.hwt').value.trim(), b: r.querySelector('.hwb').value.trim(), n: r.querySelector('.hwn').value.trim() }; if (x.t || x.b || x.n) hw.push(x); });
  if (hw.length) tz.hw = hw;
  it.tz = tz;
  box.querySelectorAll('.ii').forEach(e => it[e.dataset.f] = e.value.trim());
}
function depUpd(box) {
  box.querySelectorAll('.tr[data-dep]').forEach(r => {
    const d = r.dataset.dep, on = [...box.querySelectorAll('[data-k="' + d + '_g"],[data-k="' + d + '_d"],[data-k="' + d + '"]')].some(e => e.value.trim()) || r.querySelector('.tw:checked');
    r.hidden = !on;
  });
}
// ---- подпись пальцем: штрихи [x0, y0, dx, dy, …] в точках холста
function bindSign(cv) {
  const d = TD(), ctx = cv.getContext('2d');
  const fit = () => { const r = cv.getBoundingClientRect(), k = window.devicePixelRatio || 1; cv.width = r.width * k; cv.height = r.height * k; ctx.setTransform(k, 0, 0, k, 0, 0); paint(); };
  function paint() {
    const r = cv.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height);
    ctx.strokeStyle = getComputedStyle(document.body).color; ctx.lineWidth = 2.4; ctx.lineCap = ctx.lineJoin = 'round';
    const sg = d.sign; if (!sg) return;
    const sx = r.width / sg.w, sy = r.height / sg.h, s = Math.min(sx, sy);
    sg.s.forEach(st => { let x = st[0], y = st[1]; ctx.beginPath(); ctx.moveTo(x * s, y * s); for (let i = 2; i < st.length; i += 2) { x += st[i]; y += st[i + 1]; ctx.lineTo(x * s, y * s); } if (st.length === 2) ctx.lineTo(x * s + .5, y * s + .5); ctx.stroke(); });
  }
  let cur = null, lx = 0, ly = 0;
  const pt = e => { const r = cv.getBoundingClientRect(); return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)]; };
  cv.onpointerdown = e => {
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    const r = cv.getBoundingClientRect();
    if (!d.sign || d.sign.w !== Math.round(r.width)) d.sign = { w: Math.round(r.width), h: Math.round(r.height), s: [] };
    const [x, y] = pt(e); cur = [x, y]; lx = x; ly = y; d.sign.s.push(cur);
  };
  cv.onpointermove = e => { if (!cur) return; const [x, y] = pt(e); if (Math.abs(x - lx) + Math.abs(y - ly) < 3) return; cur.push(x - lx, y - ly); lx = x; ly = y; paint(); };
  cv.onpointerup = cv.onpointercancel = () => { if (!cur) return; cur = null; d.sent = false; tstore(); paint(); $('sgSt').textContent = '✓ ' + tt('ssigned'); };
  new ResizeObserver(fit).observe(cv); fit();
}
// ---- ТЗ: заказ → помещения → изделия (каждое — форма ТЗ по схеме программы)
function nextNum(base, k) { const m = /^(.*?)(\d+)$/.exec(String(base || '')); if (!m) return base || ''; return m[1] + String(+m[2] + k).padStart(m[2].length, '0'); }
function freeNum() {   // номер для нового заказа: следующий по базе, с учётом своих неотправленных новых ТЗ
  const nx = (S.ctx && S.ctx.nx) || ''; if (!nx) return '';
  let k = 0; const mine = TS.list.filter(d => d.isNew && !d.sent && d.order).map(d => d.order);
  while (mine.includes(nextNum(nx, k))) k++;
  return nextNum(nx, k);
}
function tzBlank() { const d = { id: uid(), isNew: true, order: '', client: '', phone: '', address: '', site: {}, ms: { uid: '', date: '', time: '' }, by: (S.me && S.me.n) || S.measurer || '', date: today(), rooms: [], room: 0, sign: null, signer: '', sent: false }; return d; }
function tzLoad() {
  let v = null; try { v = JSON.parse(localStorage.getItem(TKEY2) || 'null'); } catch (e) { }
  if (v && v.list) return v;
  let o = null; try { o = JSON.parse(localStorage.getItem(TKEY) || 'null'); } catch (e) { }
  const list = ((o && o.list) || []).filter(d => (d.items || []).some(i => i.name) || d.client).map(d => {     // ТЗ прежнего вида: изделия по помещениям
    const n = Object.assign(tzBlank(), d, { id: d.id || uid(), isNew: !d.order, rooms: [] });
    (d.items || []).forEach(it => { const rn = (it.room || '').trim() || 'Помещение'; let r = n.rooms.find(x => x.name === rn); if (!r) { r = { id: uid(), name: rn, type: rn, items: [] }; n.rooms.push(r); } r.items.push({ name: it.name, qty: it.qty || 1, tz: it.tz || {} }); });
    delete n.items; return n; });
  return { list, cur: (list[0] || {}).id };
}
const TKEY2 = 'studiobt.tz.v2';
const TS = tzLoad();
if (!TS.list.length) { const d = tzBlank(); TS.list.push(d); TS.cur = d.id; }
const TD = () => TS.list.find(d => d.id === TS.cur) || TS.list[0];
function tstore() { try { localStorage.setItem(TKEY2, JSON.stringify(TS)); } catch (e) { } }
const tzItems = d => (d.rooms || []).flatMap(r => r.items.filter(i => (i.name || '').trim()).map(i => Object.assign({ room: r.name }, i)));
function itemHTML(it, i) {
  const secs = (TL && TL.schema) || [], r = TD().rooms[TD().room] || {};
  return '<details class="it pan"' + (it.open ? ' open' : '') + ' data-i="' + i + '"><summary><b>' + esc(it.name || '—') + '</b>' +
    '<small>' + esc((+it.qty > 1 ? '×' + it.qty + ' · ' : '')) + filledN(it.tz || {}) + '</small></summary>' +
    '<div class="grid" style="margin-top:10px">' +
    '<label class="f" style="grid-column:span 2"><span>' + esc(tt('iname')) + '</span>' + inp('ii', it.name, '', dlist(furnFor(r.type || r.name).concat(L_('goods'))), ' data-f="name"') + '</label>' +
    '<label class="f"><span>' + esc(tt('iqty')) + '</span>' + inp('ii', it.qty || 1, '', '', ' data-f="qty" inputmode="numeric"') + '</label></div>' +
    (secs.length ? secs.map(([title, rows], si) => '<details class="sec"' + (si < 2 ? ' open' : '') + '><summary>' + esc(title) + '</summary>' +
      rows.map(rr => rowHTML(rr, it.tz || {})).join('') + '</details>').join('') : '<p class="hint">' + esc(tt('lnone')) + '</p>') +
    '<p class="hint">' + esc(tt('photosH')) + '</p>' +
    '<div class="row" style="margin-top:8px"><button class="btn dang idel" type="button">' + esc(tt('idel')) + '</button></div></details>';
}
function bindItem(box, it, list) {
  const save = () => { readItem(box, it); TD().sent = false; tstore(); const s = box.querySelector('summary small'); if (s) s.textContent = (+it.qty > 1 ? '×' + it.qty + ' · ' : '') + filledN(it.tz); box.querySelector('summary b').textContent = it.name || '—'; msg(); };
  box.addEventListener('input', e => {
    const el = e.target;
    if (el.classList.contains('grp')) { const dec = el.parentNode.querySelector('.dec'); dec.setAttribute('list', dlist(CASC(el.dataset.x, el.value.trim()))); }
    if (el.classList.contains('tb')) { const tech = (TL && TL.tech && TL.tech[el.dataset.at]) || {}; el.parentNode.querySelector('.tm').setAttribute('list', dlist(tech[el.value.trim()] || [])); }
    if (el.classList.contains('hwt')) el.parentNode.querySelector('.hwb').setAttribute('list', dlist(hwBrands(el.value)));
    depUpd(box); save();
  });
  box.addEventListener('change', () => { depUpd(box); save(); });
  box.addEventListener('toggle', () => { it.open = box.open; tstore(); });
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('hwadd')) { b.previousElementSibling.insertAdjacentHTML('beforeend', hwRowHTML({ t: '', b: '', n: '' })); b.previousElementSibling.lastElementChild.querySelector('input').focus(); }
    else if (b.classList.contains('hwx')) { b.parentNode.remove(); save(); }
    else if (b.classList.contains('idel')) {
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = tt('idel') + '?'; return; }
      list.splice(list.indexOf(it), 1); tstore(); renderTZ();
    }
  });
  depUpd(box);
}

// ---- экран ТЗ
function renderTZ() {
  const d = TD(), lv = TL && TL.v ? tt('lfrom') + ' ' + String(TL.v).slice(0, 10).split('-').reverse().join('.') : tt('lnone'), cx = S.ctx || {};
  if (d.isNew && !d.sent && !d.order) d.order = freeNum();
  if (!d.by && S.me && S.me.n) d.by = S.me.n;
  if (d.room >= d.rooms.length) d.room = 0;
  const r = d.rooms[d.room], ms = cx.ms || [];
  $('mainT').innerHTML =
    '<div class="row" style="justify-content:space-between"><h2 style="margin:6px 0 10px">' + esc(tt('tord')) + (d.sent ? ' <small class="ok">· ' + esc(tt('tsentL')) + '</small>' : '') + '</h2>' +
    '<div class="row"><button class="btn" id="tList">' + esc(tt('tlist')) + '</button><button class="btn" id="tNew">' + esc(tx('newOrd')) + '</button></div></div>' +
    '<div class="pan"><div class="seg" role="group"><button id="tIsNew" class="' + (d.isNew ? 'on' : '') + '">' + esc(tx('newOrd')) + '</button><button id="tIsOld" class="' + (d.isNew ? '' : 'on') + '">' + esc(tx('existOrd')) + '</button></div>' +
    '<div class="grid" style="margin-top:10px"><label class="f"><span>' + esc(t('order')) + '</span><input id="t_order" value="' + esc(d.order) + '"' + (d.isNew ? '' : ' list="' + dlist((cx.ord || []).map(o => o[0])) + '" placeholder="' + esc(tx('pickOrd')) + '"') + ' autocomplete="off"></label>' +
    fld('t_client', 'client', d.client) + fld('t_phone', 'phone', d.phone, 'type="tel"') + fld('t_address', 'address', d.address, '', 1) +
    '<label class="f"><span>' + esc(tt('tby')) + '</span><input id="t_by" value="' + esc(d.by) + '"></label></div>' +
    (d.isNew ? '<p class="hint">' + esc(cx.last ? tx('lastIn') + ': ' + cx.last + '. ' : '') + esc(tx('numH')) + '</p>' : '') + '</div>' +
    '<h2>' + esc(tx('obj')) + '</h2><div class="pan" id="tSite">' + siteFields('ts_', d.site) + '</div>' +
    '<h2>' + esc(tx('msr')) + '</h2><div class="pan"><div class="grid"><label class="f" style="grid-column:span 2"><span>' + esc(tx('msrWho')) + '</span><select id="t_ms"><option value="">' + esc(tx('msrNone')) + '</option>' +
    ms.map(m => '<option value="' + m[0] + '"' + (String(m[0]) === String(d.ms.uid) ? ' selected' : '') + '>' + esc(m[1]) + '</option>').join('') + '</select></label>' +
    '<label class="f"><span>' + esc(tx('mdate')) + '</span><input id="t_md" type="date" value="' + esc(d.ms.date) + '"></label><label class="f"><span>' + esc(tx('mtime')) + '</span><input id="t_mt" type="time" value="' + esc(d.ms.time) + '"></label></div>' +
    '<p class="hint">' + esc(tx('msrH')) + '</p></div>' +
    '<h2>' + esc(tx('rooms')) + '</h2><div class="tabs" id="tRooms">' + d.rooms.map((x, i) => '<button data-i="' + i + '" class="' + (i === d.room ? 'on' : '') + '">' + esc(x.name) + (x.items.length ? ' · ' + x.items.length : '') + '</button>').join('') +
    '<button id="tRAdd" class="add">' + esc(tx('addRoom')) + '</button></div>' +
    (r ? '<div class="pan" style="margin-top:10px"><div class="grid"><label class="f"><span>' + esc(tx('roomName')) + '</span><input id="t_rn" value="' + esc(r.name) + '"></label></div>' +
      '<div class="row" style="margin-top:8px;justify-content:space-between"><b>' + esc(tx('furn')) + '</b><button class="btn dang sm" id="tRDel">' + esc(tx('delRoom')) + '</button></div>' +
      '<div id="tItems" style="margin-top:8px">' + r.items.map(itemHTML).join('') + '</div>' +
      '<div class="row" style="margin-top:6px"><input id="tItIn" list="' + dlist(furnFor(r.type || r.name).concat(L_('goods'))) + '" placeholder="' + esc(tx('itemPh')) + '" style="flex:1 1 180px"><button class="btn" id="tAdd">' + esc(tx('addItem')) + '</button></div></div>'
      : '<p class="hint">' + esc(tx('tzNoRoom')) + '</p>') +
    '<h2>' + esc(tt('sign')) + '</h2><div class="pan"><p class="hint" style="margin-top:0">' + esc(tt('signH')) + '</p>' +
    '<label class="f"><span>' + esc(tt('signer')) + '</span><input id="t_signer" value="' + esc(d.signer || d.client || '') + '"></label>' +
    '<canvas id="sg" class="sgc"></canvas><div class="row"><span id="sgSt" class="hint" style="flex:1;margin:0">' + (d.sign && d.sign.s.length ? '✓ ' + esc(tt('ssigned')) : '') + '</span>' +
    '<button class="btn" id="sgClr">' + esc(tt('sclear')) + '</button></div></div>' +
    '<p class="hint">' + esc(tt('lists')) + ': ' + esc(lv) + ' · <a href="#" id="tLupd">' + esc(tt('lupd')) + '</a></p>';
  const ch = () => { d.sent = false; tstore(); msg(); };
  ['client', 'phone', 'address', 'by'].forEach(k => $('t_' + k).oninput = e => { d[k] = e.target.value; ch(); });
  $('t_order').oninput = e => {
    d.order = e.target.value.trim(); ch();
    if (!d.isNew) { const o = (cx.ord || []).find(x => x[0].toLowerCase() === d.order.toLowerCase()); if (o) { d.client = d.client || o[1]; d.phone = d.phone || o[2]; d.address = d.address || o[3]; ['client', 'phone', 'address'].forEach(k => $('t_' + k).value = d[k]); tstore(); } }
  };
  $('tIsNew').onclick = () => { if (d.isNew) return; d.isNew = true; d.order = ''; ch(); renderTZ(); };
  $('tIsOld').onclick = () => { if (!d.isNew) return; d.isNew = false; d.order = ''; ch(); renderTZ(); $('t_order').focus(); };
  bindSite($('tSite'), d.site, ch);
  $('t_ms').onchange = e => { d.ms.uid = e.target.value; ch(); };
  $('t_md').onchange = e => { d.ms.date = e.target.value; ch(); }; $('t_mt').onchange = e => { d.ms.time = e.target.value; ch(); };
  $('t_signer').oninput = e => { d.signer = e.target.value; tstore(); };
  $('tRooms').querySelectorAll('[data-i]').forEach(b => b.onclick = () => { d.room = +b.dataset.i; tstore(); renderTZ(); });
  $('tRAdd').onclick = () => tzRoomDlg(d);
  if (r) {
    $('t_rn').oninput = e => { r.name = e.target.value; ch(); const b = $('tRooms').children[d.room]; if (b) b.textContent = r.name; };
    $('tRDel').onclick = e => { const b = e.target; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = tx('delRoom') + '?'; return; } d.rooms.splice(d.room, 1); d.room = 0; ch(); renderTZ(); };
    $('tItems').querySelectorAll('details.it').forEach(box => bindItem(box, r.items[+box.dataset.i], r.items));
    const add = () => { const v = $('tItIn').value.trim(); if (!v) { $('tItIn').focus(); return; } r.items.forEach(x => x.open = false); r.items.push({ name: v, qty: 1, tz: {}, open: true }); ch(); renderTZ(); const l = $('tItems').lastElementChild; if (l) l.scrollIntoView({ block: 'start' }); };
    $('tAdd').onclick = add; $('tItIn').onkeydown = e => { if (e.key === 'Enter') add(); };
  }
  $('tNew').onclick = () => { const n = tzBlank(); TS.list.unshift(n); TS.cur = n.id; tstore(); renderTZ(); window.scrollTo(0, 0); };
  $('tList').onclick = tzListDlg;
  $('sgClr').onclick = () => { d.sign = null; tstore(); renderTZ(); };
  $('tLupd').onclick = e => { e.preventDefault(); loadLists(true); };
  bindSign($('sg'));
  tstore(); msg();
}
function tzRoomDlg(d) {
  const list = roomsFor(d.site && d.site.obj);
  openDlg('<h3 style="margin-top:0">' + esc(tx('pickRoom')) + '</h3><div class="types">' + list.map(x => '<button data-r="' + esc(x) + '">' + esc(x) + '</button>').join('') + '</div>' +
    '<label class="f" style="margin-top:12px"><span>' + esc(tx('roomOther')) + '</span><input id="dRoom"></label>' +
    '<div class="row" style="margin-top:10px"><button class="btn pri" id="dOk">' + esc(t('done')) + '</button><button class="btn" id="dX">' + esc(t('cancel')) + '</button></div>');
  const add = (name, type) => {
    name = String(name || '').trim(); if (!name) return;
    let nm = name, k = 2; while (d.rooms.some(r => r.name.toLowerCase() === nm.toLowerCase())) nm = name + ' ' + k++;
    d.rooms.push({ id: uid(), name: nm, type: type || name, items: [] }); d.room = d.rooms.length - 1; d.sent = false; tstore(); closeDlg(); renderTZ();
    $('tItIn') && $('tItIn').scrollIntoView({ block: 'center' });
  };
  $('dlgBox').querySelectorAll('[data-r]').forEach(b => b.onclick = () => add(b.dataset.r, b.dataset.r));
  $('dOk').onclick = () => add($('dRoom').value); $('dX').onclick = closeDlg;
}
function tzListDlg() {
  openDlg('<h3 style="margin-top:0">' + esc(tt('tlist')) + '</h3><ul class="list">' + TS.list.map(d => '<li class="' + (d.id === TS.cur ? 'on' : '') + '"><span class="t">' +
    esc((d.order ? '№ ' + d.order + ' · ' : '') + (d.client || '—')) + '<br><small class="mu">' + esc([d.rooms.map(r => r.name).join(', '), fdate(d.date), d.sent ? tt('tsentL') : ''].filter(Boolean).join(' · ')) + '</small></span>' +
    '<button class="btn" data-o="' + d.id + '">' + esc(t('open')) + '</button><button class="btn dang" data-d="' + d.id + '">✕</button></li>').join('') +
    '</ul><div class="row" style="margin-top:10px"><button class="btn" id="dX">' + esc(t('close')) + '</button></div>');
  $('dX').onclick = closeDlg;
  $('dlgBox').querySelectorAll('[data-o]').forEach(b => b.onclick = () => { TS.cur = b.dataset.o; tstore(); closeDlg(); renderTZ(); window.scrollTo(0, 0); });
  $('dlgBox').querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = tt('tdel'); return; }
    TS.list = TS.list.filter(d => d.id !== b.dataset.d); if (!TS.list.length) TS.list.push(tzBlank()); if (!TS.list.find(d => d.id === TS.cur)) TS.cur = TS.list[0].id; tstore(); tzListDlg(); renderTZ();
  });
}
function tzPayload() {
  const d = TD(), items = tzItems(d).map(i => {
    const tz = Object.assign({}, i.tz || {}); if (tz.hw) { tz.hw = tz.hw.filter(x => x.b || x.n); if (!tz.hw.length) delete tz.hw; }
    const o = { name: i.name.trim(), room: i.room, tz }; if (+i.qty > 1) o.qty = +i.qty; return o; });
  const p = { kind: 'tz', v: 2, items, rooms: d.rooms.map(r => ({ name: r.name, type: r.type || r.name })) };
  if (d.isNew) p.new = 1;
  ['order', 'client', 'phone', 'address', 'by', 'date'].forEach(k => { if ((d[k] || '').trim()) p[k] = d[k].trim(); });
  if (Object.keys(d.site || {}).length) p.site = d.site;
  if (d.ms && d.ms.uid) p.measure = { uid: +d.ms.uid, date: d.ms.date || '', time: d.ms.time || '' };
  if (d.sign && d.sign.s.length) { p.sign = d.sign; p.signer = (d.signer || d.client || '').trim(); }
  return p;
}
function tzReady() {
  const p = tzPayload();
  if (!p.order && !p.new) { msg(tx('tzNoNum'), 1); $('t_order') && $('t_order').focus(); return null; }
  if (p.new && !(p.client && p.phone)) { msg(tx('tzNoCli'), 1); $(!p.client ? 't_client' : 't_phone').focus(); return null; }
  if (!p.items.length) { msg(tx('tzNoRoom'), 1); return null; }
  return p;
}
async function tzSend() {
  const p = tzReady(); if (!p) return;
  const z = await pack(JSON.stringify(p));
  if (!z) { msg(tt('tbig'), 1); return; }
  TD().sent = true; tstore();
  try { sendTG(z); } catch (e) { TD().sent = false; tstore(); msg(t('tgonly'), 1); }
}
async function tzCopy() {
  const p = tzReady(); if (!p) return;
  const raw = JSON.stringify(p), z = await pack(raw), data = z && z.startsWith('Z1:') ? z : raw;
  try { await navigator.clipboard.writeText(data); msg(t('copied')); }
  catch (e) { openDlg('<h3>' + esc(t('copy')) + '</h3><pre class="js">' + esc(data) + '</pre><div class="row"><button class="btn" id="dX">' + esc(t('close')) + '</button></div>'); $('dX').onclick = closeDlg; }
}
async function tzSaveFile() {
  const p = tzReady(); if (!p) return;
  try { await saveFile('ТЗ ' + (p.order || p.client || '') + ' ' + today() + '.json', JSON.stringify(p, null, 1)); msg(t('saved')); } catch (e) { msg(t('nosave'), 1); }
}

// ---- режимы по роли: замерщик — «Замер», менеджер — «ТЗ», руководитель — оба
function setMode(m) {
  m = APP;   // 18.12.2026: замер и ТЗ — отдельные страницы (index.html и tz.html), каждая со своей кнопкой в боте
  MODE = m; try { sessionStorage.setItem('studiobt.mode', m); } catch (e) { }
  $('mZ').classList.toggle('on', m === 'z'); $('mT').classList.toggle('on', m === 't');
  $('mainZ').hidden = m !== 'z'; $('mainT').hidden = m !== 't';
  $('ttl').textContent = m === 't' ? tt('tttl') : t('ttl');
  $('bSend').textContent = m === 't' ? tt('tsend') : tx('sendZ');
  if (m === 't') { renderTZ(); if (!TL) loadLists(); } else renderJob();
  msg();
}
$('mZ').onclick = () => setMode('z'); $('mT').onclick = () => setMode('t');
$('bSend').onclick = () => MODE === 't' ? tzSend() : zSend();
$('bCopy').onclick = () => MODE === 't' ? tzCopy() : zCopy();
$('bSave').onclick = () => MODE === 't' ? tzSaveFile() : zSave();
$('bJobs').onclick = jobsDlg;
function langBtns() { LANGS.forEach(c => $('l' + c).classList.toggle('on', (S.lang || 'ru') === c)); document.documentElement.lang = S.lang || 'ru'; }
function lang(l) { S.lang = l; store(); langBtns(); all(); }
LANGS.forEach(c => $('l' + c).onclick = () => lang(c));
function all() {
  const r = ROLE().includes(APP === 't' ? 'm' : 'z') ? ROLE() : '';   // замер — роль «z», ТЗ — роль «m»
  $('noAcc').hidden = !!r; $('app').hidden = !r; $('bar').hidden = !r;
  $('noAcc').innerHTML = '<h2>' + esc(tx('noacc')) + '</h2><p class="hint" style="font-size:15px">' + esc(tx('noaccH')) + '</p>';
  if (!r) { $('ttl').textContent = APP === 't' ? tt('tttl') : t('ttl'); return; }
  $('nav').hidden = true;
  $('mZ').textContent = tt('mz'); $('mT').textContent = tt('mt');
  $('hPlan').textContent = t('plan'); $('hWalls').textContent = t('walls'); $('hWallsH').textContent = t('wallsH'); $('hNote').textContent = t('notes');
  $('bSave').textContent = t('save'); $('bCopy').textContent = t('copy'); $('hStore').textContent = t('store');
  $('bCopy').hidden = IN_TG; $('bSend').hidden = !IN_TG; $('bSave').classList.toggle('pri', !IN_TG);
  setMode(MODE);
}
var MODE = APP;
window.SBT = { J, R, zamerPayload, tzPayload, TD, get S() { return S; } };   // для проверки
window.addEventListener('hashchange', () => { if (/tg=/.test(location.hash)) location.reload(); });
(async () => {
  const d = await readHash();
  // 18.12.2026: менеджер (только ТЗ), открывший замер по старой кнопке бота, — сразу на страницу ТЗ
  if (d && APP === 'z' && d.r && !d.r.includes('z') && d.r.includes('m')) { location.replace('tz.html' + location.hash); return; }
  if (d && APP === 't' && d.r && !d.r.includes('m') && d.r.includes('z')) { location.replace('index.html' + location.hash); return; }
  if (d) { mergeBot(d); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } }
  MODE = APP;
  if (IN_TG) { try { TG.ready(); TG.expand(); } catch (e) { } }
  langBtns(); all(); loadCat(); loadLists();
  try { DL = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { DL = null; }
})();

}
