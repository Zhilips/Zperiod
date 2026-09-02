// Localized changelog data for settings page
export const changelogLocales = {
  "zh": {
    "2.0.0": {
      "date": "2026-04-01",
      "changes": [
        "新增：所有化学工具与所有元素详情页均加入分步交互式向导",
        "新增：上线全新虚拟实验室，支持更有趣的沉浸式探索",
        "工具调整：移除一个冗余旧工具，工具区结构更清晰",
        "可靠性：按版本触发强制刷新，确保所有用户加载到最新功能与翻译",
        "新增：EIT（元素信息切换），现在可用颜色或筛选模式查看整张元素表中的数值属性",
        "重设计：化学工具主页全面重做，卡片结构更清晰，导航更顺手",
        "多语言：主页面、离子页、练习页、设置页与搜索体验全面补翻并统一",
        "数据：补充更多元素信息、历史说明与信息层细节",
        "搜索：新增独立搜索按钮，并支持更多本地化元素名称搜索",
        "修复：修复多项界面、排版、交互与翻译问题"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "新增功能：元素信息切换 (EIT) — 使用颜色或滤镜模式可视化整个元素周期表中的任何数字属性",
        "新增内容：单击元素模态中的属性值可在不同单位之间切换（例如 °C ↔ °F ↔ K）",
        "数据：全面的元素数据审核和准确性修正",
        "性能：3D 原子渲染器优化 — 核内部剔除、几何缓存、可重用向量池",
        "性能：EIT 滑块使用快速路径 DOM 更新来实现无卡顿交互",
        "UI：轨道悬停在 3D 原子视图中突出显示",
        "清理：删除了 1.16 MB 的冗余文件，简化了代码库"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "带有动画速度控制和暂停的新设置页面",
        "简化的导航栏 - 链接移至模块化设置卡",
        "带有提示筹码的意见箱，快速反馈",
        "修复面板拖动/关闭交互错误",
        "提高移动设备检测准确性",
        "移动登陆页面用户体验优化和滚动指导"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "模块化 CSS/JS 重构以提高可维护性",
        "带有功能展示的移动登陆页面",
        "准确的移动设备与桌面设备检测",
        "响应式工作表断点调整为 840px",
        "价电子字体大小自适应",
        "离子公式显示修复 (CH₃COO⁻) 和样式",
        "具有元素/离子模态的统一工具模态样式"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "正式v1.0发布——Zperiod上市",
        "118 种元素，具有完整的化学数据",
        "具有交互式电子轨道的 3D 原子模型",
        "具有 50 多种常见离子的离子发动机",
        "化学工具：方程配平器、摩尔质量、经验公式、溶解度表",
        "具有 PDF 导出功能的工作表生成器",
        "Google Analytics 和 Microsoft Clarity 集成",
        "配置的自定义域 (zperiod.app)"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "离子表快速访问和溶解度检查器",
        "全面的主要 UI 改进",
        "全面的自述文件"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "初始提交——交互式元素周期表原型",
        "跨设备渲染的 WebGL 兼容性修复",
        "滑动/拖动导航进行页面切换",
        "资产最小化和混淆管道"
      ]
    }
  },
  "fr": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "Nouveau : la vue EIT permet d'afficher les proprietes numeriques de tout le tableau en mode Couleur ou Filtre",
        "Refonte : la page principale des outils de chimie a ete entierement redesignée avec une hierarchie plus claire",
        "Multilingue : les pages principales, les ions, les fiches, les reglages et la recherche sont maintenant beaucoup plus coherents",
        "Donnees : davantage d'informations sur les elements, de contexte historique et de details ont ete ajoutes",
        "Recherche : ajout d'un bouton de recherche dedie et meilleure prise en charge des noms localises",
        "Correctifs : de nombreux problemes d'interface, de mise en page, d'interaction et de traduction ont ete corriges"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "Nouveau : Element Information Toggle (EIT) – visualisez n'importe quelle propriété numérique dans l'ensemble du tableau périodique avec le mode Couleur ou Filtre.",
        "Nouveau : cliquez sur les valeurs des propriétés dans le modal de l'élément pour basculer entre différentes unités (par exemple °C ↔ °F ↔ K)",
        "Données : audit complet des données des éléments et corrections pour en garantir l'exactitude",
        "Performance : rendu d'atomes 3D optimisé – élimination de l'intérieur du noyau, mise en cache de la géométrie, pool de vecteurs réutilisables",
        "Performances : le curseur EIT utilise des mises à jour rapides du DOM pour une interaction sans parasites",
        "Interface utilisateur : mise en surbrillance de l'orbite dans la vue atomique 3D",
        "Nettoyage : suppression de 1,16 Mo de fichiers redondants, base de code rationalisée"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "Nouvelle page Paramètres avec contrôle de la vitesse d'animation et pause",
        "Barre de navigation simplifiée : liens déplacés vers les cartes de paramètres modulaires",
        "Boîte à suggestions avec des puces rapides pour un retour rapide",
        "Correction de bugs d'interaction glisser/fermer le panneau",
        "Précision améliorée de la détection des appareils mobiles",
        "Page de destination mobile UX peaufinée et conseils de défilement"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "Refactor modulaire CSS/JS pour la maintenabilité",
        "Page de destination mobile avec vitrine de fonctionnalités",
        "Détection précise des appareils mobiles par rapport aux appareils de bureau",
        "Point d'arrêt de feuille de calcul réactif réglé sur 840 px",
        "Taille de police électronique de Valence rendue adaptative",
        "Correction de l'affichage de la formule ionique (CH₃COO⁻) et style",
        "Style modal d'outils unifiés avec modaux élément/ion"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "Sortie officielle v1.0 — Zperiod devient public",
        "118 éléments avec des données chimiques complètes",
        "Modèles d'atomes 3D avec orbites électroniques interactives",
        "Moteur ionique avec plus de 50 ions communs",
        "Outils de chimie : équilibreur d'équation, masse molaire, formule empirique, tableau de solubilité",
        "Générateur de feuilles de calcul avec exportation PDF",
        "Intégration de Google Analytics et Microsoft Clarity",
        "Domaine personnalisé (zperiod.app) configuré"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "Accès rapide à la table d'ions et vérificateur de solubilité",
        "Améliorations majeures de l’interface utilisateur à tous les niveaux",
        "Documentation README complète"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "Engagement initial – Prototype de tableau périodique interactif",
        "Correctif de compatibilité WebGL pour le rendu multi-appareils",
        "Navigation par glisser/glisser pour changer de page",
        "Pipeline de minification et d’obscurcissement des actifs"
      ]
    }
  },
  "ru": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "Новое: режим EIT теперь показывает числовые свойства всей таблицы в цветовом режиме или через фильтр",
        "Редизайн: главная страница химических инструментов полностью переработана и стала понятнее",
        "Языки: основные страницы, ионы, листы заданий, настройки и поиск теперь переведены заметно полнее",
        "Данные: добавлено больше информации об элементах, исторических заметок и деталей по слоям",
        "Поиск: добавлена отдельная кнопка поиска и улучшен поиск по локализованным названиям элементов",
        "Исправления: устранено множество проблем интерфейса, верстки, взаимодействия и перевода"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "Новое: Переключение информации об элементе (EIT) — визуализируйте любое числовое свойство во всей таблице Менделеева в режиме цвета или фильтра.",
        "Новое: щелкните значения свойств в модальном окне элемента, чтобы переключиться между различными единицами измерения (например, °C ↔ °F ↔ K).",
        "Данные: комплексный аудит данных элементов и корректировка точности.",
        "Производительность: оптимизирован рендеринг 3D-атомов — отсечение внутренней части ядра, кэширование геометрии, многоразовый пул векторов.",
        "Производительность: слайдер EIT использует быстрые обновления DOM для взаимодействия без зависаний.",
        "Пользовательский интерфейс: подсветка орбиты при наведении курсора мыши в трехмерном представлении атома.",
        "Очистка: удалено 1,16 МБ ненужных файлов, оптимизирована кодовая база."
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "Новая страница настроек с контролем скорости анимации и паузой.",
        "Упрощенная панель навигации — ссылки перенесены в модульные карточки настроек.",
        "Ящик для предложений с подсказками для быстрой обратной связи",
        "Исправлены ошибки взаимодействия с перетаскиванием/закрытием панели.",
        "Повышена точность обнаружения мобильных устройств.",
        "Руководство по доработке и прокрутке мобильной целевой страницы"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "Модульный рефакторинг CSS/JS для удобства сопровождения.",
        "Мобильная целевая страница с демонстрацией функций",
        "Точное обнаружение мобильных и настольных устройств",
        "Адаптивная точка останова на листе настроена на 840 пикселей.",
        "Размер шрифта валентных электронов стал адаптивным",
        "Исправление отображения ионной формулы (CH₃COO⁻) и стиль.",
        "Унифицированный модальный стиль инструментов с модальными окнами элементов/ионов."
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "Официальный релиз v1.0 — Z period становится достоянием общественности",
        "118 элементов с полными химическими данными",
        "3D-модели атомов с интерактивными электронными орбитами",
        "Ионный двигатель с более чем 50 общими ионами",
        "Химические инструменты: балансировщик уравнений, молярная масса, эмпирическая формула, таблица растворимости.",
        "Генератор рабочих листов с экспортом в PDF",
        "Интеграция Google Analytics и Microsoft Clarity",
        "Персональный домен (z period.app) настроен."
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "Таблица ионов, быстрый доступ и проверка растворимости",
        "Основные улучшения пользовательского интерфейса по всем направлениям",
        "Полная документация README"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "Первоначальная фиксация — прототип интерактивной таблицы Менделеева",
        "Исправление совместимости WebGL для рендеринга между устройствами.",
        "Проведите пальцем по экрану/перетащите навигацию для переключения страниц.",
        "Конвейер минимизации и обфускации активов"
      ]
    }
  },
  "fa": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "جدید: حالت EIT اکنون نمایش ویژگی های عددی کل جدول را با حالت رنگ یا فیلتر ممکن می کند",
        "بازطراحی: صفحه اصلی ابزارهای شیمی از نو ساخته شد و ساختار کارت ها روشن تر شد",
        "چندزبانه: صفحه های اصلی، یون ها، برگه تمرین، تنظیمات و جستجو کامل تر و هماهنگ تر شدند",
        "داده: اطلاعات بیشتر، توضیح های تاریخی و جزئیات دقیق تری برای عناصر اضافه شد",
        "جستجو: یک دکمه جستجوی جداگانه اضافه شد و جستجو برای نام های محلی سازی شده بهتر شد",
        "رفع اشکال: مجموعه بزرگی از مشکلات رابط، چیدمان، تعامل و ترجمه برطرف شد"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "جدید: Element Information Toggle (EIT) - هر ویژگی عددی را در کل جدول تناوبی با حالت رنگ یا فیلتر تجسم کنید",
        "جدید: برای جابجایی بین واحدهای مختلف، روی مقادیر ویژگی در عنصر modal کلیک کنید (به عنوان مثال °C ↔ °F ↔ K)",
        "داده ها: ممیزی داده های عناصر جامع و اصلاحات برای دقت",
        "عملکرد: رندر اتم سه بعدی بهینه شده - حذف داخلی هسته، ذخیره هندسی، استخر برداری قابل استفاده مجدد",
        "عملکرد: نوار لغزنده EIT از به‌روزرسانی‌های سریع DOM برای تعامل بدون جاک استفاده می‌کند.",
        "رابط کاربری: برجسته شدن ماوس در مدار در نمای اتم سه بعدی",
        "پاکسازی: حذف 1.16 مگابایت فایل اضافی، پایگاه کد ساده شده"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "صفحه تنظیمات جدید با کنترل سرعت انیمیشن و مکث",
        "نوار ناوبری ساده - پیوندها به کارت‌های تنظیمات مدولار منتقل شدند",
        "جعبه پیشنهاد با تراشه های سریع برای بازخورد سریع",
        "رفع اشکالات تعامل کشیدن/بستن پانل",
        "بهبود دقت تشخیص دستگاه تلفن همراه",
        "راهنمای صفحه فرود UX و پیمایش برای موبایل"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "Refactor مدولار CSS/JS برای قابلیت نگهداری",
        "صفحه فرود موبایل با ویترین ویژگی",
        "تشخیص دقیق دستگاه موبایل در مقابل دسکتاپ",
        "نقطه شکست کاربرگ پاسخگو با تنظیم 840 پیکسل",
        "اندازه قلم الکترون ظرفیت تطبیقی ​​ساخته شده است",
        "رفع اشکال نمایشگر فرمول یونی (CH₃COO-) و یک ظاهر طراحی شده",
        "ابزارهای یکپارچه طراحی مدال با مدال عنصر/یون"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "نسخه رسمی نسخه 1.0 - Zperiod عمومی می شود",
        "118 عنصر با داده های شیمیایی کامل",
        "مدل های اتم سه بعدی با مدارهای الکترونی تعاملی",
        "موتور یونی با بیش از 50 یون مشترک",
        "ابزارهای شیمی: متعادل کننده معادلات، جرم مولی، فرمول تجربی، جدول حلالیت",
        "مولد کاربرگ با صادرات PDF",
        "ادغام Google Analytics و Microsoft Clarity",
        "دامنه سفارشی (zperiod.app) پیکربندی شد"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "یون ها جدول دسترسی سریع و بررسی حلالیت",
        "پیشرفت های عمده UI در سراسر هیئت مدیره",
        "مستندات جامع README"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "تعهد اولیه - نمونه اولیه جدول تناوبی تعاملی",
        "رفع سازگاری WebGL برای رندر بین دستگاهی",
        "برای جابجایی صفحه، ناوبری را بکشید/ بکشید",
        "خط لوله کوچک سازی دارایی و مبهم سازی"
      ]
    }
  },
  "ur": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "نیا: EIT موڈ اب پوری جدول کی عددی خصوصیات کو رنگ یا فلٹر موڈ میں دکھاتا ہے",
        "نیا ڈیزائن: کیمسٹری ٹولز کا مرکزی صفحہ دوبارہ بنایا گیا اور کارڈز کی ساخت زیادہ واضح ہو گئی",
        "کثیر لسانی: مرکزی صفحات، آئن، ورک شیٹ، سیٹنگز اور سرچ اب کہیں زیادہ مکمل اور یکساں ہیں",
        "ڈیٹا: عناصر کے لیے مزید معلومات، تاریخی نوٹس اور معلوماتی تہوں کی تفصیل شامل کی گئی",
        "سرچ: الگ سرچ بٹن شامل کیا گیا اور مقامی زبان کے عنصر ناموں کی تلاش بہتر بنائی گئی",
        "فکس: انٹرفیس، لے آؤٹ، تعامل اور ترجمے کے بہت سے مسائل درست کیے گئے"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "نیا: عنصر کی معلومات ٹوگل (EIT) - رنگ یا فلٹر موڈ کے ساتھ پورے متواتر جدول میں کسی بھی عددی خاصیت کا تصور کریں۔",
        "نیا: مختلف اکائیوں (جیسے °C ↔ °F ↔ K) کے درمیان ٹوگل کرنے کے لیے عنصر موڈل میں پراپرٹی ویلیوز پر کلک کریں۔",
        "ڈیٹا: جامع عنصر ڈیٹا آڈٹ اور درستگی کے لیے اصلاحات",
        "کارکردگی: 3D ایٹم رینڈرر آپٹمائزڈ — نیوکلئس انٹیریئر کلنگ، جیومیٹری کیچنگ، دوبارہ قابل استعمال ویکٹر پول",
        "کارکردگی: EIT سلائیڈر جنک فری تعامل کے لیے فاسٹ پاتھ DOM اپ ڈیٹس کا استعمال کرتا ہے۔",
        "UI: 3D ایٹم ویو میں آربٹ ہوور ہائی لائٹنگ",
        "کلین اپ: 1.16 MB بے کار فائلوں کو ہٹا دیا گیا، ہموار کوڈ بیس"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "اینیمیشن سپیڈ کنٹرول اور توقف کے ساتھ سیٹنگ کا نیا صفحہ",
        "آسان نوبار — روابط ماڈیولر سیٹنگز کارڈز میں منتقل ہو گئے۔",
        "فوری تاثرات کے لیے فوری چپس کے ساتھ تجویز خانہ",
        "فکسڈ پینل ڈریگ/کلز انٹرایکشن کیڑے",
        "بہتر موبائل ڈیوائس کا پتہ لگانے کی درستگی",
        "موبائل لینڈنگ پیج UX پولش اور اسکرول گائیڈنس"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "برقرار رکھنے کے لیے ماڈیولر CSS/JS ریفیکٹر",
        "فیچر شوکیس کے ساتھ موبائل لینڈنگ پیج",
        "درست موبائل بمقابلہ ڈیسک ٹاپ ڈیوائس کا پتہ لگانا",
        "ریسپانسیو ورک شیٹ بریک پوائنٹ کو 840px پر ٹیون کیا گیا۔",
        "ویلنس الیکٹران فونٹ سائز کو موافق بنایا گیا۔",
        "آئن فارمولا ڈسپلے فکس (CH₃COO⁻) اور اسٹائلنگ",
        "عنصر/آئن موڈلز کے ساتھ متحد ٹولز موڈل اسٹائلنگ"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "سرکاری v1.0 ریلیز — Zperiod عوامی ہے۔",
        "مکمل کیمیائی ڈیٹا کے ساتھ 118 عناصر",
        "انٹرایکٹو الیکٹران مدار کے ساتھ 3D ایٹم ماڈل",
        "50+ عام آئنوں کے ساتھ آئن انجن",
        "کیمسٹری کے اوزار: مساوات کا توازن، داڑھ ماس، تجرباتی فارمولہ، حل پذیری ٹیبل",
        "پی ڈی ایف ایکسپورٹ کے ساتھ ورک شیٹ جنریٹر",
        "گوگل تجزیات اور مائیکروسافٹ کلیرٹی انضمام",
        "حسب ضرورت ڈومین (zperiod.app) کنفیگر ہو گیا۔"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "آئن ٹیبل فوری رسائی اور حل پذیری چیکر",
        "پورے بورڈ میں UI میں بڑی بہتری",
        "جامع README دستاویزات"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "ابتدائی کمٹ - انٹرایکٹو پیریڈک ٹیبل پروٹو ٹائپ",
        "کراس ڈیوائس رینڈرنگ کے لیے WebGL مطابقت کا حل",
        "صفحہ سوئچنگ کے لیے سوائپ/ڈریگ نیویگیشن",
        "اثاثوں کی تخفیف اور مبہم پائپ لائن"
      ]
    }
  },
  "tl": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "Bago: ipinapakita na ng EIT ang mga numerikal na katangian ng buong talahanayan sa kulay o filter mode",
        "Redesign: muling inayos ang pangunahing page ng chemistry tools para mas malinaw at mas madaling gamitin",
        "Multilingual: mas kumpleto na ngayon ang mga pangunahing page, ions, worksheet, settings, at search sa lahat ng suportadong wika",
        "Datos: nadagdagan ang impormasyon ng elemento, mga makasaysayang tala, at mas kumpletong detalye sa bawat layer",
        "Search: nagdagdag ng hiwalay na search button at pinahusay ang paghahanap gamit ang mga lokal na pangalan ng elemento",
        "Ayos: inayos ang maraming problema sa UI, layout, interaction, at translation"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "Bago: Element Information Toggle (EIT) — tingnan ang anumang numeric property sa buong periodic table na may Color o Filter mode",
        "Bago: I-click ang mga value ng property sa element modal para magpalipat-lipat sa iba't ibang unit (hal. °C ↔ °F ↔ K)",
        "Data: Comprehensive element data audit at pagwawasto para sa katumpakan",
        "Pagganap: 3D atom renderer optimized — nucleus interior culling, geometry caching, reusable vector pool",
        "Pagganap: Gumagamit ang EIT slider ng mabilis na landas ng mga update sa DOM para sa pakikipag-ugnayan na walang jank",
        "UI: Orbit hover highlighting sa 3D atom view",
        "Paglilinis: Inalis ang 1.16 MB ng mga redundant na file, naka-streamline na codebase"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "Bagong pahina ng Mga Setting na may kontrol sa bilis ng animation at i-pause",
        "Pinasimpleng navbar — inilipat ang mga link sa mga modular na Setting ng card",
        "Suggestion box na may prompt chips para sa mabilis na feedback",
        "Inayos ang mga bug sa pag-drag/pagsara ng panel sa pakikipag-ugnayan",
        "Pinahusay na katumpakan ng pagtuklas ng mobile device",
        "Mobile landing page UX polish at gabay sa pag-scroll"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "Modular CSS/JS refactor para sa maintainability",
        "Mobile landing page na may feature showcase",
        "Tumpak na mobile vs. desktop device detection",
        "Ang tumutugon na breakpoint ng worksheet ay nakatutok sa 840px",
        "Ginawang adaptive ang laki ng font ng Valence electron",
        "Ion formula display fix (CH₃COO⁻) at pag-istilo",
        "Pinag-isang mga tool modal styling na may elemento/ion modals"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "Opisyal na paglabas ng v1.0 — Pumupunta sa publiko ang Zperiod",
        "118 elemento na may buong data ng kemikal",
        "Mga modelong 3D atom na may mga interactive na electron orbit",
        "Ion engine na may 50+ karaniwang ion",
        "Mga Tool sa Chemistry: Equation Balancer, Molar Mass, Empirical Formula, Solubility Table",
        "Worksheet Generator na may PDF export",
        "Pagsasama ng Google Analytics at Microsoft Clarity",
        "Na-configure ang custom na domain (zperiod.app)."
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "Mabilis na access at solubility checker ng Ions Table",
        "Mga pangunahing pagpapabuti sa UI sa kabuuan",
        "Komprehensibong dokumentasyon ng README"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "Initial commit — Interactive Periodic Table prototype",
        "Pag-aayos ng compatibility ng WebGL para sa cross-device na pag-render",
        "I-swipe/i-drag ang navigation para sa paglipat ng page",
        "Pagliit ng asset at obfuscation pipeline"
      ]
    }
  },
  "zh-Hant": {
    "2.0.0": {
      "date": "2026-03-22",
      "changes": [
        "新增：EIT（元素資訊切換），現在可用顏色或篩選模式查看整張元素表中的數值屬性",
        "重設計：化學工具首頁全面重做，卡片結構更清楚，導覽更順手",
        "多語言：主頁、離子頁、練習頁、設定頁與搜尋體驗全面補翻並統一",
        "資料：補充更多元素資訊、歷史說明與資訊層細節",
        "搜尋：新增獨立搜尋按鈕，並支援更多在地化元素名稱搜尋",
        "修復：修復多項介面、排版、互動與翻譯問題"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "新增功能：元素信息切換 (EIT) — 使用顏色或濾鏡模式可視化整個元素週期表中的任何數字屬性",
        "新增內容：單擊元素模態中的屬性值可在不同單位之間切換（例如 °C ↔ °F ↔ K）",
        "數據：全面的元素數據審核和準確性修正",
        "性能：3D 原子渲染器優化 — 核內部剔除、幾何緩存、可重用向量池",
        "性能：EIT 滑塊使用快速路徑 DOM 更新來實現無卡頓交互",
        "UI：軌道懸停在 3D 原子視圖中突出顯示",
        "清理：刪除了 1.16 MB 的冗餘文件，簡化了代碼庫"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "帶有動畫速度控制和暫停的新設置頁面",
        "簡化的導航欄 - 鏈接移至模塊化設置卡",
        "帶有提示籌碼的意見箱，快速反饋",
        "修復面板拖動/關閉交互錯誤",
        "提高移動設備檢測準確性",
        "移動登陸頁面用戶體驗優化和滾動指導"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "模塊化 CSS/JS 重構以提高可維護性",
        "帶有功能展示的移動登陸頁面",
        "準確的移動設備與桌面設備檢測",
        "響應式工作表斷點調整為 840px",
        "價電子字體大小自適應",
        "離子公式顯示修復 (CH₃COO⁻) 和樣式",
        "具有元素/離子模態的統一工具模態樣式"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "正式v1.0發佈——Zperiod上市",
        "118 種元素，具有完整的化學數據",
        "具有交互式電子軌道的 3D 原子模型",
        "具有 50 多種常見離子的離子發動機",
        "化學工具：方程配平器、摩爾質量、經驗公式、溶解度表",
        "具有 PDF 導出功能的工作表生成器",
        "Google Analytics 和 Microsoft Clarity 集成",
        "配置的自定義域 (zperiod.app)"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "離子錶快速訪問和溶解度檢查器",
        "全面的主要 UI 改進",
        "全面的自述文件"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "初始提交——交互式元素週期表原型",
        "跨設備渲染的 WebGL 兼容性修復",
        "滑動/拖動導航進行頁面切換",
        "資產最小化和混淆管道"
      ]
    }
  },
  "km": {
    "2.0.0": {
      "date": "2026-04-01",
      "changes": [
        "ការណែនាំ៖ បានបន្ថែមមគ្គុទ្ទេសក៍ណែនាំជាជំហានៗសម្រាប់គ្រប់ឧបករណ៍គីមីវិទ្យា និងទំព័រព័ត៌មានលម្អិតនៃធាតុគីមីនីមួយៗ",
        "ឧបករណ៍ថ្មី៖ បានបន្ថែមបន្ទប់ពិសោធន៍និម្មិតអន្តរកម្ម (Virtual Lab) សម្រាប់ការអនុវត្ត និងការរុករកគីមីវិទ្យាផ្ទាល់",
        "ការសម្អាតឧបករណ៍៖ បានដកចេញនូវឧបករណ៍ចាស់ដែលស្ទួនគ្នា ដើម្បីសម្រួលដល់ផ្ទាំងការងារឱ្យកាន់តែសាមញ្ញ",
        "ភាពជឿជាក់៖ ការបង្ខំឱ្យផ្ទុកឡើងវិញផ្អែកលើការបញ្ចេញកំណែ (Release-based force refresh) ធានាថាអ្នកប្រើប្រាស់ទាំងអស់ទទួលបានមុខងារ និងការបកប្រែថ្មីៗបំផុត",
        "ថ្មី៖ មុខងារបិទបើកព័ត៌មានធាតុគីមី (EIT) បន្ថែមការបង្ហាញលក្ខណៈសម្បត្តិលើតារាងទាំងមូលជាមួយទម្រង់ Color និង Filter",
        "ការរចនាឡើងវិញ៖ ទំព័រដើមឧបករណ៍គីមីវិទ្យាត្រូវបានរៀបចំឡើងវិញជាមួយកាតកាន់តែមានរបៀបរៀបរយ លំដាប់ថ្នាក់កាន់តែច្បាស់លាស់ និងការរុករកកាន់តែរហ័ស",
        "ការធ្វើមូលដ្ឋានីយកម្ម៖ ការពង្រីកពហុភាសាទ្រង់ទ្រាយធំលើ UI, អ៊ីយ៉ុង, សន្លឹកកិច្ចការ, ការកំណត់ និងការស្វែងរក",
        "ទិន្នន័យ៖ បានបន្ថែមព័ត៌មានលម្អិតធាតុគីមីកាន់តែសម្បូរបែប កែលម្អកំណត់ចំណាំប្រវត្តិសាស្ត្រ និងស្រទាប់ព័ត៌មានកាន់តែពេញលេញ",
        "ការស្វែងរក៖ បានបន្ថែមប៊ូតុងស្វែងរកជាក់លាក់មួយ និងកែលម្អការស្វែងរកឈ្មោះធាតុគីមីជាភាសាមូលដ្ឋាន",
        "ការកែលម្អបន្ថែម៖ បានជួសជុលបញ្ហាប្លង់ ការបកប្រែ និងអន្តរកម្មជាច្រើននៅទូទាំងគេហទំព័រ"
      ]
    },
    "1.3.0": {
      "date": "2026-03-07",
      "changes": [
        "ថ្មី៖ មុខងារបិទបើកព័ត៌មានធាតុគីមី (EIT) — បង្ហាញលក្ខណៈសម្បត្តិជាលេខណាមួយនៅលើតារាងខួបទាំងមូលជាមួយទម្រង់ Color ឬ Filter",
        "ថ្មី៖ ចុចលើតម្លៃលក្ខណៈសម្បត្តិក្នុងផ្ទាំងបង្ហាញធាតុ (element modal) ដើម្បីប្តូររវាងខ្នាតផ្សេងៗគ្នា (ឧ. °C ↔ °F ↔ K)",
        "ទិន្នន័យ៖ ការត្រួតពិនិត្យ និងកែតម្រូវទិន្នន័យធាតុគីមីយ៉ាងទូលំទូលាយដើម្បីភាពត្រឹមត្រូវខ្ពស់",
        "ប្រសិទ្ធភាពដំណើរការ៖ បានបង្កើនប្រសិទ្ធភាពនៃការបង្ហាញរូបភាពអាតូម 3D — nucleus interior culling, geometry caching និង reusable vector pool",
        "ប្រសិទ្ធភាពដំណើរការ៖ គ្រាប់រំកិល EIT ប្រើប្រាស់ការធ្វើបច្ចុប្បន្នភាព DOM បែប fast-path សម្រាប់អន្តរកម្មរលូនគ្មានការរអាក់រអួល",
        "UI៖ ការរំលេចពណ៌លើគន្លងពេលដាក់ទស្សន៍ទ្រនិចលើ ក្នុងទិដ្ឋភាពអាតូម 3D",
        "ការសម្អាត៖ បានលុបចេញនូវឯកសារស្ទួនទំហំ 1.16 MB និងសម្រួលកូដឱ្យកាន់តែខ្លីនិងមានរបៀបរៀបរយ"
      ]
    },
    "1.2.0": {
      "date": "2026-03-01",
      "changes": [
        "ទំព័រការកំណត់ថ្មីជាមួយការគ្រប់គ្រងល្បឿនចលនា និងការផ្អាក",
        "របាររុករកកាន់តែសាមញ្ញ — តំណភ្ជាប់ត្រូវបានផ្លាស់ប្តូរទៅជាកាតការកំណត់បែបម៉ូឌុល",
        "ប្រអប់ផ្តល់យោបល់ជាមួយផ្ទាំងឃ្លាណែនាំ (prompt chips) សម្រាប់ការផ្តល់មតិយោបល់រហ័ស",
        "បានជួសជុលបញ្ហាអន្តរកម្មនៃការអូស/បិទផ្ទាំង (panel)",
        "កែលម្អភាពត្រឹមត្រូវនៃការសម្គាល់ឧបករណ៍ចល័ត",
        "ការកែលម្អ UX នៃទំព័រដើមលើឧបករណ៍ចល័ត និងការណែនាំអំពីការអូសរមូរ"
      ]
    },
    "1.1.0": {
      "date": "2026-02-26",
      "changes": [
        "ការរៀបចំកូដ CSS/JS ឡើងវិញបែបម៉ូឌុលដើម្បីងាយស្រួលថែទាំ",
        "ទំព័រដើមលើឧបករណ៍ចល័តជាមួយការបង្ហាញមុខងារពិសេសៗ",
        "ការសម្គាល់ឧបករណ៍ចល័តធៀបនឹងកុំព្យូទ័រកាន់តែត្រឹមត្រូវ",
        "ការកំណត់ទំហំសម្របខ្លួន (responsive breakpoint) នៃសន្លឹកកិច្ចការទៅជា 840px",
        "ទំហំពុម្ពអក្សរនៃអេឡិចត្រុងវ៉ាឡង់ត្រូវបានកែសម្រួលឱ្យបត់បែនតាមទំហំអេក្រង់",
        "ការជួសជុលការបង្ហាញរូបមន្តអ៊ីយ៉ុង (CH₃COO⁻) និងការរចនាម៉ូដ",
        "ការធ្វើឱ្យរចនាប័ទ្មផ្ទាំងម៉ូដាល់ឧបករណ៍មានភាពស៊ីសង្វាក់គ្នាជាមួយផ្ទាំងម៉ូដាល់ធាតុ/អ៊ីយ៉ុង"
      ]
    },
    "1.0.0": {
      "date": "2026-02-07",
      "changes": [
        "ការបញ្ចេញកំណែ v1.0 ផ្លូវការ — Zperiod បើកដំណើរការជាសាធារណៈ",
        "ធាតុគីមីទាំង ១១៨ ជាមួយទិន្នន័យគីមីពេញលេញ",
        "គំរូអាតូម 3D ជាមួយគន្លងអេឡិចត្រុងអន្តរកម្ម",
        "ប្រព័ន្ធដំណើរការអ៊ីយ៉ុងជាមួយអ៊ីយ៉ុងទូទៅជាង ៥០",
        "ឧបករណ៍គីមីវិទ្យា៖ ថ្លឹងសមីការ, ម៉ាសម៉ូល, រូបមន្តងាយ, តារាងភាពរលាយ",
        "ឧបករណ៍បង្កើតសន្លឹកកិច្ចការជាមួយការទាញយកជាឯកសារ PDF",
        "ការរួមបញ្ចូលជាមួយ Google Analytics & Microsoft Clarity",
        "បានកំណត់រចនាសម្ព័ន្ធដូមែនផ្ទាល់ខ្លួន (zperiod.app)"
      ]
    },
    "0.5.0": {
      "date": "2026-01-14",
      "changes": [
        "ការចូលប្រើតារាងអ៊ីយ៉ុងរហ័ស & ឧបករណ៍ពិនិត្យភាពរលាយ",
        "ការកែលម្អ UI ធំៗនៅគ្រប់ផ្នែកទាំងអស់",
        "ឯកសារ README យ៉ាងទូលំទូលាយនិងពេញលេញ"
      ]
    },
    "0.1.0": {
      "date": "2025-12-29",
      "changes": [
        "ការដាក់ឱ្យដំណើរការដំបូង (Initial commit) — គំរូដើមនៃតារាងខួបអន្តរកម្ម",
        "ការកែសម្រួលភាពត្រូវគ្នានៃ WebGL សម្រាប់ការបង្ហាញលើគ្រប់ឧបករណ៍",
        "ការរុករកដោយការអូស/អូសទាញសម្រាប់ផ្លាស់ប្តូរទំព័រ",
        "ដំណើរការបង្រួមទំហំ (minification) និងបិទបាំងកូដ (obfuscation) នៃឯកសារធនធាន"
      ]
    }
  }
};
