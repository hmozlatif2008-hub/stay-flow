# AHOK2 — Guide détaillé des fichiers et du code STAYFLOW

Had document howa complément dyal AHOK1. Fih fin kayn kol fichier, kifach syntax dyalo katخدم, w chno kay3ni kol bloc dyal l’code. Raqam dyal ligne kayشير l’fichier l’asasi daba; ila tzad chi code men ba3d, ra9am y9der ytبدل.

## Kifach تستعمل had guide

7ell fichier li bghiti f editor, w qra l’explication 7سب numéros dyal lignes. Mlli kayكون plusieurs lignes kayصاوبو nafs l’bloc, kanجمعهم f range wa7d: l’ostad yقدر يتبع kol ligne f source w nta تشرح role dyalha. Lignes khawyin ma kayنفذو والو; braces w parentheses kayجمعو début/fin dyal bloc.

Had guide kayشرح source dyal application STAYFLOW f frontend/ w backend/. Dossiers vendor w node_modules fihom packages mوجدين, maشي code li كتبناه للموقع. Dossiers planexv2, planexv2-view-deliverable w STAYFLOWZIP نسخ/مشاريع إضافية فالworkspace, ماشي source li kayتشغل l’app الحالية.

## 1. Syntaxes li khasni nعرف

### React / JavaScript

- **import** kayجيب function/component men fichier ola package. **export default** kayخلي fichier يعطي component الرئيسي ديالو.
- **const** variable li ما كنعاودوش نبدلوها مباشرة. **function Name(...) { }** كتعرّف function. **return (...)** كيرجع JSX li غادي يبان فالصفحة.
- **useState(value)** كيعطي data وfunction bach تتبدل. Mlli كنعيطو l setState, React كيعيد يرسم lcomponent.
- **useEffect(fn, [])** كيدير traitement ملي component كيظهر. Ila dependencies f array ماشي خاويين, kayعاود ملي شي value منهم كتبدل.
- **onClick/onChange/onSubmit** events: click, تبديل input, وإرسال form. **event.preventDefault()** كيمنع browser من refresh الافتراضي.
- **condition ? A : B** كتختار بين جوج واجهات. **condition && A** كتبيّن A غير إلا الشرط صحيح.
- **items.map(...)** كيدوز على array باش يصاوب عنصر لكل item. React خاصو **key** لكل عنصر ف list.
- **...object** spread: كيصاوب نسخة وكيحتافظ بباقي properties. **{ name, value } = event.target** destructuring باش ياخذ غير properties لي محتاج.
- **try / catch / finally**: try للطلب/الكود، catch للخطأ، finally كيتنفذ فالحالتين مثلا باش نوقف spinner.
- **?.** optional chaining: ila value ما كايناش, ما يطيحش الكود. **??** كيعطي valeur de secours غير ila value null/undefined.
- **JSX** كيشبه HTML داخل JavaScript. class ديالو كتكتب **className**; valeurs JavaScript كتتحط بين accolades.

### PHP / Laravel

- **<?php** كتقول هادي بداية PHP. **namespace** كيعطي المكان المنطقي ديال class. **use** كيدخل class/facade باش نستعملوها.
- **class X extends Y**: class X كتورث من Y. **public function** method. **: void / : JsonResponse** نوع القيمة لي method كترد.
- **$name** variable PHP. **->** الوصول لmethod/property dyal object; **::** static method/class constant.
- **['key' => value]** associative array. **fn (...) => ...** arrow function قصيرة; **function (...) { ... }** callback بbloc عادي.
- **Request** هو request li جا من browser. **validate([...])** كيشيك المدخلات ويرجعها صحيحة; إلا فشلات validation Laravel كيرجع erreurs.
- **Model::where(...)->get()** query عبر Eloquent. **response()->json(...)** جواب JSON للfrontend.
- **Migration up()** كتنشئ/تبدل table; **down()** كترد التغيير. **foreignId/constrained** كيربط tables بعلاقة foreign key.

## 2. Frontend — نشرح React fichier b fichier

### A. Entrée de l’application w API

#### frontend/src/main.jsx

- **1–5**: imports React، createRoot، BrowserRouter، App وCSS. BrowserRouter كيعطي support للروابط/routes.
- **7–13**: كنلقاو element لي id ديالو root ف index.html, وكنركبو فيه App. StrictMode كيساعد React يلاحظ بعض المشاكل فالتطوير. BrowserRouter داير App باش كل pages يقدرو يستعملو routes.

#### frontend/src/api.js

- **1**: import Axios، library ديال HTTP requests.
- **3–8**: إنشاء api client مشترك. baseURL كياخذ VITE_API_URL ولا كيرجع للعنوان المحلي ديال Laravel؛ Accept كيقول للbackend بغينا JSON.
- **10–18**: request interceptor كيتنفذ قبل كل طلب. كيقرا token من localStorage، وإذا موجود كيزيد Authorization: Bearer. فالأخير كيرجع config باش Axios يكمل الطلب.
- **20**: export client باش الصفحات كاملين يستعملو نفس الإعدادات.

#### frontend/src/App.jsx

