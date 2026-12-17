# AHOK1 — Guide de présentation du projet STAYFLOW

Pour l’explication détaillée des fichiers avec les numéros de lignes et la syntaxe, consulte aussi [AHOK2.md](AHOK2.md).

Had lfiche kats3awni nشرح lprojet l’ostad b tariqa basita. Katgol chno kaydir kol fichier, chno kayn f structure dyalo, w kifach wa7d l’action katدوز men page 7tta l’API w database.

> Mola7ada: ma khassekch t7fed kol ligne. F présentation, fhem lhadaf dyal fichier, l’étapes lmohemmin, w kifach kaytwasel m3a fichiers khorin. L’code li kanشرح hna howa l’application l’asasiya f dossiers frontend/ w backend/.

## 1. Lfikra dyal STAYFLOW

STAYFLOW howa site dyal réservation d’hôtel. L’utilisateur kaychof les chambres, kaydir compte, kayطلب réservation w kayبعث message. L’équipe (administrator/receptionist/manager) 3andha espace bach tchof les chambres, réservations, messages w statistiques.

Lprojet m9soum l jouj:

- **frontend/**: lواجهة li kaychofha l’utilisateur. Mktouba b React, JavaScript w CSS.
- **backend/**: serveur Laravel/PHP. Kayستقبل requêtes dyal frontend, kayدير validation, kayتاصل b MySQL w kayرجع data JSON.

Lfrontend ma kayدخلch مباشرة l MySQL. Kayطلب men API, w Laravel howa li kayتاصل b database.

## 2. Chno n9ol f lbidaya dyal présentation

« Salam. Projet dyali smito STAYFLOW, site de réservation d’hôtel. L’interface mabniya b React, w backend/API mabni b Laravel. L’utilisateur y9der ychof chambres, ydir compte, yطلب réservation w yرسل message. Kaynin rôles: client, receptionist, administrator. Client kaychof dashboard dyalo w réservations dyalo; staff kayدخل l’espace de gestion. Les données katsajjel f MySQL. »
Ila tswelti 3la chno ba9i: « Structure dyal paiement kayna f database, walakin paiement en ligne mazal ma mربوطch b service bancaire. L’envoi automatique des emails 7tta howa ma mkملch. »

## 3. Kalimat khasni nfhem

- **Page / Component**: morceau men linterface React.
- **Route**: chemin/URL li kayوصل l page ola endpoint. Exemple: /rooms ola /api/rooms.
- **API**: tariqa li kaytواصل biha frontend m3a backend.
- **Controller**: PHP class li katستقبل request, katفحص data, katطلب men models, w katرجع response.
- **Model**: class Laravel katمثل table w relations dyalha f database.
- **Migration**: fichier kayوصف table/columns li khas database يكونو fihom.
- **Seeder**: code kayزيد données d’exemple f database.
- **State**: data مؤقتة f React katبدل chno kayبان f page.
- **useEffect**: React kayستعملو bach yطلب data ملي page كتفتح ola chi valeur كتبدل.
- **Token**: code d’authentification kayبيّن lbackend belli user dakhel.
- **CRUD**: Create, Read, Update, Delete: créer, afficher, modifier, supprimer.
- **Validation**: vérification belli data s7i7a qbel ma تتسجل.

## 4. Kifach nشرح request wa7da

Exemple dyal liste des chambres:

1. User kayحل page **frontend/src/pages/Rooms.jsx**.
2. Page kat3ayet l **frontend/src/api.js** bach tsift GET /rooms.
3. **backend/routes/api.php** kayربط /rooms b RoomController.
4. **RoomController** kayجيب chambres men models w kayطبق pagination.
5. Laravel kayرجع JSON; React kayحولو l cards visibles.

Nfs lfikra f réservation: formulaire Booking.jsx → API POST /reservations → route Laravel → ReservationController kayفحص dates/capacité/disponibilité → models kayسجلو réservation f MySQL → frontend kayعرض confirmation ola erreur.

## 5. Frontend — fichiers li kayبان bihom site

### Fichiers d’entrée w routes

- **frontend/src/main.jsx**: point de départ React. Kayوجد root dyal page, kayربط BrowserRouter, kayimporti CSS, w kayعرض App.
- **frontend/src/App.jsx**: routes dyal pages, navbar/footer, w protection dyal pages li khas-ha login. ProtectedRoute kayمنع user bla compte men pages protégées w kayقارن role. Client kaymchi l /dashboard; staff kayتوجّه l /admin.
- **frontend/src/api.js**: kayوجد Axios bach yعيط lbackend. Kayستعمل API base URL, w ila user connecté kayزيد token f Authorization header.
- **frontend/src/styles.css**: styles l’ensemble dyal site: fonts, colors, layouts, forms, dashboard, responsive design. Responsive ya3ni lواجهة كتتبدل bach تناسب écran sghir.

### Components li kayعاودو يتستعملو

- **frontend/src/components/Navbar.jsx**: navigation principale; katبين liens dyal site w dashboard/login/logout 7سب حالة user.
- **frontend/src/components/RoomCard.jsx**: carte wa7da dyal chambre; katعرض numéro/type, prix, capacité w lien dyal réservation.
- **frontend/src/components/SiteFooter.jsx**: footer commun fih معلومات بسيطة dyal site w l’année actuelle.

### Authentification partagée

- **frontend/src/context/AuthContext.js**: kayعرف context dyal authentication, ya3ni fin components y9dro يوصلو l user w functions dyal login/logout.
- **frontend/src/context/AuthProvider.jsx**: kayحافظ 3la user connecté. Kayفحص token mlli l’app katحل, kayدير login/register, update profile, w logout.
- **frontend/src/context/useAuth.js**: hook sghir kayخلي component يطلب auth context بسهولة بلا تكرار.

### Pages publiques w client

- **frontend/src/pages/Home.jsx**: page d’accueil; katجيب chambres men API, katعرض مقدمة w حتى 3 types باش تبقى الصفحة مختصرة.
- **frontend/src/pages/Rooms.jsx**: liste complète des chambres. Katجيب les pages b pagination (12 chambre f page) w katعرض navigation bin pages.
- **frontend/src/pages/Booking.jsx**: formulaire dyal réservation. Kayجيب chambre, kayجمع check-in/check-out, nombre de personnes w demandes, w kayسيفط POST /reservations.
- **frontend/src/pages/Contact.jsx**: formulaire contact بسيط; kayسيفط الاسم, email w message l API w kayعرض succès/erreur.
- **frontend/src/pages/Login.jsx**: formulaire login; kayسيفط email/password. Ila rôle client kayمشي l dashboard dyalo; staff kayمشي l admin.
- **frontend/src/pages/Register.jsx**: création compte. Lrole client kayحددو backend; formulaire ma kayخليش user يختار administration.
- **frontend/src/pages/ClientDashboard.jsx**: dashboard personnel dyal client; kayجيب résumé w dernières réservations, m3a sidebar dyal navigation.
- **frontend/src/pages/MyBookings.jsx**: kayعرض réservations dyal client connecté فقط.
- **frontend/src/pages/ProfileSettings.jsx**: paramètres dyal profil; kayخلي user yبدل الاسم/email/téléphone b PATCH /me.

### Espace dyal staff

- **frontend/src/pages/Admin.jsx**: cadre général dyal espace staff: sidebar, liens, w sous-pages. Administrator w receptionist kayستعملو had espace.
- **frontend/src/pages/admin/AdminHeading.jsx**: titre/heading kayتعاود تستعملو f pages dyal dashboard.
- **frontend/src/pages/admin/Overview.jsx**: page statistiques; katطلب /admin/dashboard w katعرض chiffres w dernières réservations.
- **frontend/src/pages/admin/Rooms.jsx**: واجهة CRUD chambres: lister, ajouter, modifier, supprimer. Laravel howa li kayتحقق w kayحفظ.
- **frontend/src/pages/admin/Reservations.jsx**: katعرض réservations w katسمح staff يبدل status dyal réservation.
- **frontend/src/pages/admin/ContactMessages.jsx**: katعرض messages li صيفطهم الزوار w katسجل message comme lu.
- **frontend/src/pages/admin/Settings.jsx**: options dyal affichage f navigateur, w lien l paramètres dyal profil; options locales kayتحفظو f localStorage.

### Helpers w ressources

- **frontend/src/utils/dashboardSettings.js**: kayقرا w kayحفظ options dyal dashboard f localStorage; hadchi local f navigateur, machi table MySQL.
- **frontend/src/utils/getApiErrorMessage.js**: kayستخرج message مفهومة men réponse d’erreur dyal API, خاصة validation.
- **frontend/index.html**: HTML principal li Vite kayحط fih application React.
- **frontend/public/favicon.svg**, **frontend/public/favicon.png**, **frontend/public/icons.svg**: icône/ressources visuelles li kayستعملهم navigateur.
- **frontend/.env.example**: exemple dyal variables li khas frontend; ma fihch secrets réels.
- **frontend/package.json**: scripts w dépendances JavaScript (React, Vite, Axios, router, etc.).
- **frontend/package-lock.json**: kayثبت versions exactes dyal dépendances bach installation تبقى متقاربة.
- **frontend/vite.config.js**: configuration dyal Vite, serveur de développement w build frontend.
- **frontend/.gitignore**: fichiers generated/secrets li Git khaso ma يسجلهمش.
- **frontend/.oxlintrc.json**: règles dyal vérification du code JavaScript.
- **frontend/README.md**: instructions d’utilisation dyal frontend.

## 6. Backend — Laravel w API

### Routes

- **backend/routes/api.php**: endpoints dyal API. Routes publiques: register, login, contact, liste/détail chambres. Routes auth kayحتاجو token. Groupe admin kayحتاج role مسموح b Gate. Hna nقدر نشوف شكون kayنادي kol controller.
- **backend/routes/web.php**: routes web Laravel classiques; f had projet lواجهة الرئيسية React منفصلة, donc API routes homa l’asas.
- **backend/routes/console.php**: blassa bach يتزاد command CLI خاص بالمشروع; ma fihach logique dyal pages.

### Controllers — logique dyal requests

- **backend/app/Http/Controllers/Controller.php**: base controller li kayورثو menno controllers dyal l’app.
- **backend/app/Http/Controllers/Api/AuthController.php**: register, login, afficher user courant, update profil w logout. Kayدير validation, hash/password check, w token Sanctum. Password ma kayرجعch f réponse.
- **backend/app/Http/Controllers/Api/RoomController.php**: afficher chambres b pages, afficher détail, w CRUD dyal staff. Kayمنع حذف chambre ila مربوطة b historique de réservation.
- **backend/app/Http/Controllers/Api/ReservationController.php**: créer réservation, afficher réservations dyal client, dashboard client, liste dyal staff w update status. Kayتحقق men dates, capacité w conflit dyal réservation; création katستعمل transaction باش data ماتتبقاش ناقصة ila وقع خطأ.
- **backend/app/Http/Controllers/Api/ContactMessageController.php**: validation/sauvegarde formulaire contact; staff yقدر يجيب messages w يعلم message بلي تقرات.
- **backend/app/Http/Controllers/Api/AdminController.php**: kayجمع statistiques dyal dashboard (rooms, réservations, clients/revenue) w dernières réservations.

### Models — التعامل مع data

- **backend/app/Models/User.php**: user dyal système; password kayتخزن hash, w kayعرف relation m3a réservations.
- **backend/app/Models/RoomType.php**: catégorie/type dyal chambre; عندها عدة chambres. Amenities katتخزن كـ JSON array.
- **backend/app/Models/Room.php**: chambre physique; مرتبطة b type, عندها status/numéro/prix. Kayحسب prix النهائي men price override ola base price dyal type.
- **backend/app/Models/Reservation.php**: réservation dyal user; كتجمع dates, status, total, chambres w paiements.
- **backend/app/Models/ReservationRoom.php**: ligne katsبط réservation b chambre w katحفظ prix f wa9t réservation, nombre de nuits w subtotal.
- **backend/app/Models/Payment.php**: structure d’enregistrement dyal paiement (montant, méthode, état, référence); présence dyal model/table ma كتعنيش belli paiement en ligne مدمج.
- **backend/app/Models/ContactMessage.php**: message contact, email, texte w date li تقرا فيها.

### Accès par rôle

- **backend/app/Providers/AppServiceProvider.php**: kayعرف Gates dyal application. manage-hotel kayسمح lroles dyal gestion (administrator, manager, receptionist); view-client-dashboard مخصص للـclient. Routes backend كتستعمل هاد القواعد، donc protection machi ghir frontend.

## 7. Database: migrations, seeder w factory

Migrations kayوجدّو tables. Fonction up katزيد structure; down katحيدha ila migration rollback.

- **backend/database/migrations/0001_01_01_000000_create_users_table.php**: kayوجد users, password_reset_tokens w sessions: comptes, récupération mot de passe w sessions.
- **backend/database/migrations/0001_01_01_000001_create_cache_table.php**: tables cache w cache_locks dyal Laravel.
- **backend/database/migrations/0001_01_01_000002_create_jobs_table.php**: tables jobs, job_batches w failed_jobs li kayحتاجهم Laravel ila استعمل jobs f الخلفية.
- **backend/database/migrations/2026_01_01_000001_add_role_phone_to_users_table.php**: kayزيد role w phone l users.
- **backend/database/migrations/2026_01_01_000002_create_room_types_table.php**: types, وصف, capacité, prix de base, image w amenities.
- **backend/database/migrations/2026_01_01_000003_create_rooms_table.php**: chambres physiques, numéro, étage, état, prix خاص اختياري w room_type_id.
- **backend/database/migrations/2026_01_01_000004_create_reservations_table.php**: user, référence, dates, nombre de personnes, état w prix total.
- **backend/database/migrations/2026_01_01_000005_create_reservation_rooms_table.php**: liaison réservation/chambre, prix اللي تسجل وقت الحجز, nuits w subtotal.
- **backend/database/migrations/2026_01_01_000006_create_payments_table.php**: données de paiement manuelles (method, amount, status); ما كاينش ici branchement automatique b carte bancaire.
- **backend/database/migrations/2026_11_26_003933_create_personal_access_tokens_table.php**: stockage tokens dyal Laravel Sanctum.
- **backend/database/migrations/2026_11_30_130000_create_contact_messages_table.php**: nom, email, message w read_at.
- **backend/database/seeders/DatabaseSeeder.php**: données d’exemple: comptes staff dyal seed w 5 room types, kol type فيه 4 chambres (20 chambre).
- **backend/database/factories/UserFactory.php**: kayصاوب users fake/test b data générée; kayفيد factories/test data.
- **backend/database/.gitignore**: kayمنع fichiers database locally generated men Git.
- **backend/database/database.sqlite**: fichier SQLite موجود f dossier, walakin config projet موجهة ل MySQL ila DB_CONNECTION=mysql f backend/.env. Ma tخلطch وجود fichier sqlite مع moteur li kayستعمل Laravel.

L’information d’accès/données privées katsكن f **backend/.env**. Hada fichier local/sensible; ma nوريهش f présentation w ma نحطوش f documentation. **backend/.env.example** غير مثال باش يبين أسماء variables.

## 8. Bootstrap, config w fichiers support

- **backend/artisan**: commande CLI dyal Laravel, بحال تشغيل السيرفر w migrations.
- **backend/bootstrap/app.php**: kayبني Laravel application w kayربط routes/middleware/configuration.
- **backend/bootstrap/providers.php**: liste dyal service providers li Laravel kayحمل.
- **backend/config/app.php**: إعدادات عامة بحال اسم التطبيق, timezone, locale.
- **backend/config/auth.php**: طريقة تعريف authentication guards/providers.
- **backend/config/database.php**: إعدادات connections; lvaleurs locales بحال host/user/password كتجي men .env.
- **backend/config/sanctum.php**: إعدادات token authentication.
- **backend/config/cache.php**: نوع التخزين المؤقت.
- **backend/config/session.php**: إعدادات session utilisateur.
- **backend/config/queue.php**: إعدادات jobs f الخلفية.
- **backend/config/mail.php**: إعدادات البريد; config ما كتعنيش بوحدها belli email service مربوطة.
- **backend/config/filesystems.php**: stockage dyal fichiers.
- **backend/config/logging.php**: فين وكيفاش Laravel kayكتب logs.
- **backend/config/services.php**: إعدادات خدمات خارجية ila تستعملات.
- **backend/resources/views/welcome.blade.php**: page Blade افتراضية dyal Laravel; lواجهة STAYFLOW الرئيسية هي React.
- **backend/resources/js/app.js** w **backend/resources/css/app.css**: ملفات Vite/واجهة الافتراضية ديال Laravel. Frontend الحالي كيتبنى من frontend/ بوحدو.
- **backend/public/index.php**: point d’entrée HTTP dyal Laravel: request katدخل menno lframework.
- **backend/public/robots.txt**: تعليمات بسيطة لrobots dyal moteurs de recherche.
- **backend/package.json** w **backend/vite.config.js**: إعدادات outils frontend li Laravel يقدر يستعملهم; ماشي نفس package.json dyal frontend React.
- **backend/composer.json**: dépendances PHP w scripts Composer.
- **backend/composer.lock**: versions fixées dyal packages PHP.
- **backend/phpunit.xml**: إعدادات PHPUnit.
- **backend/tests/TestCase.php**: base class dyal tests Laravel.
- **backend/tests/Feature/ExampleTest.php**, **backend/tests/Unit/ExampleTest.php**: tests d’exemple dyal Laravel; ماشي tests métier تفصيلية لكل scénario STAYFLOW.
- **backend/README.md**: guide d’installation dyal backend.
- **backend/.gitignore**, **backend/.editorconfig**, **backend/.gitattributes**, **backend/.npmrc**: تنظيم Git, éditeur w outils; ma fihomch logique dyal réservation.
- **backend/boost.json** w **backend/.mcp.json**: إعدادات أدوات développement; ما كيعرضوش fonctionnalités site للزوار.
- **backend/CLAUDE.md** w **backend/AGENTS.md**: تعليمات للمطورين/الأدوات على conventions dyal backend.

## 9. Documentation w configuration f racine

- **README.md**: التعريف العام وكيفاش project متقسم.
- **docs/DATABASE.md**: جداول MySQL والعلاقات بيناتهم وفكرة vérification dyal تداخل الحجوزات.
- **docs/TESTING.md**: معلومات على طريقة الاختبار المتاحة.
- **AHOK.md**: fiche/وثيقة موجودة من قبل فالمشروع.
- **planexv2/**: تطبيق آخر/نسخة قديمة خاصة بالمواعيد. ماشي هو backend الحالي ديال STAYFLOW.
- **planexv2-view-deliverable/** و **STAYFLOWZIP/**: نسخ/ملفات إضافية موجودة فworkspace. الصفحة الحالية كتخدم من frontend/ و backend/؛ ما نخلطوش هاد النسخ مع source الحالي.
- **STAYFLOWZIP.rar**, **planexv2-view-deliverable.zip**, **Untitled.pdf**: archives/documents, ماشي ملفات كتتشغل مع React/Laravel مباشرة.

## 10. Chno nقدر نشرح f demo

### A. Dashboard 7سب rôle

« Mlli user kayدير login, backend kayرجع user w token. AuthProvider kayخلي l’état disponible f React. App.jsx kayشوف role. Client kayبان ليه dashboard dyalo; administrator/receptionist kayمشي l’espace de gestion. Backend كيعيد يفحص الصلاحيات قبل endpoints dyal staff. »

### B. Afficher les chambres

« Rooms.jsx kayطلب l’API. Route /rooms مربوطة b RoomController. Controller kayجيب rows men MySQL عبر Room model وكيقسم النتائج l pages. React كيعرض النتيجة باستخدام RoomCard. »

### C. Contact

« Contact.jsx kayجمع الاسم والإيميل والرسالة. ContactMessageController kayتحقق من الحقول ويسجلها. Staff كيشوف الرسائل ف ContactMessages.jsx ويقدر يعلمها مقروءة. »

### D. Réservation

« Client كيختار غرفة ويدخل التواريخ والعدد. ReservationController كيتحقق واش التواريخ منطقية والغرفة مناسبة وما كاينش تداخل. إلا كلشي صحيح كيسجل réservation وroom line داخل transaction وكيعطي confirmation. »

### E. Room CRUD

« Staff كيدخل لصفحة Rooms. الواجهة كتسيفط create/read/update/delete requests. Laravel كيطبق الصلاحية، validation، ومن بعد Room model كيتعامل مع table rooms. »

## 11. Ila l’ostad gal: “chr7 had fichier”

Jawb b had l’ordre:

1. **Lhadaf**: علاش الملف كاين؟
2. **Input**: شنو كيستقبل؟ URL, formulaire, data men component…
3. **Traitement**: شنو أهم خطوات الكود؟ validation, state, query, role…
4. **Output**: شنو كيرجع؟ صفحة, JSON, رسالة نجاح/خطأ…
5. **Lien**: معامن كيتواصل؟ route, controller, model, component…

Exemple: « RoomController kayتعامل m3a endpoint chambres. Kayستقبل filters/pagination, kayجيب rooms men database, kayرجع JSON. Rooms.jsx f React kayستهلك had JSON bach yعرض cards. »

Ma تقولش belli feature خدامة ila غير الواجهة كتبيّنها. فهاد النسخة, payments موجودين ك structure f database/model, mais paiement bancaire automatique mazal ma مركبش. Emails automatiques 7tta homa ma mدمجينش.
