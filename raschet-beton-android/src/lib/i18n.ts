import { useSyncExternalStore } from 'react';

export type Lang = 'ru' | 'en' | 'ar';
export type Units = 'metric' | 'imperial';

export type Settings = { lang: Lang; units: Units };

export const LANGS: { value: Lang; label: string }[] = [
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
  { value: 'ar', label: 'العربية' },
];

/**
 * All interface strings. Every entry is [ru, en, ar]. `**…**` marks a bold
 * run, rendered by the `Rich` helper; `{name}` is an interpolation slot.
 */
const MESSAGES = {
  // ---------- common ----------
  'common.back': ['Назад', 'Back', 'رجوع'],
  'common.cancel': ['Отмена', 'Cancel', 'إلغاء'],
  'common.save': ['Сохранить', 'Save', 'حفظ'],
  'common.create': ['Создать', 'Create', 'إنشاء'],
  'common.delete': ['Удалить', 'Delete', 'حذف'],
  'common.clear': ['Очистить', 'Clear', 'مسح'],
  'common.done': ['Готово', 'Done', 'تم'],
  'common.confirm': ['Подтвердить', 'Confirm', 'تأكيد'],
  'common.rename': ['Переименовать', 'Rename', 'إعادة تسمية'],
  'common.closeMessage': ['Закрыть сообщение', 'Close message', 'إغلاق الرسالة'],
  'common.less': ['меньше', 'less', 'أقل'],
  'common.more': ['больше', 'more', 'أكثر'],
  'common.changeSign': ['Сменить знак', 'Change sign', 'تغيير الإشارة'],
  'common.collapse': ['Свернуть панель', 'Collapse panel', 'طي اللوحة'],
  'common.expand': ['Развернуть панель', 'Expand panel', 'توسيع اللوحة'],
  'common.howItWorks': ['Как это работает', 'How it works', 'كيف يعمل'],
  'common.settings': ['Настройки', 'Settings', 'الإعدادات'],

  // ---------- settings ----------
  'settings.title': ['Настройки', 'Settings', 'الإعدادات'],
  'settings.language': ['Язык', 'Language', 'اللغة'],
  'settings.units': ['Единицы измерений', 'Units', 'وحدات القياس'],
  'settings.metric': ['Метрические', 'Metric', 'متري'],
  'settings.imperial': ['Имперические', 'Imperial', 'إمبريالي'],
  'settings.hint': [
    'Изменения применяются сразу ко всему приложению.',
    'Changes apply to the whole app immediately.',
    'تُطبَّق التغييرات على التطبيق كله فورًا.',
  ],

  // ---------- app / kinds ----------
  'app.title': ['Бетон', 'Concrete', 'الخرسانة'],
  'app.sub': ['объём по контуру — офлайн', 'volume by outline — offline', 'الحجم حسب المحيط — دون اتصال'],
  'app.projectTitle': ['Название расчёта', 'Calculation name', 'اسم الحساب'],
  'app.projectLabel': ['Как назвать расчёт', 'Name the calculation', 'تسمية الحساب'],
  'app.folderTitle': ['Название папки', 'Folder name', 'اسم المجلد'],
  'app.folderLabel': ['Как назвать папку', 'Name the folder', 'تسمية المجلد'],
  'app.newFolder': ['Новая папка', 'New folder', 'مجلد جديد'],
  'app.namePlaceholder': ['Например, «Дом на склоне»', 'For example, “Hillside house”', 'مثال: «منزل على منحدر»'],
  'app.name': ['Название', 'Name', 'الاسم'],
  'kind.slab': ['Плита', 'Slab', 'بلاطة'],
  'kind.strip': ['Лента', 'Strip footing', 'أساس شريطي'],
  'folder.myCalcs': ['Мои расчёты', 'My calculations', 'حساباتي'],
  'folder.default': ['Новая папка', 'New folder', 'مجلد جديد'],

  // ---------- type pick ----------
  'tp.title': ['Что заливаем?', 'What are we pouring?', 'ماذا نصُبّ؟'],
  'tp.inFolder': ['в папке «{folder}»', 'in folder “{folder}”', 'في مجلد «{folder}»'],
  'tp.choose': ['выберите тип конструкции', 'choose the structure type', 'اختر نوع العنصر'],
  'tp.slab': ['Плита', 'Slab', 'بلاطة'],
  'tp.slabDesc': [
    'Площадка, пол, перекрытие. Любая многоугольная форма, толщина с уклоном.',
    'Pad, floor, slab-on-grade. Any polygonal shape, thickness with fall.',
    'منصة أو أرضية أو سقف. أي شكل متعدد الأضلاع، وسماكة بميل.',
  ],
  'tp.slabCta': ['Нарисовать контур →', 'Draw the outline →', 'ارسم المحيط ←'],
  'tp.strip': ['Лента', 'Strip footing', 'أساس شريطي'],
  'tp.stripDesc': [
    'Фундамент, ростверк. Разомкнутая или кольцо, ответвления, своя ширина у каждого участка.',
    'Foundation, grade beam. Open or closed ring, branches, per-segment width.',
    'أساس أو ميدة. خط مفتوح أو حلقة، تفرعات، وعرض مستقل لكل مقطع.',
  ],
  'tp.stripCta': ['Задать ширину и рисовать →', 'Set width and draw →', 'حدّد العرض وارسم ←'],
  'tp.note': [
    'Контур сразу выпрямится: углы станут 90°, линии — параллельными или перпендикулярными.',
    'The outline is straightened at once: corners become 90°, lines parallel or perpendicular.',
    'يُستقيم المحيط فورًا: تصبح الزوايا 90° والخطوط متوازية أو متعامدة.',
  ],

  // ---------- home ----------
  'home.empty': ['Пока пусто', 'Empty for now', 'فارغ حاليًا'],
  'home.calcOne': ['расчёт', 'calculation', 'حساب'],
  'home.calcFew': ['расчёта', 'calculations', 'حسابات'],
  'home.calcMany': ['расчётов', 'calculations', 'حسابًا'],
  'home.actionsCalc': ['Действия: {name}', 'Actions: {name}', 'إجراءات: {name}'],
  'home.backFolders': ['Назад к папкам', 'Back to folders', 'رجوع إلى المجلدات'],
  'home.actionsFolder': ['Действия: папка {name}', 'Actions: folder {name}', 'إجراءات: مجلد {name}'],
  'home.newCalc': ['Новый расчёт', 'New calculation', 'حساب جديد'],
  'home.newCalcHint': [
    'плита или лента — нарисуйте контур пальцем',
    'slab or strip — draw the outline with your finger',
    'بلاطة أو أساس شريطي — ارسم المحيط بإصبعك',
  ],
  'home.folderEmpty': [
    'Здесь появятся расчёты этой папки.',
    'Calculations in this folder will appear here.',
    'ستظهر هنا حسابات هذا المجلد.',
  ],
  'home.emptyText': [
    'Расчёты хранятся в папках. Создайте первую — например, «Дом» или «Участок».',
    'Calculations live in folders. Create the first one — for example “House” or “Site”.',
    'تُحفظ الحسابات في مجلدات. أنشئ أول مجلد — مثل «منزل» أو «موقع».',
  ],
  'home.createFolder': ['Создать папку', 'Create folder', 'إنشاء مجلد'],
  'home.folders': ['Папки', 'Folders', 'المجلدات'],
  'home.addFolder': ['+ Папка', '+ Folder', '+ مجلد'],
  'home.note': [
    'Всё хранится только на этом устройстве. Интернет не нужен, данные никуда не уходят.',
    'Everything is stored on this device only. No internet needed, nothing leaves the device.',
    'كل شيء محفوظ على هذا الجهاز فقط. لا حاجة للإنترنت ولا تُرسل البيانات إلى أي مكان.',
  ],
  'home.actionsCalcTitle': ['Действия с расчётом', 'Calculation actions', 'إجراءات الحساب'],
  'home.moveToFolder': ['Переместить в другую папку', 'Move to another folder', 'نقل إلى مجلد آخر'],
  'home.deleteCalc': ['Удалить расчёт', 'Delete calculation', 'حذف الحساب'],
  'home.actionsFolderTitle': ['Действия с папкой', 'Folder actions', 'إجراءات المجلد'],
  'home.renameFolder': ['Переименовать папку', 'Rename folder', 'إعادة تسمية المجلد'],
  'home.deleteFolder': ['Удалить папку', 'Delete folder', 'حذف المجلد'],
  'home.moveCalcTitle': ['Переместить расчёт', 'Move calculation', 'نقل الحساب'],
  'home.deleteCalcQ': ['Удалить расчёт?', 'Delete calculation?', 'حذف الحساب؟'],
  'home.deleteCalcText': [
    '«{name}» будет удалён с этого устройства. Отменить это действие нельзя.',
    '“{name}” will be deleted from this device. This cannot be undone.',
    'سيُحذف «{name}» من هذا الجهاز. لا يمكن التراجع عن هذا الإجراء.',
  ],
  'home.deleteFolderQ': ['Удалить папку?', 'Delete folder?', 'حذف المجلد؟'],
  'home.deleteFolderText': [
    '«{name}» и все расчёты внутри ({count}) будут удалены с этого устройства. Отменить это действие нельзя.',
    '“{name}” and all {count} calculations inside will be deleted from this device. This cannot be undone.',
    'سيُحذف «{name}» وكل الحسابات داخله ({count}) من هذا الجهاز. لا يمكن التراجع عن هذا الإجراء.',
  ],
  'home.deleteFolderEmptyText': [
    '«{name}» будет удалена. Расчётов внутри нет.',
    '“{name}” will be deleted. It contains no calculations.',
    'سيُحذف «{name}». لا توجد حسابات بداخله.',
  ],
  'home.deleteAll': ['Удалить всё', 'Delete all', 'حذف الكل'],

  // ---------- HUD ----------
  'hud.volume': ['Объём', 'Volume', 'الحجم'],
  'hud.enterLen': ['Введите длину любого отрезка', 'Enter the length of any edge', 'أدخل طول أي ضلع'],
  'hud.concreteVolume': ['Объём бетона', 'Concrete volume', 'حجم الخرسانة'],
  'hud.sizeTitle': [
    'Габариты полезной площади: ширина × высота',
    'Usable footprint: width × height',
    'أبعاد المساحة المفيدة: العرض × الارتفاع',
  ],
  'hud.sizeAria': [
    'Габариты {w} на {h} метров',
    'Footprint {w} by {h} feet',
    'الأبعاد {w} في {h} قدم',
  ],
  'hud.area': ['Площадь', 'Area', 'المساحة'],
  'hud.avg': ['ср.', 'avg.', 'متوسط'],
  'hud.centerLen': ['Длина оси', 'Centreline length', 'طول المحور'],
  'hud.alongSlopes': ['по откосам', 'along slopes', 'على المنحدرات'],
  'hud.tooth': ['зуб', 'lip', 'الشفة'],

  // ---------- editor tabs ----------
  'ed.dims': ['Контур', 'Outline', 'المحيط'],
  'ed.offsets': ['Отступы', 'Offsets', 'الإزاحات'],
  'ed.thickness': ['Толщина', 'Thickness', 'السماكة'],
  'ed.depthTab': ['Глубина', 'Depth', 'العمق'],

  // ---------- slab editor ----------
  'slab.selfCross': [
    'Так контур пересечётся сам с собой — поставьте точку в стороне.',
    'That would cross the outline itself — place the point aside.',
    'سيقطع المحيط نفسه — ضع النقطة جانبًا.',
  ],
  'slab.scaleFirst': [
    'Сначала введите длину любой стороны главного контура — она задаст масштаб.',
    'First enter the length of any side of the main outline — it sets the scale.',
    'أدخل أولًا طول أي ضلع في المحيط الرئيسي — فهو يحدد المقياس.',
  ],
  'slab.addContour': ['Добавить контур', 'Add outline', 'إضافة محيط'],
  'slab.hintEmpty': [
    'Нажимайте на холст — это углы плиты. Чтобы замкнуть контур, нажмите на **первую точку**. Форма может быть любой, лишь бы без самопересечений.',
    'Tap the canvas to place the slab corners. To close the outline, tap the **first point**. The shape can be anything as long as it does not cross itself.',
    'اضغط على اللوحة لتحديد زوايا البلاطة. لإغلاق المحيط اضغط على **النقطة الأولى**. يمكن أن يكون الشكل أيًا ألا يتقاطع مع نفسه.',
  ],
  'slab.hintDraftNew': [
    'Новый контур: проведёте его **снаружи** — объём прибавится, **внутри** плиты — станет выемкой. ',
    'New outline: draw it **outside** and its volume adds up; draw it **inside** the slab and it becomes a void. ',
    'محيط جديد: ارسمه **خارج** البلاطة فيُضاف حجمه، أو **داخلها** فيصبح فتحة. ',
  ],
  'slab.hintDraft': [
    'Нажимайте на холст — это углы. Замкните, нажав **первую точку**: после трёх углов четвёртый достроится сам.',
    'Tap the canvas to place corners. Close the outline by tapping the **first point**: after three corners the fourth is completed automatically.',
    'اضغط على اللوحة لتحديد الزوايا. أغلق المحيط بالضغط على **النقطة الأولى**: بعد ثلاث زوايا تُكمل الرابعة تلقائيًا.',
  ],
  'slab.undoPoint': ['Отменить точку', 'Undo point', 'تراجع عن نقطة'],
  'slab.reset': ['Сбросить', 'Reset', 'إعادة تعيين'],
  'slab.hintLengths': [
    'Введённое число **закрепляется** (зелёное) и больше не меняется само. Остальные стороны подстраиваются, углы остаются прямыми. Если одна из двух соседних перпендикулярных сторон закреплена зелёным, она **остаётся на месте** — сдвигается только противоположная; если закреплены обе или ни одной, изменение делится поровну. **Долгое нажатие** на число закрепляет или освобождает сторону.',
    'A number you type is **pinned** (green) and never changes on its own. The other sides adjust and corners stay square. If one of the two neighbouring perpendicular sides is pinned in green, it **stays in place** and only the opposite side moves; if both or neither are pinned, the change is split evenly. **A long press** on a number pins or releases that side.',
    'الرقم الذي تُدخله **يُثبَّت** (بالأخضر) ولا يتغير تلقائيًا بعد ذلك. تتكيّف الأضلاع الأخرى وتبقى الزوايا قائمة. إذا كان أحد الضلعين المتعامدين المجاورين مثبتًا بالأخضر فإنه **يبقى في مكانه** ويتحرك الضلع المقابل فقط؛ وإذا كانا مثبتين أو غير مثبتين يُقسَّم التغيير بالتساوي. **الضغط الطويل** على الرقم يثبّت الضلع أو يحرره.',
  ],
  'slab.partName': ['Контур {n}', 'Outline {n}', 'المحيط {n}'],
  'slab.partMeta': [
    '{sides} сторон · {area} {u} · {role}',
    '{sides} sides · {area} {u} · {role}',
    '{sides} أضلاع · {area} {u} · {role}',
  ],
  'slab.adds': ['прибавляется', 'adds volume', 'يُضاف'],
  'slab.subtracts': ['вычитается', 'subtracts volume', 'يُطرح'],
  'slab.deleteContour': ['Удалить контур {n}', 'Delete outline {n}', 'حذف المحيط {n}'],
  'slab.enterOneSize': [
    'Сначала введите хотя бы один размер, чтобы задать масштаб.',
    'Enter at least one dimension first to set the scale.',
    'أدخل بُعدًا واحدًا على الأقل لتحديد المقياس.',
  ],
  'slab.clear': ['Очистить холст', 'Clear canvas', 'مسح اللوحة'],
  'slab.hintOffset': [
    'У выемок и островов отступы считаются от **четырёх сторон** родительского контура: при изменении одной стороны противоположная пересчитывается сама. У внешнего добавочного контура показываются только **реальные расстояния** до главного: зазор между обращёнными гранями и — если по другой оси контуры перекрываются — расстояния между их параллельными гранями сверху и снизу (или слева и справа). Поэтому у контура сбоку видно три числа, у диагонального — два. Отрицательных значений нет, а нулевой отступ разрешён: контур просто примыкает к грани. Контур сдвигается целиком, его размеры не меняются.',
    'For voids and islands the offsets are measured from the **four sides** of the parent outline: changing one side recalculates the opposite one. For an external added outline only the **real distances** to the main one are shown: the gap between facing edges and — when the outlines overlap along the other axis — the distances between their parallel edges above and below (or left and right). A contour beside the slab therefore shows three numbers, a diagonal one shows two. There are no negative values, and a zero offset is allowed: the outline simply touches the edge. The outline moves as a whole; its dimensions do not change.',
    'بالنسبة للفتحات والجزر تُقاس الإزاحات من **الأضلاع الأربعة** للمحيط الأب: عند تغيير ضلع يُعاد حساب الضلع المقابل تلقائيًا. أما المحيط الخارجي الإضافي فتُعرض له **المسافات الحقيقية** إلى المحيط الرئيسي فقط: الفجوة بين الأوجه المتقابلة، وإذا تداخل المحيطان على المحور الآخر فالمسافتان بين الأوجه المتوازية أعلى وأسفل (أو يمينًا ويسارًا). لذلك يظهر للمحيط الجانبي ثلاثة أرقام وللمائل رقمان. لا توجد قيم سالبة، والإزاحة الصفرية مسموحة: يلامس المحيط الحافة فقط. يتحرك المحيط كاملًا ولا تتغير أبعاده.',
  ],
  'slab.enterAnySide': [
    'Сначала введите длину любой стороны на вкладке «{tab}».',
    'First enter the length of any side on the “{tab}” tab.',
    'أدخل أولًا طول أي ضلع في تبويب «{tab}».',
  ],
  'slab.toContour': ['до контура', 'to outline', 'إلى المحيط'],
  'slab.fromContour': ['от контура', 'from outline', 'من المحيط'],
  'slab.gapX': ['Зазор X', 'Gap X', 'الفجوة X'],
  'slab.gapY': ['Зазор Y', 'Gap Y', 'الفجوة Y'],
  'slab.top': ['Сверху', 'Top', 'أعلى'],
  'slab.bottom': ['Снизу', 'Bottom', 'أسفل'],
  'slab.left': ['Слева', 'Left', 'يسار'],
  'slab.right': ['Справа', 'Right', 'يمين'],
  'slab.offsetNote': [
    'Контур сдвигается целиком: стороны, углы и толщины остаются как были.',
    'The outline moves as a whole: sides, corners and thicknesses stay as they were.',
    'يتحرك المحيط كاملًا: تبقى الأضلاع والزوايا والسماكات كما هي.',
  ],
  'slab.hintDepthFirst': [
    'Сначала замкните контур на вкладке **{tab}** — толщину можно задать в любой момент после этого.',
    'First close the outline on the **{tab}** tab — thickness can be set at any time after that.',
    'أغلق المحيط أولًا في تبويب **{tab}** — يمكن تحديد السماكة في أي وقت بعد ذلك.',
  ],
  'slab.thickness': ['Толщина плиты', 'Slab thickness', 'سماكة البلاطة'],
  'slab.hintThickness': [
    'Нажмите на число у вершины, чтобы задать толщину в этой точке — так считается плита с уклоном. Вершины выемок тоже редактируются. Долгое нажатие сбрасывает к общей толщине.',
    'Tap the number at a vertex to set the thickness at that point — that is how a slab with a fall is calculated. Void vertices are editable too. A long press resets to the base thickness.',
    'اضغط الرقم عند الرأس لتحديد السماكة عند هذه النقطة — هكذا تُحسب البلاطة ذات الميل. يمكن تعديل رؤوس الفتحات أيضًا. الضغط الطويل يعيد السماكة العامة.',
  ],
  'slab.clearQ': ['Очистить плиту?', 'Clear the slab?', 'مسح البلاطة؟'],
  'slab.clearText': [
    'Все контуры, размеры, толщины и закрепления будут стёрты. Отменить это действие нельзя.',
    'All outlines, dimensions, thicknesses and pins will be erased. This cannot be undone.',
    'ستُمسح كل المحيطات والأبعاد والسماكات والتثبيتات. لا يمكن التراجع عن هذا الإجراء.',
  ],

  // ---------- strip editor ----------
  'strip.ringMin': [
    'Чтобы замкнуть кольцо, нужно минимум четыре отрезка. Поставьте ещё точку.',
    'A ring needs at least four segments. Place one more point.',
    'تحتاج الحلقة إلى أربعة مقاطع على الأقل. ضع نقطة أخرى.',
  ],
  'strip.nodeEnd': ['конец линии', 'line end', 'نهاية خط'],
  'strip.nodeOnLine': ['точка на прямой', 'point on a line', 'نقطة على خط'],
  'strip.nodeCorner': ['угол', 'corner', 'زاوية'],
  'strip.nodeNode': ['узел', 'junction', 'عقدة'],
  'strip.nodeCross': ['пересечение', 'crossing', 'تقاطع'],
  'strip.nodeAlone': ['отдельная точка', 'lone point', 'نقطة منفردة'],
  'strip.hintChain': [
    'Ведите ось дальше. Тап по вершине соединит с ней, тап по ленте дотянет последний отрезок до её оси без лишних углов; тап по первой точке замкнёт кольцо. Пересечения разрешены — на перекрёстке объём считается один раз.',
    'Keep drawing the centreline. Tapping a vertex connects to it; tapping the band extends the last segment to its centreline with no extra corners; tapping the first point closes the ring. Crossings are allowed — at an intersection the volume is counted once.',
    'واصل رسم المحور. الضغط على رأس يربط به، والضغط على الأساس الشريطي يمدّ المقطع الأخير إلى محوره دون زوايا زائدة، والضغط على النقطة الأولى يغلق الحلقة. التقاطعات مسموحة — يُحسب الحجم مرة واحدة عند التقاطع.',
  ],
  'strip.hintChainKeep': [
    'Ведите ось дальше. Тап по вершине соединит с ней, тап по ленте дотянет последний отрезок до её оси без лишних углов; тап по первой точке замкнёт кольцо. Размеры уже заданных участков сохраняются.',
    'Keep drawing the centreline. Tapping a vertex connects to it; tapping the band extends the last segment to its centreline with no extra corners; tapping the first point closes the ring. Dimensions of the segments already set are kept.',
    'واصل رسم المحور. الضغط على رأس يربط به، والضغط على الأساس الشريطي يمدّ المقطع الأخير إلى محوره دون زوايا زائدة، والضغط على النقطة الأولى يغلق الحلقة. تُحفظ أبعاد المقاطع المحددة سابقًا.',
  ],
  'strip.hintStartDraw': [
    'Нажимайте на холст, чтобы вести ось ленты. Тап по готовой вершине или по ленте начнёт ответвление от неё. Лента строится по обе стороны от оси.',
    'Tap the canvas to draw the strip centreline. Tapping an existing vertex or the band starts a branch from there. The band is built on both sides of the centreline.',
    'اضغط على اللوحة لرسم محور الأساس الشريطي. الضغط على رأس موجود أو على الأساس يبدأ تفرعًا منه. يُبنى الأساس على جانبي المحور.',
  ],
  'strip.hintAdd': [
    'Нажмите на холст, чтобы добавить новую линию, на готовую вершину или на ленту — чтобы начать ответвление. Готово возвращает к размерам.',
    'Tap the canvas to add a new line, or an existing vertex or the band to start a branch. Done returns to the dimensions.',
    'اضغط على اللوحة لإضافة خط جديد، أو على رأس موجود أو الأساس لبدء تفرع. «تم» يعيدك إلى الأبعاد.',
  ],
  'strip.toDims': ['К размерам', 'To dimensions', 'إلى الأبعاد'],
  'strip.pointsSegs': [
    'точек: {points} · отрезков: {segs}',
    'points: {points} · segments: {segs}',
    'النقاط: {points} · المقاطع: {segs}',
  ],
  'strip.toContour': ['К контуру', 'Back to outline', 'إلى المحيط'],
  'strip.segWidth': ['Ширина участка', 'Segment width', 'عرض المقطع'],
  'strip.width': ['Ширина', 'Width', 'العرض'],
  'strip.all': ['Всем', 'Apply to all', 'للكل'],
  'strip.segMeta': [
    'ось {axis} · внешняя {outer} · внутренняя {inner} {u}',
    'axis {axis} · outer {outer} · inner {inner} {u}',
    'المحور {axis} · الخارجي {outer} · الداخلي {inner} {u}',
  ],
  'strip.deleteSeg': ['Удалить отрезок', 'Delete segment', 'حذف المقطع'],
  'strip.vertex': ['Вершина', 'Vertex', 'الرأس'],
  'strip.arms': ['отрезков: {n}', 'segments: {n}', 'المقاطع: {n}'],
  'strip.vertexHint': [
    'Точка на прямой убирается без следа, угол — вместе со своими отрезками, а ответвление удаляется вместе с точкой; линия, проходящая насквозь, остаётся целой.',
    'A point on a straight line disappears without a trace, a corner goes with its segments, and a branch is removed together with its point; a line passing straight through stays intact.',
    'النقطة على خط مستقيم تُحذف دون أثر، والزاوية تُحذف مع مقاطعها، والتفرع يُحذف مع نقطته، أما الخط المار فإنه يبقى سليمًا.',
  ],
  'strip.deletePoint': ['Удалить точку', 'Delete point', 'حذف النقطة'],
  'strip.hintDims': [
    'Числа стоят на **сторонах ленты**, а не на оси: у внешней и внутренней стороны свои размеры. Прямая стена, разбитая перегородками, сохраняет один общий размер с той стороны, где её ничто не перерезает. Введённое число **закрепляется** (зелёное); свободные участки подстраиваются, углы остаются прямыми. **Долгое нажатие** на число закрепляет или освобождает эту сторону. Тап по ленте открывает ширину участка: закреплённая сторона остаётся на месте, а вторая берёт всё изменение. Тап по вершине — её удаление.',
    'The numbers sit on the **sides of the band**, not on the centreline: the outer and inner sides have their own dimensions. A straight wall cut by partitions keeps one common dimension on the side where nothing interrupts it. A number you type is **pinned** (green); the free pieces adjust and corners stay square. **A long press** on a number pins or releases that side. Tapping the band opens the segment width: a pinned side stays in place and the other takes the whole change. Tapping a vertex opens its deletion.',
    'تقع الأرقام على **جوانب الأساس** لا على المحور: للجانب الخارجي والداخلي أبعادهما الخاصة. الجدار المستقيم الذي تقطعه فواصل يحتفظ ببُعد واحد مشترك على الجانب الذي لا يقطعه شيء. الرقم الذي تُدخله **يُثبَّت** (بالأخضر)، وتتكيّف المقاطع الحرة وتبقى الزوايا قائمة. **الضغط الطويل** على الرقم يثبّت الجانب أو يحرره. الضغط على الأساس يفتح عرض المقطع: يبقى الجانب المثبت في مكانه ويأخذ الآخر التغيير كله. الضغط على الرأس يفتح حذفه.',
  ],
  'strip.baseWidth': ['Ширина ленты по умолчанию', 'Default strip width', 'العرض الافتراضي للأساس'],
  'strip.addLine': ['Добавить линию', 'Add line', 'إضافة خط'],
  'strip.clear': ['Очистить холст', 'Clear canvas', 'مسح اللوحة'],
  'strip.clearQ': ['Очистить холст?', 'Clear the canvas?', 'مسح اللوحة؟'],
  'strip.clearText': [
    'Все точки, отрезки, введённые размеры и закрепления будут стёрты. Отменить это действие нельзя.',
    'All points, segments, entered dimensions and pins will be erased. This cannot be undone.',
    'ستُمسح كل النقاط والمقاطع والأبعاد المُدخلة والتثبيتات. لا يمكن التراجع عن هذا الإجراء.',
  ],
  'strip.scaleFirst': [
    'Введите хотя бы один размер, чтобы задать масштаб.',
    'Enter at least one dimension to set the scale.',
    'أدخل بُعدًا واحدًا على الأقل لتحديد المقياس.',
  ],
  'strip.hintDepthFirst': [
    'Сначала проведите ось ленты на вкладке **{tab}** — глубину можно задать в любой момент после этого.',
    'First draw the strip centreline on the **{tab}** tab — depth can be set at any time after that.',
    'ارسم محور الأساس أولًا في تبويب **{tab}** — يمكن تحديد العمق في أي وقت بعد ذلك.',
  ],
  'strip.baseDepth': ['Глубина ленты', 'Strip depth', 'عمق الأساس'],
  'strip.tooth': ['Зуб отмостки', 'Apron lip', 'الشفة المُسمّكة'],
  'strip.toothHint': [
    'Утолщённый край по внешнему контуру ленты',
    'Thickened edge along the outer strip contour',
    'حافة مُسمّكة على المحيط الخارجي للأساس',
  ],
  'strip.toothWidth': ['Ширина зуба', 'Lip width', 'عرض الشفة'],
  'strip.toothDepth': ['Глубина зуба', 'Lip depth', 'عمق الشفة'],
  'strip.toothInfo': [
    'Зуб идёт только по внешнему контуру: его наружный край совпадает с лентой, внутренний отступает на ширину зуба. Объём зуба прибавляется к объёму ленты.',
    'The lip runs along the outer contour only: its outer edge coincides with the strip, the inner one is set back by the lip width. The lip volume is added to the strip volume.',
    'تمتد الشفة على المحيط الخارجي فقط: حافتها الخارجية تطابق الأساس، والداخلية متراجعة بمقدار عرض الشفة. يُضاف حجم الشفة إلى حجم الأساس.',
  ],
  'strip.toothStats': [
    'Площадь зуба {area} {u} · объём {vol} {u2}.',
    'Lip area {area} {u} · volume {vol} {u2}.',
    'مساحة الشفة {area} {u} · الحجم {vol} {u2}.',
  ],
  'strip.hintSegDepth': [
    'Нажмите на число у отрезка, чтобы задать глубину этого участка — объём считается по каждому ребру отдельно. Остальные участки продолжают использовать общую глубину.',
    'Tap the number by a segment to set that piece’s depth — volume is calculated per edge. Other segments keep using the base depth.',
    'اضغط الرقم عند مقطع لتحديد عمق هذا الجزء — يُحسب الحجم لكل ضلع على حدة. تواصل بقية المقاطع استخدام العمق العام.',
  ],
  'strip.clearBtn': ['Очистить', 'Clear', 'مسح'],

  // ---------- errors (kept in Russian as the source language) ----------
  'err.axisH': ['горизонтальные', 'horizontal', 'الأفقية'],
  'err.axisV': ['вертикальные', 'vertical', 'الرأسية'],
  'err.pinnedConflict': [
    'Закреплённые {axis} стороны не сходятся: разница {diff} {u}. Открепите одну из них долгим нажатием на число и введите значение снова.',
    'The pinned {axis} sides do not add up: the difference is {diff} {u}. Release one of them with a long press on its number and enter the value again.',
    'الأضلاع {axis} المثبتة لا تتوافق: الفرق {diff} {u}. حرّر أحدها بضغط طويل على الرقم ثم أدخل القيمة مجددًا.',
  ],
  'err.bounds': [
    'Свободной стороне не хватает длины: она вышла бы за пределы {min} … {max}. Открепите мешающую сторону долгим нажатием на число и попробуйте снова.',
    'A free side cannot take the change: it would fall outside {min} … {max}. Release the blocking side with a long press on its number and try again.',
    'لا يستطيع الضلع الحر استيعاب التغيير: سيخرج عن النطاق {min} … {max}. حرّر الضلع المعيق بضغط طويل على الرقم وحاول مجددًا.',
  ],
  'err.noContour': ['Контур не замкнут — сначала замкните контур.', 'The outline is not closed — close it first.', 'المحيط غير مغلق — أغلقه أولًا.'],
  'err.selfCrossDims': [
    'С такими размерами контур самопересечётся или налезет на другой контур. Уменьшите значение или открепите одну из сторон.',
    'With these dimensions the outline would cross itself or overlap another outline. Decrease the value or release one of the sides.',
    'بهذه الأبعاد سيتقاطع المحيط مع نفسه أو يتداخل مع محيط آخر. قلّل القيمة أو حرّر أحد الأضلاع.',
  ],
  'err.contourCross': [
    'Контуры пересекаются. Проведите контур целиком снаружи — тогда его объём прибавится — или целиком внутри — тогда он станет выемкой.',
    'The outlines cross. Draw the whole contour outside — then its volume adds up — or entirely inside — then it becomes a void.',
    'المحيطان يتقاطعان. ارسم المحيط كاملًا من الخارج فيُضاف حجمه، أو كاملًا من الداخل فيصبح فتحة.',
  ],
  'err.placeOverlap': [
    'Контур налез на соседний. Уменьшите отступ или сдвиньте по другой оси.',
    'The outline overlapped its neighbour. Reduce the offset or move it along the other axis.',
    'تداخل المحيط مع جاره. قلّل الإزاحة أو حرّكه على المحور الآخر.',
  ],
  'err.placeNesting': [
    'Так контуры наложатся друг на друга: выемка должна остаться внутри своего контура, а внешний контур — снаружи.',
    'The outlines would overlap: a void must stay inside its outline and an external outline outside.',
    'ستتداخل المحيطات: يجب أن تبقى الفتحة داخل محيطها والمحيط الخارجي في الخارج.',
  ],
  'err.placeNoScale': [
    'Сначала введите длину любой стороны — без неё отступы нельзя задать в миллиметрах.',
    'First enter the length of any side — without it offsets cannot be set in millimetres.',
    'أدخل أولًا طول أي ضلع — بدونه لا يمكن تحديد الإزاحات بالمليمترات.',
  ],
  'err.noMainContour': [
    'Это основной контур — от него отсчитываются отступы остальных.',
    'This is the main outline — the offsets of the others are measured from it.',
    'هذا هو المحيط الرئيسي — تُقاس منه إزاحات البقية.',
  ],
  'err.noContourToClose': ['Нет контура для замыкания.', 'There is no outline to close.', 'لا يوجد محيط لإغلاقه.'],
  'err.needThreePoints': [
    'Нужно минимум 3 точки, чтобы замкнуть контур.',
    'At least 3 points are needed to close an outline.',
    'يلزم 3 نقاط على الأقل لإغلاق المحيط.',
  ],
  'err.stripConflict': [
    'Так длины не сходятся: свободной параллельной стороны не осталось, а закреплённые длины не меняются. Открепите одну из параллельных зелёных сторон долгим нажатием на число и повторите ввод.',
    'The lengths do not add up: no free parallel side is left and pinned lengths never change. Release one of the parallel green sides with a long press on its number and enter the value again.',
    'الأطوال لا تتوافق: لم يبقَ ضلع متوازٍ حر، والأطوال المثبتة لا تتغير. حرّر أحد الأضلاع الخضراء المتوازية بضغط طويل على الرقم ثم أعد الإدخال.',
  ],
  'err.stripRange': [
    'Свободный участок вышел бы за пределы {min} … {max}. Открепите другой размер или введите меньшее значение.',
    'A free piece would fall outside {min} … {max}. Release another dimension or enter a smaller value.',
    'سيخرج المقطع الحر عن النطاق {min} … {max}. حرّر بُعدًا آخر أو أدخل قيمة أصغر.',
  ],
  'err.stripNoAxis': ['Сначала проведите ось ленты.', 'First draw the strip centreline.', 'ارسم محور الأساس أولًا.'],
  'err.stripNoSegment': ['Этот участок ещё не нарисован.', 'This segment is not drawn yet.', 'هذا المقطع لم يُرسم بعد.'],
  'err.widthPerpConflict': [
    'Ширина не изменилась: закреплённая перпендикулярная сторона не может менять длину, а свободной перпендикулярной стороны рядом нет. Открепите её долгим нажатием на число.',
    'The width did not change: the pinned perpendicular side cannot change length and no free perpendicular side is nearby. Release it with a long press on its number.',
    'لم يتغير العرض: الضلع المتعامد المثبت لا يمكن أن يغيّر طوله ولا يوجد ضلع متعامد حر قريب. حرّره بضغط طويل على الرقم.',
  ],
  'err.widthTJunction': [
    'Ширина не изменилась: в торце участка лента продолжается в том же направлении. Чтобы зелёная грань осталась на месте, ось должна сдвинуться вбок, но тогда T-стык потянет за собой продолжение ленты, а сдвинуть его отдельно нельзя. Открепите зелёную грань — ширина вырастет в обе стороны от оси, — или задайте ширину всей ленте кнопкой «Всем».',
    'The width did not change: at the end of the segment the strip continues in the same direction. Keeping the green face in place would require the centreline to shift sideways, but then the T-junction would drag the strip continuation along and it cannot be moved separately. Release the green face — the width then grows on both sides of the centreline — or set the width for the whole strip with “Apply to all”.',
    'لم يتغير العرض: عند نهاية المقطع يستمر الأساس في الاتجاه نفسه. إبقاء الوجه الأخضر في مكانه يتطلب إزاحة المحور جانبيًا، لكن وصلة T ستسحب معها امتداد الأساس ولا يمكن تحريكه منفردًا. حرّر الوجه الأخضر — فيزداد العرض على جانبي المحور — أو حدّد العرض للأساس كله بزر «للكل».',
  ],
  'err.orthoTooFew': [
    'Нужно минимум 3 точки: после них четвёртый угол достраивается сам. Поставьте ещё точку.',
    'At least 3 points are needed: after them the fourth corner is completed automatically. Place one more point.',
    'يلزم 3 نقاط على الأقل: بعدها تُكمل الزاوية الرابعة تلقائيًا. ضع نقطة أخرى.',
  ],
  'err.orthoSelfCross': [
    'Стороны контура пересекаются. Такую плиту нельзя залить одним контуром — уберите пересечение.',
    'The outline sides cross. Such a slab cannot be poured as one contour — remove the crossing.',
    'أضلاع المحيط تتقاطع. لا يمكن صب هذه البلاطة بمحيط واحد — أزل التقاطع.',
  ],
  'err.orthoZeroEdge': [
    'Точки стоят слишком близко друг к другу: один из отрезков получился нулевой длины. Разнесите точки.',
    'The points are too close together: one segment ended up with zero length. Move the points apart.',
    'النقاط قريبة جدًا من بعضها: أحد المقاطع صار بطول صفر. باعد بين النقاط.',
  ],
  'err.orthoImpossible': [
    'Из этих точек нельзя построить контур с прямыми углами. Попробуйте упростить форму.',
    'These points cannot form an outline with square corners. Try simplifying the shape.',
    'لا يمكن بناء محيط بزوايا قائمة من هذه النقاط. حاول تبسيط الشكل.',
  ],
  'err.netTooFew': [
    'Поставьте хотя бы две точки — ленте нужен хотя бы один отрезок.',
    'Place at least two points — the strip needs at least one segment.',
    'ضع نقطتين على الأقل — يحتاج الأساس الشريطي إلى مقطع واحد على الأقل.',
  ],
  'err.netConflict': [
    'Из такого набора точек нельзя собрать прямоугольную схему: где-то получается треугольная петля. Уберите лишнюю точку или сделайте ответвление перпендикулярным.',
    'A rectangular layout cannot be built from these points: somewhere a triangular loop appears. Remove the extra point or make the branch perpendicular.',
    'لا يمكن تكوين مخطط مستطيل من هذه النقاط: تظهر حلقة مثلثة في مكان ما. أزل النقطة الزائدة أو اجعل التفرع متعامدًا.',
  ],
  'err.netDegenerate': [
    'Две точки слиплись в одну — отрезок нулевой длины. Разнесите точки или отмените последнюю.',
    'Two points merged into one — the segment has zero length. Move the points apart or undo the last one.',
    'اندمجت نقطتان في واحدة — المقطع بطول صفر. باعد بين النقاط أو تراجع عن الأخيرة.',
  ],

  // ---------- info sheet ----------
  'info.title': ['Как это работает', 'How it works', 'كيف يعمل'],
  'info.outlineTitle': ['Контур', 'Outline', 'المحيط'],
  'info.outline1': [
    'Нажимайте на холст — это углы. Замыкание — тап по первой точке: после трёх углов четвёртый достраивается сам. Контур автоматически выпрямляется: у каждой стороны остаётся преобладающее направление, а точки смещаются так, чтобы все углы были 90°. Масштаб — двумя пальцами или колесом мыши.',
    'Tap the canvas to place corners. To close, tap the first point: after three corners the fourth is completed automatically. The outline is straightened automatically: each side keeps its prevailing direction and the points shift so that every corner is 90°. Zoom with two fingers or the mouse wheel.',
    'اضغط على اللوحة لتحديد الزوايا. للإغلاق اضغط النقطة الأولى: بعد ثلاث زوايا تُكمل الرابعة تلقائيًا. يُستقام المحيط تلقائيًا: يحتفظ كل ضلع باتجاهه الغالب وتتحرك النقاط لتكون كل الزوايا 90°. التكبير بإصبعين أو بعجلة الفأرة.',
  ],
  'info.outline2': [
    'Кнопка **«Добавить контур»** позволяет нарисовать ещё одну плиту: снаружи — её объём прибавится, внутри существующей — вычтется как выемка. Вложенность вычисляется сама, так что остров внутри выемки снова считается бетоном. Роль, площадь и кнопка удаления каждого контура есть в списке под холстом. Сторону нужно держать с самого начала: начали снаружи — контур остаётся снаружи, начали внутри — остаётся внутри. Первый же отрезок, который пересёк границу уже нарисованного контура, не принимается, и подсказка появляется прямо во время рисования, а не только при замыкании.',
    'The **“Add outline”** button lets you draw another slab: outside the existing one its volume is added, inside it is subtracted as a void. Nesting is derived automatically, so an island inside a void counts as concrete again. Each outline’s role, area and delete button are in the list under the canvas. The side must be kept from the very start: began outside — the outline stays outside; began inside — it stays inside. The first segment that crosses the border of an already drawn outline is not accepted, and the hint appears while drawing, not only on closing.',
    'يتيح زر **«إضافة محيط»** رسم بلاطة أخرى: خارج البلاطة القائمة يُضاف حجمها، وداخلها يُطرح كفتحة. تُحسب درجات التداخل تلقائيًا، لذا تُعدّ الجزيرة داخل فتحة خرسانةً مرة أخرى. يظهر دور كل محيط ومساحته وزر حذفه في القائمة أسفل اللوحة. يجب الالتزام بالجهة من البداية: بدأت من الخارج يبقى المحيط خارجًا، وبدأت من الداخل يبقى داخلًا. أول مقطع يتجاوز حدود محيط مرسوم لا يُقبل، وتظهر التلميحة أثناء الرسم لا عند الإغلاق فقط.',
  ],
  'info.outline3': [
    'Когда контуров становится два и больше, появляется вкладка **«Отступы»**. У выемок и островов положение задаётся числами «слева», «справа», «сверху» и «снизу» в миллиметрах от сторон родительского контура; при изменении одной стороны противоположная пересчитывается автоматически. У внешних добавочных контуров показываются только реальные расстояния до главного: зазор между обращёнными гранями и, если по другой оси контуры перекрываются, расстояния между их параллельными гранями — сверху и снизу либо слева и справа. У контура сбоку получается три числа, у диагонального — два; отрицательных значений нет, а нулевой отступ разрешён — контур просто примыкает к грани. Контур сдвигается целиком, его стороны, закреплённые длины и толщины не меняются. Если сдвиг налез бы на сосед или вывел выемку за пределы плиты, приложение откажет и подскажет, что мешает. На холсте отступы показаны зелёными размерными линиями.',
    'With two or more outlines the **“Offsets”** tab appears. For voids and islands the position is set by “left”, “right”, “top” and “bottom” numbers in millimetres from the sides of the parent outline; changing one side recalculates the opposite one automatically. For external added outlines only the real distances to the main one are shown: the gap between facing edges and, if the outlines overlap along the other axis, the distances between their parallel edges — top and bottom or left and right. A contour beside the slab gives three numbers, a diagonal one two; there are no negative values and a zero offset is allowed — the outline simply touches the edge. The outline moves as a whole; its sides, pinned lengths and thicknesses do not change. If the move would overlap a neighbour or push a void out of the slab, the app refuses and tells you what is in the way. Offsets are drawn on the canvas as green dimension lines.',
    'عند وجود محيطين أو أكثر يظهر تبويب **«الإزاحات»**. تُحدَّد مواضع الفتحات والجزر بأرقام «يسار» و«يمين» و«أعلى» و«أسفل» بالمليمترات من أضلاع المحيط الأب، وعند تغيير ضلع يُعاد حساب المقابل تلقائيًا. أما المحيطات الخارجية الإضافية فتُعرض لها المسافات الحقيقية إلى المحيط الرئيسي فقط: الفجوة بين الأوجه المتقابلة، وإذا تداخل المحيطان على المحور الآخر فالمسافات بين أوجههما المتوازية — أعلى وأسفل أو يمينًا ويسارًا. ينتج للمحيط الجانبي ثلاثة أرقام وللمائل رقمان؛ لا توجد قيم سالبة، والإزاحة الصفرية مسموحة — يلامس المحيط الحافة فقط. يتحرك المحيط كاملًا ولا تتغير أضلاعه وأطواله المثبتة وسماكاته. وإذا أدت الحركة إلى تداخل مع الجار أو إخراج فتحة من البلاطة رفض التطبيق وأخبرك بالسبب. تُعرض الإزاحات على اللوحة بخطوط قياس خضراء.',
  ],
  'info.lengthsTitle': ['Длины', 'Lengths', 'الأطوال'],
  'info.lengths1': [
    'Первая введённая длина задаёт масштаб всей фигуры. Дальше каждое число, которое вы ввели вручную, **закрепляется** и подсвечивается зелёным — пока это возможно, оно не меняется само. Новое значение подстраивает свободные стороны: сначала двигается одна свободная сторона (обычно та, что напротив изменяемой, — она сдвигается целиком), а если так нельзя, разница делится между остальными. Если одна из двух соседних перпендикулярных сторон закреплена зелёным, её край остаётся на месте и сдвигается только противоположный; когда закреплены обе или ни одной, изменение делится поровну. Если свободных параллельных сторон не осталось, ввод отклоняется и приложение просит снять закрепление. Углы остаются прямыми, контур замкнутым.',
    'The first length you enter sets the scale of the whole shape. After that every number you type is **pinned** and highlighted green — as far as possible it never changes on its own. A new value adjusts the free sides: first one free side moves (usually the one opposite the edited one, as a whole), and if that is impossible the difference is split between the rest. If one of the two neighbouring perpendicular sides is pinned in green, its edge stays in place and only the opposite one moves; when both or neither are pinned the change is split evenly. If no free parallel side is left, the input is rejected and the app asks you to release a pin. Corners stay square and the outline closed.',
    'أول طول تُدخله يحدد مقياس الشكل كله. بعد ذلك كل رقم تُدخله يدويًا **يُثبَّت** ويُلوّن بالأخضر — ولا يتغير تلقائيًا ما أمكن. القيمة الجديدة تعدّل الأضلاع الحرة: يتحرك أولًا ضلع حر واحد (عادة المقابل للضلع المعدّل، ويتحرك كاملًا)، وإن تعذّر ذلك يُقسَّم الفرق على البقية. إذا كان أحد الضلعين المتعامدين المجاورين مثبتًا بالأخضر يبقى طرفه في مكانه ويتحرك المقابل فقط؛ وإذا ثُبّت الاثنان أو لم يُثبّت أي منهما يُقسَّم التغيير بالتساوي. إذا لم يبقَ ضلع متوازٍ حر يُرفض الإدخال ويطلب التطبيق تحرير التثبيت. تبقى الزوايا قائمة والمحيط مغلقًا.',
  ],
  'info.lengths2': [
    '**Долгое нажатие** на число закрепляет или освобождает сторону.',
    '**A long press** on a number pins or releases the side.',
    '**الضغط الطويل** على الرقم يثبّت الضلع أو يحرره.',
  ],
  'info.tabsTitle': ['Контур и толщина', 'Outline and thickness', 'المحيط والسماكة'],
  'info.tabs1': [
    'Это равноправные вкладки, между ними можно переключаться в любой момент: размеры правятся на вкладке «Контур», толщина и уклон — на вкладке «Толщина» (у ленты — «Глубина»); при нескольких контурах между ними появляется «Отступы». Никаких шагов и кнопок «Готово» нет. Каждое изменение сразу сохраняется на устройстве, выйти можно стрелкой «‹» и продолжить позже.',
    'These are equal tabs and you can switch between them at any time: dimensions are edited on the “Outline” tab, thickness and fall on the “Thickness” tab (for a strip, “Depth”); with several outlines an “Offsets” tab appears between them. There are no steps and no “Done” buttons. Every change is saved to the device immediately; leave with the “‹” arrow and continue later.',
    'هذه تبويبات متكافئة يمكن التبديل بينها في أي وقت: تُعدّل الأبعاد في تبويب «المحيط»، والسماكة والميل في تبويب «السماكة» (وللأساس «العمق»)، وعند وجود عدة محيطات يظهر «الإزاحات» بينها. لا توجد خطوات ولا أزرار «تم». يُحفظ كل تغيير على الجهاز فورًا، ويمكنك الخروج بسهم «‹» والمتابعة لاحقًا.',
  ],
  'info.tabs2': [
    'Когда введён первый размер, рядом с объёмом появляется компактный бейдж габаритов активной сцены — ширина × высота полезной площади в метрах. У плиты он считается по крайним точкам контуров, у ленты — по внешним краям полосы. Бейдж занимает место в строке заголовка HUD и не добавляет новых строк.',
    'Once the first dimension is entered, a compact footprint badge appears next to the volume — the width × height of the usable area in metres. For a slab it is measured by the extreme points of the outlines, for a strip by the outer edges of the band. The badge sits in the HUD header row and adds no new rows.',
    'عند إدخال أول بُعد يظهر بجانب الحجم شارة صغيرة لأبعاد المساحة النشطة — العرض × الارتفاع بالمتر. تُحسب للبلاطة من أبعد نقاط المحيطات، وللأساس من الحواف الخارجية للشريط. تحتل الشارة مكانها في سطر العنوان ولا تضيف أسطرًا جديدة.',
  ],
  'info.stripTitle': ['Лента', 'Strip footing', 'الأساس الشريطي'],
  'info.strip1': [
    'Ось ленты можно вести как разомкнутой, так и кольцом. Отдельной кнопки ответвления нет: тап по ленте — это и есть ответвление. Если линия ещё не начата, в месте тапа появляется узел на оси и от него растёт новая ветка. Если линия уже ведётся, тап по ленте завершает её на оси: последний отрезок только меняет длину, без лишнего угла. Тап по готовой вершине соединяет с ней, тап по первой точке замыкает кольцо. Замкнутое кольцо после замыкания не подсвечивается, и внутри него заливки нет — подсвечена только сама полоса. Лента может пересекать сама себя: в месте пересечения получается перекрёсток, и его площадь считается один раз — объём там меньше, чем у двух отдельных полос. Размеры стоят на **видимых сторонах полосы**, а не на оси: у внешней и внутренней стороны свои числа. Прямая стена, разбитая перегородками, с той стороны, где её ничто не перерезает, остаётся одним размером; перегородка режет только ту сторону, в которую упирается. Введённое число задаёт всю видимую сторону сразу, даже если она собрана из нескольких участков. Своя ширина участка — тап по самой ленте; в плашке есть «Всем». Если одна из сторон участка закреплена, при изменении ширины она остаётся на месте, а вторая берёт всё изменение; свободная перпендикулярная сторона рядом подстраивается, иначе приложение откажет. Выбранный отрезок удаляется кнопкой «Удалить отрезок»: соседние линии сохраняют свои концы, а мостик просто исчезает. Тап по вершине открывает её плашку с удалением: точка на прямой исчезает без следа, угол удаляется вместе со своими отрезками, а ответвление — вместе с точкой, при этом проходящая насквозь линия остаётся целой. Свободных висящих точек не остаётся никогда. Кнопка «Добавить линию» остаётся и после ввода размеров: новые участки встраиваются в текущий масштаб, а введённые числа и закрепления не теряются.',
    'The strip centreline can be drawn open or as a ring. There is no separate branch button: tapping the band is the branch. If no line has started, a node appears on the centreline where you tap and a new branch grows from it. If a line is already being drawn, tapping the band finishes it on the centreline: the last segment only changes length, without an extra corner. Tapping an existing vertex connects to it; tapping the first point closes the ring. A closed ring is not highlighted after closing and has no fill inside — only the band itself is highlighted. A strip may cross itself: an intersection is formed and its area is counted once — the volume there is less than that of two separate bands. Dimensions sit on the **visible sides of the band**, not on the centreline: the outer and inner sides have their own numbers. A straight wall cut by partitions keeps one dimension on the side where nothing interrupts it; a partition cuts only the side it runs into. A number you type sets the whole visible side at once, even if it is made of several pieces. A per-segment width comes from tapping the band itself; the sheet has “Apply to all”. If one of the segment’s sides is pinned, it stays in place when the width changes and the other takes the whole change; a free perpendicular side nearby adjusts, otherwise the app refuses. The selected segment is deleted with “Delete segment”: the neighbouring lines keep their ends and the bridge simply disappears. Tapping a vertex opens its sheet with deletion: a point on a straight line disappears without a trace, a corner goes with its segments, and a branch with its point, while a line passing straight through stays intact. No free-floating points are ever left. The “Add line” button also remains after dimensions are entered: new segments fit the current scale and the entered numbers and pins are kept.',
    'يمكن رسم محور الأساس مفتوحًا أو كحلقة. لا يوجد زر منفصل للتفرع: الضغط على الأساس هو التفرع. إذا لم يبدأ أي خط تظهر عقدة على المحور عند موضع الضغط وينمو منها تفرع جديد. وإذا كان هناك خط قيد الرسم فإن الضغط على الأساس ينهيه على المحور: المقطع الأخير يغيّر طوله فقط دون زاوية إضافية. الضغط على رأس موجود يربط به، وعلى النقطة الأولى يغلق الحلقة. لا تُبرز الحلقة المغلقة بعد الإغلاق ولا يوجد تعبئة داخلها — يُبرز الشريط نفسه فقط. يمكن أن يتقاطع الأساس مع نفسه: يتكوّن تقاطع وتُحسب مساحته مرة واحدة — الحجم هناك أقل من شريطين منفصلين. تقع الأبعاد على **الجوانب المرئية للشريط** لا على المحور: للجانب الخارجي والداخلي أرقامهما. الجدار المستقيم الذي تقطعه فواصل يحتفظ ببُعد واحد على الجانب الذي لا يقطعه شيء؛ ويقطع الفاصل الجانب الذي يصطدم به فقط. الرقم الذي تُدخله يحدد الجانب المرئي كله دفعة واحدة حتى لو تكوّن من عدة مقاطع. عرض المقطع المستقل يأتي بالضغط على الشريط نفسه، وفي اللوحة زر «للكل». إذا كان أحد جانبي المقطع مثبتًا بقي في مكانه عند تغيير العرض وأخذ الآخر التغيير كله، ويتكيّف الضلع المتعامد الحر القريب، وإلا رفض التطبيق. يُحذف المقطع المحدد بزر «حذف المقطع»: تحتفظ الخطوط المجاورة بأطرافها ويختفي الجسر فقط. الضغط على رأس يفتح لوحته مع الحذف: النقطة على خط مستقيم تختفي دون أثر، والزاوية تُحذف مع مقاطعها، والتفرع مع نقطته، ويبقى الخط المار سليمًا. لا تبقى نقاط معلقة أبدًا. يبقى زر «إضافة خط» بعد إدخال الأبعاد أيضًا: تندمج المقاطع الجديدة في المقياس الحالي ولا تُفقد الأرقام والتثبيتات.',
  ],
  'info.strip2': [
    'Сторона ленты закрепляется так же, как сторона плиты: введённое число и положение её линии держатся, а свободная сторона того же направления внутри кольца подстраивается — обычно та, что лежит напротив. Если одна перпендикулярная сторона закреплена, её линия стоит на месте, а сдвигается только противоположная; если обе — они расходятся поровну. Параллельная зелёная сторона сохраняет свою длину: если свободного участка нет, ввод отклоняется и приложение просит снять с неё закрепление. Закреплённая сторона подсвечивается зелёным по своей грани, а не по оси; **долгое нажатие** на число снимает закрепление.',
    'A strip side is pinned just like a slab side: the entered number and the position of its line are held, while a free side in the same direction inside the ring adjusts — usually the opposite one. If one perpendicular side is pinned its line stays in place and only the opposite one moves; if both are pinned they split the change evenly. A parallel green side keeps its length: if no free piece is left, the input is rejected and the app asks you to release it. A pinned side is highlighted green along its face, not along the centreline; **a long press** on the number releases the pin.',
    'يُثبَّت جانب الأساس كما يُثبَّت جانب البلاطة: يبقى الرقم المُدخل وموضع خطه، ويتكيّف الضلع الحر في الاتجاه نفسه داخل الحلقة — عادة المقابل. وإذا ثُبّت أحد الضلعين المتعامدين بقي خطه في مكانه وتحرك المقابل فقط؛ وإذا ثُبّت الاثنان تقاسما التغيير بالتساوي. يحتفظ الضلع الأخضر المتوازي بطوله: وإذا لم يبقَ مقطع حر يُرفض الإدخال ويطلب التطبيق تحريره. يُبرز الجانب المثبت بالأخضر على وجهه لا على المحور، و**الضغط الطويل** على الرقم يحرر التثبيت.',
  ],
  'info.strip3': [
    'Толщина плиты задаётся для всей конструкции, а затем у каждой вершины можно поставить своё значение — так считается уклон. У ленты глубина задаётся для всей ленты и отдельно для каждого отрезка, поэтому объём пересчитывается по каждому ребру. Объём интегрируется по площади: для плиты по треугольникам с линейной толщиной, для ленты по объединённой площади полос с постоянной глубиной участка.',
    'The slab thickness is set for the whole structure, and then each vertex can have its own value — that is how a fall is calculated. For a strip the depth is set for the whole strip and separately for each segment, so the volume is recalculated per edge. Volume is integrated over area: for a slab over triangles with linearly varying thickness, for a strip over the union area of the bands with constant segment depth.',
    'تُحدَّد سماكة البلاطة للعنصر كله، ثم يمكن إعطاء كل رأس قيمة خاصة — هكذا يُحسب الميل. وللأساس يُحدَّد العمق للشريط كله ولكل مقطع على حدة، لذا يُعاد حساب الحجم لكل ضلع. يُكامل الحجم على المساحة: للبلاطة على مثلثات بسماكة متغيرة خطيًا، وللأساس على مساحة اتحاد الشرائط بعمق ثابت للمقطع.',
  ],
  'info.strip4': [
    'На вкладке «Глубина» есть переключатель «Зуб отмостки». Зуб — это утолщённый край только по внешнему контуру ленты: наружная грань зуба совпадает с внешней гранью полосы, а внутренняя отступает от неё на ширину зуба. По умолчанию 150 × 150 мм. Глубина зуба прибавляется к объёму ленты, поэтому в карточке объёма видно отдельную долю зуба. Внутренние перегородки и стенки отверстий зуб не получают.',
    'The “Depth” tab has an “Apron lip” switch. The lip is a thickened edge along the outer contour of the strip only: its outer face coincides with the outer face of the band and its inner face is set back by the lip width. The default is 150 × 150 mm. The lip depth is added to the strip volume, so the volume card shows the lip’s own share. Internal partitions and hole walls get no lip.',
    'يوجد في تبويب «العمق» مفتاح «شفة الحافة». الشفة حافة مُسمّكة على المحيط الخارجي للأساس فقط: وجهها الخارجي يطابق الوجه الخارجي للشريط، وداخلها متراجع بمقدار عرض الشفة. القيمة الافتراضية 150 × 150 مم. يُضاف عمق الشفة إلى حجم الأساس، لذا تعرض بطاقة الحجم نصيب الشفة مستقلًا. لا تحصل الفواصل الداخلية وجدران الفتحات على شفة.',
  ],
  'info.projectsTitle': ['Расчёты и папки', 'Calculations and folders', 'الحسابات والمجلدات'],
  'info.projects1': [
    'На главной — список папок. Расчёт создаётся только внутри папки: откройте её и нажмите **«Новый расчёт»**, затем выберите плиту или ленту. Если папок ещё нет, главная предложит создать первую, и она сразу откроется. Карточка папки показывает число расчётов и их общий объём. Действия с папкой — в меню «⋯» в шапке её экрана: переименовать или удалить. Удаление папки удаляет и все расчёты внутри, поэтому приложение сначала просит подтверждение и показывает их число.',
    'The home screen lists folders. A calculation is created only inside a folder: open it, tap **“New calculation”** and choose a slab or a strip. If there are no folders yet, home offers to create the first one and opens it straight away. A folder card shows the number of calculations and their total volume. Folder actions are in the “⋯” menu in its screen header: rename or delete. Deleting a folder also deletes every calculation inside, so the app asks for confirmation and shows how many there are.',
    'تعرض الشاشة الرئيسية قائمة المجلدات. لا يُنشأ الحساب إلا داخل مجلد: افتحه واضغط **«حساب جديد»** ثم اختر بلاطة أو أساسًا شريطيًا. وإذا لم توجد مجلدات بعد تقترح الشاشة إنشاء أول مجلد وتفتحه فورًا. تعرض بطاقة المجلد عدد الحسابات وحجمها الكلي. إجراءات المجلد في قائمة «⋯» أعلى شاشته: إعادة التسمية أو الحذف. حذف المجلد يحذف كل الحسابات داخله، لذا يطلب التطبيق التأكيد ويعرض عددها.',
  ],
  'info.projects2': [
    'Новый расчёт получает имя «Плита» или «Лента», а при совпадении — номер. Название меняется тапом по нему в шапке редактора или через меню «⋯» на карточке расчёта. Там же расчёт переносится в другую папку (если папок больше одной) и удаляется с подтверждением. Возврат из редактора открывает ту же папку. Всё хранится на устройстве вместе с чертежами; расчёты, созданные раньше без папки, попадают в «Мои расчёты».',
    'A new calculation is named “Slab” or “Strip footing”, with a number if the name is taken. The name is changed by tapping it in the editor header or through the “⋯” menu on the calculation card. The same menu moves the calculation to another folder (when there is more than one) and deletes it with confirmation. Going back from the editor opens the same folder. Everything is stored on the device together with the drawings; calculations created earlier without a folder land in “My calculations”.',
    'يُسمّى الحساب الجديد «بلاطة» أو «أساس شريطي»، ويُضاف رقم عند تكرار الاسم. يُغيَّر الاسم بالضغط عليه في رأس المحرر أو عبر قائمة «⋯» في بطاقة الحساب. وفي القائمة نفسها يُنقل الحساب إلى مجلد آخر (إذا كان هناك أكثر من مجلد) ويُحذف بعد التأكيد. العودة من المحرر تفتح المجلد نفسه. كل شيء محفوظ على الجهاز مع الرسومات؛ والحسابات التي أُنشئت سابقًا دون مجلد تنتقل إلى «حساباتي».',
  ],
  'info.checksTitle': ['Что приложение проверяет', 'What the app checks', 'ما يتحقق منه التطبيق'],
  'info.check1': ['самопересечение контура плиты;', 'the slab outline crossing itself;', 'تقاطع محيط البلاطة مع نفسه؛'],
  'info.check2': [
    'пересечение нового контура с уже нарисованными;',
    'a new outline crossing ones already drawn;',
    'تقاطع محيط جديد مع المحيطات المرسومة؛',
  ],
  'info.check3': ['наложение контуров плиты;', 'slab outlines overlapping;', 'تداخل محيطات البلاطة؛'],
  'info.check4': ['слипшиеся точки и нулевые отрезки;', 'merged points and zero-length segments;', 'النقاط المندمجة والمقاطع الصفرية؛'],
  'info.check5': [
    'невозможную прямоугольную схему ленты (например, треугольное кольцо).',
    'an impossible rectangular strip layout (for example a triangular ring).',
    'مخطط أساس مستطيل مستحيل (مثل حلقة مثلثة).',
  ],
  'info.checkNote': [
    'Наложение ленты на саму себя ошибкой не считается: общий участок входит в объём один раз, а оси сливаются в одну линию. На концах наложения появляются вершины, от которых можно строить ответвления.',
    'A strip overlapping itself is not an error: the shared piece counts once in the volume and the centrelines merge into one line. Vertices appear at the ends of the overlap, ready for branches.',
    'تداخل الأساس مع نفسه ليس خطأ: يُحسب الجزء المشترك مرة واحدة وتندمج المحاور في خط واحد. تظهر رؤوس عند طرفي التداخل تصلح لبدء تفرعات.',
  ],
  'info.checkFail': [
    'Если форма невозможна — появится подсказка, и точка не добавится.',
    'If the shape is impossible, a hint appears and the point is not added.',
    'إذا كان الشكل مستحيلًا ظهرت تلميحة ولم تُضف النقطة.',
  ],
  'info.accuracyTitle': ['Точность', 'Accuracy', 'الدقة'],
  'info.accuracy': [
    'Расчёт геометрический, без запаса на потери. На практике к объёму добавляют 2–5% на усадку, неровности основания и потери при заливке. Все данные хранятся локально на устройстве, приложение работает без сети.',
    'The calculation is geometric, with no allowance for losses. In practice 2–5% is added to the volume for shrinkage, uneven subgrade and pouring losses. All data is stored locally on the device and the app works without a network.',
    'الحساب هندسي دون هامش للفاقد. عمليًا يُضاف 2–5% إلى الحجم للانكماش وعدم استواء الأساس وفاقد الصب. تُحفظ كل البيانات محليًا على الجهاز ويعمل التطبيق دون شبكة.',
  ],
  'info.feedbackTitle': ['Обратная связь', 'Feedback', 'التواصل'],
  'info.feedbackLead': [
    'Предложения и жалобы принимаются на',
    'Ideas and complaints are welcome at',
    'تُقبل الاقتراحات والشكاوى على',
  ],
  'info.feedbackOr': ['или на', 'or at', 'أو على'],
  'info.ok': ['Понятно', 'Got it', 'مفهوم'],
} as const;

