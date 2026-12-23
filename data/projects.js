window.BIO_DATA = {
  profile: {
    handle: "patsanmck",
    displayName: "PatsanMCK",
    scoresaberId: "76561199105171243",
    snapshotDate: {
      ru: "снимок от 22.12.2026",
      en: "snapshot from Dec 22, 2026"
    },
    links: {
      github: "https://github.com/PatsanMCK",
      scoresaber: "https://scoresaber.com/u/76561199105171243",
      telegram: "https://t.me/PatsanMCK",
      x: "https://x.com/PatsanMCK",
      youtube: "https://youtube.com/@PatsanMCK"
    }
  },

  i18n: {
    ru: {
      pageTitle: "patsanmck: проекты и Beat Saber",
      skipLink: "Перейти к содержимому",
      nav: {
        flagships: "Главное",
        lumina: "Lumina",
        archive: "Проекты",
        beatsaber: "Beat Saber",
        stack: "Стек",
        contacts: "Ссылки"
      },
      controls: {
        menuOpen: "Меню",
        menuClose: "Закрыть",
        themeToLight: "Светлая тема",
        themeToDark: "Тёмная тема",
        langSwitchLabel: "Переключить язык на английский",
        cmdOpen: "Команды",
        cmdOpenAria: "Открыть командную палитру (Ctrl+K)"
      },
      hero: {
        lead: "Играю в Beat Saber, делаю оверлеи и моды для турниров, в свободное время ковыряю небольшие проекты на Python, C++, TypeScript и C#. I use Arch btw.",
        ctaProjects: "Смотреть проекты",
        ctaGithub: "Открыть GitHub",
        avatarAlt: "Аватар patsanmck",
        rankGlobalLabel: "Мировой ранг",
        rankCountryLabel: "Ранг в России (RU)",
        ppLabel: "Очки PP",
        openProfile: "Профиль ScoreSaber"
      },
      flagships: {
        heading: "Главные проекты",
        intro: "Две вещи, на которые ушло больше всего времени: школьный проект с нейросетью по реплеям Beat Saber и оверлей для турнира Beat Saber Saba Cup.",
        swing: {
          tag: "Школьный проект / PyTorch",
          title: "SwingID",
          subtitle: "Определение игрока Beat Saber по движениям рук и шлема в .tarf реплеях",
          body: "Простая 1D ResNet (60 кинематических каналов, 869 777 параметров) пытается отличить реплеи целевого игрока от чужих только по 6DoF-траекториям. Никнеймы, очки, модификаторы, время, fps и сами карты в модель не попадают.",
          caption: "Проверка на 2 500 новых реплеях (125 игр целевого игрока на 111 новых картах и 2 375 чужих игр).",
          colModel: "Модель",
          colFound: "Найдено (из 125)",
          colFpr: "Ложные тревоги",
          colPrAuc: "PR-AUC",
          colEer: "EER",
          openSpecs: "Подробнее о SwingID"
        },
        bssc: {
          tag: "Beat Saber Saba Cup",
          title: "BSSC Overlay и графика",
          subtitle: "Оверлей 1920x1080, пульт для эфира, анимированный фон и бейджи",
          body: "Основной оверлей на SvelteKit 5 + TypeScript с синхронизацией по WebSocket (126 коммитов), плюс отдельный зацикленный фон с экспортом через FFmpeg и набор турнирных бейджей. Ниже можно пощёлкать сцены и посмотреть, как работает переключение.",
          stageLabel: "Предпросмотр сцены (16:9)",
          transitionLabel: "Переход:",
          scenes: [
            {
              key: "waiting",
              label: "Ожидание",
              note: "Статистика игроков, таймер до матча и лента карт",
              previewBadge: "WAITING / BO5",
              previewTitle: "PatsanMCK vs Frepol",
              previewMeta: "ScoreSaber / BeatLeader синхронизация, таймер 04:30",
              previewItems: ["PatsanMCK  #456 / RU #11", "Frepol  ScoreSaber + BeatLeader", "Mappool: BSSC_QUALIFIERS.bplist"]
            },
            {
              key: "picksbans",
              label: "Пики и баны",
              note: "Bo3/Bo5/Bo7 флоу, .bplist и метаданные из BeatSaver",
              previewBadge: "PICKS & BANS / 7 MAPS",
              previewTitle: "P1 Protect -> P2 Protect -> Ban -> Pick -> TB",
              previewMeta: "Автоподгрузка !bsr, BPM, NJS, NPS и обложек",
              previewItems: ["P1 PROTECT: Map 02 (11.4*)", "P2 BAN: Map 05 (Tech)", "NEXT STEP: P1 Pick"]
            },
            {
              key: "preview",
              label: "Превью карты",
              note: "Локальный .mp4 по ключу карты + GPU backdrop-filter",
              previewBadge: "MAP PREVIEW / 54a62",
              previewTitle: "The Fool (54a62.mp4)",
              previewMeta: "Через 20 сек видео размывается через GPU backdrop-filter",
              previewItems: ["Слева: карточка карты и параметры", "Справа: P1 vs P2", "Если .mp4 нет: чистый #000000"]
            },
            {
              key: "gameplay",
              label: "Геймплей",
              note: "Два 16:9 POV-окна, шапка матча и полоса карты",
              previewBadge: "GAMEPLAY / DUAL POV",
              previewTitle: "Live 1v1 Frame (1920x1080)",
              previewMeta: "Верхняя шапка счёта серии + нижняя полоса активной карты",
              previewItems: ["POV 1 (16:9): PatsanMCK", "POV 2 (16:9): Opponent", "Синхронизация состояния через /control"]
            },
            {
              key: "mapend",
              label: "Итог карты",
              note: "Разница по точности, очки, FC и лог серии",
              previewBadge: "MAP END / RESULT",
              previewTitle: "Map Winner + Accuracy Margin",
              previewMeta: "Подсчёт отрыва по точности и обновление точек серии",
              previewItems: ["P1: 94.82% (0 miss, FC)", "P2: 93.41% (2 miss)", "Series Log: 2 - 1"]
            },
            {
              key: "matchend",
              label: "Итог матча",
              note: "Таблица по всем сыгранным картам и сводка серии",
              previewBadge: "MATCH END / SUMMARY",
              previewTitle: "Итоговая таблица серии",
              previewMeta: "Средняя точность, суммарные миссы и количество FC",
              previewItems: ["Map 1: P1 WIN (95.1%)", "Map 2: P2 WIN (94.4%)", "Map 3-4: P1 WIN (Финал 3 - 1)"]
            }
          ],
          repoCta: "Репозиторий bssc-overlay",
          openSpecs: "Подробнее о BSSC"
        }
      },
      lumina: {
        heading: "Lumina в браузере",
        intro: "Порт моего терминального C++17 SDF-реймарчера на WebGL2. В терминале он рисует 24-bit полублоками, а здесь крутится прямо в канвасе: можно покрутить камеру мышью или переключить сцену.",
        sceneOrbit: "Chrome Orbit",
        sceneBulb: "Mandelbulb 8",
        play: "Запустить",
        pause: "Пауза",
        resetCam: "Сбросить камеру",
        openSpecs: "Подробнее о Lumina",
        dragHint: "Потяни по канвасу мышью или пальцем, чтобы повернуть камеру.",
        statusRunning: "Рендер активен",
        statusPaused: "На паузе",
        statusUnsupported: "WebGL2 недоступен в этом браузере. Исходник работает в терминале на C++17 (~/Projects/lumina)."
      },
      archive: {
        heading: "Все проекты",
        intro: "Список проектов и вкладов: можно отфильтровать по теме или найти по языку.",
        searchLabel: "Поиск по проектам и языкам",
        searchPlaceholder: "Например: C++17, Python, Beat Saber...",
        categories: {
          all: "Все",
          beatsaber: "Beat Saber",
          systems: "C++ и графика"
        },
        countTemplate: "Показано: {shown} из {total}",
        openSpecs: "Подробнее",
        openRepo: "GitHub",
        emptyTitle: "Ничего не нашлось",
        emptyBody: "Попробуй сократить запрос или выбрать категорию «Все».",
        resetFilters: "Сбросить фильтры"
      },
      beatsaber: {
        heading: "Beat Saber и ScoreSaber",
        intro: "Данные из локальных файлов scoresaber.json и scoresaber-top.json (автоматически обновляются через GitHub Actions при деплое на GitHub Pages).",
        refreshBtn: "Обновить данные",
        refreshing: "Читаю scoresaber.json и топ-5...",
        statusBaked: "Показан сохранённый снимок",
        statusSynced: "Синхронизировано с локальными JSON",
        statusError: "Не удалось прочитать JSON по сети (страница открыта через file:// или файл недоступен). Показан встроенный снимок.",
        retryBtn: "Повторить",
        topHeading: "Топ-5 скоров на ScoreSaber",
        topMissSingular: "мисс",
        topMissPlural: "миссов",
        topBadCuts: "бэдкатов",
        topFc: "FC",
        topOpenLeaderboard: "Открыть таблицу",
        metrics: {
          global: "Мировой ранг",
          country: "Россия (RU)",
          pp: "PP",
          acc: "Средняя точность",
          plays: "Рейтинговые / всего",
          since: "На ScoreSaber с"
        }
      },
      stack: {
        heading: "Чем пользуюсь",
        intro: "Языки, библиотеки и окружение из проектов выше.",
        groups: [
          {
            title: "Языки",
            items: ["Python 3", "C++17 / C", "TypeScript / JS", "C# (.NET)"]
          },
          {
            title: "Инструменты в проектах",
            items: ["SvelteKit 5 и WebSockets", "PyTorch", "OpenXR / OpenGL 3.3", "BSIPA / SiraUtil"]
          },
          {
            title: "Окружение",
            items: ["Arch Linux и KDE Plasma", "Alacritty (тема #320245)", "Wayland / X11", "OBS и FFmpeg"]
          },
          {
            title: "Что интересно ковырять",
            items: ["Моды и оверлеи Beat Saber", "ML по VR-реплеям", "Шейдеры и графика", "Linux и VR"]
          }
        ]
      },
      thanks: {
        label: "Отдельное спасибо",
        note: "Друг, который помог поддержать мою работу и проекты. Спасибо.",
        shyyluna: "И нет, я про тебя не забыл, ShyyLuna. Тебе тоже спасибо.",
        avatarAlt: "Аватар wasas387"
      },
      footer: {
        heading: "Ссылки",
        note: "Личная страница patsanmck. Закрытые и служебные репозитории сюда не добавлял."
      },
      dialog: {
        close: "Закрыть",
        stackLabel: "Стек",
        highlightsLabel: "Что сделано",
        sourceLabel: "Папка",
        repoLink: "Открыть на GitHub"
      },
      cmd: {
        title: "Командная палитра",
        label: "Введите команду или название проекта",
        placeholder: "Поиск: lumina, bssc, python, тема, язык...",
        empty: "Нет подходящих команд. Попробуйте: lumina, bssc, scoresaber, тема или язык.",
        hint: "Стрелки Вверх/Вниз для выбора, Enter для запуска, Esc чтобы закрыть.",
        groupActions: "Быстрые действия",
        groupNav: "Разделы",
        groupProjects: "Проекты",
        actTheme: "Переключить тему (Тёмная / Светлая)",
        actLang: "Переключить язык (RU / EN)",
        actLuminaBulb: "Lumina: запустить сцену Mandelbulb 8",
        actBsscStinger: "BSSC: показать переход Saba Stinger",
        actScoreRefresh: "ScoreSaber: обновить ранг и топ-5"
      }
    },

    en: {
      pageTitle: "patsanmck: projects and Beat Saber",
      skipLink: "Skip to main content",
      nav: {
        flagships: "Main",
        lumina: "Lumina",
        archive: "Projects",
        beatsaber: "Beat Saber",
        stack: "Stack",
        contacts: "Links"
      },
      controls: {
        menuOpen: "Menu",
        menuClose: "Close",
        themeToLight: "Light theme",
        themeToDark: "Dark theme",
        langSwitchLabel: "Switch language to Russian",
        cmdOpen: "Commands",
        cmdOpenAria: "Open command palette (Ctrl+K)"
      },
      hero: {
        lead: "I play Beat Saber, build tournament overlays and mods, and tinker with small projects in Python, C++, TypeScript, and C#. I use Arch btw.",
        ctaProjects: "View projects",
        ctaGithub: "Open GitHub",
        avatarAlt: "patsanmck avatar",
        rankGlobalLabel: "Global Rank",
        rankCountryLabel: "Russia Rank (RU)",
        ppLabel: "PP",
        openProfile: "ScoreSaber profile"
      },
      flagships: {
        heading: "Main projects",
        intro: "Two things I spent the most time on: a school project classifying Beat Saber replays with a neural net, and the broadcast overlay for Beat Saber Saba Cup.",
        swing: {
          tag: "School project / PyTorch",
          title: "SwingID",
          subtitle: "Identifying a Beat Saber player from headset and hand motion in .tarf replays",
          body: "A compact 1D ResNet (60 kinematic channels, 869,777 parameters) separates a target player's replays from other players using only 6DoF motion trajectories. Nicknames, scores, modifiers, timestamps, fps, and beatmap files are left out.",
          caption: "Holdout test on 2,500 unseen replays (125 plays from the target player on 111 new maps, plus 2,375 plays from other users).",
          colModel: "Model",
          colFound: "Found (of 125)",
          colFpr: "False alarms",
          colPrAuc: "PR-AUC",
          colEer: "EER",
          openSpecs: "More about SwingID"
        },
        bssc: {
          tag: "Beat Saber Saba Cup",
          title: "BSSC Overlay & Graphics",
          subtitle: "1920x1080 stream overlay, operator desk, looping background, and badges",
          body: "Main overlay built with SvelteKit 5 + TypeScript over WebSockets (126 commits), plus a standalone looping background with FFmpeg export and animated tournament badges. Click the scenes below to preview how transitions behave.",
          stageLabel: "Scene preview (16:9)",
          transitionLabel: "Transition:",
          scenes: [
            {
              key: "waiting",
              label: "Waiting",
              note: "Player stats, match countdown, and mappool strip",
              previewBadge: "WAITING / BO5",
              previewTitle: "PatsanMCK vs Frepol",
              previewMeta: "ScoreSaber / BeatLeader sync, countdown 04:30",
              previewItems: ["PatsanMCK  #456 / RU #11", "Frepol  ScoreSaber + BeatLeader", "Mappool: BSSC_QUALIFIERS.bplist"]
            },
            {
              key: "picksbans",
              label: "Picks & Bans",
              note: "Bo3/Bo5/Bo7 flow, .bplist upload, BeatSaver metadata",
              previewBadge: "PICKS & BANS / 7 MAPS",
              previewTitle: "P1 Protect -> P2 Protect -> Ban -> Pick -> TB",
              previewMeta: "Auto-enriched with !bsr key, BPM, NJS, NPS, and covers",
              previewItems: ["P1 PROTECT: Map 02 (11.4*)", "P2 BAN: Map 05 (Tech)", "NEXT STEP: P1 Pick"]
            },
            {
              key: "preview",
              label: "Map Preview",
              note: "Local .mp4 matched by key/hash + GPU backdrop-filter",
              previewBadge: "MAP PREVIEW / 54a62",
              previewTitle: "The Fool (54a62.mp4)",
              previewMeta: "After 20s the clip blurs via GPU backdrop-filter",
              previewItems: ["Left: map card and parameters", "Right: P1 vs P2", "Fallback without .mp4: pure #000000"]
            },
            {
              key: "gameplay",
              label: "Gameplay",
              note: "Dual 16:9 POV slots, match header, active map bar",
              previewBadge: "GAMEPLAY / DUAL POV",
              previewTitle: "Live 1v1 Frame (1920x1080)",
              previewMeta: "Top series score header + bottom active map strip",
              previewItems: ["POV 1 (16:9): PatsanMCK", "POV 2 (16:9): Opponent", "Live state sync from /control"]
            },
            {
              key: "mapend",
              label: "Map End",
              note: "Accuracy margin, score, FC badge, series log",
              previewBadge: "MAP END / RESULT",
              previewTitle: "Map Winner + Accuracy Margin",
              previewMeta: "Accuracy delta column and updated series pips",
              previewItems: ["P1: 94.82% (0 miss, FC)", "P2: 93.41% (2 miss)", "Series Log: 2 - 1"]
            },
            {
              key: "matchend",
              label: "Match End",
              note: "Per-map breakdown table and series summary",
              previewBadge: "MATCH END / SUMMARY",
              previewTitle: "Full Series Breakdown",
              previewMeta: "Average accuracy, total misses, and FC count",
              previewItems: ["Map 1: P1 WIN (95.1%)", "Map 2: P2 WIN (94.4%)", "Map 3-4: P1 WIN (Final 3 - 1)"]
            }
          ],
          repoCta: "Open bssc-overlay repo",
          openSpecs: "More about BSSC"
        }
      },
      lumina: {
        heading: "Lumina in the browser",
        intro: "WebGL2 port of my C++17 terminal SDF raymarcher. In the terminal it draws 24-bit half-block pixels; here you can drag to orbit the camera or switch scenes.",
        sceneOrbit: "Chrome Orbit",
        sceneBulb: "Mandelbulb 8",
        play: "Play",
        pause: "Pause",
        resetCam: "Reset camera",
        openSpecs: "More about Lumina",
        dragHint: "Drag on the canvas with mouse or touch to orbit the camera.",
        statusRunning: "Renderer running",
        statusPaused: "Paused",
        statusUnsupported: "WebGL2 is unavailable in this browser. The original runs natively in a terminal in C++17 (~/Projects/lumina)."
      },
      archive: {
        heading: "All projects",
        intro: "Projects and contributions: filter by topic or search by language.",
        searchLabel: "Search projects and languages",
        searchPlaceholder: "Try C++17, Python, Beat Saber...",
        categories: {
          all: "All",
          beatsaber: "Beat Saber",
          systems: "C++ & graphics"
        },
        countTemplate: "Showing {shown} of {total}",
        openSpecs: "Details",
        openRepo: "GitHub",
        emptyTitle: "No matching projects",
        emptyBody: "Try shortening the query or switching back to All.",
        resetFilters: "Reset filters"
      },
      beatsaber: {
        heading: "Beat Saber & ScoreSaber",
        intro: "Loaded from local scoresaber.json and scoresaber-top.json (auto-refreshed via GitHub Actions when hosted on GitHub Pages).",
        refreshBtn: "Refresh data",
        refreshing: "Loading scoresaber.json and top 5...",
        statusBaked: "Showing saved snapshot",
        statusSynced: "Synced from local JSON files",
        statusError: "Could not fetch local JSON (opened via file:// or unreachable). Showing baked snapshot.",
        retryBtn: "Retry",
        topHeading: "Top 5 ScoreSaber plays",
        topMissSingular: "miss",
        topMissPlural: "misses",
        topBadCuts: "bad cuts",
        topFc: "FC",
        topOpenLeaderboard: "Leaderboard",
        metrics: {
          global: "Global Rank",
          country: "Russia (RU)",
          pp: "PP",
          acc: "Avg Ranked Acc",
          plays: "Ranked / total",
          since: "ScoreSaber since"
        }
      },
      stack: {
        heading: "Tools I use",
        intro: "Languages, libraries, and environment across the projects above.",
        groups: [
          {
            title: "Languages",
            items: ["Python 3", "C++17 / C", "TypeScript / JS", "C# (.NET)"]
          },
          {
            title: "Libraries & engines",
            items: ["SvelteKit 5 & WebSockets", "PyTorch", "OpenXR / OpenGL 3.3", "BSIPA / SiraUtil"]
          },
          {
            title: "Setup",
            items: ["Arch Linux & KDE Plasma", "Alacritty (#320245 theme)", "Wayland / X11", "OBS & FFmpeg"]
          },
          {
            title: "Interests",
            items: ["Beat Saber mods & overlays", "ML on VR replays", "Shaders & raymarching", "Linux & VR"]
          }
        ]
      },
      thanks: {
        label: "Special thanks",
        note: "A friend who helped support my work and projects. Thanks.",
        shyyluna: "And no, I didn't forget about you, ShyyLuna. Thanks to you too.",
        avatarAlt: "wasas387 avatar"
      },
      footer: {
        heading: "Links",
        note: "Personal page for patsanmck. Private and infrastructure repos are left out."
      },
      dialog: {
        close: "Close",
        stackLabel: "Stack",
        highlightsLabel: "Notes",
        sourceLabel: "Folder",
        repoLink: "Open on GitHub"
      },
      cmd: {
        title: "Command palette",
        label: "Type a command or project name",
        placeholder: "Search: lumina, bssc, python, theme, language...",
        empty: "No matching commands. Try lumina, bssc, scoresaber, theme, or language.",
        hint: "Up/Down to pick, Enter to run, Esc to close.",
        groupActions: "Quick actions",
        groupNav: "Sections",
        groupProjects: "Projects",
        actTheme: "Toggle theme (Dark / Light)",
        actLang: "Switch language (RU / EN)",
        actLuminaBulb: "Lumina: switch to Mandelbulb 8 and play",
        actBsscStinger: "BSSC: trigger Saba Stinger preview",
        actScoreRefresh: "ScoreSaber: refresh rank and top 5"
      }
    }
  },

  swingBenchmarks: [
    { model: "LogisticRegression", found: "99 (79.2%)", fpr: "3 (0.13%)", prAuc: "0.9384", eer: "1.85%", best: false },
    { model: "HistGradientBoosting", found: "112 (89.6%)", fpr: "2 (0.08%)", prAuc: "0.9725", eer: "3.20%", best: false },
    { model: "BiometricResNet1D", found: "125 (100.0%)", fpr: "6 (0.25%)", prAuc: "0.9994", eer: "0.08%", best: true }
  ],

  bakedScoreSaber: {
    id: "76561199105171243",
    name: "PatsanMCK",
    country: "RU",
    pp: 13940.18,
    rank: 456,
    countryRank: 11,
    firstSeen: "2023-10-06T12:57:41.000Z",
    scoreStats: {
      averageRankedAccuracy: 92.09,
      rankedPlayCount: 830,
      totalPlayCount: 1675
    }
  },

  bakedTopScores: [
    {
      score: { rank: 70, baseScore: 2057665, pp: 519.59, missedNotes: 1, badCuts: 0, fullCombo: false },
      leaderboard: {
        id: 678740,
        songName: "Magical Sanctuary",
        songAuthorName: "Kobaryo",
        difficulty: { difficultyRaw: "_Expert_SoloStandard" },
        maxScore: 2168555,
        stars: 12.42,
        coverImage: "https://cdn.scoresaber.com/covers/9531A7BD91947F68CB850DC6F66D2F23CDC822B5.png"
      }
    },
    {
      score: { rank: 33, baseScore: 3920239, pp: 513.14, missedNotes: 1, badCuts: 2, fullCombo: false },
      leaderboard: {
        id: 693361,
        songName: "THE SHINING POLARIS",
        songAuthorName: "L.E.D. feat. Sana",
        difficulty: { difficultyRaw: "_ExpertPlus_SoloStandard" },
        maxScore: 4161275,
        stars: 12.77,
        coverImage: "https://cdn.scoresaber.com/covers/870FB3BAF642F2E91E76CE4352BC1AEA4D2F8677.png"
      }
    },
    {
      score: { rank: 44, baseScore: 2639758, pp: 505.72, missedNotes: 1, badCuts: 0, fullCombo: false },
      leaderboard: {
        id: 684717,
        songName: "WORLD ABLAZE",
        songAuthorName: "Kyutatsuki",
        difficulty: { difficultyRaw: "_ExpertPlus_SoloStandard" },
        maxScore: 2798635,
        stars: 12.50,
        coverImage: "https://cdn.scoresaber.com/covers/C3B8470B6084B933E0CB899CD8C414045D6A5DFD.png"
      }
    },
    {
      score: { rank: 94, baseScore: 2046100, pp: 501.27, missedNotes: 5, badCuts: 3, fullCombo: false },
      leaderboard: {
        id: 634710,
        songName: "I'm getting on the bus to the other world, see ya!",
        songAuthorName: "TUYU",
        difficulty: { difficultyRaw: "_ExpertPlus_SoloStandard" },
        maxScore: 2210075,
        stars: 13.36,
        coverImage: "https://cdn.scoresaber.com/covers/A3FB5356340C7B5C2CB82C4C4B65E39F1AFD6D1B.png"
      }
    },
    {
      score: { rank: 43, baseScore: 3008819, pp: 500.84, missedNotes: 2, badCuts: 1, fullCombo: false },
      leaderboard: {
        id: 2267713,
        songName: "Xroniàl Xéro",
        songAuthorName: "Camellia",
        difficulty: { difficultyRaw: "_Expert_SoloStandard" },
        maxScore: 3176915,
        stars: 12.10,
        coverImage: "https://cdn.scoresaber.com/covers/9B993F302D353C635AFDC5B3DFC502AE534955AB.png"
      }
    }
  ],

  projects: [
    {
      id: "swingid",
      category: "beatsaber",
      featured: true,
      year: "2026",
      repo: null,
      sourcePath: "~/Projects/school-project",
      stack: ["Python", "PyTorch", "1D ResNet", ".tarf"],
      title: { ru: "SwingID", en: "SwingID" },
      domain: { ru: "Школьный проект / ML", en: "School project / ML" },
      summary: {
        ru: "1D ResNet (869 777 параметров) для проверки, тот же ли человек сыграл .tarf реплей, только по 6DoF-движениям.",
        en: "869,777-parameter 1D ResNet checking whether a .tarf Beat Saber replay belongs to a target player using only 6DoF motion."
      },
      highlights: {
        ru: [
          "60 кинематических каналов; никнеймы, очки, модификаторы, fps и карты исключены из входа.",
          "На тестовой выборке из 2 500 реплеев (111 новых карт): найдено 125 из 125 записей целевого игрока.",
          "PR-AUC 0.9994, EER 0.08%, ложные срабатывания 0.25% (6 из 2 375 чужих игр).",
          "Сравнивалась с LogisticRegression и HistGradientBoosting на тех же сплитах."
        ],
        en: [
          "60 kinematic channels; nicknames, scores, modifiers, fps, and map files are excluded.",
          "On 2,500 holdout replays across 111 unseen maps: 125 of 125 target-player plays detected.",
          "PR-AUC 0.9994, EER 0.08%, false positives 0.25% (6 of 2,375 other-player plays).",
          "Compared against LogisticRegression and HistGradientBoosting on the same splits."
        ]
      }
    },
    {
      id: "bssc-suite",
      category: "beatsaber",
      featured: true,
      year: "2026",
      repo: "https://github.com/PatsanMCK/bssc-overlay",
      sourcePath: "~/Projects/bsrc-overlay, bssc-animated-bg, bssc-badges",
      stack: ["SvelteKit 5", "TypeScript", "WebSockets", "FFmpeg", "OBS"],
      title: { ru: "BSSC Overlay и графика", en: "BSSC Overlay & Graphics" },
      domain: { ru: "Оверлей для турнира", en: "Tournament overlay" },
      summary: {
        ru: "Оверлей 1920x1080 с пультом оператора, анимированный фон с экспортом в видео и бейджи для Beat Saber Saba Cup.",
        en: "1920x1080 stream overlay with operator desk, looping video background, and badges for Beat Saber Saba Cup."
      },
      highlights: {
        ru: [
          "6 сцен эфира (waiting, picksbans, preview, gameplay, mapend, matchend) и переходы Saba Stinger / Shutter Wipe.",
          "Флоу пиков и банов Bo3/Bo5/Bo7, загрузка .bplist и подтяжка данных карт из BeatSaver.",
          "Заменил тормозной 2fps canvas-blur на GPU backdrop-filter в сцене превью (126 коммитов).",
          "Отдельно сделан луп-фон (темы Mono и Winter) с экспортом MP4/MOV/GIF и турнирные бейджи."
        ],
        en: [
          "6 broadcast scenes (waiting, picksbans, preview, gameplay, mapend, matchend) with Saba Stinger and Shutter Wipe transitions.",
          "Bo3/Bo5/Bo7 pick-ban-protect flows, .bplist upload, and BeatSaver metadata lookup.",
          "Replaced slow 2fps canvas blur with GPU backdrop-filter in PreviewScene (126 commits).",
          "Paired with a looping background generator (Mono & Winter themes, FFmpeg export) and tournament badges."
        ]
      }
    },
    {
      id: "bsr",
      category: "beatsaber",
      featured: false,
      year: "2026",
      repo: "https://github.com/PatsanMCK/BSR",
      sourcePath: "~/RiderProjects/BSR",
      stack: ["C#", "BSIPA", "SiraUtil", "BSML"],
      title: { ru: "BSR (Beat Saber Ranked)", en: "BSR (Beat Saber Ranked)" },
      domain: { ru: "Мод Beat Saber", en: "Beat Saber mod" },
      summary: {
        ru: "Прототип мода 1v1 ELO-дуэлей в Beat Saber на 100 000 HP с драфтом карт из ScoreSaber Ranked.",
        en: "Prototype 1v1 ELO duel mod for Beat Saber with 100,000 HP matches and ScoreSaber Ranked map draft."
      },
      highlights: {
        ru: [
          "Идея как в ранкеде osu!: 100 000 HP, множители урона 1x/2x/3x по раундам и глобальная таблица ELO.",
          "Подбор карт в диапазоне +/-0.5 звезды от среднего рейтинга игроков на ScoreSaber.",
          "Таймер выбора карты 90 секунд и автопоражение за паузу дольше 7 секунд.",
          "Проверял на версиях 1.39.0, 1.39.1 и 1.40.8."
        ],
        en: [
          "Inspired by osu! ranked duels: 100,000 HP, 1x/2x/3x round damage multipliers, and global ELO leaderboard.",
          "Draft pool picked within +/-0.5 stars of both players' ScoreSaber top-page average.",
          "90-second map pick timer and auto-forfeit after 7 seconds in pause menu.",
          "Tested on Beat Saber 1.39.0, 1.39.1, and 1.40.8."
        ]
      }
    },
    {
      id: "lumina",
      category: "systems",
      featured: false,
      year: "2026",
      repo: null,
      sourcePath: "~/Projects/lumina",
      stack: ["C++17", "SDF Raymarching", "std::thread", "ANSI Truecolor"],
      title: { ru: "Lumina", en: "Lumina" },
      domain: { ru: "3D в терминале", en: "Terminal 3D" },
      summary: {
        ru: "Небольшой 3D SDF-реймарчер на C++17 без сторонних библиотек: рендерит 4 сцены в терминал 24-bit полублоками.",
        en: "Small zero-dependency C++17 terminal 3D SDF raymarcher rendering 4 procedural scenes in 24-bit half-block pixels."
      },
      highlights: {
        ru: [
          "4 сцены: Chrome Orbit, Mandelbulb 8, Dusk Canyon и Neon Synthgrid.",
          "Многопоточный рендер на std::thread и сжатие повторяющихся ANSI-кодов, чтобы терминал не тормозил.",
          "Аккуратное восстановление termios при выходе или Ctrl-C.",
          "Умеет экспортировать кадры в .ppm и рендерить в ASCII."
        ],
        en: [
          "4 procedural scenes: Chrome Orbit, Mandelbulb 8, Dusk Canyon, and Neon Synthgrid.",
          "Multithreaded std::thread framebuffer with deduplicated ANSI escape output.",
          "RAII termios cleanup restoring cursor and alternate buffer on exit or Ctrl-C.",
          "Includes ASCII mode, benchmark mode, and binary .ppm frame export."
        ]
      }
    },
    {
      id: "vritty",
      category: "systems",
      featured: false,
      year: "2026",
      repo: "https://github.com/maxronstudios/VRitty",
      sourcePath: "~/Projects/VRitty",
      stack: ["C++", "OpenXR", "OpenGL 3.3", "CMake"],
      title: { ru: "VRitty (контрибьютор)", en: "VRitty (contributor)" },
      domain: { ru: "Контрибьютор / VR", en: "Contributor / VR" },
      summary: {
        ru: "Участвую как контрибьютор: правки рендера OpenXR/OpenGL 3.3, загрузки UTF-8/PBR ассетов и редактора.",
        en: "Contributor work on OpenXR/OpenGL 3.3 rendering, UTF-8/PBR asset loading, and editor fixes."
      },
      highlights: {
        ru: [
          "Сторонний проект, участвую как контрибьютор в репозитории maxronstudios/VRitty.",
          "Правки рендера OpenXR и OpenGL 3.3, пайплайна UTF-8/PBR ассетов и редактора."
        ],
        en: [
          "External project where I contribute to maxronstudios/VRitty.",
          "Fixes for OpenXR/OpenGL 3.3 rendering, UTF-8/PBR asset pipeline, and editor."
        ]
      }
    }
  ]
};
