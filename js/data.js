/*
  LUMA CORE: what the website shows
  ---------------------------------
  Packs, news, videos and the project pages all come from this file. The words of the
  home and features pages, the menu and the footer are in make/pages.py.

  A project
    id          used in the address: project.html?id=<id>. Never change one that is online.
    category    "texture" (3DS packs), "ds" (DS packs) or "app" (everything else)
    title       display name
    platform    small line above the title
    tagline     two short lines
    status      "released" | "beta" | "complete" | "dev" | "planned"
    version     e.g. "v1" (optional)
    notice      optional box at the top of the page
    description, features, sections, stats, clips, videos, wall: the page itself
    images      icon, art (background), logo, after and before (the slider), labels, aspect, gallery;
                card (the picture on its card) and whole (that picture has the logo in it already);
                sizes: ["256 x 192", "..."] when before is the console's own picture, unscaled
    pack        the download: { file, size, system, code, sha256, addon, open }
    github      optional "owner/repo": version and downloads follow its latest release
    links       download, source, discord
*/
window.LUMA = {
  site: {
    name: "Luma Core",
    /* THE SWITCH FOR PACK DOWNLOADS.
       false: every pack says "Download coming soon" and no download link is on the site.
       true:  every pack page and the install page show their download buttons.
       Turn it to true when Luma Core opens for beta testing. Nothing else needs changing.
       A single pack can stay downloadable while this is false: give its "pack" entry  open: true
       (the Dragon Quest XI pack has it). */
    downloadsOpen: false,
    /* false: no film with real game pictures. make/game_art.py sets it. */
    gameFilms: true,
    trailerOff: false,   // true takes the trailer off the pages; make/game_art.py does that
    downloadsNote: "Pack downloads open when Luma Core comes out for beta testing.",
    /* Where the pack downloads live. Change this one line if the storage moves. */
    packHost: "https://pub-8df91139c462411da2e445572576158e.r2.dev",
    links: {},

    /* VIDEOS. The trailer: with a file here it plays on the home and videos pages (the player is in make/pages.py).
       A video: [app section on the features page, picture, title, line, light color, dark color, file, poster].
       While "file" is "", the card says Coming soon. */
    trailer: { file: "video/luma-trailer.mp4", poster: "video/luma-trailer.webp" },
    videos: [
      ["saves", "k_saves", "Luma Saves", "See all your saves in one list, and get an older one back if something goes wrong.", "#6E8BFA", "#3550D8", "", ""],
      ["dex", "k_dex", "Luma Dex", "See the Pokémon from all your games together, and find out which ones you’re still missing.", "#FF8A50", "#D94A12", "", ""],
      ["shop", "k_shop", "Luma Shop", "Find sharper pictures, mods and second screens for your games, and install them with one press.", "#D66BF0", "#9420B8", "", ""],
      ["themes", "k_themes", "Themes and looks", "Give Home a new look: change its colors, pictures, music and sounds, step by step.", "#9B7BFA", "#5B30C8", "", ""],
      ["screens", "s_comp_big", "Second screens", "See what the bottom screen can show while you play: a map, your party or your items.", "#4FA6EE", "#155FB4", "", ""],
      ["connect", "k_connect", "Luma Connect", "See which of your friends are playing right now, and write to them without leaving Luma Core.", "#FF9E4A", "#D9600A", "", ""],
      ["mii", "k_miimaker", "Mii Maker and Lumiibo", "Make a Mii that looks like you, and keep all your amiibo in one neat place.", "#8CCB46", "#4C8A14", "", ""],
      ["log", "k_lumalog", "Activity Log and Achievements", "See how long you’ve played each game, on which days, and which goals you’ve reached.", "#7C86F2", "#4549C8", "", ""],
      ["switchmgr", "k_switchmgr", "Switch games", "Two ways to play a Switch game: start it right away, or let your handheld build an Android version.", "#F2666C", "#B8242E", "", ""],
      ["start", "k_continue", "Getting started", "From the first start to your first game: choose a folder, and Luma Core finds your games.", "#36BE8A", "#0B7F57", "", ""]
    ],

    /* News, newest first: [date, title, text, link, picture, color].
       Picture: "one.webp" (shown whole), ["top.webp", "bottom.webp"] (both screens), or "" for a small update: those get a plain line under the month. */
    news: [
      ["Dec 29, 2026", "Luma Core will be open source", "All of its source code comes out together with the first beta, for anyone to read, use and change. Nothing has been released yet.", "index.html#source", "img/ui/sign_white.webp?v=px4", "#0B7F57"],
      ["Dec 29, 2026", "The Luma Core trailer is here", "See Home, the looks, the Luma Shop and your games on two screens, in under two minutes. With music and sound.", "videos.html#trailer", "video/luma-trailer.webp"],
      ["Dec 28, 2026", "The Alliance Alive: town maps you can read", "Version 2 of our texture pack redraws the 100 names on the town maps. It will be in the Luma Shop.", "project.html?id=alliance-alive", "img/games/alliance-after.webp"],
      ["Dec 28, 2026", "Final Fantasy Explorers: the hero's jacket is back", "Version 3 of our texture pack shows it again, and seven buttons are redrawn. It will be in the Luma Shop.", "project.html?id=final-fantasy-explorers", "img/games/ffe-after.webp"],
      ["Dec 26, 2026", "Luma is a pixel character now", "Luma, the little star in our logo, is drawn in pixels now. He also helps you on Home and on this website.", "story.html#december", "img/ui/sign_white.webp?v=px4", "#6A4FD8"],
      ["Dec 26, 2026", "Dragon Quest XI: grass and stone look sharp in 2D", "Version 4 of our texture pack also redraws the world map and the battle grounds. The download is more than 1 GB smaller.", "project.html?id=dqxi-texture-pack", "img/games/dqxi-after.webp"],
      ["Dec 26, 2026", "New versions of all six DS packs", "Shadows, windows, water and glows have their own colors back in Pokémon HeartGold, Pokémon SoulSilver, Pokémon Platinum and Mario Kart DS. Pokémon Black and Pokémon White are cleaned up, too.", "shop.html#packs", "img/games/ds-black-after.webp"],
      ["Dec 25, 2026", "Dragon Quest XI patch 0.1.51: challenge signs in English", "The Draconian Quest signs (No flee, Can't buy, No Armor, Shy) are English again, and the game's Link menu in 2D battles is easy to read. Still a beta.", "dqxi.html", "img/games/dqxi-battle.webp"],
      ["Dec 22, 2026", "A Home made for one screen", "Handhelds with a single screen get their own Home: the picked app on top, everything else below.", "index.html#devices", "img/ui/one.webp", "#B56BD0"],
      ["Dec 21, 2026", "Dragon Quest XI patch 0.1.50: shops don't crash anymore", "Buying or selling could crash the game when you moved down to Bag. Please update; your save is fine.", "dqxi.html"],
      ["Dec 20, 2026", "Dragon Quest XI patch 0.1.49: more pictures in English", "Tutorial pictures, the second JACKPOT banner and the opening credits are redrawn. Still a beta.", "dqxi.html"],
      ["Dec 16, 2026", "Three new looks for Luma Core", "Glass, Soft and Prism came within five days. Each one has a light and a dark side.", "themes.html", ["img/apps/home_glass_t.webp", "img/apps/home_glass_b.webp"], "#4FA6EE"],
      ["Dec 10, 2026", "Second screens for Game Boy Advance games", "See your party, your map or your items beside the game, with GBA DS by kyannon and GBA Duo packs by khumam.", "gba.html#screens", ["img/real/ex_gs_t.webp", "img/real/ex_gs_b.webp"], "#1D77C8"],
      ["Dec 10, 2026", "Dragon Quest XI patch 0.1.48: fixes a crash on a real 3DS", "Version 0.1.47 crashed after the prison break, under Heliodor Castle. Please update if you're on 0.1.47; your save is fine.", "dqxi.html"],
      ["Nov 29, 2026", "Lumiibo and Mii Maker are in", "Keep your own amiibo files in order, and make a Mii for your Switch and 3DS games.", "lumiibo.html", ["img/apps/amiibo_list.webp", "img/apps/amiibo_fav.webp"], "#1E8776"],
      ["Nov 23, 2026", "Dragon Quest XI patch 0.1.47: clearer map labels", "A few more small texts are fixed, and Repair an old save, a button in our patcher, now also fixes Vince's old name. Still a beta.", "dqxi.html"],
      ["Nov 18, 2026", "Pokémon Platinum gets its texture pack", "Every town, route and building is redrawn, and so are the people you meet. In widescreen, the text boxes now use the full width in Pokémon Platinum, Pokémon HeartGold and Pokémon SoulSilver.", "project.html?id=pokemon-platinum", "img/games/ds-plat-after.webp"],
      ["Nov 17, 2026", "Pokémon HeartGold and Pokémon SoulSilver: all of Johto and Kanto in HD", "Both packs now cover every place, the people you meet, and the Pokémon that walk behind you, shiny ones too.", "project.html?id=pokemon-heartgold", "img/games/ds-hg-after.webp"],
      ["Nov 17, 2026", "Mario Kart DS: every course in HD", "All 32 courses, the 7 battle stages and the mission stages are redrawn.", "project.html?id=mario-kart-ds", "img/games/ds-mk-after.webp"],
      ["Nov 17, 2026", "Dragon Quest XI patch 0.1.46: tidier menus", "The Magic list, the Stats screen, the skill lists in battle and a map label fit their boxes. Still a beta.", "dqxi.html"],
      ["Nov 16, 2026", "Fixes for our texture packs", "Every Pokémon pack has cleaner grass, edges and menu icons. Dragon Quest XI, Ever Oasis, Final Fantasy Explorers, 7th Dragon III Code: VFD and Mario Kart DS get fixes, too.", "shop.html#packs"],
      ["Nov 16, 2026", "Dragon Quest XI patch 0.1.45: more official names", "It also tidies many menus, after a tester played the game to 99.9%. Still a beta.", "dqxi.html"],
      ["Nov 15, 2026", "Pokémon SoulSilver gets its own texture pack", "It has sharper pictures and widescreen, and it's tuned for the AYN Thor, like Pokémon HeartGold.", "project.html?id=pokemon-soulsilver", "img/games/ds-ss-wide.webp"],
      ["Nov 15, 2026", "Dragon Quest XI patch 0.1.44: the whole story in English", "The patch now runs through all three acts, and there's a new two-minute video. Still a beta.", "dqxi.html", "img/games/dqxi-title.webp"],
      ["Nov 15, 2026", "Luma Dex can edit and move Pokémon", "Luma Dex is our app for the Pokémon in your saves. It edits them from Pokémon Red to Pokémon Alpha Sapphire, and brings old ones to newer games.", "dex.html", ["img/apps/dex_t.webp", "img/apps/dex_b.webp"], "#D94A12"],
      ["Nov 15, 2026", "Bring your files from Azahar and melonDS", "Copy your texture packs, mods and saves over, from Settings or during setup.", "guide.html#importing-from-azahar-and-melonds"],
      ["Nov 15, 2026", "How to install a pack by hand", "The step-by-step page is ready. Direct downloads open when Luma Core comes out for beta testing.", "install.html"],
      ["Nov 15, 2026", "The guide is online", "Read how everything in Luma Core works, right here on this website.", "guide.html"],
      ["Nov 14, 2026", "Dragon Quest XI patch 0.1.43 is out", "A new beta of our English translation, with patchers for computers and Android.", "dqxi.html"],
      ["Nov 12, 2026", "Luma Core gets a Home", "All your games live in one place now. Two apps came the same day: Luma Themes for its look, and the Luma Shop for free extras.", "story.html#november", ["img/real/st_home_t.webp", "img/real/st_home_b.webp"], "#8FA3B5"],
      ["Nov 2026", "Our first seven texture packs are complete", "They make seven 3DS games look sharper. You get them in the Luma Shop, the store inside Luma Core.", "shop.html#packs", "img/games/everoasis-oasis.webp"]
    ],

    /* Packs by other creators, in the Luma Shop: [game, creator, their page, system, size, what it covers if not everything, icon] */
    others: [
      ["Super Mario 3D Land", "Henriko Magnifico", "https://www.henrikomagnifico.com/texture-packs", "3DS", "92 MB", "", "img/games/icon-sm3dl.webp"],
      ["The Legend of Zelda: Ocarina of Time 3D", "Henriko Magnifico", "https://www.henrikomagnifico.com/texture-packs", "3DS", "1.85 GB", "", "img/games/icon-oot.webp"],
      ["The Legend of Zelda: Majora's Mask 3D", "Henriko Magnifico", "https://www.henrikomagnifico.com/texture-packs", "3DS", "1.17 GB", "", "img/games/icon-mm.webp"],
      ["The Legend of Zelda: A Link Between Worlds", "Henriko Magnifico", "https://www.henrikomagnifico.com/texture-packs", "3DS", "156 MB", "", "img/games/icon-albw.webp"],
      ["Radiant Historia: Perfect Chronology", "Serbagz", "https://gamebanana.com/mods/373806", "3DS", "670 MB", "", "img/games/icon-radiant.webp"],
      ["Fire Emblem Fates", "tesla2105", "https://gamebanana.com/mods/351105", "3DS", "6.30 GB", "", "img/games/icon-fates.webp"],
      ["Fire Emblem Echoes: Shadows of Valentia", "mikeyX", "https://gamebanana.com/mods/506672", "3DS", "1.94 GB", "", "img/games/icon-echoes.webp"],
      ["Dragon Quest VII: Fragments of the Forgotten Past", "PandaVenom", "", "3DS", "3.88 GB", "", "img/games/icon-dq7.webp"],
      ["Dragon Quest VIII: Journey of the Cursed King", "Magic Banana", "https://gamebanana.com/mods/489556", "3DS", "187 MB", "Menus", "img/games/icon-dq8.webp"],
      ["Bravely Default", "1vierock", "https://gamebanana.com/mods/530500", "3DS", "1.10 GB", "", "img/games/icon-bravely.webp"],
      ["Bravely Second: End Layer", "1vierock", "https://gamebanana.com/mods/530531", "3DS", "4.87 GB", "", "img/games/icon-second.webp"],
      ["Pokémon X", "blivveries / Lewtwo", "https://gamebanana.com/mods/578206", "3DS", "62 MB", "Menus and sprites", "img/games/icon-pokemonx.webp"],
      ["Pokémon Y", "blivveries / Lewtwo", "https://gamebanana.com/mods/578206", "3DS", "62 MB", "Menus and sprites", "img/games/icon-pokemony.webp"],
      ["Pokémon Omega Ruby", "GeniusBug", "", "3DS", "3.34 GB", "", "img/games/icon-omegaruby.webp"],
      ["Pokémon Alpha Sapphire", "GeniusBug", "", "3DS", "3.34 GB", "", "img/games/icon-alphasapphire.webp"],
      ["Pokémon Ultra Sun", "Volya", "", "3DS", "3.08 GB", "", "img/games/icon-ultrasun.webp"],
      ["Pokémon Ultra Moon", "Volya", "", "3DS", "3.08 GB", "", "img/games/icon-ultramoon.webp"]
    ],

    /* Search: guide sections. */
    guideTopics: [
      ["First-time setup", "Eight short steps to get going", "first-time-setup"],
      ["Home and the Home bar", "Tabs, buttons and the quick menu", "home-and-the-home-bar"],
      ["My Home", "Tiles, folders and badges", "my-home"],
      ["Playing games", "In-game menu, save states, suspend", "playing-games"],
      ["Forged games", "Tuned games, companions and texture packs", "forged-games"],
      ["Luma Shop", "Apps, extras and texture packs", "luma-shop"],
      ["Luma Saves", "Back up, restore and edit saves", "luma-saves"],
      ["Luma Themes", "3DS themes and the system look", "luma-themes"],
      ["Achievements", "Luma, 3DS and RetroAchievements", "achievements-and-retroachievements"],
      ["Troubleshooting", "Common questions answered", "troubleshooting-and-faq"]
    ],
    packSections: [
      {
        h: "Getting it in Luma Core",
        list: [
          "Open the Luma Shop and go to Texture packs. You need your own copy of the game, or the shop shows Game not found.",
          "Downloads run in the background, so you can leave the shop while one carries on. Each download is checked before it installs.",
          "Keep about twice the pack's size free while it installs.",
          "Packs install to Luma Core's own app storage (`Android/data/com.prismds.android/files/textures`), one folder per game, and only one installs at a time. Unpacking waits while you play. Uninstalling removes only the pack; your game and saves are not touched. Uninstalling the Luma Core app removes its packs too."
        ]
      },
      {
        h: "Installing by hand",
        p: "Direct downloads will open on this page when Luma Core comes out for beta testing. You will then be able to install the pack yourself, in the Azahar emulator on a PC or Android device, or into Luma Core's own folder. The manual install guide is ready and walks through each.",
        open: "Download the pack on this page and install it yourself: in the Azahar emulator on a PC or Android device, or into Luma Core's own folder. The manual install guide walks through each."
      },
      {
        h: "Turning it off",
        p: "Press X on the game, choose Texture pack and turn it off. Your files stay where they are. Games with a pack from the Luma Shop also get a tab of their own on Home, called Forged."
      }
    ],
    dsSections: [
      {
        h: "One switch for each game",
        list: [
          "Luma Optimized is one switch that turns on the best settings for the game: the texture pack, widescreen and the bottom screen. Each also has a switch of its own.",
          "It's on from the start only where we tested the game. So far that is Pokémon HeartGold, Pokémon SoulSilver and Mario Kart DS on the AYN Thor. Anywhere else it stays off until you turn it on.",
          "Turn it off, and you get the game as it is, without the pack. Until you do that, a pack you install loads by itself."
        ]
      },
      {
        h: "Turning it on",
        p: "Press X on the game and choose Luma Optimized. It works from the next time you start the game, for every region."
      }
    ],
    dsGuide: [["Forged games", "forged-games"], ["Playing games", "playing-games"], ["Luma Shop", "luma-shop"]],
    packGuide: [["Luma Shop", "luma-shop"], ["Forged games", "forged-games"], ["First-time setup", "first-time-setup"]],
    /* Support: plain links, no script from anyone else. Remove a line to drop it. */
    support: [],
    disclaimers: {
      texture: "Texture packs keep changing with your feedback and as Luma Core grows.",
      ds: "Texture packs keep changing with your feedback and as Luma Core grows."
    }
  },

  projects: [
    /* ---------- Texture packs ---------- */
    {
      id: "dqxi-texture-pack",
      category: "texture",
      title: "Dragon Quest XI: Echoes of an Elusive Age",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Erdrea in 4K,", "in English."],
      status: "complete",
      version: "v4",
      progress: 100,
      note: "Installs from the Luma Shop inside Luma Core. Made for the English-patched game.",
      description:
        "More than 15,000 pictures of the 3DS game, four times as sharp: people, towns, menus and the title screen. It goes with our English patch, which is built into Luma Core.",
      features: [
        "More than 15,000 pictures, four times as large in each direction",
        "Sharper menus, banners and title screen, in English",
        "The 961 small people of the 2D mode are redrawn",
        "A small title add-on for each patch version, so the title screen always matches"
      ],
      stats: [["Files", "15,460"], ["Size", "4.77 GB"], ["Upscale", "4x"]],
      sections: [
        { h: "Needs the English patch", p: "The pack's textures are made from the English-patched game, so they only match a game patched with our Dragon Quest XI English Patch. In Luma Core, set up the patch from the Luma Shop first, then install the pack." },
        { h: "Version 4 (December 26, 2026)", p: "Grass, stone, leaves and sand in 2D mode have their fine patterns back; the upscaler had painted them flat. The ground in 2D battles, the world map and the area maps are redrawn from the game's own pictures, and attack effects have clean edges. Skies and glows stay smooth. 3,015 of the 15,460 images are new, and the download is smaller. The title screen still reads \"HD texture pack v0.1.2\". The GitHub release gets this version with the next game patch." },
        { h: "Title add-on 0.1.51 (December 25, 2026)", p: "The title screen picture for patch 0.1.51. It also holds the pictures for every earlier patch version, so the title screen matches whichever one you play." },
        { h: "Title add-on 0.1.48 (December 10, 2026)", p: "The title screen picture for patch 0.1.48, so the HD label shows above the new version number. The Luma Shop updates it for anyone who already has the pack." },
        { h: "Title add-on 0.1.47 (November 23, 2026)", p: "The title screen picture for patch 0.1.47, so the HD label shows, plus HD versions of the banners changed in patches 0.1.36 to 0.1.38. The Luma Shop installs it with the pack, and updates it for anyone who already has the pack." },
        { h: "Texture pack v0.1.2: grass fix (November 26, 2026)", p: "568 grass, bush and ground textures are back to the game's original look, after the upscaled grass came out flat and jagged on the Emerald Coast. If you have an older version installed, the Luma Shop offers an Update. The title screen now reads \"HD texture pack v0.1.2\"." },
        { h: "Version 2 (November 16, 2026)", p: "The 961 small character sprites are redrawn pixel-sharp instead of smoothed by the AI." },
        { h: "3D mode and 2D mode", p: "Made mainly for the game's 3D mode; version 4 brings the 2D mode closer to it. Still a work in progress. It is for emulators only and does nothing on a real 3DS." }
      ],
      guide: [["Luma Shop", "luma-shop"]],
      pack: { open: true, file: "dqxi-0004000000199200-v4.zip", size: "4.77 GB", system: "3DS", code: "0004000000199200", sha256: "5a0fb69175c0bba902f74853b5ab17ca14edcfbbc538d2f2cab5500c2788b34d",
        addon: { file: "dqxi-title-0004000000199200-v0.1.51.zip", size: "41 MB", sha256: "0f3d6ee7a2aef4140d7ccbd8e46e34d52310c1bd7b16b3384fa9cc037330f980" } },
      colors: ["#4a8fe8", "#243a8f"],
      images: { icon: "img/games/icon-dqxi.webp", art: "img/games/dqxi-village.webp", logo: "img/games/dqxi-logo.webp", after: "img/games/dqxi-after.webp", before: "img/games/dqxi-before.webp", labels: ["Original", "With the pack"], sizes: ["the 3DS's own 400 x 240 picture", "1200 x 720"], aspect: "5 / 3", gallery: ["img/games/dqxi-town.webp", "img/games/dqxi-spring.webp", "img/games/dqxi-village.webp", "img/games/dqxi-battle.webp"] },
      links: { download: "", source: "dqxi.html" }
    },
    {
      id: "legend-of-legacy",
      category: "texture",
      title: "The Legend of Legacy",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["A storybook world,", "redrawn in sharp detail."],
      status: "complete",
      version: "v1",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "Characters, places and menus are four times as sharp. The letters are redrawn too, so the text is easy to read on a big screen.",
      features: ["4,403 pictures, four times as large in each direction", "The letters are sharper", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "5,937"], ["Size", "7.20 GB"], ["Upscale", "4x"]],
      pack: { file: "legendoflegacy-000400000016DB00-v1.zip", size: "7.20 GB", system: "3DS", code: "000400000016DB00", sha256: "dbb4f0a2d0f37d8d07a89a33644d1c1ddb04991a849141852ed8b1d3bf133f0b" },
      colors: ["#3fa87a", "#1d4f6b"],
      images: { icon: "img/games/icon-legacy.webp", art: "img/games/legacy-art.webp", artPos: "70% 35%", logo: "img/games/legacy-logo.webp", after: "img/games/legacy-art.webp", before: "", aspect: "1280 / 768", gallery: ["img/games/legacy-art2.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "alliance-alive",
      category: "texture",
      title: "The Alliance Alive",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Four realms, one alliance.", "Every brushstroke restored."],
      status: "complete",
      version: "v2",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "Towns, menus and maps are four times as sharp. The game keeps its painted look.",
      features: ["7,858 pictures, four times as large in each direction", "The maps are sharper, too", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "10,453"], ["Size", "8.77 GB"], ["Upscale", "4x"]],
      sections: [
        { h: "Version 2 (December 28, 2026)", p: "The 100 names on the town maps are redrawn, so they are clean and easy to read. Broken letters are repaired in the place names shown in towns and in two small fonts, and 13 more pictures are closer to the game's own colors and patterns. It will be in the Luma Shop." }
      ],
      pack: { file: "alliancealive-00040000001CCD00-v2.zip", size: "8.77 GB", system: "3DS", code: "00040000001CCD00", sha256: "55f4953509bac30ebfe4061a8a431fc9ea76d6346641993be43305e753ad8809" },
      colors: ["#5b7bd6", "#2a2f6e"],
      images: { icon: "img/games/icon-alliance.webp", art: "img/games/alliance-art.webp", artPos: "30% 25%", logo: "img/games/alliance-logo.webp", after: "img/games/alliance-after.webp", before: "img/games/alliance-before.webp", labels: ["Original", "With the pack"], sizes: ["the 3DS's own 400 x 240 picture", "1200 x 720"], aspect: "5 / 3", gallery: ["img/games/pack-alliance.webp", "img/games/alliance-art.webp", "img/games/alliance-art2.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "final-fantasy-explorers",
      category: "texture",
      title: "Final Fantasy Explorers",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Hunt the eidolons.", "See every crystal shine."],
      status: "complete",
      version: "v3",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "Every picture stored in the game is four times as sharp: monsters, gear, menus and letters.",
      features: ["Every picture in the game is four times as large in each direction", "Menus and letters are sharper", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "7,501"], ["Size", "2.03 GB"], ["Upscale", "4x"]],
      sections: [
        { h: "Version 3 (December 28, 2026)", p: "The heroes' clothes show again: version 2 had lost the colors of 156 clothing pictures, so the jacket was missing. Seven small buttons with words on them, like Rename and Keep, are redrawn. It will be in the Luma Shop." },
        { h: "Version 2 (November 16, 2026)", p: "Cleaner edges on cut-out art, where the upscale had left dark fringes." }
      ],
      pack: { file: "ffexplorers-000400000016ED00-v3.zip", size: "2.03 GB", system: "3DS", code: "000400000016ED00", sha256: "9414d92c41759c2cb4f1cf8684fe89d74449a9d97d0984b3a86165b7250a62ec" },
      colors: ["#4fc3e8", "#1b3f7a"],
      images: { icon: "img/games/icon-ffe.webp", art: "img/games/ffe-art.webp", artPos: "center 20%", logo: "img/games/ffe-logo.webp", after: "img/games/ffe-after.webp", before: "img/games/ffe-before.webp", labels: ["Original", "With the pack"], sizes: ["the 3DS's own 400 x 240 picture", "1200 x 720"], aspect: "5 / 3", gallery: ["img/games/pack-ffe.webp", "img/games/ffe-art.webp", "img/games/ffe-art2.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "7th-dragon-iii",
      category: "texture",
      title: "7th Dragon III Code: VFD",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Three eras. Seven dragons.", "One much sharper Tokyo."],
      status: "complete",
      version: "v2",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "The game’s pictures are four times as sharp. The letters are redrawn too, so every line is easy to read.",
      features: ["The game’s pictures are four times as large in each direction", "The letters are sharper", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "13,381"], ["Size", "4.28 GB"], ["Upscale", "4x"]],
      sections: [
        { h: "Version 2 (November 16, 2026)", p: "Cleaner edges on glows and other see-through effects, where the upscale had left dark fringes." }
      ],
      pack: { file: "7thdragon3-000400000018F800-v2.zip", size: "4.28 GB", system: "3DS", code: "000400000018F800", sha256: "8666f7a22ab7fc2529a2ec9cbca29cb08e6715c1142fcc13205e7e49b6086d08" },
      colors: ["#3fc9b8", "#1d4a5e"],
      images: { icon: "img/games/icon-7d3.webp", art: "img/games/7d3-art.webp", artPos: "70% center", logo: "img/games/7d3-logo.webp", after: "img/games/7d3-art.webp", before: "", aspect: "1800 / 900", gallery: ["img/games/7d3-art2.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "code-name-steam",
      category: "texture",
      title: "Code Name: S.T.E.A.M.",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Comic-book ink,", "now with crisp lines."],
      status: "complete",
      version: "v1",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "The comic-book art is four times as sharp, so its ink lines stay clean on a big screen.",
      features: ["The pictures are four times as large in each direction", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "4,372"], ["Size", "3.38 GB"], ["Upscale", "4x"]],
      pack: { file: "codenamesteam-0004000000132500-v1.zip", size: "3.38 GB", system: "3DS", code: "0004000000132500", sha256: "0864ae837511d672030c1c6d30c64e0171e4f75ac1568a3ad2c7e660ad8a5ec3" },
      colors: ["#e8963f", "#7a2f1b"],
      images: { icon: "img/games/icon-steam.webp", art: "img/games/steam-art.webp", artPos: "65% 20%", logo: "img/games/steam-logo.webp", after: "img/games/steam-art.webp", before: "", aspect: "1537 / 897", gallery: ["img/games/steam-art2.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "ever-oasis",
      category: "texture",
      title: "Ever Oasis",
      platform: "Nintendo 3DS · 4K texture pack",
      tagline: ["Grow your oasis.", "Watch the desert bloom in 4K."],
      status: "complete",
      version: "v2",
      progress: 100,
      note: "You get it in the Luma Shop, inside Luma Core.",
      description:
        "Characters, effects and the oasis itself are four times as sharp, so the game looks right on a modern screen.",
      features: ["The pictures are four times as large in each direction", "Also works in Azahar, a 3DS emulator for PC and Android"],
      stats: [["Files", "13,261"], ["Size", "2.98 GB"], ["Upscale", "4x"]],
      sections: [
        { h: "Version 2 (November 16, 2026)", p: "Some surfaces look right again. The pack had replaced 245 files that aren't pictures, so it leaves them alone now." }
      ],
      pack: { file: "everoasis-00040000001A4800-v2.zip", size: "2.98 GB", system: "3DS", code: "00040000001A4800", sha256: "24c4864d3c7064a9847973a0fc449efb5f670fbf2dcf390a8a21379a405770e0" },
      colors: ["#f2c14e", "#c2552d"],
      images: { icon: "img/games/icon-everoasis.webp", art: "img/games/everoasis-art.webp", artPos: "center 40%", logo: "img/games/everoasis-logo.webp", after: "img/games/everoasis-oasis.webp", before: "img/games/everoasis-oasis-before.webp", labels: ["Original", "With the pack"], sizes: ["the 3DS's own 400 x 240 picture", "1200 x 720"], aspect: "5 / 3", gallery: ["img/games/everoasis-art.webp", "img/games/everoasis-after.webp", "img/games/everoasis-art2.webp"] },
      links: { download: "", source: "" }
    },

    /* ---------- Optimized DS games ---------- */
    {
      id: "pokemon-heartgold",
      category: "ds",
      title: "Pokémon HeartGold",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["Johto in widescreen,", "with HD textures."],
      status: "complete",
      version: "v7",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Two things change. The pictures are sharper, and the game fills your whole screen instead of sitting between black bars. It’s tuned for the AYN Thor.",
      features: ["Texture pack with 60,110 files", "One set of images shared with Pokémon SoulSilver", "A wider picture, without black bars at the sides", "Tuned for the AYN Thor's two screens"],
      stats: [["Pack files", "60,110"], ["Pack size", "189 MB"], ["Widescreen", "Yes"]],
      sections: [
        { h: "Version 7 (December 26, 2026)", p: "55 images repaired: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged. The clearest one is the wind turbine's shadow in New Bark Town." },
        { h: "Version 6 (November 17, 2026)", p: "The people you meet and the Pokémon that walk with you are redrawn. The jagged edges are rounded, and each face and outline stays as it was. Maps, menus and text are unchanged." },
        { h: "Version 5 (November 17, 2026)", p: "The rest of Johto and all of Kanto: 3,071 more pictures of maps, buildings and objects. The people you meet and the Pokémon that walk with you are in, too: 11,402 pictures, in normal and shiny colors. Version 3 images are unchanged." },
        { h: "Version 3 (November 16, 2026)", p: "365 small sprites redrawn pixel-sharp, the see-through effects (like the opening's flames) soft again, and the party screen's \"HP\" label back to the original pixels. Tested on the AYN Thor." },
        { h: "Version 2: one pack for both games", p: "Pokémon HeartGold and Pokémon SoulSilver now share one merged texture pack, with every image from both games' packs. Pokémon HeartGold's pack grew from 14,612 files to 45,743. If you have version 1 installed, the Luma Shop offers an Update." },
        { h: "Tested on the AYN Thor", p: "Installing, updating and starting the game with the pack all worked. An update keeps your old pack working until the new one is ready. Clearing out the old files can take a while (up to 30 minutes on the Thor), and you can play in the meantime." }
      ],
      pack: { file: "heartgold-IPKE-v7.zip", size: "189 MB", system: "DS", code: "IPKE", sha256: "b0ff2b8edcc94a8b6667ae649c000d0f1068676a70bbad4d4771dba5ad7f4a06" },
      colors: ["#e0a832", "#7a4a12"],
      images: { icon: "img/games/icon-heartgold.webp", logo: "img/games/ds-hg-logo.webp", card: "img/games/ds-hg-after.webp", art: "img/games/ds-hg-wide.webp", artPos: "center", after: "img/games/ds-hg-after.webp", before: "img/games/ds-hg-before.webp", labels: ["Original", "With the pack"], sizes: ["the DS's own 256 x 192 picture", "1024 x 768, with Luma Core's soft shadows"], aspect: "4 / 3", gallery: ["img/games/ds-hg-wide.webp", "img/games/ds-hg-battle.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "pokemon-soulsilver",
      category: "ds",
      title: "Pokémon SoulSilver",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["Johto in widescreen,", "with HD textures."],
      status: "complete",
      version: "v7",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Two things change. The pictures are sharper, and the game fills your whole screen instead of sitting between black bars. It’s tuned for the AYN Thor, and it shares one pack with Pokémon HeartGold.",
      features: ["Texture pack with 60,110 files", "One set of images shared with Pokémon HeartGold, including Pokémon SoulSilver's own 1,868", "A wider picture, without black bars at the sides", "Tuned for the AYN Thor's two screens"],
      stats: [["Pack files", "60,110"], ["Pack size", "189 MB"], ["Widescreen", "Yes"]],
      sections: [
        { h: "Version 7 (December 26, 2026)", p: "The same repair as Pokémon HeartGold's version 7, since the two games share one pack. 55 images: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged." },
        { h: "Version 6 (November 17, 2026)", p: "The people you meet and the Pokémon that walk with you are redrawn. The jagged edges are rounded, and each face and outline stays as it was. Maps, menus and text are unchanged." },
        { h: "Version 5 (November 17, 2026)", p: "The rest of Johto and all of Kanto: 3,071 more pictures of maps, buildings and objects. The people you meet and the Pokémon that walk with you are in, too: 11,402 pictures, in normal and shiny colors. Version 3 images are unchanged." },
        { h: "Version 3 (November 16, 2026)", p: "The same fixes as Pokémon HeartGold's version 3, since the two games share one pack: 365 small sprites redrawn pixel-sharp, the see-through effects soft again, and the party screen's \"HP\" label back to the original pixels." },
        { h: "Version 2: one pack for both games", p: "Version 2 is the same set of images as Pokémon HeartGold's pack. Eleven leftover slivers of text were dropped from version 1, taking it from 45,754 files to 45,743. If you have version 1 installed, the Luma Shop offers an Update." },
        { h: "Tested on the AYN Thor", p: "Installing and updating worked. The opening, New Bark Town, a battle and the party screen all looked right. An update keeps your old pack working until the new one is ready. Clearing out the old files can take a while (up to 30 minutes on the Thor), and you can play in the meantime." }
      ],
      pack: { file: "soulsilver-IPGE-v7.zip", size: "189 MB", system: "DS", code: "IPGE", sha256: "11629eebf5f51835bd0de1beb4241154486c6be870587226aa98a3b194ec0f00" },
      colors: ["#aab4c8", "#48506a"],
      images: { icon: "img/games/icon-soulsilver.webp", logo: "img/games/ds-ss-logo.webp", art: "img/games/ds-ss-wide.webp", artPos: "center", after: "img/games/ds-ss-wide.webp", aspect: "16 / 9", gallery: [] },
      links: { download: "", source: "" }
    },
    {
      id: "pokemon-platinum",
      category: "ds",
      title: "Pokémon Platinum",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["Sinnoh in widescreen,", "with HD textures."],
      status: "complete",
      version: "v4",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Two things change. The pictures are sharper, and the game fills your whole screen instead of sitting between black bars. It’s tuned for the AYN Thor.",
      features: ["Texture pack with 28,998 files", "Every town, route and building, read straight from the game", "Widescreen with full-width message boxes", "Tuned for the AYN Thor's two screens"],
      stats: [["Pack files", "28,998"], ["Pack size", "184 MB"], ["Widescreen", "Yes"]],
      sections: [
        { h: "Version 4 (December 26, 2026)", p: "46 images repaired: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged." },
        { h: "Full-width message boxes (November 18, 2026)", p: "The text boxes now reach both edges of a wide screen. A few rooms keep the old shape, and there the box keeps it, too. Tested on the AYN Thor." },
        { h: "Version 3 (November 17, 2026)", p: "The people you meet are redrawn. The jagged edges are rounded, and each face and outline stays as it was." },
        { h: "Version 2 (November 17, 2026)", p: "All 2,451 pictures of the people you meet and of the player are in HD." },
        { h: "Version 1 (November 17, 2026)", p: "Every map, building and animated tile in Sinnoh, read straight from the game, plus menus and battle screens. Text stays as the game's own crisp pixels. Battle Pokémon and trainer art are built while the game runs, so they cover what has been played so far." }
      ],
      pack: { file: "platinum-CPUE-v4.zip", size: "184 MB", system: "DS", code: "CPUE", sha256: "3152a54a72420d9650f7be16d0cec534caf4ed06e5322e85d79ee5b951ae6440" },
      colors: ["#8a96a8", "#2f3a52"],
      images: { icon: "img/games/icon-platinum.webp", logo: "img/games/ds-plat-logo.webp", card: "img/games/ds-plat-after.webp", art: "img/games/ds-plat-wide.webp", artPos: "center", after: "img/games/ds-plat-after.webp", before: "img/games/ds-plat-before.webp", labels: ["Original", "With the pack"], sizes: ["the DS's own 256 x 192 picture", "1024 x 768, with Luma Core's soft shadows"], aspect: "4 / 3", gallery: ["img/games/ds-plat-wide.webp", "img/games/ds-plat-battle.webp"] },
      links: { download: "", source: "" }
    },
    {
      id: "pokemon-black",
      category: "ds",
      title: "Pokémon Black",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["Unova with", "HD textures."],
      status: "complete",
      version: "v6",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Towns, people and Pokémon are sharper. The pack is made for Luma Core, and Pokémon Black and Pokémon White share it.",
      features: ["Texture pack with 48,593 files", "One set of images shared with Pokémon White", "The people you meet are redrawn, step by step"],
      stats: [["Pack files", "48,593"], ["Pack size", "311 MB"]],
      sections: [
        { h: "Version 6 (December 26, 2026)", p: "41 images have the game's own hard edges back, most of them furniture and parts of buildings. Black no longer shows through along the stairs in the first bedroom. Every other image is unchanged." },
        { h: "Version 5 (December 26, 2026)", p: "232 images repaired: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged." }
      ],
      pack: { file: "pokemonblack-IRBO-v6.zip", size: "311 MB", system: "DS", code: "IRBO", sha256: "15374a4e090208f3538639cf7f06085e810eda2c9862a079bae87e234b0eeaee" },
      colors: ["#4B515C", "#1B1E26"],
      images: { icon: "img/games/icon-black.webp", logo: "img/games/ds-black-logo.webp", card: "img/games/ds-black-after.webp", art: "", after: "img/games/ds-black-after.webp", before: "img/games/ds-black-before.webp", labels: ["Original", "With the pack"], sizes: ["the DS's own 256 x 192 picture", "1024 x 768, with Luma Core's soft shadows"], aspect: "4 / 3", gallery: [] },
      links: { download: "", source: "" }
    },
    {
      id: "pokemon-white",
      category: "ds",
      title: "Pokémon White",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["Unova with", "HD textures."],
      status: "complete",
      version: "v6",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Towns, people and Pokémon are sharper. The pack is made for Luma Core, and Pokémon Black and Pokémon White share it.",
      features: ["Texture pack with 48,593 files", "One set of images shared with Pokémon Black", "The people you meet are redrawn, step by step"],
      stats: [["Pack files", "48,593"], ["Pack size", "311 MB"]],
      sections: [
        { h: "Version 6 (December 26, 2026)", p: "41 images have the game's own hard edges back, most of them furniture and parts of buildings. Black no longer shows through along the stairs in the first bedroom. Every other image is unchanged." },
        { h: "Version 5 (December 26, 2026)", p: "232 images repaired: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged." }
      ],
      pack: { file: "pokemonwhite-IRAO-v6.zip", size: "311 MB", system: "DS", code: "IRAO", sha256: "e0e626f760505be177231f9a001faec22c981af0e02568330de52c1eab7b1fb1" },
      colors: ["#B9C6D6", "#6F8096"],
      images: { icon: "img/games/icon-white.webp", logo: "img/games/ds-white-logo.webp", card: "img/games/ds-white-after.webp", art: "", after: "img/games/ds-white-town.webp", before: "img/games/ds-white-town-px.webp", labels: ["Original", "With the pack"], sizes: ["the DS's own 256 x 192 picture", "1024 x 768, with Luma Core's soft shadows"], aspect: "4 / 3", gallery: [] },
      links: { download: "", source: "" }
    },
    {
      id: "mario-kart-ds",
      category: "ds",
      title: "Mario Kart DS",
      platform: "Nintendo DS · optimized for Luma Core",
      tagline: ["A wider view", "of every track."],
      status: "complete",
      version: "v6",
      progress: 100,
      note: "The texture pack installs from the Luma Shop inside Luma Core.",
      description:
        "Two things change. Every course is sharper, and races fill your whole screen instead of sitting between black bars. It’s tuned for the AYN Thor.",
      features: ["Texture pack with 15,737 files, covering every course and battle stage", "Widescreen racing", "Tuned for the AYN Thor's two screens"],
      stats: [["Pack files", "15,737"], ["Pack size", "180 MB"]],
      sections: [
        { h: "Version 6 (December 26, 2026)", p: "30 images repaired: see-through parts, like shadows, windows, water and glows, have their own colors back. They came out too pale or in the wrong color before. Every other image is unchanged." },
        { h: "Version 5 (November 17, 2026)", p: "Six textures that the upscale had smoothed flat, including the Peach Gardens start-line pavement, get their fine grain back." },
        { h: "Version 4 (November 17, 2026)", p: "Three tiny course textures go back to the original pixels, so their edges no longer smear." },
        { h: "Version 3 (November 17, 2026)", p: "Every course in HD: all 32 Grand Prix courses, the 7 battle stages and the mission stages, with their textures read straight from the game and upscaled the same way as version 2. Rainbow Road, Bowser Castle, Tick-Tock Clock, Airship Fortress and the rest are in HD for the first time." },
        { h: "Version 2 (November 16, 2026)", p: "Eight more courses in HD (Mario Circuit, Delfino Square, Cheep Cheep Beach, Peach Gardens and four retro courses), plus Figure-8 Circuit's missing art. Small sprites and the course maps are redrawn pixel-sharp, so a flower bed keeps one style. Tested on the AYN Thor." }
      ],
      pack: { file: "mariokartds-AMCE-v6.zip", size: "180 MB", system: "DS", code: "AMCE", sha256: "8fdf679df495419285df9a1b525912adeee06a312b5e67499e40e15d0cbe74f5" },
      colors: ["#e04a3a", "#1f4fa8"],
      images: { icon: "img/games/icon-mariokartds.webp", card: "img/games/ds-mk-title.webp", whole: true, art: "img/games/ds-mk-wide.webp", artPos: "center 40%", after: "img/games/ds-mk-after.webp", before: "img/games/ds-mk-before.webp", labels: ["Original", "With the pack"], sizes: ["the DS's own 256 x 192 picture", "1024 x 768, with Luma Core's soft shadows"], aspect: "4 / 3", gallery: ["img/games/ds-mk-wide.webp", "img/games/ds-mk-select.webp"] },
      links: { download: "", source: "" }
    },

    {
      id: "achievements",
      category: "app",
      title: "Luma Achievements",
      platform: "Luma Core feature",
      tagline: ["New goals", "for old favorites."],
      status: "dev",
      version: "",
      progress: null,
      note: "Part of Luma Core.",
      description:
        "Achievements are goals to reach while you play. Luma Core has 44 of its own, for playing, adding games and trying things out. Three 3DS games have more.",
      features: [
        "44 Luma achievements, 475 points",
        "Bronze, Silver, Gold and Platinum",
        "Goals for three 3DS games",
        "RetroAchievements, with your own account",
        "Works without the Internet"
      ],
      stats: [["Achievements", "44"], ["Points", "475"]],
      sections: [
        { h: "See them all in one place", p: "Open Achievements to see every game that has some. L and R sort the list: by system, by the ones you got last, or by how close you are to 100%. It opens without the Internet, too." },
        { h: "44 goals from Luma Core", p: "You get them for playing, filling your library, building My Home and more. They stay on your device, even if you reinstall Luma Core. Their notes wait until you're back on Home." },
        { h: "Three 3DS games have their own", p: "Super Mario 3D Land, New Super Mario Bros. 2 and Mario Kart 7. You see how many you have when the game starts, and a small note shows while you play when you earn one." },
        { h: "More are planned", p: "We want to add more 3DS games, and more goals for these three." },
        { h: "RetroAchievements for older games", p: "RetroAchievements is a free website with goals for older games: Game Boy, Game Boy Color, Game Boy Advance and DS. Sign in with your own account. Hardcore mode is on at first: no cheats and no loading of save states. You can turn it off. What you earn without the Internet is sent later." }
      ],
      guide: [["Achievements and RetroAchievements", "achievements-and-retroachievements"], ["Quick Resume", "quick-resume"], ["Notifications", "notifications"]],
      /* Every Luma Core achievement, as listed in the app: [badge file, name, how to earn it, tier, group] */
      wall: {
        title: "All 44 achievements",
        text: "Every Luma Core achievement has its own badge. The rim shows its tier: Bronze is worth 5 points, Silver 10, Gold 25 and Platinum 50, for 475 in all.",
        items: [
          ["first_ds", "Pocket Classic", "Play your first DS game.", "bronze", "Getting started"],
          ["first_3ds", "Depth Perception", "Play your first 3DS game.", "bronze", "Getting started"],
          ["first_gb", "Cartridge Days", "Play your first Game Boy, Game Boy Color or Game Boy Advance game.", "bronze", "Getting started"],
          ["trifecta", "Three of a Kind", "Play a DS game, a 3DS game and a Game Boy family game.", "silver", "Getting started"],
          ["extra", "Something Extra", "Play Luma's Golden Sun companion or use its Dragon Quest XI patch.", "bronze", "Getting started"],
          ["forged", "Finely Tuned", "Play a Forged game.", "silver", "Getting started"],
          ["time_1h", "Warming Up", "Play for 1 hour in total.", "bronze", "Play time"],
          ["time_10h", "Settling In", "Play for 10 hours in total.", "silver", "Play time"],
          ["time_50h", "Devoted", "Play for 50 hours in total.", "gold", "Play time"],
          ["time_100h", "Luma Legend", "Play for 100 hours in total.", "platinum", "Play time"],
          ["one_5h", "Favorite Spot", "Play one game for 5 hours.", "silver", "Play time"],
          ["one_25h", "True Fan", "Play one game for 25 hours.", "gold", "Play time"],
          ["session_2h", "Marathon", "Play for 2 hours in one go.", "silver", "Play time"],
          ["night_owl", "Night Owl", "Still playing between midnight and 4 a.m.", "bronze", "Play time"],
          ["games_5", "Sampler", "Play 5 different games.", "bronze", "Variety"],
          ["games_25", "Explorer", "Play 25 different games.", "silver", "Variety"],
          ["games_50", "Connoisseur", "Play 50 different games.", "gold", "Variety"],
          ["ds_10", "Dual Screen Devotee", "Play 10 different DS games.", "silver", "Variety"],
          ["n3ds_10", "3D Visionary", "Play 10 different 3DS games.", "silver", "Variety"],
          ["gb_10", "Link Cable", "Play 10 different Game Boy family games.", "silver", "Variety"],
          ["library_100", "Well Stocked", "Have 100 games in your library.", "bronze", "Library"],
          ["library_500", "Archivist", "Have 500 games in your library.", "silver", "Library"],
          ["favorites_5", "Top Picks", "Mark 5 games as favorites.", "bronze", "Library"],
          ["game_info", "Curator", "Edit a game's info or cover.", "bronze", "Library"],
          ["artwork", "Picture Perfect", "Get artwork for a game.", "bronze", "Library"],
          ["home_10", "Home Sweet Home", "Have 10 games and apps on My Home.", "bronze", "My Home"],
          ["home_folder", "Filing System", "Make a folder on My Home.", "bronze", "My Home"],
          ["home_badge", "Badge Collector", "Place a badge on My Home.", "bronze", "My Home"],
          ["theme_install", "New Coat of Paint", "Install a 3DS HOME theme.", "bronze", "Themes"],
          ["theme_build", "Theme Architect", "Build a theme of your own.", "silver", "Themes"],
          ["theme_5", "Theme Collector", "Have 5 themes installed.", "silver", "Themes"],
          ["look", "Personal Touch", "Make Luma Core your own: a theme, dark colors, a palette or your own wallpaper.", "bronze", "Themes"],
          ["system_files", "Console Link", "Set up your 3DS system files.", "silver", "3DS"],
          ["mii", "Mii, Myself", "Make a Mii in Mii Maker.", "silver", "3DS"],
          ["zippass_out", "Pass It On", "Export a Luma Pass for your friends.", "bronze", "3DS"],
          ["zippass_in", "Hello, Stranger", "Import a friend's Luma Pass.", "bronze", "3DS"],
          ["texture_pack", "High Definition", "Play a game with a texture pack.", "silver", "3DS"],
          ["save_state", "Save Anywhere", "Make a save state yourself.", "bronze", "Emulation"],
          ["ra_signin", "Retro Roots", "Sign in to RetroAchievements.", "bronze", "Achievements"],
          ["ra_unlock", "Achievement Hunter", "Earn a RetroAchievements achievement in Luma Core.", "silver", "Achievements"],
          ["game_achievement", "Luma Laurels", "Earn one of Luma Core's in-game 3DS achievements.", "silver", "Achievements"],
          ["completionist", "Shining Star", "Unlock 30 other Luma Core achievements.", "platinum", "Achievements"],
          ["manual", "Read the Manual", "Open a 3DS game's electronic manual.", "bronze", "3DS"],
          ["made_3ds", "It's a 3DS Now!", "Finish all six steps of Make it a 3DS.", "gold", "3DS"]
        ]
      },
      colors: ["#ffc94d", "#d1632f"],
      images: { icon: "img/ui/k_achievements.webp", art: "", after: "img/ui/now_b.webp", before: "", aspect: "1240 / 1080", gallery: [] },
      links: { download: "", source: "" }
    },
    {
      id: "dqxi-english-patch",
      category: "app",
      title: "Dragon Quest XI English Patch",
      platform: "Nintendo 3DS · translation patch",
      tagline: ["Dragon Quest XI: Echoes of an Elusive Age for 3DS, in English.", "Beta: translation in progress."],
      status: "beta",
      version: "v0.1.51",
      progress: null,
      note: "Beta: the English translation is still being worked on. Patchers for Windows, Linux, Steam Deck, macOS and Android; also built into Luma Core.",
      notice: "This is a beta. We are still working on the English translation, so some text is unfinished and will change between versions.",
      description:
        "A beta English translation patch for the Nintendo 3DS version of Dragon Quest XI: Echoes of an Elusive Age, which was only released in Japan. The translation is still in progress. Patch your own copy on a PC, on an Android device with the patcher app, or straight from the Luma Shop inside Luma Core.",
      features: [
        "English text for the Japan-only 3DS release (beta, still in progress)",
        "Android patcher app: patch on the handheld, no PC needed",
        "Built into Luma Core through the Luma Shop",
        "Optional texture pack, downloadable from the Luma Shop",
        "Patchers for Windows, Linux, Steam Deck and macOS"
      ],
      stats: [["Patch", "v0.1.51"], ["Texture pack files", "15,460"], ["Texture pack size", "4.77 GB"]],
      /* Our own video files, played on the page: [file, poster picture, title, line underneath] */
      clips: [
        ["video/dqxi-english-patch-v0.1.44.mp4", "video/dqxi-english-patch-v0.1.44-poster.webp", "The journey so far: v0.1.44", "Two minutes through all three acts in English. The music is an original piece made for the video."]
      ],
      videos: [
        ["JagQnseBXvo", "The English patch in action"],
        ["I9z172vRZDI", "Patching on an Android device"]
      ],
      sections: [
        { h: "New in v0.1.51 (December 25, 2026)", list: [
          "The four Draconian Quest plates (No flee, Can't buy, No Armor, Shy) are English again. They were Japanese in 0.1.49 and 0.1.50.",
          "2D mode: the \"Needs Pep\" bar and the description in the battle Link menu no longer have squashed, overlapping letters.",
          "Includes the shop crash fix from v0.1.50. Patch again with v0.1.51; your save is fine.",
          "We have only seen the new plates in a preview picture. If you play Draconian Quest, a screenshot would be very welcome.",
          "The texture pack still works. The title-screen file for v0.1.51 is in the release and in the Luma Shop's add-on."
        ] },
        { h: "New in v0.1.50 (December 21, 2026)", list: [
          "Crash fix, please update: after buying or selling in a shop, the game could crash at \"Who will carry it?\" when the cursor moved down to Bag. Some of our menu windows had text boxes larger than the game expects; they are back to their original sizes.",
          "Includes everything from v0.1.49."
        ] },
        { h: "New in v0.1.49 (December 20, 2026)", list: [
          "Every picture in the game was checked for Japanese lettering, and the ones still left were redrawn.",
          "17 tutorial and help pictures, from the Start / Resume Adventure menu to poker, slots and the horse race.",
          "The second JACKPOT banner, for the slot machine and roulette, and the opening credits.",
          "Includes everything from v0.1.48."
        ] },
        { h: "New in v0.1.48 (December 10, 2026)", list: [
          "Crash fix, please update: 0.1.47 crashed on a real 3DS after the prison break, when Erik and the hero walk on from the water under Heliodor Castle. Two map pictures had been damaged by a tool bug; both are repaired, the tool is fixed, and every picture, layout and animation in the patch was checked.",
          "Emulators weren't affected, but the fix is in every version. Patch again with v0.1.48; your save is fine.",
          "Texture pack v0.1.2 (the grass fix) is now in the GitHub release too. The pack itself is unchanged; the title-screen file for v0.1.48 is in the release and in the Luma Shop's add-on."
        ] },
        { h: "New in v0.1.47 (November 23, 2026)", list: [
          "Map labels: \"Heliodorian Foothills\" no longer wraps or looks cut off, and a few other long labels are smaller so they fit.",
          "A full scan turned up three more small fixes: Banish, Door of Departure, and the width of some 2D labels.",
          "Repair old save now also fixes the name \"Humphre\" (Vince) that an old save shows in battle.",
          "Includes everything from v0.1.46. Make a new game, or patch again with this version.",
          "The texture pack still works. The title-screen file for v0.1.47 is in the release and in the Luma Shop's add-on."
        ] },
        { h: "New in v0.1.46 (November 17, 2026)", list: [
          "Layout fixes from Sola's level 99 save.",
          "Magic list: the window is wider and the names are smaller, so Holy Protection and Benediction no longer wrap.",
          "Stats screen: the Skills and Equipment Effects pages fit their boxes, and \"Dispels buffs on attack\" now reads \"Dispels buffs on hit\".",
          "Battle skill and spell lists use a smaller font, so long names like Blade of Ultimate Power stay on their row.",
          "The \"Da and Son's House\" map label uses a smaller font.",
          "Includes everything from v0.1.45. Make a new game, or patch again with this version.",
          "The texture pack still works. The title-screen file for v0.1.46 is in the release and in the Luma Shop's add-on."
        ] },
        { h: "New in v0.1.45 (November 16, 2026)", list: [
          "A tester, Sola, played the whole game to 99.9% and every menu of that save was gone through.",
          "More official names: Mortamammoth, End of Time, Friend of Time, Deepest Recesses of the Past and Holy Dragon Protection.",
          "Forge Record: long names fit, and so does the line for items without a recipe.",
          "Monster List: the habitat names fit their box.",
          "Layout fixes on the Link tab, in battle skill lists and on item perk lines.",
          "Includes everything from v0.1.44. Make a new game, or patch again with this version.",
          "The title-screen file for v0.1.45 is included with the release."
        ] },
        { h: "New in v0.1.44 (November 15, 2026)", list: [
          "The English patch now runs through all three acts of the game.",
          "Official names from Sola's testing: Torban, Tenda, Stickle, Tickle, Galapagod, Rom Baro, the Altar of an Elusive Age, the Hall of Remembrance and more.",
          "Fixed the garbled header after Sylvando's Ladies First.",
          "Fixed the altar statue and monument text printing over its box.",
          "Stats screen: the equipment list no longer wraps the +3 of long item names.",
          "Forge Record lists use a smaller font, so long item names are not cut off.",
          "Includes everything from v0.1.43. Make a new game, or patch again with this version.",
          "The texture pack still works, and the title-screen file for v0.1.44 is included with the release."
        ] },
        { h: "Fan translation", p: "This is an unofficial fan translation. It is not affiliated with Square Enix, and you need your own copy of the game." },
        { h: "Built into Luma Core", p: "Once Luma Core is out, you don't need a separate patcher. Open the Luma Shop, go to Homebrew and choose Translation for Dragon Quest XI. It shows Needs your ROM until you point it at your own copy, then Set up builds the English game. It then shows on Home with your 3DS games, and on Forged, the tab for games with extras." },
        { h: "Android patcher app", list: [
          "Install the patcher app, choose your decrypted Japanese `.3ds` or `.cia`, and press Patch.",
          "Choose the output: `.3ds` for emulators such as Azahar, or `.cia` for a 3DS.",
          "It keeps running in the background with a progress notification, and takes about 6 minutes on a Retroid Pocket Duo Lite.",
          "For 64-bit Android devices (arm64). It is not from the Play Store, so Android asks you to allow the install.",
          "Repair an old save fixes saves started on early versions of the patch, after backing up the originals."
        ] },
        { h: "Texture pack", list: [
          "More than 15,000 of the game's pictures, four times as large in each direction. It's made for the English version, so the English menus and banners are sharp, too.",
          "Download and install it from the Luma Shop inside Luma Core, like the other texture packs.",
          "Optional, and for emulators only: it is not needed for the English patch and does nothing on a real 3DS.",
          "Version 4 (December 26, 2026): grass, stone, leaves and sand in 2D mode have their fine patterns back, and the 2D battle grounds and maps are redrawn. Download it here; the GitHub release gets it with the next game patch.",
          "Texture pack v0.1.2 (November 26, 2026): 568 grass, bush and ground textures are back to the game's original look.",
          "Version 2 (November 16, 2026): the 961 small character sprites are redrawn pixel-sharp instead of smoothed by the AI.",
          "Mainly for the game's 3D mode; version 4 brings the 2D mode closer to it. Still a work in progress."
        ] },
        { h: "What you need", p: "Your own decrypted Japanese copy of the game. The patch contains no game data. Keep about twice the game's size free while patching." }
      ],
      guide: [["Luma Shop", "luma-shop"], ["Forged games", "forged-games"]],
      pack: { open: true, file: "dqxi-0004000000199200-v4.zip", size: "4.77 GB", system: "3DS", code: "0004000000199200", sha256: "5a0fb69175c0bba902f74853b5ab17ca14edcfbbc538d2f2cab5500c2788b34d",
        addon: { file: "dqxi-title-0004000000199200-v0.1.51.zip", size: "41 MB", sha256: "0f3d6ee7a2aef4140d7ccbd8e46e34d52310c1bd7b16b3384fa9cc037330f980" } },
      github: "Exhilo62/DQXI-3DS-English-Patch", // the page reads the latest release from here
      /* the last known answer, shown until GitHub gives a newer one; "python make/release.py" renews it before every push */
      last: {"downloads": 4312, "seen": "2026-12-27", "tag": "v0.1.51", "date": "2026-12-25T17:48:24Z", "url": "https://github.com/Exhilo62/DQXI-3DS-English-Patch/releases/tag/v0.1.51", "assets": [{"name": "DQXI_3DS_English_Patch_Linux_v0.1.51.zip", "url": "https://github.com/Exhilo62/DQXI-3DS-English-Patch/releases/download/v0.1.51/DQXI_3DS_English_Patch_Linux_v0.1.51.zip", "size": 3193326}, {"name": "DQXI_3DS_English_Patch_v0.1.51.zip", "url": "https://github.com/Exhilo62/DQXI-3DS-English-Patch/releases/download/v0.1.51/DQXI_3DS_English_Patch_v0.1.51.zip", "size": 16274854}, {"name": "DQXI_English_Patcher_Android_v0.1.51.apk", "url": "https://github.com/Exhilo62/DQXI-3DS-English-Patch/releases/download/v0.1.51/DQXI_English_Patcher_Android_v0.1.51.apk", "size": 25355510}]},
      colors: ["#4a8fe8", "#243a8f"],
      images: { icon: "img/games/icon-dqxi.webp", art: "img/games/dqxi-village.webp", feature: "img/games/dqxi-logo.webp", featureWide: true, after: "img/games/dqxi-title.webp", before: "", aspect: "1500 / 717", gallery: ["img/games/dqxi-church.webp", "img/games/dqxi-battle.webp"] },
      links: { download: "https://github.com/Exhilo62/DQXI-3DS-English-Patch/releases", source: "https://github.com/Exhilo62/DQXI-3DS-English-Patch" }
    }
  ]
};