export type MsgKey = keyof typeof MESSAGES;

const INDEX: Record<Lang, 0 | 1 | 2> = { ru: 0, en: 1, ar: 2 };

const KEY = 'beton.settings.v1';

/** The app ships in Russian; the language is only changed from the settings sheet. */
const detectLang = (): Lang => 'ru';

function load(): Settings {
  const fallback: Settings = { lang: detectLang(), units: 'metric' };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    const lang: Lang =
      parsed.lang === 'ru' || parsed.lang === 'en' || parsed.lang === 'ar' ? parsed.lang : fallback.lang;
    const units: Units = parsed.units === 'imperial' ? 'imperial' : 'metric';
    return { lang, units };
  } catch {
    return fallback;
  }
}

let settings: Settings = load();
const listeners = new Set<() => void>();

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* private mode — settings still apply for this session */
  }
  applyDocumentLang();
  for (const l of listeners) l();
}

/** Reflects the language on <html> so RTL layout and hyphenation follow it. */
export function applyDocumentLang() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
}

export const getSettings = () => settings;
export const getLang = (): Lang => settings.lang;
export const getUnits = (): Units => settings.units;

export function setLang(lang: Lang) {
  if (settings.lang === lang) return;
  settings = { ...settings, lang };
  emit();
}

export function setUnits(units: Units) {
  if (settings.units === units) return;
  settings = { ...settings, units };
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useSettings(): Settings {
  return useSyncExternalStore(subscribe, getSettings, getSettings);
}

/** Locale used for number/date formatting; Arabic keeps Western digits. */
export function numLocale(): string {
  return settings.lang === 'ru' ? 'ru-RU' : 'en-US';
}

/** Looks a message up in the current language and fills `{placeholders}`. */
export function t(key: MsgKey, params?: Record<string, string | number>): string {
  const raw = MESSAGES[key][INDEX[settings.lang]] ?? MESSAGES[key][0];
  if (!params) return raw;
  return raw.replace(/\{(\w+)\}/g, (m, name: string) =>
    params[name] === undefined ? m : String(params[name]),
  );
}