- **1–15**: imports ديال React Router, layout, AuthProvider, hook, والصفحات.
- **17**: array ديال الأدوار لي عندها صلاحيات إدارة.
- **19–40 — ProtectedRoute**: function component كتستقبل children وoptions. كتقرأ user/loading؛ إلا الحساب كيتفحص كتبين loading. بلا user كتسيفط لlogin. Ila adminOnly كتسمح غير لstaff roles؛ ila clientOnly كتسمح غير client. إلا داز الشرط كترد children لي طلبنا.
- **42–55 — RoleDashboard**: كتقرا role. Client كيشوف ClientDashboard؛ staff كيتوجّه ل/admin؛ role غير معروف كيرجع للرئيسية.
- **57–92 — AppRoutes**: useLocation كيعطينا pathname. isAdminPage كيعرف واش حنا f admin. JSX فيه Navbar, routes ديال Home/Rooms/Contact/Login/Register/profile/dashboard/booking/my-bookings/admin. النجمة ف /admin/* كتقبل routes الفرعية. Route الأخيرة كترد أي URL مجهول للرئيسية. Footer ما كيبانش ف admin.
- **94–100 — App**: AuthProvider كيدير auth context متاح لجميع الصفحات; AppRoutes داخل provider.

### B. Auth context وnavigation

#### frontend/src/context/AuthContext.js

- **1**: import createContext.
- **3**: إنشاء context بقيمة أولية null؛ AuthProvider هو لي غادي يعمره بالمعلومات.
- **5**: export باش بقية ملفات auth تستعمل نفس context.

#### frontend/src/context/AuthProvider.jsx

- **1–3**: imports ديال React hooks, API client وcontext.
- **5–7**: provider component. state user كيبدا null; loading كيبدا true ila كاين token محفوظ.
- **9–28**: effect كيتحقق واش كاين token. Ila ما كاينش, ما كاين حتى طلب. Ila كاين، GET /me كيرجع الحساب. active كيتستعمل باش ما نبدلوش state ila component تسد قبل الجواب. catch كيمسح token غير صالح; finally كيسالي loading.
- **30–35 — login**: POST /login بالcredentials, يخزن token, يحدد user، ويرجع user للصفحة لي طلباتو.
- **37–42 — register**: نفس الفكرة مع POST /register وتفاصيل الحساب.
- **44–48 — updateProfile**: PATCH /me, يحدّث user ف state ويرجع data الجديدة.
- **50–57 — logout**: كيجرب endpoint logout. finally كيمسح token محليا وكيصفر user حتى إلا فشل الاتصال.
- **59–63**: Provider كيعطي value فيها user/loading/functions لجميع children.

#### frontend/src/context/useAuth.js

- **1–2**: imports ديال useContext وAuthContext.
- **4–6**: hook صغير كيرجع value ديال context؛ هكا الصفحة كتقدر تستعمل user/login/logout بلا import مباشر لprovider.

#### frontend/src/components/Navbar.jsx

- **1–4**: icons, state, router links/navigation, auth hook.
- **6–13**: component؛ menuOpen state ديال mobile menu، user/logout men context, location/current URL, navigate, role. locationKey كيربط open menu بpath الحالي.
- **15–18**: handleLogout كينادي logout، كيتجاهل error ديال الشبكة من بعد cleanup، ومن بعد كيرجع للرئيسية.
- **20–25**: بداية JSX: header وهوية STAYFLOW ورابط الرئيسية.
- **27–36**: زر menu للهاتف؛ aria attributes كيساعدو accessibility؛ click كيحل/يسد القائمة، وicon كتبدل بين Menu/X.
- **38–47**: navigation links. رابط profile كيبان غير إلا user مسجل.
- **49–80**: ila user مسجل كيبان الاسم، stays للclient، dashboard المناسب حسب role، وزر الخروج. إلا ما مسجلش كيبانو Sign in وCreate account.
- **81–83**: إغلاق header وreturn/function.

#### frontend/src/components/RoomCard.jsx

- **1–2**: imports ديال icons وLink.
- **4**: fallback image ila type ما عندوش صورة.
- **6–8**: component كيستقبل room. type كيرجع object فارغ كحل احتياطي؛ price كياخذ السعر الخاص وإلا السعر الأساسي ديال النوع.
- **10–18**: article والصورة. Link كيمشي لمسار book مع room id. alt وصف للصورة وloading lazy.
- **20–30**: معلومات الغرفة: الرقم، النوع، الثمن MAD لكل ليلة.
- **32**: وصف النوع.
- **34–44**: القدرة الاستيعابية وعدد الضيوف، ثم رابط الحجز.
- **45**: إغلاق JSX والدالة.

#### frontend/src/components/SiteFooter.jsx

- **1–2**: imports.
- **4**: السنة الحالية كتتحسب أوتوماتيكيا من التاريخ.
- **6–20**: footer فيه رابط home, tagline, contact, والسنة.

### C. Pages dyal الزائر والclient

#### frontend/src/pages/Home.jsx

- **1–5**: icons/hooks/Link/API/RoomCard imports.
- **7–8**: URLs dyal صور hero وabout.
- **10–28 — getFeaturedRooms**: كتدور على rooms، كتخلي غير أول room من كل room_type_id، وكتوقف ملي تجمع 3. الهدف: الhomepage ما تعمرش بجميع الغرف.
- **30–33**: component وstates: لائحة rooms، loading، error.
- **35–52**: effect كيدير GET /rooms ملي الصفحة كتفتح؛ كيقرا data.data؛ catch كيعرض error؛ finally كيسالي loading. cleanup بالـactive.
- **54**: حساب featuredRooms من اللائحة الحالية.
- **56–82**: hero image, عنوان، intro، buttons ديال Browse rooms وContact والموقع.
- **84–119**: قسم أنواع الغرف. كيعرض error/loading/empty state حسب الحالة؛ map كيرسم RoomCard لكل featured room.
- **121–140**: قسم About بصورة ونص ورابط contact.
- **141–143**: إغلاق main, return, component.

#### frontend/src/pages/Rooms.jsx

- **1–6**: icons, hooks, Link, api, RoomCard وerror helper.
- **8–14**: states ديال rooms, page, lastPage, totalRooms, loading, error.
- **16–39**: effect كينادي GET /rooms مع page كـquery parameter. كيخزن rooms والعدد الإجمالي ورقم آخر صفحة. dependency [page] معناها يعاود الطلب ملي page كتبدل. catch/finally للحالة والخطأ.
- **41–45**: changePage كيشعل loading، يمسح الخطأ ويبدل رقم الصفحة.
- **47–63**: main والعنوان ورابط الرجوع، كيبين العدد الإجمالي ملي البيانات واجدة.
- **65–74**: رسائل error/loading/ما كايناش غرف.
- **76–104**: grid ديال RoomCard؛ pagination فيها Previous وNext، disabled كيتحكم واش وصلنا لأول/آخر صفحة.
- **105–107**: نهاية الصفحة.

#### frontend/src/pages/Booking.jsx

- **1–5**: icons, hooks, routing params/navigation, API وerror helper.
- **7–8**: صورة احتياطية.
- **10–19**: دوال التاريخ. localDateString كتنسق التاريخ YYYY-MM-DD مع timezone المحلي؛ followingDateString كتحسب نهار الخروج على الأقل نهار من الدخول.
- **21–34**: component كياخذ roomId men URL؛ states الغرفة والتحميل والفورم والخطأ والإرسال والنجاح.
- **36–53**: GET /rooms/{roomId} ملي id كتبدل؛ يسجل الغرفة أو رسالة خطأ، ويوقف loading.
- **55–66**: updateField كيستخرج name/value من input ويبدل field المناسب. Ila check_in تبدل وcheck_out ولى قبل/نفس اليوم, كيمسحو باش المستخدم يعاود يختار.
- **68–85**: handleSubmit كيمنع reload، يشغل spinner، POST /reservations بform مع تحويل room id والضيوف لأرقام، يعرض confirmation؛ catch للرسالة، finally يوقف spinner.
- **87–98**: حالات loading وroom غير موجودة.
- **100–101**: تحديد room type والثمن النهائي.
- **103–118**: شاشة نجاح الطلب، اسم الغرفة، ورابط/زر My stays.
- **120–142**: بداية الصفحة الرئيسية ديال الحجز وبطاقة تفاصيل الغرفة.
- **144–172**: form check-in/check-out؛ input required, minimum dates كتمنع اختيار تاريخ قديم.
- **174–181**: select ديال عدد الضيوف؛ Array.from كينشئ options حسب capacity.
- **183–193**: ملاحظات اختيارية، حتى 1000 حرف.
- **195–200**: submit button كيبدل النص وقت الإرسال؛ footnote كيوضح أنه ما كاينش أداء online.
- **201–204**: إغلاق الصفحة.

#### frontend/src/pages/Contact.jsx

- **1–4**: icons, useState, api, error helper.
- **6**: الشكل الأولي ديال الفورم.
- **8–12**: component وstates ديال الفورم، sending، error، sent.
- **14–17**: updateField كيعمر property لي سميتها هي input name.
- **19–33**: submit: يمنع refresh، يرسل POST /contact، يبين النجاح ويفرغ الفورم؛ catch يعرض error وfinally يسالي sending.
- **35–49**: نصوص ومعلومات التواصل.
- **51–65**: إذا sent صحيحة كتبان رسالة نجاح وزر باش يعاود يرسل.
- **66–114**: إلا ما تصيفطش، form ديال الاسم/email/message. كل input controlled بقيمة form وonChange. required/min/maxLength كيديرو تحقق أولي فbrowser؛ backend كيعيد validation.
- **115**: إغلاق.

#### frontend/src/pages/Login.jsx

- **1–5**: imports.
- **7–12**: form, error, submitting, login من auth, navigate.
- **14–17**: updateField كيبدل input المناسب.
- **19–32**: submit كينادي login; client كيمشي /dashboard وstaff ل/admin. catch كيعرض error وfinally كيسالي spinner.
- **34–43**: markup ديال صورة/عنوان.
- **44–71**: form ديال email/password؛ error alert؛ زر كيعرض Signing… وقت الطلب.
- **73–77**: رابط registration وإغلاق component.

#### frontend/src/pages/Register.jsx

- **1–5**: imports.
- **7–13**: emptyForm فيه الاسم، email، phone، password وconfirmation. ما فيهش role؛ backend هو لي كيعين الدور client.
- **15–20**: component, states, register function, navigate.
- **22–25**: handler ديال inputs.
- **27–40**: POST عبر register; النجاح كيمشي /dashboard; errors/spinner.
- **42–50**: هيكل الصفحة والعنوان.
- **52–111**: form controlled. الاسم/email/phone/password/password confirmation. type, autocomplete, length, required باش browser يساعد فvalidation.
- **112–121**: زر إنشاء الحساب ورابط تسجيل الدخول.

#### frontend/src/pages/MyBookings.jsx

- **1–4**: imports.
- **6–14 — formatDate**: كيقطع التاريخ وكيعرضو بصيغة مقروءة، مثلاً يوم/شهر مختصر/سنة.
- **16–19**: states ديال reservation list, loading, error.
- **21–38**: GET /my-reservations وقت فتح الصفحة؛ response.data.data فيها عناصر الصفحة؛ catch/finally للحالات.
- **40–53**: عنوان الصفحة ورابط اكتشاف الغرف ورسائل الحالة.
- **55–62**: empty state ila ما عندوش حجوزات.
- **64–89**: map على الحجوزات؛ كيستخرج أول غرفة، يعرض reference/type/dates/guests/status/total.
- **90–92**: إغلاق.

#### frontend/src/pages/ProfileSettings.jsx

- **1–5**: icons, state, Link, auth hook, error helper.
- **7–17**: component; initial form كيتعمر بقيم user الحالي; states save/error/success; role كيتنقى من underscore.
- **19–23**: updateField كيبدل input ويمسح success القديمة.
- **25–42**: submit كينادي updateProfile; phone الفارغ كيتحول null; النجاح/الخطأ كيبان ويتوقف spinner.
- **44–59**: رابط الرجوع كيختلف حسب role، heading وbadge الدور.
- **61–123**: form فيه الاسم/email/phone مع القيم والhandlers؛ زر Save؛ status كيظهر نجاح.
- **125–135**: ملاحظة على استعمال معلومات الحساب وإغلاق الصفحة.

#### frontend/src/pages/ClientDashboard.jsx

- **1–13**: icons, hooks, router links, api, auth hook وerror helper.
- **15–23 — formatDate**: date formatter بحال MyBookings.
- **25–29**: states dyal summary, loading, error, user.
- **31–50**: GET /my-dashboard ملي الصفحة كتفتح؛ كيعمر summary ولا error وكيوقف loading.
- **52–53**: الاسم الأول وآخر الحجوزات كقيم احتياطية ila data ما وصلاتش.
- **55–65**: sidebar dyal client: Overview, My stays, Find room, Profile.
- **67–78**: greeting ورابط Explore rooms.
- **80–96**: cards ديال عدد جميع الطلبات، pending، وتعديل الملف الشخصي.
- **98–100**: error/loading.
- **101–137**: لوحة latest plans؛ إلا خاوية كتبيّن empty state، وإلا كتدور على الحجوزات وتعرض التفاصيل/status.
- **138–142**: نهاية الصفحة.

### D. Dashboard dyal staff

#### frontend/src/pages/Admin.jsx

- **1–7**: icons, React Router components, sous-pages.
- **9–22**: layout عام فيه sidebar وروابط management.
- **24–32**: nested Routes كتعرض Overview افتراضياً أو Rooms/Reservations/Messages/Settings حسب الرابط.
- **33–35**: نهاية component.

#### frontend/src/pages/admin/AdminHeading.jsx

- **1**: component كياخذ eyebrow/title/action كprops.
- **2–10**: كيرسم heading مشترك؛ action اختيارية كتجي كما هي كـJSX.
- **11**: إغلاق.

#### frontend/src/pages/admin/Overview.jsx

- **1–13**: icons, hooks, NavLink, api, error/settings helpers.
- **15–21**: states dyal stats/loading/error/refresh/reloadKey/settings. reloadKey رقم كيزيد باش effect يعاود الطلب.
- **23–45**: effect كينادي GET /admin/dashboard. كيعمر stats، كيعالج error، finally كيوقف loading/refreshing. dependency [reloadKey].
- **47–51**: زر refresh كيمسح الخطأ ويزيد reloadKey.
- **53–58**: latest reservations؛ ila option prioritizePending صحيحة كيرتب pending للأول باستعمال sort.
- **60–98**: array ديال cards، كل object فيه عنوان، القيمة، hint، icon. ila stats ما وصلاتش array خاوية.
- **100–123**: header/title/refresh button؛ icon كتدور أثناء refresh.
- **125–126**: error/loading messages.
- **128–146**: stats grid؛ map كيرسم card لكل statistic، وclass كيتبدل مع settings.
- **148–179**: قسم latest reservations كيبان غير ila setting مفعلة. كيبين empty message ولا rows.
- **180–184**: نهاية component.

#### frontend/src/pages/admin/Reservations.jsx

- **1–4**: hooks, api, error helper, heading.
- **6**: الحالات المسموحة للreservation.
- **8–11**: states ديال list/loading/error.
- **13–24 — loadReservations**: GET /admin/reservations، يخزن data.data، catch error، finally يوقف loading.
- **26–45**: effect أول مرة كيجيب list؛ active كيمنع state update من بعد الإغلاق.
- **47–56 — updateStatus**: PATCH للحالة الجديدة ثم يعاود يحمل القائمة؛ الخطأ يظهر للمستخدم.
- **58–63**: title/messages/loading.
- **64–90**: rows؛ select كيعرض statuses وonChange يطلب update؛ المبلغ فالأخير.
- **91–93**: نهاية.

#### frontend/src/pages/admin/ContactMessages.jsx

- **1–5**: icons, hooks, api/error helper/heading.
- **7–10**: states.
- **12–31**: GET /admin/contact-messages؛ يدير list/loading/error مع cleanup.
- **33–42 — markAsRead**: PATCH endpoint ديال message/read؛ كيعوض message لي تبدل فarray باستعمال map.
- **44–55**: heading, errors/loading, empty inbox.
- **56–85**: map ديال الرسائل؛ date, name, email, read/new badge, body؛ الزر كيبان غير إلا ما تقراتش.
- **86–88**: نهاية.

#### frontend/src/pages/admin/Rooms.jsx

- **1–4**: icons, hooks, api/error helper.
- **6–13**: emptyRoomForm القيم الأولية لكل حقول الغرفة.
- **15–24**: states ديال rooms/types/form/editing/open/loading/saving/deleting/error.
- **26–55**: GET /admin/rooms. كيجمع types الفريدة من rooms باستعمال Map, ومن بعد يخزن rooms وroomTypes.
- **57–65 — openNewRoomForm**: كيخرج من edit mode, يفرغ الفورم ويختار أول type تلقائيا ila كاين, ويفتح الفورم.
- **67–79 — openEditRoomForm**: يعمر fields بقيم الغرفة لي بغينا نعدلوها.
- **81–85 — closeForm**: يسد الفورم ويمسح edit state ويرجع fields للبداية.
- **87–90 — updateField**: handler عام للinputs.
- **92–126 — saveRoom**: يمنع refresh، يشغل saving، يحول IDs والأرقام/القيم الفارغة لأشكال مناسبة؛ ila editingRoom موجود PUT وإلا POST. من بعد يبدل/يزيد الغرفة فstate ويرتبهم حسب الرقم؛ catch/finally.
- **128–143 — deleteRoom**: confirmation من browser، يحفظ id ديال deleting, DELETE API, يحذف العنصر من state; errors/finally.
- **145–164**: heading وزر Add room ورسالة error.
- **166–268**: form panel. Inputs ديال number/type/floor/price/description. onSubmit saveRoom؛ أزرار cancel/save؛ button states كتمنع الضغط وقت الحفظ.
- **270–280**: loading ورسالة/heading dyal list.
- **282–324**: ila اللائحة خاوية message, وإلا map على rooms مع status/price وأزرار edit/delete.
- **325–327**: نهاية component.

#### frontend/src/pages/admin/Settings.jsx

- **1–10**: icon, useState, Link, auth, helpers dyal settings, heading.
- **12–15**: user الحالي, settings المقروءة من localStorage, saved state.
- **17–25 — updateSetting**: من checkbox ياخذ name/checked؛ يبدل الخاصية المناسبة فobject بلا ما يمسح الباقي؛ يمسح علامة saved.
- **27–31 — handleSubmit**: يمنع refresh, يخزن settings, يبين saved.
- **33–36 — restoreDefaults**: يرجع نسخة من القيم الافتراضية.
- **38**: تنسيق role للعرض.
- **40–62**: بطاقة account فيها الاسم، email, role ورابط profile settings.
- **64–124**: form dyal 3 toggles: compact stats, show recent reservations, prioritize pending. name ديال checkbox هو مفتاح object. Footer فيه restore/save/status.
- **125–128**: نهاية.

### E. Utils w design

#### frontend/src/utils/dashboardSettings.js

- **1**: المفتاح لي كنخزنو تحته settings فlocalStorage.
- **3–7**: القيم الافتراضية ديال 3 options.
- **9–19 — readDashboardSettings**: يحاول يقرا JSON من localStorage. Ila لقا settings كيدمجها مع defaults؛ ila فشل JSON/storage كيرجع defaults بلا ما يطيح الموقع.
- **21–23 — saveDashboardSettings**: كيحول object لJSON ويخزنو فbrowser.

#### frontend/src/utils/getApiErrorMessage.js

- **1**: function كتستقبل error وfallback message.
- **2–4**: كتقلب على أول validation error f response.errors.
- **6–9**: ترتيب الاختيار: validation message, API message, ثم fallback.

#### frontend/src/styles.css — CSS b structure

Styles.css فيه بزاف ديال declarations متشابهة؛ تقدر تشرح كل selector كالتالي: **selector { property: value; }**. Selector كيعين العنصر/class; property هي الحاجة لي كنبدلو بحال color, padding, font-size; value هي القيمة. النقطة كتدل على CSS class بحال .site-header؛ :hover وقت الماوس؛ @media قواعد للشاشات الصغيرة. CSS ما فيهش منطق data; غير الشكل والتجاوب.

- **1–110**: variables ديال الألوان/fonts f :root, reset عام, body, links, inputs, headings وصيغ التركيز. هاد القواعد كتكون الأساس المشترك.
- **111–202**: header/navbar, brand, links, menu toggle, user actions.
- **203–317**: buttons, text links, labels/status/common form styles.
- **318–682**: homepage sections: hero, featured rooms, story/about, spacing/layout.
- **683–867**: contact page layout, details, form card, success message.
- **868–965**: sign-in/register layout والصورة والform.
- **966–1315**: booking, reservation cards, profile settings, account pages/forms.
- **1316–1486**: client dashboard, sidebar, statistic cards, latest reservations.
- **1487–1633**: staff dashboard/sidebar, overview heading, refresh button and animation setup.
- **1634–1645**: keyframes dyal spinner w احترام إعداد reduce-motion.
- **1646–1854**: statistics cards, recent reservation list, admin rows/status.
- **1855–1947**: room management: list, form, action buttons, delete state.
- **1948–2178**: settings page/profile card, setting rows/toggles/save/reset.
- **2179–2250**: empty inbox and contact message cards.
- **2251–2288**: footer.
- **2289–2325**: media query حتى 1080px: كيضيق header/nav/layout.
- **2326–2444**: media query حتى 820px: columns/sidebar تتحول أو تتصغر للأجهزة اللوحية.
- **2445–2958**: media query حتى 640px: تعديلات الهاتف للforms/cards/navigation/spacings.
- **2959–3028**: تحسينات للشاشات الصغيرة بزاف حتى 380px.
- **3029–3038**: reduce-motion: كيخفف/يوقف الحركات لي ممكن تزعج المستخدم.

فCSS, ila بان selector بحال .admin-row small, راه style ديال عنصر small داخل class admin-row. Ila بان .class:hover فهاد rule كتخدم ملي pointer كيدوز عليها. Ila بان display:flex/grid, هادي طريقة ترتيب العناصر; gap/ margin/padding للمسافات. Ila بان color/background/font-size/border-radius, كتشرح اللون/الخلفية/الخط/استدارة الحواف.

## 3. Backend — نشرح PHP/Laravel fichier b fichier

### A. Routes w صلاحيات

#### backend/routes/api.php

- **1–8**: PHP start, imports dyal controllers وRoute facade.
- **10–14**: endpoints العامة: POST register/login/contact, GET rooms/room details. كل route كيربط HTTP method/path بcontroller method.
- **16–24**: group middleware auth:sanctum: خاص user يكون authenticated. من بعد logout, profile, create reservation, my reservations. /my-dashboard عندها حتى Gate ديال client.
- **25–32**: prefix admin وزيادة Gate manage-hotel؛ endpoints dyal dashboard, CRUD rooms, reservations/status, contact messages/read.
- **33**: نهاية group/file.

### B. Controllers — كل function شنو كتدير

#### backend/app/Http/Controllers/Controller.php

- **1–3**: PHP وnamespace.
- **5–8**: base Controller مجردة؛ controllers الآخرين كيرثو منها. ما فيهاش منطق feature بوحدها.

#### backend/app/Http/Controllers/Api/AuthController.php

- **1–11**: namespace/imports: User, Request/JsonResponse, Hash, Rule, ValidationException.
- **13**: تعريف class.
- **15–29 — register**: validate name/email unique/password confirmed/phone optional؛ ينشئ user بدور client؛ يرجع user وSanctum token بHTTP 201 (created).
- **31–48 — login**: يتحقق من email/password؛ يبحث user؛ Hash::check كيقارن password المدخل بالhash؛ الخطأ كيرجع validation message؛ النجاح يرجع user وtoken.
- **50–53 — me**: يرجع user الحالي لي عرفو Sanctum.
- **55–72 — updateProfile**: ياخذ المستخدم الحالي؛ validation؛ Rule::unique كيسمح لنفس المستخدم يحتافظ بemail ديالو؛ update؛ fresh() كيعيد جلب النسخة المحدثة ويرجع JSON.
- **74–79 — logout**: كيمسح token الحالي ويرجع رسالة.
- **80**: إغلاق class.

#### backend/app/Http/Controllers/Api/RoomController.php

- **1–9**: namespace/imports/class.
- **11–19 — index**: يبدأ query على available rooms مع type؛ ila filter guests موجود كيختار types لي capacity ديالها تكفي؛ يرتب بالnumber ويرجع pagination ديال 12.
- **21–24 — show**: Laravel route model binding كيلقى Room من id؛ load type ويرجع JSON.
- **26–38 — store**: validation ديال type موجود، numéro unique، floor, status, price, description؛ ينشئ Room ويرجع 201.
- **40–53 — update**: validation جزئية عبر sometimes؛ unique كيتجاهل id الحالي؛ يحدث ويرجع الغرفة مع type.
- **55–63 — destroy**: ila عندها reservation history كيرفض الحذف ب422؛ وإلا delete ويرجع message.
- **64**: نهاية class.

#### backend/app/Http/Controllers/Api/ReservationController.php

- **1–13**: imports: models, Carbon للتواريخ, JsonResponse, DB transaction, Str reference.
- **15**: تعريف class.
- **17–26 — mine**: يبدا من reservations ديال user الحالي؛ يحمل items/room/type/payments; الأحدث أولاً; 10 فكل صفحة; JSON.
- **28–43 — clientDashboard**: يبني query ديال حجوزات user الحالي؛ clone باش كل count مستقل؛ يرجع total/pending وآخر 3 حجوزات مع بيانات الغرف.
- **45–53 — store validation**: يتأكد room موجود, check-in اليوم أو لقدام, check-out بعد check-in, guests بين 1 و10, الطلبات الخاصة حتى 1000 حرف.
- **54–56**: يحول dates لCarbon ويحسب عدد الليالي.
- **58–65**: DB transaction كتخلي خطوات الحجز تمشي كوحدة؛ يقفل room row وقت التحقق، يرفض إلا status مش available أو guests أكثر من capacity.
- **66–75**: query كيقلب على حجز متعارض بنفس الغرفة بحالة pending/confirmed/checked_in. شرط overlap: حجز قديم كيبدا قبل checkout الجديد وكيخرج من بعد check-in الجديد؛ conflict يرجع HTTP 409.
- **76–86**: يحسب سعر الليلة، يصاوب reference عشوائي، ينشئ reservation بحالة pending ويحفظ total والسطر الخاص.
- **87–95**: ينشئ reservation item فيه الغرفة والسعر والليالي/subtotal، ويرجع الحجز مع الغرفة ب201؛ transaction كتكمل.
- **98–105 — adminIndex**: قائمة جميع reservations مع user/items/type, الأحدث، 20 فكل page.
- **107–115 — updateStatus**: ي validate status من الحالات المسموحة, يحدث ويرجع reservation مع العلاقات.
- **116**: نهاية class.

#### backend/app/Http/Controllers/Api/ContactMessageController.php

- **1–9**: PHP, imports, class.
- **11–24 — store**: validation الاسم/email/message، حفظ message, JSON نجاح ب201.
- **26–31 — index**: يرجع آخر messages بpagination ديال 20؛ route محمية بmanage-hotel.
- **33–38 — markAsRead**: يحدث read_at لوقت دابا، fresh() يرجع النسخة الجديدة.
- **39**: نهاية class.

#### backend/app/Http/Controllers/Api/AdminController.php

- **1–10**: PHP namespace/import models/class.
- **12–23 — dashboard**: كيجمع counts dyal rooms, available, reservations, pending, clients; revenue مجموع confirmed/checked_in/checked_out؛ وآخر 6 reservations. response JSON فيه keys frontend كيقراهم.
- **24**: نهاية.

### C. Models w relations

#### backend/app/Models/User.php

- **1–9**: imports dyal HasFactory, HasMany, Authenticatable, Notifiable, Sanctum tokens.
- **11–13**: User كيرث auth model وكيستعمل traits: API tokens, factories, notifications.
- **15**: fillable هي fields لي مسموح Eloquent يعمرهم جماعياً.
- **17**: hidden كيخبي password/remember_token فJSON.
- **19–22**: casts: email_verified_at تاريخ؛ password يتحول hash تلقائياً.
- **24–28**: relation: user عندو عدة reservations.

#### backend/app/Models/RoomType.php

- **1–8**: PHP/imports/class.
- **10**: fillable attributes dyal type.
- **12–15**: amenities تتحول array; base_price decimal برقمين بعد الفاصلة.
- **17–21**: type واحد عندو عدة rooms.

#### backend/app/Models/Room.php

- **1–9**: imports وclass.
- **11**: fields المسموح تتسجل.
- **13–16**: cast dyal price_override decimal.
- **18–21**: room belongsTo RoomType via room_type_id.
- **23–26**: الغرفة عندها عدة reservation-room records.
- **28–31**: accessor price: يفضل price_override، وإلا base_price ديال type، وإلا صفر; النتيجة float.

#### backend/app/Models/Reservation.php

- **1–9**: imports/class.
- **11**: fillable fields dyal reservation.
- **13–16**: dates كيتقراو كdates, total decimal.
- **18–21**: reservation كتخص user واحد.
- **23–26**: reservation عندها عدة items/غرف.
- **28–32**: reservation تقدر يكون عندها عدة payments.

#### backend/app/Models/ReservationRoom.php

- **1–8**: imports/class.
- **10**: fields ديال line dyal room بالحجز.
- **12–15**: casts ديال price/subtotal.
- **17–20**: كل line تابع لحجز واحد.
- **22–26**: كل line تابع لغرفة وحدة.

#### backend/app/Models/Payment.php

- **1–8**: imports/class.
- **10**: fields ديال payment.
- **12–15**: amount decimal وpaid_at تاريخ/وقت.
- **17–21**: payment تابع لreservation وحدة. Table/model structure فقط؛ ما كاينش gateway ديال أداء إلكتروني مربوط هنا.

#### backend/app/Models/ContactMessage.php

- **1–7**: PHP/import/class.
- **9**: fields المسموح تسجلها من formulaire.
- **11–15**: read_at cast لdatetime.

#### backend/app/Providers/AppServiceProvider.php

- **1–8**: namespace/imports User, Gate, Schema, ServiceProvider.
- **10–12**: class provider وregister الفارغة.
- **14–16**: boot كتخدم وقت Laravel كيبدا؛ default string length 191 لتوافق database engines/indices.
- **17–24**: Gate manage-hotel: كتقبل user ila role dyalo administrator/manager/receptionist. true فالأخير كيعني السماح.
- **25**: Gate view-client-dashboard كتقبل غير client.
- **26–27**: إغلاق.

## 4. Database — كل migration وstructure dyalha

قاعدة الشرح فكل migration: imports **1–5**, class مجهول كيرجع ب **7–8**, up كتنشئ schema, down كترجع التغيير. Schema::create كتبدأ table; السطور لي فيها $table->... كتعرف columns, type, nullable/default/index/foreign key.

- **backend/database/migrations/0001_01_01_000000_create_users_table.php**: **1–8** Laravel migration; **12–22** إنشاء users columns id/name/email unique/verified/password/remember/timestamps؛ **24–28** password reset token table؛ **30–37** sessions؛ **43–48** down كتحذف الجداول الثلاثة.
- **backend/database/migrations/0001_01_01_000001_create_cache_table.php**: **12–18** cache key/value/expiry؛ **20–24** locks key/owner/expiry؛ **30–34** حذف الجداول فrollback.
- **backend/database/migrations/0001_01_01_000002_create_jobs_table.php**: **12–22** jobs/queue/payload/attempt timing؛ **24–35** batches ومعلومات عدد jobs؛ **37–47** failed jobs/exception؛ **53–58** rollback.
- **backend/database/migrations/2026_01_01_000001_add_role_phone_to_users_table.php**: **9–15** alter users وإضافة phone optional وrole default client؛ **17–23** drop columns فrollback.
- **backend/database/migrations/2026_01_01_000002_create_room_types_table.php**: **9–21** table room_types: name, description, capacity, base_price, image_url, amenities JSON, timestamps؛ **23–27** drop table.
- **backend/database/migrations/2026_01_01_000003_create_rooms_table.php**: **9–21** rooms: FK room_type, unique number, floor, status enum, optional price_override/description, timestamps؛ **23–27** drop.
- **backend/database/migrations/2026_01_01_000004_create_reservations_table.php**: **9–24** reservation linked to user, unique reference, dates, guests, status, total, requests, timestamps/index؛ **26–30** drop.
- **backend/database/migrations/2026_01_01_000005_create_reservation_rooms_table.php**: **9–21** pivot/detail table between reservation and room, records nightly price, nights, subtotal; reservation deletion cascades, room deletion restricted; **23–27** drop.
- **backend/database/migrations/2026_01_01_000006_create_payments_table.php**: **9–21** payment linked to reservation; amount/method/status/reference/paid_at; **23–27** drop.
- **backend/database/migrations/2026_11_26_003933_create_personal_access_tokens_table.php**: **12–24** Sanctum token columns and morph relationship; **29–33** drop.
- **backend/database/migrations/2026_11_30_130000_create_contact_messages_table.php**: **9–19** message name/email/text/read timestamp/timestamps; **21–25** drop.

### backend/database/seeders/DatabaseSeeder.php

- **1–10**: PHP namespace/imports w Seeder class.
- **12–32**: run() katزيد demo admin w receptionist b updateOrCreate; ila email كاين كيحدّثه, ila ما كاينش كينشئه. Password li مكتوب f source هو demo seed value وUser model كيhashih.
- **34–75**: array ديال 5 room types; كل element object-like associative array فيه name/description/capacity/price/image/amenities.
- **77–81**: foreach على types; firstOrCreate كيلقى type بالاسم وإلا ينشئه.
- **83–92**: loop من 1 ل4 كينشئ أربع غرف لكل type؛ sprintf كيبني numéro; floor كيوافق type index; status available.
- **94–95**: إغلاق method/class.

### backend/database/factories/UserFactory.php

- **1–8**: PHP namespace/imports User, Factory, Hash, Str.
- **10–13**: PHPDoc كيعرف type dyal Factory; class UserFactory.
- **15–18**: static cached password باش ما يعاودش hash فكل user.
- **20–25**: description وmethod definition لي كترد array.
- **27–33**: Faker كينشئ الاسم/email; email verified date; password test default مشفر; token عشوائي.
- **36–45**: method unverified كيرجع factory state لي كتخلي verified_at null.

## 5. Bootstrap, server entry, config وscaffold

### Laravel bootstrap/routes

- **backend/bootstrap/app.php**: **1–6** PHP/imports; **8–14** بناء Laravel app وربط web/api/console routes وhealth URL; **15–17** تفعيل stateful API middleware; **18–22** تحويل requests ديال API/JSON لأجوبة JSON حتى فالأخطاء.
- **backend/bootstrap/providers.php**: **1–4** import service provider; **5–7** array ديال providers لي Laravel يحمل، هنا AppServiceProvider.
- **backend/public/index.php**: **1–6** start وتعريف وقت البداية; **8–11** يتأكد واش التطبيق maintenance; **13–14** تحميل Composer autoloader; **16–20** bootstrap app ومن بعد تمرير HTTP request لLaravel.
- **backend/routes/web.php**: **1–4** PHP/import Route; **5–7** GET / كيرجع Laravel welcome view. الواجهة React الرئيسية خدامة من frontend.
- **backend/routes/console.php**: **1–4** imports; **6–8** Artisan command example inspire كيكتب citation فCLI.

### Config files dyal Laravel

أغلب config PHP كيسالي ب **return [ ... ];**: Laravel كيقرا associative array. **env('KEY', default)** كيجبد القيمة من backend/.env ويستعمل default ila ما لقاهاش. ما تعرضش backend/.env قدام الأستاذ حيث فيه إعدادات local/secret.

- **backend/config/app.php**: اسم التطبيق، environment، locale، timezone، key، providers/options العامة.
- **backend/config/auth.php**: guards وproviders لي كيحددو كيفاش Laravel يعرف user المصادق عليه.
- **backend/config/cache.php**: cache store الافتراضي، drivers/table/prefix.
- **backend/config/database.php**: **1–20** imports/default connection; **33–117** connection definitions SQLite/MySQL/MariaDB/PostgreSQL/SQL Server; MySQL values كيتقراو من DB_*; **130–133** migration tracking table; **146–182** Redis settings. Connection الفعلي كيحددو DB_CONNECTION f .env.
- **backend/config/filesystems.php**: disks/paths ديال local/public/cloud storage.
- **backend/config/logging.php**: channels والformat والdestination dyal logs.
- **backend/config/mail.php**: mailer والhost/sender; وجود config ما كيعنيش email sender مهيأ.
- **backend/config/queue.php**: queue driver/database jobs/retry settings.
- **backend/config/sanctum.php**: stateful domains, guards, token expiry/middleware settings.
- **backend/config/services.php**: placeholders dyal credentials/config dyal integrations خارجية.
- **backend/config/session.php**: session driver, lifetime, cookie/security/path settings.

### Files d’exemple dyal Laravel/Vite

- **backend/resources/views/welcome.blade.php**: **111 lignes** template HTML/Blade الافتراضي ديال Laravel. Blade كيقبل HTML وتعابير PHP خاصة؛ هاد view ماشي صفحات React ديال STAYFLOW.
- **backend/resources/js/app.js**: فيه غير comment فارغ؛ ما فيهش frontend logic.
- **backend/resources/css/app.css**: **1** import Tailwind; **3–4** @source باش Tailwind يقرا templates; **6–9** theme fonts. الواجهة الرئيسية styles ديالها ف frontend/src/styles.css.
- **backend/public/robots.txt**: تعليمات بسيطة لمحركات البحث.
- **backend/public/favicon.ico**: صورة icon، ماشي نص برمجي.
- **backend/.env.example**: example ديال variables: **1–21** app/logging/password hashing; **23–28** MySQL connection؛ **30–48** sessions/queue/cache/Redis؛ **50–57** mail example؛ **59–65** AWS/Vite. القيم الحقيقية كتكون ف .env المحلي.

### JavaScript tooling files

- **frontend/package.json**: **1–5** metadata/module type; **6–11** commands npm run dev/build/lint/preview; **12–18** packages المستعملة ف runtime بحال React/Axios/router/icons; **19–25** dev tooling بحال Vite/Oxlint.
- **frontend/package-lock.json**: lockfile كبير autogenerated كيحفظ versions المتوافقة; ما كنشرحوش package ب package وما كنعدلوهش يدوياً.
- **frontend/vite.config.js**: **1–2** imports; **4–6** config dyal Vite مع React plugin.
- **frontend/index.html**: **1–2** document/lang; **3–18** charset/mobile viewport/theme/favicon/description/title/fonts؛ **20–23** root div li React kayعمره وscript module kayبدا main.jsx.
- **frontend/.env.example**: URL ديال API لdev server؛ VITE_ prefix باش Vite يوصلها للfrontend.
- **backend/package.json** و **backend/vite.config.js**: إعداد Vite/Tailwind ديال assets الافتراضية ديال Laravel؛ ماشي scripts ديال frontend React المستقل.
- **backend/composer.json**: packages PHP/scripts/autoload; **backend/composer.lock** كيحفظ versions resolved ديال PHP packages.
- **backend/phpunit.xml**: إعدادات test runner.
- **backend/README.md**, **frontend/README.md**, **README.md**: instructions/overview, ماشي كود ديال feature.
- **backend/.gitignore**, **frontend/.gitignore**, **backend/.editorconfig**, **backend/.gitattributes**, **frontend/.oxlintrc.json**, **backend/.npmrc**: إعدادات Git/editor/linter/package manager؛ كتأثر على workflow ماشي منطق صفحات الحجز.
- **backend/AGENTS.md**, **backend/CLAUDE.md**, **backend/boost.json**, **backend/.mcp.json**: ملاحظات/إعدادات أدوات التطوير، ماشي ملفات كتتنفذ كصفحات للزوار.

### Tests li موجودين

- **backend/tests/TestCase.php**: namespace، base PHPUnit/Laravel TestCase، class فارغة كتكون base للfeature tests.
- **backend/tests/Feature/ExampleTest.php**: **1–8** imports/class; **13–18** كيدير GET / وكيأكد status 200. هادا test مثال ديال الصفحة الرئيسية Laravel.
- **backend/tests/Unit/ExampleTest.php**: **1–8** PHPUnit class; **12–16** test بسيط كيتأكد true هو true. هادو أمثلة framework وما كيغطيّوش جميع الوظائف ديال STAYFLOW.

### Docs, assets w fichiers ديال تنظيم المشروع

- **docs/DATABASE.md**: شرح كتابي لجداول MySQL, relations, overlap dyal dates وcontact endpoint؛ ماشي PHP executable.
- **docs/TESTING.md**: checklist يدوي لكيفاش تراجع صفحات client/staff وقواعد الحجز.
- **README.md** f racine: présentation générale du workspace.
- **AHOK.md**: document de présentation أقدم موجود فالرacine.
- **planexv2/**, **planexv2-view-deliverable/**, **STAYFLOWZIP/** وملفات ZIP/RAR/PDF f racine: نسخ أو ملفات مشروع إضافية؛ ما كيدخلوش فتشغيل الواجهة الحالية إلا إلا شي واحد بدّل setup وربطهم يدوياً.
- **backend/public/.htaccess**: قواعد Apache. IfModule كيتأكد mod_rewrite موجود؛ RewriteEngine On كيشعل rewrite؛ Authorization/X-XSRF rules كتحافظ على headers؛ trailing slash كتتنحى؛ أي URL ماشي file/folder كيتبعث لindex.php.
- **frontend/public/favicon.svg**, **frontend/public/favicon.png**, **frontend/public/icons.svg**: ملفات SVG/PNG رسومية للـfavicon/icons؛ ما فيهاش business logic ديال الموقع.
- **backend/database/.gitignore** w **frontend/.gitignore** w **backend/.gitignore**: كيعلمو Git شنو يتجاهل بحال node_modules, vendor, dist, .env, logs, build outputs. هادو ما كيبدلوش behavior ديال site.
- **backend/bootstrap/cache/packages.php** w **backend/bootstrap/cache/services.php**: ملفات cache/generated من Laravel/Composer؛ ماشي source لي خاص الطالب يشرح سطر بسطر.
- **backend/database/database.sqlite**: ملف SQLite باق فالمجلد كأثر/ملف محلي؛ الاختيار الفعلي كيحددو DB_CONNECTION ف backend/.env. فهاد المشروع الإعداد المستخدم لقاعدة البيانات هو MySQL.
- **backend/.env**: إعدادات local وقد تحتوي كلمات مرور/secret keys؛ ما تشاركش محتواه. **backend/.env.example** غير قالب آمن للتعريف بالمتغيرات.
- **AHOK1.md** و **AHOK2.md**: وثائق شرح/presentation، ما كيتنفذوش فالسيرفر.

## 6. Scripts باش نشرح المسارات كاملة

### Liste chambres

« Rooms.jsx f lines 16–39 katdir GET /rooms. api.js kayزيد base URL w token ila kayn. routes/api.php line 13 kayوصل l RoomController@index. Controller kayجيب available rooms men Room model w type relation, paginate 12, w kayرجع JSON. React kayستعمل response باش يرسم RoomCard. »

### Login w dashboard

« Login.jsx kayجمع email/password; AuthProvider kayسيفط POST /login. AuthController kayvalidate ويقارن password b hash, ويرجع user/token. AuthProvider كيخزن token, App.jsx كيشوف role ويوجه client ldashboard وstaff l/admin. Laravel Gate كيعيد التحقق ف endpoints الحساسة. »

### Contact message

« Contact.jsx عندو form state وhandleSubmit. POST /contact كيوصل لContactMessageController::store، validation كتشيك name/email/message ثم ContactMessage::create كيسجل. Staff كيشوف GET /admin/contact-messages وPATCH read من ContactMessages.jsx. »

### Booking

« Booking.jsx كيجبد تفاصيل الغرفة وكيجمع التاريخ والضيوف. POST /reservations كيوصل ReservationController::store. validation كتسبق DB transaction. Controller كيتأكد من status, capacity, overlap, يحسب total ويسجل reservation وreservation_rooms. كيرجع JSON success؛ client يلقاه ف /my-bookings. »

## 7. Réponses sahlين ila تسولتي

- **علاش فصلنا frontend وbackend؟** «باش الواجهة تبقى مسؤولة على العرض والتفاعل، وLaravel مسؤول على validation والصلاحيات وMySQL.»
- **شنو هي migration؟** «وصف versionné ديال structure database: شنو table/columns لي خاصين، وdown كترد التغيير.»
- **شنو الدور ديال model؟** «كيعطيني طريقة Laravel باش نقرا ونكتب table ونشرح relationships بلا SQL مكرر فكل page.»
- **علاش Gate؟** «باش backend يفحص role قبل ما يفتح endpoints ديال dashboard؛ حماية الواجهة بوحدها ما كافياش.»
- **فين كيتخزن token؟** «AuthProvider كيحفظه فlocalStorage، وapi.js كيزيدو فAuthorization لكل request.»
- **واش كاين paiement online؟** «كاين model/table باش نخزنو payment info، ولكن payment gateway ما زال ما مدمجش.»
- **واش كاين email automatique؟** «لا، formulaire contact كيسجل message فdatabase؛ ما كاينش mail sender مهيأ فهاد workflow.»
- **شنو الفرق بين settings dyal dashboard وprofile؟** «Profile كيتسجل فbackend على user؛ toggles dyal dashboard كيتخزنو محلياً فbrowser.»


