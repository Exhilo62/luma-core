/*
  LUMA CORE — credits
  -------------------
  Everything on the Credits page comes from this file.

  To thank a person, add a line to the "people" list:
      ["Their name", "What they did", "https://their-link (or leave as \"\")"],

  To credit a project, add a line to a group's items:
      ["Name", "Who made it", "What it is used for", "https://link"],
*/
window.LUMA_CREDITS = {
  /* People who helped directly: testers, contributors, artists, translators. */
  people: [
    // ["Name", "What they did", "https://link"],
  ],
  peopleNote:
    "Thank you to everyone who tests Luma Core, reports problems and suggests ideas. Your feedback shapes every pack, companion and feature.",

  groups: [
    {
      title: "The emulators Luma Core is built on",
      icon: "ui/s_games",
      intro: "Luma Core plays your games using these open-source emulators.",
      items: [
        ["melonDS", "melonDS team", "The emulator that runs your DS games, and the heart of Luma Core", "https://github.com/melonDS-emu/melonDS"],
        ["Azahar", "Azahar team, building on Citra", "The emulator that runs your 3DS games", "https://github.com/azahar-emu/azahar"],
        ["mGBA", "endrift", "The emulator that runs your Game Boy, Game Boy Color and Game Boy Advance games", "https://github.com/mgba-emu/mgba"],
        ["Dolphin", "Dolphin team", "Small building blocks that help DS games run fast", "https://github.com/dolphin-emu/dolphin"],
        ["dynarmic and mcl", "Azahar team and contributors", "Translates what a 3DS game says into the language of your handheld's processor", "https://github.com/azahar-emu/dynarmic"],
        ["Teakra", "Weiyi Wang", "Acts like the DSi's sound chip, so DSi sound plays as it should", "https://github.com/wwylele/teakra"],
        ["libadrenotools", "Billy Laws", "Lets you use another graphics driver for a 3DS game", "https://github.com/bylaws/libadrenotools"],
        ["rcheevos", "RetroAchievements", "Checks while you play whether you have earned an achievement", "https://github.com/RetroAchievements/rcheevos"],
        ["Eden Duo", "igawa6 and the Eden Emulator Project", "Runs Switch games right away, with something useful on the second screen", "https://github.com/igawa6/eden-duo"],
        ["Peanuts Native", "igawa6", "Turns a Switch game into an Android version, right on your handheld", "https://github.com/igawa6/peanuts-native"],
        ["Banana Native, nxnative", "seedds and contributors", "The project that Peanuts Native grew out of", "https://github.com/seedds/nxnative"],
        ["azahar-rf", "rfandango", "Mods that make 3DS games move more smoothly, and a faster way to draw them", "https://github.com/rfandango/azahar-rf"],
        ["Peel 3DS", "ievy3", "Makes 3DS games look sharper when they are enlarged, and stop less often", "https://github.com/ievy3/Peel-3DS"],
        ["lsfg-vk", "PancakeTAS and contributors", "Draws extra pictures in between, so Switch games can look smoother", "https://github.com/PancakeTAS/lsfg-vk"]
      ]
    },
    {
      title: "Second screens",
      icon: "ui/s_comp_big",
      intro: "Maps, status pages and companions on the bottom screen, by the people who made them.",
      items: [
        ["GBA DS", "kyannon, with game profiles by cmyksoda and others", "Maps, your party and more on the second screen, for Game Boy Advance games", "https://github.com/kyannon/gba-ds"],
        ["GBA Duo", "khumam", "Second screens made for one game each, for Game Boy and Game Boy Advance games", "https://github.com/khumam/gba-duo"],
        ["Eden Duo companions", "igawa6", "Maps and more on the second screen, for Switch games", "https://github.com/igawa6/eden-duo-companions"]
      ]
    },
    {
      title: "The Home screen, Luma apps and extras",
      icon: "ui/b_house",
      intro: "Projects and references behind the launcher and its features.",
      items: [
        ["SPICA", "gdkchan", "Showed us how the moving 3D pictures of 3DS games are made, so Home can play them", "https://github.com/gdkchan/SPICA"],
        ["3dbrew and GBATEK", "their contributors", "Explain how 3DS and DSi games store their moving pictures and icons", ""],
        ["pret/pokecrystal", "the pret team", "Explains how Pokémon Crystal works inside, which our second screen for it needs", "https://github.com/pret/pokecrystal"],
        ["AzaharPlus ZipPass", "AzaharPlus", "The idea and pass file layout that Luma Pass follows, so passes trade both ways", ""],
        ["ThemePlaza", "ThemePlaza and every theme author", "The 3DS themes, badges and splash screens you can use in Luma Themes", "https://themeplaza.art"],
        ["Themezer", "Themezer and every theme author", "More 3DS themes you can download in Luma Themes", "https://themezer.net/3ds/themes"],
        ["3DS homebrew", "EstebanPdN", "The 3DS homebrew in the Luma Shop, from A Link to the Past 3DS to Forge Store", "https://github.com/EstebanPdN"],
        ["Graphics drivers", "Balemuni (Leon), K11MCH1, MrPurple666, StevenMXZ, whitebelyash and Weab-chan", "The Turnip drivers you can pick in the Luma Shop", ""],
        ["FlatUX icons", "the libretro community", "Icons for the systems, when your theme has none of its own (CC BY 4.0)", "https://github.com/libretro/retroarch-assets"],
        ["SDL2", "the SDL team", "Opens the window, sound and buttons of our Golden Sun - Dual Screen Companion", "https://www.libsdl.org"]
      ]
    },
    {
      title: "Texture packs",
      icon: "ui/s_packs",
      intro: "Our packs are upscaled from each game's own textures. The other packs in the Luma Shop belong to the people who made them.",
      items: [
        ["Real-ESRGAN", "Xintao Wang and contributors", "The program we use to enlarge a game's pictures for our texture packs", "https://github.com/xinntao/Real-ESRGAN"],
        ["stb_image", "Sean Barrett", "Opens the pictures of a texture pack while you play", "https://github.com/nothings/stb"]
      ]
    },
    {
      title: "Dragon Quest XI English patch",
      icon: "games/icon-dqxi-stk",
      intro: "What our English translation of the 3DS game is built with.",
      items: [
        ["dqxi-format-tools", "Kenzie-1377", "Tools that open the game's files. The patch and its patcher build on them", ""],
        ["Official English names", "Square Enix's localization team", "We use the official English names for people, places and items wherever there is one", ""],
        ["Apache Commons Compress", "The Apache Software Foundation", "Packs and unpacks files inside the patcher", "https://commons.apache.org/proper/commons-compress/"]
      ]
    },
    {
      title: "Data and services",
      icon: "ui/s_web",
      intro: "Luma Core only contacts these when you use the feature that needs them.",
      items: [
        ["RetroAchievements", "RetroAchievements.org", "The achievements you can earn in your games, and their badges", "https://retroachievements.org"],
        ["libretro-thumbnails", "the libretro community", "Covers, logos and pictures for your games", "https://github.com/libretro-thumbnails"],
        ["GameTDB", "GameTDB.com", "Game information, and DS and 3DS covers and cartridge labels", "https://www.gametdb.com"],
        ["ScreenScraper", "ScreenScraper.fr", "Descriptions, covers, logos and pictures for your games", "https://www.screenscraper.fr"],
        ["SteamGridDB", "SteamGridDB and its artists", "Covers, backgrounds, logos and icons, drawn by many artists", "https://www.steamgriddb.com"]
      ]
    },
    {
      title: "The games",
      icon: "ui/k_dscart",
      intro: "None of this exists without the games themselves. Every game, character, name and piece of original artwork belongs to its makers.",
      items: [
        ["The Legend of Legacy and The Alliance Alive", "FuRyu, published in the West by Atlus", "", "", "legacy alliance"],
        ["Final Fantasy Explorers and Dragon Quest XI: Echoes of an Elusive Age", "Square Enix", "", "", "ffe dqxi"],
        ["7th Dragon III Code: VFD", "Sega", "", "", "7d3"],
        ["Code Name: S.T.E.A.M.", "Intelligent Systems and Nintendo", "", "", "steam"],
        ["Ever Oasis", "Grezzo and Nintendo", "", "", "everoasis"],
        ["Pokémon HeartGold, Pokémon SoulSilver, Pokémon Platinum, Pokémon Black and Pokémon White", "Game Freak, Nintendo and The Pokémon Company", "", "", "heartgold soulsilver platinum black white"],
        ["Mario Kart DS", "Nintendo", "", "", "mariokartds"]
      ]
    }
  ],

  /* Smaller libraries shipped inside Luma Core. */
  libraries: [
    "FatFs (ChaN)", "tiny-AES-c", "xxHash (Yann Collet)", "blip_buf", "SHA-1 (Steve Reid)", "Boost", "Crypto++ (Wei Dai)", "{fmt}",
    "cubeb (Mozilla)", "ENet", "inih", "lodepng", "microtar", "FAAD2", "SoundTouch", "Zstandard", "LibreSSL", "glad", "AndroidX", "Kotlin"
  ],

  license:
    "Luma Core is free software under the GNU General Public License v3, the license of melonDS, which it is built on. All of its source code will be public together with the first beta. Each project above keeps its own license. The full list, with licenses, is also inside the app under System Settings › About › Credits.",
  made:
    "Luma Core is a fan project. It is not affiliated with or endorsed by Nintendo or any game publisher, and it includes no games. Parts of the project are made with AI assistance, including the upscaling of texture packs."
};
