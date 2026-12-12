(() => {
  const VERSION_CONFIG = {
    v2: {
      label: "v2.0",
      mobileLabel: "v2 (Clean-Room)",
      themesBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Themes@refs/heads/v2/",
      coreBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Solunar@refs/heads/v2/theme/",
      addonsBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Addons@refs/heads/v2/",
      rawThemesBase: "https://raw.githubusercontent.com/solunarofcl/Themes/v2/",
      rawCoreBase: "https://raw.githubusercontent.com/solunarofcl/Solunar/v2/theme/",
      rawAddonsBase: "https://raw.githubusercontent.com/solunarofcl/Addons/v2/",
      cloneCmd: "git clone -b v2 https://github.com/solunarofcl/Solunar.git\ncd Solunar\nnpm install\nnpm run build",
      eyebrow: "v2 Clean-Room Glassmorphism \u00b7 Vencord \u00b7 Vesktop \u00b7 BetterDiscord",
      activity: "Building Solunar v2",
      embedTitle: "Solunar Framework v2.0",
      footerHtml:
        '<strong>Solunar v2</strong> by <a href="https://github.com/frozenofcl" target="_blank" rel="noopener">frozenofcl</a> &middot; Clean-room MIT License &middot; <a href="https://github.com/solunarofcl/Solunar/tree/v2" target="_blank" rel="noopener">v2 Branch</a>'
    },
    v1: {
      label: "v1.0",
      mobileLabel: "v1 (Legacy)",
      themesBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Themes@main/",
      coreBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Solunar@main/theme/",
      addonsBase: "https://cdn.jsdelivr.net/gh/solunarofcl/Addons@main/",
      rawThemesBase: "https://raw.githubusercontent.com/solunarofcl/Themes/main/",
      rawCoreBase: "https://raw.githubusercontent.com/solunarofcl/Solunar/main/theme/",
      rawAddonsBase: "https://raw.githubusercontent.com/solunarofcl/Addons/main/",
      cloneCmd: "git clone https://github.com/solunarofcl/Solunar.git\ncd Solunar\nnpm install\nnpm run build",
      eyebrow: "Legacy v1 \u00b7 Vencord \u00b7 Vesktop \u00b7 BetterDiscord \u00b7 Zero ClearVision CDN",
      activity: "Editing Solunar v1",
      embedTitle: "Solunar Framework v1.0",
      footerHtml:
        '<strong>Solunar v1</strong> by <a href="https://github.com/frozenofcl" target="_blank" rel="noopener">frozenofcl</a> &middot; MIT License &middot; Core adapted from <a href="https://github.com/ClearVision/ClearVision-v7" target="_blank" rel="noopener">ClearVision v7</a> (Apache-2.0)'
    }
  };
  const ASSETS_IMG_BASE = "https://raw.githubusercontent.com/solunarofcl/Assets/main/images/";
  let activeVersion = "v2";

  function getVer() {
    return VERSION_CONFIG[activeVersion] || VERSION_CONFIG.v2;
  }

  const DEFAULT_HOME_ICON =
    'url("data:image/svg+xml,%3Csvg%20fill%3D%22%23FFFFFF%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M19.3529746%2C6.6495336%20C19.3529746%2C6.6495336%2021.7924662%2C11.032553%2021.7924662%2C16.4386778%20C21.7924662%2C16.4386778%2020.3621857%2C18.8861333%2016.6198358%2C19%20C16.6198358%2C19%2016.0157664%2C18.2739306%2015.5092969%2C17.6373278%20C17.7346108%2C17.0185167%2018.5728524%2C15.6375445%2018.5728524%2C15.6375445%20C17.8725385%2C16.0926723%2017.2128913%2C16.4095334%2016.6186497%2C16.6343862%20C15.7732914%2C16.9825945%2014.9499608%2C17.2169361%2014.1559442%2C17.3623195%20C12.5348692%2C17.6612195%2011.0420637%2C17.5885278%209.76496094%2C17.353%20C8.80200819%2C17.1749139%207.96241098%2C16.90465%207.27836377%2C16.6304889%20C6.88965823%2C16.4829028%206.47248601%2C16.2926167%206.03362491%2C16.0521751%20C5.97804714%2C16.0221834%205.92518047%2C15.9937167%205.87638047%2C15.9660973%20C5.85079436%2C15.951864%205.82639436%2C15.9389862%205.80199436%2C15.9240751%20C5.49970548%2C15.7519195%205.33466659%2C15.6375445%205.33466659%2C15.6375445%20C5.33466659%2C15.6375445%206.14884713%2C16.9797139%208.30350264%2C17.6117417%20C7.79296654%2C18.2537667%207.17279989%2C19%207.17279989%2C19%20C3.43044997%2C18.8861333%202%2C16.4386778%202%2C16.4386778%20C2%2C11.032553%204.43813606%2C6.6495336%204.43813606%2C6.6495336%20C6.87881378%2C4.8285142%209.19088318%2C4.88612531%209.19088318%2C4.88612531%20L9.3655804%2C5.08386697%20C6.30863324%2C5.95328639%204.91766383%2C7.29155859%204.91766383%2C7.29155859%20C4.91766383%2C7.29155859%205.28196937%2C7.0822947%205.92365547%2C6.81152249%20C7.74298043%2C6.01903084%209.17597207%2C5.80570029%209.76902761%2C5.7489364%20C9.8639165%2C5.73538084%209.95728038%2C5.72097807%2010.0535248%2C5.70877807%20C11.0950998%2C5.5781364%2012.2517276%2C5.5415364%2013.4801998%2C5.67844751%20C15.0892442%2C5.85856695%2016.8231691%2C6.33656972%2018.5850524%2C7.29155859%20C18.5850524%2C7.29155859%2017.2537274%2C6.02580861%2014.3633442%2C5.15621974%20L14.6003969%2C4.88612531%20C14.6003969%2C4.88612531%2016.9136525%2C4.8285142%2019.3529746%2C6.6495336%20Z%20M14.9835861%2C14.854549%20C15.9424722%2C14.854549%2016.7185277%2C14.0222379%2016.7185277%2C12.9948963%20C16.7185277%2C11.9684018%2015.9424722%2C11.1359213%2014.9835861%2C11.1359213%20C14.0260555%2C11.1359213%2013.25%2C11.9684018%2013.25%2C12.9948963%20C13.25%2C14.0222379%2014.0260555%2C14.854549%2014.9835861%2C14.854549%20Z%20M8.73511107%2C14.854549%20C9.69264161%2C14.854549%2010.4686971%2C14.0222379%2010.4686971%2C12.9948963%20C10.4686971%2C11.9684018%209.69264161%2C11.1359213%208.73511107%2C11.1359213%20C7.77605554%2C11.1359213%207%2C11.9684018%207%2C12.9948963%20C7%2C14.0222379%207.77605554%2C14.854549%208.73511107%2C14.854549%20Z%22/%3E%3C/svg%3E")';

  const THEMES = [
    {
      id: "StarlitBonsai",
      name: "Starlit Bonsai",
      file: "StarlitBonsai.css",
      imageName: "StarlitBonsai.jpg",
      image: "images/StarlitBonsai.jpg",
      tone: "cosmic",
      uiAccent: "#6b8ec4",
      uiHover: "#4f70a6",
      main: "#6b8ec4",
      hover: "#4f70a6",
      unread: "#8eb0e3",
      success: "#48b88a",
      danger: "#d9535f",
      brightness: 0.95,
      contrast: 1.06,
      saturate: 1.1,
      blur: 10,
      desc: "Deep indigo Milky Way sky over a calm bonsai rock reflection."
    },
    {
      id: "MidnightStarfield",
      name: "Midnight Starfield",
      file: "MidnightStarfield.css",
      imageName: "MidnightStarfield.jpg",
      image: "images/MidnightStarfield.jpg",
      tone: "cosmic",
      uiAccent: "#6173db",
      uiHover: "#4454b5",
      main: "#4c5ec7",
      hover: "#34449e",
      unread: "#93a4ff",
      success: "#4bb88f",
      danger: "#db566e",
      brightness: 1.02,
      contrast: 1.08,
      saturate: 1.12,
      blur: 9,
      desc: "Deep indigo cosmos dusted with sharp silver-blue starlight."
    },
    {
      id: "AbyssalWaves",
      name: "Abyssal Waves",
      file: "AbyssalWaves.css",
      imageName: "AbyssalWaves.jpg",
      image: "images/AbyssalWaves.jpg",
      tone: "cosmic",
      uiAccent: "#476ff5",
      uiHover: "#2c50cf",
      main: "#305bf0",
      hover: "#1e41bf",
      unread: "#7899ff",
      success: "#47bf93",
      danger: "#e3546e",
      brightness: 1.02,
      contrast: 1.1,
      saturate: 1.15,
      blur: 9,
      desc: "Electric cobalt waves rippling beneath a dark star-dusted night sky."
    },
    {
      id: "CobaltPrism",
      name: "Cobalt Prism",
      file: "CobaltPrism.css",
      imageName: "CobaltPrism.jpg",
      image: "images/CobaltPrism.jpg",
      tone: "cosmic",
      uiAccent: "#4b79ff",
      uiHover: "#2f5ad6",
      main: "#3869f5",
      hover: "#234bc4",
      unread: "#82a4ff",
      success: "#46bf96",
      danger: "#e65070",
      brightness: 0.94,
      contrast: 1.08,
      saturate: 1.12,
      blur: 10,
      desc: "Sculpted midnight geometry rim-lit in electric cobalt and violet glow."
    },
    {
      id: "CelestialSpires",
      name: "Celestial Spires",
      file: "CelestialSpires.css",
      imageName: "CelestialSpires.jpg",
      image: "images/CelestialSpires.jpg",
      tone: "cosmic",
      uiAccent: "#4a9cf2",
      uiHover: "#317bc9",
      main: "#4a9cf2",
      hover: "#317bc9",
      unread: "#8cc5ff",
      success: "#47bd96",
      danger: "#e05a6d",
      brightness: 0.86,
      contrast: 1.06,
      saturate: 1.12,
      blur: 10,
      desc: "Floating sky citadels above sunlit indigo clouds and golden starlight."
    },
    {
      id: "CobaltStorm",
      name: "Cobalt Storm",
      file: "CobaltStorm.css",
      imageName: "CobaltStorm.jpg",
      image: "images/CobaltStorm.jpg",
      tone: "cosmic",
      uiAccent: "#1f87d6",
      uiHover: "#1667a8",
      main: "#1f87d6",
      hover: "#1667a8",
      unread: "#56b5f5",
      success: "#46bd8e",
      danger: "#d9526b",
      brightness: 0.82,
      contrast: 1.08,
      saturate: 1.1,
      blur: 10,
      desc: "Electric cobalt storm clouds colliding with violet-white lightning."
    },
    {
      id: "LunarAscent",
      name: "Lunar Ascent",
      file: "LunarAscent.css",
      imageName: "LunarAscent.jpg",
      image: "images/LunarAscent.jpg",
      tone: "cosmic",
      uiAccent: "#4e80e0",
      uiHover: "#325eb5",
      main: "#3b6fd4",
      hover: "#2751a6",
      unread: "#87b0ff",
      success: "#4bb88e",
      danger: "#de596a",
      brightness: 0.86,
      contrast: 1.06,
      saturate: 1.08,
      blur: 10,
      desc: "Full moon rising beside a snow-dusted blue peak at cobalt twilight."
    },
    {
      id: "CeruleanBloom",
      name: "Cerulean Bloom",
      file: "CeruleanBloom.css",
      imageName: "CeruleanBloom.jpg",
      image: "images/CeruleanBloom.jpg",
      tone: "cosmic",
      uiAccent: "#3390e3",
      uiHover: "#1c6eb8",
      main: "#1f7fd6",
      hover: "#145fa3",
      unread: "#6ebaf7",
      success: "#47bd90",
      danger: "#de5468",
      brightness: 0.8,
      contrast: 1.06,
      saturate: 1.08,
      blur: 11,
      desc: "Sculpted sapphire and ice-blue silk ribbons layered in clean light."
    },
    {
      id: "AzureBreeze",
      name: "Azure Breeze",
      file: "AzureBreeze.css",
      imageName: "AzureBreeze.jpg",
      image: "images/AzureBreeze.jpg",
      tone: "cosmic",
      uiAccent: "#3aaaf2",
      uiHover: "#2387c9",
      main: "#2a9de8",
      hover: "#1b7bbd",
      unread: "#78ccff",
      success: "#47bf8f",
      danger: "#e0556a",
      brightness: 0.82,
      contrast: 1.06,
      saturate: 1.1,
      blur: 10,
      desc: "Radiant azure wind-swept sky lit by drifting golden paper lanterns."
    },
    {
      id: "CeruleanDrift",
      name: "Cerulean Drift",
      file: "CeruleanDrift.css",
      imageName: "CeruleanDrift.jpg",
      image: "images/CeruleanDrift.jpg",
      tone: "cosmic",
      uiAccent: "#54aff5",
      uiHover: "#3389cf",
      main: "#3b9ae8",
      hover: "#2678bd",
      unread: "#8fd0ff",
      success: "#46bd8e",
      danger: "#e86472",
      brightness: 0.76,
      contrast: 1.06,
      saturate: 1.08,
      blur: 11,
      desc: "Bioluminescent coral-tinted jellyfish drifting through bright cerulean blue."
    },
    {
      id: "HydroSanctuary",
      name: "Hydro Sanctuary",
      file: "HydroSanctuary.css",
      imageName: "HydroSanctuary.jpg",
      image: "images/HydroSanctuary.jpg",
      tone: "cosmic",
      uiAccent: "#5bc1eb",
      uiHover: "#3b9cc7",
      main: "#4cb4e0",
      hover: "#318fb8",
      unread: "#94dcfa",
      success: "#4cc499",
      danger: "#e35d6e",
      brightness: 0.82,
      contrast: 1.06,
      saturate: 1.1,
      blur: 10,
      desc: "Translucent aqua-cyan currents and glowing ocean bubbles in serene depth."
    },
    {
      id: "AuroraNebula",
      name: "Aurora Nebula",
      file: "AuroraNebula.css",
      imageName: "AuroraNebula.jpg",
      image: "images/AuroraNebula.jpg",
      tone: "cosmic",
      uiAccent: "#24bdb1",
      uiHover: "#189188",
      main: "#1fa89e",
      hover: "#158078",
      unread: "#6be3d7",
      success: "#4ec98c",
      danger: "#de5966",
      brightness: 0.86,
      contrast: 1.08,
      saturate: 1.14,
      blur: 10,
      desc: "Jade-emerald and turquoise cosmic dust billowing through deep space."
    },
    {
      id: "EmeraldBloom",
      name: "Emerald Bloom",
      file: "EmeraldBloom.css",
      imageName: "EmeraldBloom.jpg",
      image: "images/EmeraldBloom.jpg",
      tone: "vivid",
      uiAccent: "#4ca366",
      uiHover: "#367d4c",
      main: "#4ca366",
      hover: "#367d4c",
      unread: "#76c98e",
      success: "#62c47c",
      danger: "#d45555",
      brightness: 0.88,
      contrast: 1.08,
      saturate: 1.12,
      blur: 10,
      desc: "Luminous jade-emerald flower emerging from deep botanical shadow."
    },
    {
      id: "SolsticePine",
      name: "Solstice Pine",
      file: "SolsticePine.css",
      imageName: "SolsticePine.jpg",
      image: "images/SolsticePine.jpg",
      tone: "cosmic",
      uiAccent: "#d9aa64",
      uiHover: "#b38645",
      main: "#cfa05b",
      hover: "#a87d3e",
      unread: "#f5d396",
      success: "#53b888",
      danger: "#d6565a",
      brightness: 0.96,
      contrast: 1.06,
      saturate: 1.08,
      blur: 10,
      desc: "Lone golden-lit evergreen glowing on a quiet midnight snow ridge."
    },
    {
      id: "GoldenMirage",
      name: "Golden Mirage",
      file: "GoldenMirage.css",
      imageName: "GoldenMirage.jpg",
      image: "images/GoldenMirage.jpg",
      tone: "vivid",
      uiAccent: "#c99b52",
      uiHover: "#a87e3b",
      main: "#c99b52",
      hover: "#a87e3b",
      unread: "#f0ca86",
      success: "#5ca676",
      danger: "#c9524b",
      brightness: 0.76,
      contrast: 1.05,
      saturate: 1.06,
      blur: 10,
      desc: "Warm desert sand dunes reflected in a golden oasis lake."
    },
    {
      id: "IvoryDaisy",
      name: "Ivory Daisy",
      file: "IvoryDaisy.css",
      imageName: "IvoryDaisy.jpg",
      image: "images/IvoryDaisy.jpg",
      tone: "mono",
      uiAccent: "#de9959",
      uiHover: "#b5753b",
      main: "#d48f50",
      hover: "#ad6e36",
      unread: "#f5c18e",
      success: "#56ad7e",
      danger: "#cf5955",
      brightness: 0.74,
      contrast: 1.05,
      saturate: 1.04,
      blur: 12,
      desc: "Soft ivory-white daisy petals with warm amber cores in frosted light."
    },
    {
      id: "SolarNebula",
      name: "Solar Nebula",
      file: "SolarNebula.css",
      imageName: "SolarNebula.jpg",
      image: "images/SolarNebula.jpg",
      tone: "vivid",
      uiAccent: "#f28852",
      uiHover: "#cc6533",
      main: "#ec7b44",
      hover: "#c25c2b",
      unread: "#ffb17a",
      success: "#54bd8a",
      danger: "#e6535c",
      brightness: 0.88,
      contrast: 1.08,
      saturate: 1.14,
      blur: 10,
      desc: "Ember-gold and violet-blue galactic clouds colliding across deep space."
    },
    {
      id: "CrimsonStealth",
      name: "Crimson Stealth",
      file: "CrimsonStealth.css",
      imageName: "CrimsonStealth.jpg",
      image: "images/CrimsonStealth.jpg",
      tone: "mono",
      uiAccent: "#c92830",
      uiHover: "#9c1920",
      main: "#a8181f",
      hover: "#7d0f15",
      unread: "#eb4d55",
      success: "#4fb37c",
      danger: "#f0353e",
      brightness: 1.06,
      contrast: 1.12,
      saturate: 1.12,
      blur: 9,
      desc: "Stealth dragon emblem etched in blood crimson over pitch-black obsidian."
    },
    {
      id: "CrimsonRose",
      name: "Crimson Rose",
      file: "CrimsonRose.css",
      imageName: "CrimsonRose.jpg",
      image: "images/CrimsonRose.jpg",
      tone: "vivid",
      uiAccent: "#d43345",
      uiHover: "#a8202f",
      main: "#b51d2e",
      hover: "#8c1422",
      unread: "#df5464",
      success: "#54ad7d",
      danger: "#e63946",
      brightness: 0.92,
      contrast: 1.12,
      saturate: 1.15,
      blur: 10,
      desc: "Selective-color blood-crimson rose against matte noir monochrome."
    },
    {
      id: "ScarletHighlands",
      name: "Scarlet Highlands",
      file: "ScarletHighlands.css",
      imageName: "ScarletHighlands.jpg",
      image: "images/ScarletHighlands.jpg",
      tone: "vivid",
      uiAccent: "#d93846",
      uiHover: "#ad232f",
      main: "#c92a38",
      hover: "#9c1b26",
      unread: "#f26b77",
      success: "#4fb587",
      danger: "#eb4452",
      brightness: 0.9,
      contrast: 1.1,
      saturate: 1.14,
      blur: 10,
      desc: "Crimson autumn foliage winding beside a glacier valley and slate peaks."
    },
    {
      id: "NocturneLily",
      name: "Nocturne Lily",
      file: "NocturneLily.css",
      imageName: "NocturneLily.jpg",
      image: "images/NocturneLily.jpg",
      tone: "vivid",
      uiAccent: "#d9467f",
      uiHover: "#b03063",
      main: "#d9467f",
      hover: "#b03063",
      unread: "#f27aa8",
      success: "#54bd8c",
      danger: "#f05265",
      brightness: 0.86,
      contrast: 1.08,
      saturate: 1.14,
      blur: 10,
      desc: "Dew-kissed magenta-orchid lily glowing against obsidian black."
    },
    {
      id: "VaporwaveSunset",
      name: "Vaporwave Sunset",
      file: "VaporwaveSunset.css",
      imageName: "VaporwaveSunset.jpg",
      image: "images/VaporwaveSunset.jpg",
      tone: "vivid",
      uiAccent: "#ff4785",
      uiHover: "#cf2962",
      main: "#f53878",
      hover: "#c72059",
      unread: "#ff85ad",
      success: "#4bc99c",
      danger: "#ff3d57",
      brightness: 0.88,
      contrast: 1.08,
      saturate: 1.14,
      blur: 10,
      desc: "Neon magenta-amber retro sun sinking behind silhouetted island palms."
    },
    {
      id: "NeonMultiverse",
      name: "Neon Multiverse",
      file: "NeonMultiverse.css",
      imageName: "NeonMultiverse.jpg",
      image: "images/NeonMultiverse.jpg",
      tone: "vivid",
      uiAccent: "#e8486e",
      uiHover: "#bd2c4e",
      main: "#d6365c",
      hover: "#ab2243",
      unread: "#ff7597",
      success: "#47c49a",
      danger: "#f54257",
      brightness: 0.82,
      contrast: 1.08,
      saturate: 1.12,
      blur: 10,
      desc: "Neon magenta-crimson leap across a holographic cyan skyline."
    },
    {
      id: "RosewoodHorizon",
      name: "Rosewood Horizon",
      file: "RosewoodHorizon.css",
      imageName: "RosewoodHorizon.jpg",
      image: "images/RosewoodHorizon.jpg",
      tone: "vivid",
      uiAccent: "#f07390",
      uiHover: "#c9536e",
      main: "#e66885",
      hover: "#bf4964",
      unread: "#ffa3b8",
      success: "#59bd92",
      danger: "#f04f62",
      brightness: 0.84,
      contrast: 1.06,
      saturate: 1.1,
      blur: 10,
      desc: "Heart-crowned silhouette tree bathed in dusty coral-rose twilight."
    },
    {
      id: "PrismaticPeaks",
      name: "Prismatic Peaks",
      file: "PrismaticPeaks.css",
      imageName: "PrismaticPeaks.jpg",
      image: "images/PrismaticPeaks.jpg",
      tone: "vivid",
      uiAccent: "#f5788d",
      uiHover: "#cf556a",
      main: "#f06c82",
      hover: "#c94d62",
      unread: "#ffa3b2",
      success: "#3bb59c",
      danger: "#f04d63",
      brightness: 0.8,
      contrast: 1.06,
      saturate: 1.08,
      blur: 10,
      desc: "Layered teal and amethyst mountain ridges under a coral-gold sunrise."
    },
    {
      id: "LunarDunes",
      name: "Lunar Dunes",
      file: "LunarDunes.css",
      imageName: "LunarDunes.jpg",
      image: "images/LunarDunes.jpg",
      tone: "mono",
      uiAccent: "#b59b9e",
      uiHover: "#8f777a",
      main: "#9e8688",
      hover: "#7d6769",
      unread: "#d9c0c2",
      success: "#63ab84",
      danger: "#cc5c62",
      brightness: 0.74,
      contrast: 1.06,
      saturate: 0.95,
      blur: 12,
      desc: "Pale full moon suspended over charcoal and blush-taupe dunes."
    },
    {
      id: "TwilightDunes",
      name: "Twilight Dunes",
      file: "TwilightDunes.css",
      imageName: "TwilightDunes.jpg",
      image: "images/TwilightDunes.jpg",
      tone: "mono",
      uiAccent: "#a8849a",
      uiHover: "#856378",
      main: "#8f6d82",
      hover: "#6e4f63",
      unread: "#d1afc4",
      success: "#5cb38a",
      danger: "#cf5b6c",
      brightness: 0.88,
      contrast: 1.06,
      saturate: 1.04,
      blur: 10,
      desc: "Minimalist rolling dusk hills and pale moon mirrored in glassy water."
    },
    {
      id: "VioletTempest",
      name: "Violet Tempest",
      file: "VioletTempest.css",
      imageName: "VioletTempest.jpg",
      image: "images/VioletTempest.jpg",
      tone: "cosmic",
      uiAccent: "#a668a3",
      uiHover: "#844d81",
      main: "#a668a3",
      hover: "#844d81",
      unread: "#d194ce",
      success: "#54b88e",
      danger: "#e05375",
      brightness: 0.9,
      contrast: 1.08,
      saturate: 1.14,
      blur: 10,
      desc: "Violet-orchid lightning arcing across towering midnight storm clouds."
    },
    {
      id: "LavenderSilhouette",
      name: "Lavender Silhouette",
      file: "LavenderSilhouette.css",
      imageName: "LavenderSilhouette.jpg",
      image: "images/LavenderSilhouette.jpg",
      tone: "vivid",
      uiAccent: "#9c8ae0",
      uiHover: "#7866bd",
      main: "#8c79c8",
      hover: "#6b59a8",
      unread: "#c4b5f5",
      success: "#59bf96",
      danger: "#e05c7a",
      brightness: 0.8,
      contrast: 1.06,
      saturate: 1.08,
      blur: 10,
      desc: "Minimalist lilac anime portrait framed in deep violet-indigo shadow."
    },
    {
      id: "IridescentGlass",
      name: "Iridescent Glass",
      file: "IridescentGlass.css",
      imageName: "IridescentGlass.jpg",
      image: "images/IridescentGlass.jpg",
      tone: "cosmic",
      uiAccent: "#769ed9",
      uiHover: "#567cb5",
      main: "#648bc6",
      hover: "#496ea6",
      unread: "#9cc0f2",
      success: "#4fb891",
      danger: "#d95b6c",
      brightness: 0.78,
      contrast: 1.06,
      saturate: 1.06,
      blur: 11,
      desc: "Luminous silver-azure glass arcs glowing across frosted pearl light."
    },
    {
      id: "AstralAstrolabe",
      name: "Astral Astrolabe",
      file: "AstralAstrolabe.css",
      imageName: "AstralAstrolabe.jpg",
      image: "images/AstralAstrolabe.jpg",
      tone: "mono",
      uiAccent: "#a1b0cc",
      uiHover: "#7b89a6",
      main: "#8c9bb8",
      hover: "#687691",
      unread: "#dce4f5",
      success: "#59b38b",
      danger: "#cf5763",
      brightness: 1.08,
      contrast: 1.15,
      saturate: 1,
      blur: 8,
      desc: "Fine silver celestial star-chart geometry against pure obsidian void."
    },
    {
      id: "ObsidianPeak",
      name: "Obsidian Peak",
      file: "ObsidianPeak.css",
      imageName: "ObsidianPeak.jpg",
      image: "images/ObsidianPeak.jpg",
      tone: "mono",
      uiAccent: "#9aa1ad",
      uiHover: "#757c87",
      main: "#7d838e",
      hover: "#5c616b",
      unread: "#f0f2f5",
      success: "#5ea882",
      danger: "#c94b4b",
      brightness: 0.9,
      contrast: 1.08,
      saturate: 0,
      blur: 10,
      desc: "Stark monochrome mountain peak rising above rippled obsidian sand dunes."
    }
  ];

  function getModules() {
    const v = getVer();
    const isV2 = activeVersion === "v2";
    return [
      {
        name: "theme/main.css",
        localHref: isV2 ? "theme/main.css" : `${v.rawCoreBase}main.css`,
        downloadable: isV2,
        cdnUrl: `${v.coreBase}main.css`,
        desc: isV2 ? "Clean-room glassmorphism & dc() layout" : "Legacy v1 glassmorphism & Discord layout"
      },
      {
        name: "theme/vencord.css",
        localHref: isV2 ? "theme/vencord.css" : `${v.rawCoreBase}vencord.css`,
        downloadable: isV2,
        cdnUrl: `${v.coreBase}vencord.css`,
        desc: "Vencord plugins & settings styling"
      },
      {
        name: "theme/betterdiscord.css",
        localHref: isV2 ? "theme/betterdiscord.css" : `${v.rawCoreBase}betterdiscord.css`,
        downloadable: isV2,
        cdnUrl: `${v.coreBase}betterdiscord.css`,
        desc: "BetterDiscord store & addon cards"
      },
      {
        name: "addons/gradients.css",
        localHref: isV2 ? "addons/gradients.css" : `${v.rawAddonsBase}gradients.css`,
        downloadable: isV2,
        cdnUrl: `${v.addonsBase}gradients.css`,
        desc: "Optional gradient accent addon"
      },
      {
        name: "addons/serversize.css",
        localHref: isV2 ? "addons/serversize.css" : `${v.rawAddonsBase}serversize.css`,
        downloadable: isV2,
        cdnUrl: `${v.addonsBase}serversize.css`,
        desc: "Optional custom server icon sizing"
      }
    ];
  }

  const SERVERS = {
    dms: {
      name: "Direct Messages",
      titlebar: "Friends · Direct Messages",
      isDm: true,
      categories: [
        {
          label: "DIRECT MESSAGES",
          channels: [
            { id: "dm-luna", label: "luna.css", icon: "at", initial: "L", avatarClass: "av-2", status: "status-idle" },
            { id: "dm-nyx", label: "nyx", icon: "at", initial: "N", avatarClass: "av-3", status: "status-dnd" },
            { id: "dm-aether", label: "aether", icon: "at", initial: "A", avatarClass: "av-4", status: "status-online" },
            { id: "dm-solunarbot", label: "Solunar Bot", icon: "at", initial: "S", avatarClass: "av-5", status: "status-online" }
          ]
        }
      ]
    },
    solunar: {
      name: "Solunar HQ",
      titlebar: "Solunar HQ",
      categories: [
        {
          label: "INFORMATION",
          channels: [{ id: "announcements", label: "announcements", icon: "megaphone", unread: true }]
        },
        {
          label: "THEME LAB",
          channels: [
            { id: "showcase", label: "showcase", icon: "hash" },
            { id: "customization", label: "customization", icon: "hash" }
          ]
        },
        {
          label: "VOICE CHANNELS",
          channels: [{ id: "celestial-lounge", label: "Celestial Lounge", icon: "speaker", isVoice: true }]
        }
      ]
    },
    themes: {
      name: "Solunar Presets",
      titlebar: "Solunar Presets",
      categories: [
        {
          label: "PRESETS",
          channels: [
            { id: "palette-gallery", label: "palette-gallery", icon: "hash", unread: true },
            { id: "wallpaper-drops", label: "wallpaper-drops", icon: "hash" }
          ]
        },
        {
          label: "LOUNGE",
          channels: [{ id: "theme-radio", label: "Theme Radio", icon: "speaker", isVoice: true }]
        }
      ]
    },
    vencord: {
      name: "Vencord Modding",
      titlebar: "Vencord Modding",
      categories: [
        {
          label: "GENERAL",
          channels: [
            { id: "v2-selectors", label: "v2-selectors", icon: "hash" },
            { id: "plugin-support", label: "plugin-support", icon: "hash" }
          ]
        },
        {
          label: "STAGE",
          channels: [{ id: "shader-workshop", label: "Shader Workshop", icon: "speaker", isVoice: true }]
        }
      ]
    }
  };

  const VOICE_ROOMS = {
    "celestial-lounge": { name: "Celestial Lounge", serverName: "Solunar HQ", peers: ["luna"] },
    "theme-radio": { name: "Theme Radio", serverName: "Solunar Presets", peers: ["aether"] },
    "shader-workshop": { name: "Shader Workshop", serverName: "Vencord Modding", peers: ["nyx"] }
  };

  const CHANNELS = {
    showcase: {
      topic: "Live glassmorphism, adaptive shading & preset previews",
      pins: [
        { author: "frozenofcl", text: "Switch between any of the 32 color-ordered presets or toggle Full Screen to test full-bleed Discord." }
      ],
      messages: [
        {
          author: "frozenofcl",
          userKey: "frozenofcl",
          tag: "CREATOR",
          avatarClass: "av-1",
          initial: "F",
          time: "Today at 14:20",
          accentAuthor: true,
          text: "Welcome to Solunar — a clean-room glassmorphic theme framework built for Vencord, Vesktop, and BetterDiscord with `32` curated presets.",
          embed: {
            title: "Solunar Framework v2.0",
            desc: "Click channels, open voice chat, edit messages, or hit Full Screen above to explore Discord with live theme switching."
          },
          reactions: [
            { emoji: "🌙", count: 24, active: true },
            { emoji: "✨", count: 18, active: false }
          ]
        },
        {
          author: "luna.css",
          userKey: "luna",
          tag: "",
          avatarClass: "av-2",
          initial: "L",
          time: "Today at 14:22",
          accentAuthor: false,
          replyTo: { author: "frozenofcl", snippet: "Welcome to Solunar — a clean-room glassmorphic..." },
          text: "Try #customization or click any member on the right to preview frosted popouts and live Gradient add-ons!",
          reactions: [{ emoji: "🎨", count: 9, active: false }]
        },
        {
          author: "luna.css",
          userKey: "luna",
          tag: "",
          avatarClass: "av-2",
          initial: "L",
          time: "Today at 14:22",
          accentAuthor: false,
          text: "You can also jump into `Celestial Lounge` on the left sidebar to test the voice stage & call dock.",
          reactions: []
        }
      ]
    },
    announcements: {
      topic: "Framework releases, CDN updates & ecosystem repos",
      pins: [
        { author: "frozenofcl", text: "All 32 presets follow a color spectrum for smoother transitions." }
      ],
      messages: [
        {
          author: "frozenofcl",
          userKey: "frozenofcl",
          tag: "CREATOR",
          avatarClass: "av-1",
          initial: "F",
          time: "Yesterday at 19:05",
          accentAuthor: true,
          text: "All 32 presets, add-ons, and wallpapers are organized cleanly for instant jsDelivr Online Theme imports.",
          embed: {
            title: "Online Theme CDN Ready",
            desc: "Paste any preset link from the gallery into Vencord Settings → Themes → Online Themes to stay updated automatically."
          },
          reactions: [{ emoji: "🚀", count: 31, active: true }]
        }
      ]
    },
    customization: {
      topic: "Tweak --main-color, backdrop blur, shading percent & fonts",
      pins: [{ author: "nyx", text: "Use `--glass-blur: 10px` and `--background-shading-percent: 100%` for balanced clarity." }],
      messages: [
        {
          author: "nyx",
          userKey: "nyx",
          tag: "DEV",
          avatarClass: "av-3",
          initial: "N",
          time: "Today at 11:40",
          accentAuthor: true,
          text: "Customize `--main-color`, `--glass-blur`, or toggle `gradients.css` and `serversize.css` inside the Theme Studio below.",
          reactions: [{ emoji: "⚡", count: 14, active: false }]
        }
      ]
    },
    "palette-gallery": {
      topic: "32 color-ordered atmospheric presets & dual-stop accents",
      pins: [{ author: "luna.css", text: "Ordered from cool indigo → cerulean → teal → emerald → gold → crimson → magenta → slate." }],
      messages: [
        {
          author: "luna.css",
          userKey: "luna",
          tag: "",
          avatarClass: "av-2",
          initial: "L",
          time: "Today at 12:15",
          accentAuthor: false,
          text: "All presets are sorted around the OKLab color wheel so cycling forward feels effortless and cohesive.",
          reactions: [{ emoji: "💎", count: 12, active: true }]
        }
      ]
    },
    "wallpaper-drops": {
      topic: "High-resolution 16:9 dark atmospheric wallpapers",
      pins: [],
      messages: [
        {
          author: "aether",
          userKey: "aether",
          tag: "",
          avatarClass: "av-4",
          initial: "A",
          time: "Today at 09:50",
          accentAuthor: false,
          text: "Replace `--background-image` with your own URL in Studio to export a tailored `.theme.css` file immediately.",
          reactions: [{ emoji: "🔥", count: 8, active: false }]
        }
      ]
    },
    "v2-selectors": {
      topic: "Clean-room dc() hash-resilient selectors for Vencord & BD",
      pins: [],
      messages: [
        {
          author: "nyx",
          userKey: "nyx",
          tag: "DEV",
          avatarClass: "av-3",
          initial: "N",
          time: "Today at 10:12",
          accentAuthor: true,
          text: "Voice & Video notch meters, action docks, and Visual Refresh panels are all styled with class-prefix `dc()` helpers.",
          reactions: [{ emoji: "✨", count: 19, active: true }]
        }
      ]
    },
    "plugin-support": {
      topic: "Vencord & BetterDiscord plugin glass surface compatibility",
      pins: [],
      messages: [
        {
          author: "Solunar Bot",
          userKey: "solunarbot",
          tag: "APP",
          avatarClass: "av-5",
          initial: "S",
          time: "Today at 13:02",
          accentAuthor: false,
          text: "Include `vencord.css` or `betterdiscord.css` alongside `main.css` for full plugin card styling.",
          reactions: []
        }
      ]
    },
    "dm-luna": {
      topic: "Direct Message with @luna.css",
      isDm: true,
      pins: [],
      messages: [
        {
          author: "luna.css",
          userKey: "luna",
          tag: "",
          avatarClass: "av-2",
          initial: "L",
          time: "Today at 13:45",
          accentAuthor: false,
          text: "Hey! Testing Light vs Midnight shading on Starlit Bonsai and Rosewood Horizon — feels super crisp in full screen.",
          reactions: [{ emoji: "🌙", count: 2, active: true }]
        }
      ]
    },
    "dm-nyx": {
      topic: "Direct Message with @nyx",
      isDm: true,
      pins: [],
      messages: [
        {
          author: "nyx",
          userKey: "nyx",
          tag: "DEV",
          avatarClass: "av-3",
          initial: "N",
          time: "Yesterday at 22:10",
          accentAuthor: true,
          text: "Let me know if any new Discord class hashes need a selector tweak!",
          reactions: []
        }
      ]
    },
    "dm-aether": {
      topic: "Direct Message with @aether",
      isDm: true,
      pins: [],
      messages: [
        {
          author: "aether",
          userKey: "aether",
          tag: "",
          avatarClass: "av-4",
          initial: "A",
          time: "Today at 08:30",
          accentAuthor: false,
          text: "Running Hydro Sanctuary with 12px glass blur right now.",
          reactions: []
        }
      ]
    },
    "dm-solunarbot": {
      topic: "Direct Message with @Solunar Bot",
      isDm: true,
      pins: [],
      messages: [
        {
          author: "Solunar Bot",
          userKey: "solunarbot",
          tag: "APP",
          avatarClass: "av-5",
          initial: "S",
          time: "Today at 14:00",
          accentAuthor: false,
          text: "Type any message here or use the Theme Studio below to generate a custom `.theme.css` file.",
          reactions: []
        }
      ]
    }
  };

  const POPOUT_PROFILES = {
    frozenofcl: {
      name: "frozenofcl",
      handle: "@frozenofcl · Solunar Org",
      initial: "F",
      avatarClass: "av-1",
      dmChannel: "dm-luna",
      roles: ["Maintainer", "Theme Author"],
      bio: "Creator of Solunar. Standalone glassmorphic Discord CSS framework & 32 curated atmospheric themes."
    },
    luna: {
      name: "luna.css",
      handle: "@luna · Preset Curator",
      initial: "L",
      avatarClass: "av-2",
      dmChannel: "dm-luna",
      roles: ["Contributor", "Colorist"],
      bio: "Testing adaptive contrast curves across Starlit Bonsai, Nocturne Lily, and Lunar Dunes."
    },
    nyx: {
      name: "nyx",
      handle: "@nyx · Contributor",
      initial: "N",
      avatarClass: "av-3",
      dmChannel: "dm-nyx",
      roles: ["Vencord Dev", "Core"],
      bio: "Maintaining Vencord plugin overrides and modular gradient add-on selectors."
    },
    aether: {
      name: "aether",
      handle: "@aether · Community",
      initial: "A",
      avatarClass: "av-4",
      dmChannel: "dm-aether",
      roles: ["Supporter"],
      bio: "Running Cobalt Storm with 12px backdrop blur on Vesktop."
    },
    solunarbot: {
      name: "Solunar Bot",
      handle: "@solunar#0001 · Bot App",
      initial: "S",
      avatarClass: "av-5",
      dmChannel: "dm-solunarbot",
      roles: ["Verified App", "CDN Sync"],
      bio: "Automated Solunar preset index and jsDelivr release helper."
    }
  };

  const CYCLE_MS = 8500;
  let activeIndex = 0; // Start on Starlit Bonsai
  let autoCycle = true;
  let cycleTimer = null;
  let activeLayer = "a";
  let activeGuild = "solunar";
  let activeChannel = "showcase";
  let connectedVoiceId = "celestial-lounge";
  let inVoiceStage = false;
  let micMuted = false;
  let audioDeafened = false;
  let voiceCamOn = false;
  let voiceScreenOn = false;
  let voiceActivityOn = false;
  let voiceSoundOn = false;
  let activeReply = null;
  let activeChatSearch = "";
  let currentPopoutUser = "frozenofcl";
  let micTestTimer = null;
  let activeTone = "all";
  let activeQuery = "";
  let toastTimer = null;

  // Studio State
  const studio = {
    presetId: "StarlitBonsai",
    name: "Starlit Bonsai",
    author: "frozenofcl",
    importVencord: true,
    importBD: false,
    main: "#6b8ec4",
    hover: "#4f70a6",
    unread: "#8eb0e3",
    bgUrl: "",
    brightness: 0.95,
    contrast: 1.06,
    saturate: 1.1,
    blur: 10,
    shadingPct: 100,
    font: '"gg sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
    gradientsOn: false,
    grad1: "#6b8ec4",
    grad2: "#8b76fd",
    gradDeg: 130,
    serverSizeOn: false,
    serverSize: 48
  };

  // DOM References
  const bgA = document.getElementById("bg-a");
  const bgB = document.getElementById("bg-b");
  const siteFavicon = document.getElementById("site-favicon");
  const metaThemeColor = document.getElementById("meta-theme-color");
  const navThemeDot = document.getElementById("nav-theme-dot");
  const navThemeName = document.getElementById("nav-theme-name");
  const cycleToggleBtn = document.getElementById("cycle-toggle");
  const mobileCycleToggle = document.getElementById("mobile-cycle-toggle");
  const mobileCycleState = document.getElementById("mobile-cycle-state");
  const themesCycleBtn = document.getElementById("themes-cycle-btn");
  const heroCopyCdnBtn = document.getElementById("hero-copy-cdn");
  const heroCopyName = document.getElementById("hero-copy-name");
  const presetDock = document.getElementById("preset-dock");
  const showcaseFrame = document.getElementById("discord-showcase");
  const previewThemeLabel = document.getElementById("preview-theme-label");
  const discordApp = document.getElementById("discord-app");
  const discordWallpaper = document.getElementById("discord-wallpaper");
  const studioMiniDiscord = document.getElementById("studio-mini-discord");
  const studioMiniBg = document.getElementById("studio-mini-bg");
  const dcTitlebarTitle = document.getElementById("dc-titlebar-title");
  const dcServerName = document.getElementById("dc-server-name");
  const dcChannelScroll = document.getElementById("dc-channel-scroll");
  const dcChatView = document.getElementById("dc-chat-view");
  const dcVoiceStage = document.getElementById("dc-voice-stage");
  const dcStageGrid = document.getElementById("dc-stage-grid");
  const dcStageTitle = document.getElementById("dc-stage-title");
  const dcVoicePanel = document.getElementById("dc-voice-panel");
  const dcVoiceSub = document.getElementById("dc-voice-sub");
  const dcSelfStatus = document.getElementById("dc-self-status");
  const dcHeaderIcon = document.getElementById("dc-header-icon");
  const dcMessagesEl = document.getElementById("dc-messages");
  const dcActiveChName = document.getElementById("dc-active-channel-name");
  const dcActiveChTopic = document.getElementById("dc-active-channel-topic");
  const dcReplyBar = document.getElementById("dc-reply-bar");
  const dcReplyTarget = document.getElementById("dc-reply-target");
  const dcSearchInput = document.getElementById("dc-search-input");
  const dcPinsBtn = document.getElementById("dc-pins-btn");
  const dcPinsPopout = document.getElementById("dc-pins-popout");
  const dcPinsList = document.getElementById("dc-pins-list");
  const dcEmojiPicker = document.getElementById("dc-emoji-picker");
  const dcSettingsModal = document.getElementById("dc-settings-modal");
  const dcSetPresetName = document.getElementById("dc-set-preset-name");
  const dcSetGradToggle = document.getElementById("dc-set-grad-toggle");
  const dcPopout = document.getElementById("dc-user-popout");
  const dcPopoutBanner = dcPopout ? dcPopout.querySelector(".dc-popout-banner") : null;
  const previewGradBtn = document.getElementById("preview-gradients-toggle");
  const previewPopoutBtn = document.getElementById("preview-popout-toggle");
  const previewFsBtn = document.getElementById("preview-fullscreen-toggle");
  const dcWinFsBtn = document.getElementById("dc-win-fullscreen");
  const themeGrid = document.getElementById("theme-grid");
  const themeSearch = document.getElementById("theme-search");
  const moduleGrid = document.getElementById("module-grid");
  const installCdnSample = document.getElementById("install-cdn-sample");
  const installBuildCmd = document.getElementById("install-build-cmd");
  const brandVersionEl = document.getElementById("brand-version");
  const mobileVersionToggle = document.getElementById("mobile-version-toggle");
  const mobileVersionState = document.getElementById("mobile-version-state");
  const heroEyebrowText = document.getElementById("hero-eyebrow-text");
  const dcMemberVersionActivity = document.getElementById("dc-member-version-activity");
  const footerAttribution = document.getElementById("footer-attribution");
  const toastEl = document.getElementById("toast");

  // Studio Inputs
  const stPreset = document.getElementById("st-preset");
  const stName = document.getElementById("st-name");
  const stAuthor = document.getElementById("st-author");
  const stImpVc = document.getElementById("st-imp-vc");
  const stImpBd = document.getElementById("st-imp-bd");
  const stMainColor = document.getElementById("st-main-color");
  const stMainHex = document.getElementById("st-main-hex");
  const stHoverColor = document.getElementById("st-hover-color");
  const stHoverHex = document.getElementById("st-hover-hex");
  const stUnreadColor = document.getElementById("st-unread-color");
  const stUnreadHex = document.getElementById("st-unread-hex");
  const stBgUrl = document.getElementById("st-bg-url");
  const stBrightness = document.getElementById("st-brightness");
  const stContrast = document.getElementById("st-contrast");
  const stSaturate = document.getElementById("st-saturate");
  const stBlur = document.getElementById("st-blur");
  const stShading = document.getElementById("st-shading");
  const stFont = document.getElementById("st-font");
  const stAddonGradients = document.getElementById("st-addon-gradients");
  const stGradientsOpts = document.getElementById("st-gradients-opts");
  const stGrad1 = document.getElementById("st-grad-1");
  const stGrad1Hex = document.getElementById("st-grad-1-hex");
  const stGrad2 = document.getElementById("st-grad-2");
  const stGrad2Hex = document.getElementById("st-grad-2-hex");
  const stGradDeg = document.getElementById("st-grad-deg");
  const stAddonServerSize = document.getElementById("st-addon-serversize");
  const stServerSizeOpts = document.getElementById("st-serversize-opts");
  const stServerSize = document.getElementById("st-server-size");
  const studioCodeOutput = document.getElementById("studio-code-output");
  const studioFilename = document.getElementById("studio-filename");

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(107, 142, 196, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function contrastFg(hex) {
    const clean = hex.replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#ffffff";
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.48 ? "#090c14" : "#ffffff";
  }

  function normalizeHex(val) {
    const trimmed = val.trim();
    const withHash = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
    return /^#[0-9a-fA-F]{6}$/.test(withHash) ? withHash.toLowerCase() : null;
  }

  function mixHex(hexA, hexB, weightB) {
    const a = normalizeHex(hexA) || "#6b8ec4";
    const b = normalizeHex(hexB) || "#ffffff";
    const rA = parseInt(a.slice(1, 3), 16);
    const gA = parseInt(a.slice(3, 5), 16);
    const bA = parseInt(a.slice(5, 7), 16);
    const rB = parseInt(b.slice(1, 3), 16);
    const gB = parseInt(b.slice(3, 5), 16);
    const bB = parseInt(b.slice(5, 7), 16);
    const r = Math.round(rA * (1 - weightB) + rB * weightB);
    const g = Math.round(gA * (1 - weightB) + gB * weightB);
    const bl = Math.round(bA * (1 - weightB) + bB * weightB);
    return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  }

  function updateLogoTheme(accentHex) {
    const base = normalizeHex(accentHex) || "#6b8ec4";
    const deep = mixHex(base, "#020308", 0.92);
    const bgMid = mixHex(base, "#040610", 0.8);
    const bgEnd = mixHex(base, "#080c1c", 0.62);
    const aura = mixHex(base, "#ffffff", 0.14);
    const primary = mixHex(base, "#0a0e1a", 0.16);
    const mid = base;
    const bright = mixHex(base, "#ffffff", 0.34);
    const ice = mixHex(base, "#ffffff", 0.78);

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--logo-deep", deep);
    rootStyle.setProperty("--logo-bg-mid", bgMid);
    rootStyle.setProperty("--logo-bg-end", bgEnd);
    rootStyle.setProperty("--logo-aura", aura);
    rootStyle.setProperty("--logo-primary", primary);
    rootStyle.setProperty("--logo-mid", mid);
    rootStyle.setProperty("--logo-bright", bright);
    rootStyle.setProperty("--logo-ice", ice);

    if (siteFavicon) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="b" x1="6%" y1="4%" x2="94%" y2="96%"><stop offset="0%" stop-color="${deep}"/><stop offset="45%" stop-color="${bgMid}"/><stop offset="100%" stop-color="${bgEnd}"/></linearGradient><linearGradient id="m" x1="20%" y1="6%" x2="64%" y2="95%"><stop offset="0%" stop-color="${primary}"/><stop offset="55%" stop-color="${bright}"/><stop offset="100%" stop-color="${ice}"/></linearGradient><linearGradient id="s" x1="12%" y1="14%" x2="88%" y2="96%"><stop offset="0%" stop-color="${bright}"/><stop offset="50%" stop-color="${primary}"/><stop offset="100%" stop-color="${ice}"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#b)"/><g transform="translate(-32,544) scale(0.6)"><path d="M567-364.5Q630-328 702-308q-40 51-98 79.5T481-200q-117 0-198.5-81.5T201-480q0-65 28.5-123t79.5-98q20 72 56.5 135T453-452q51 51 114 87.5Z" fill="url(#m)"/><path d="M743-380q-20-5-39.5-11T665-405q8-18 11.5-36.5T680-480q0-83-58.5-141.5T480-680q-20 0-38.5 3.5T405-665q-8-19-13.5-38T381-742q24-9 49-13.5t51-4.5q117 0 198.5 81.5T761-480q0 26-4.5 51T743-380Z" fill="url(#s)"/></g></svg>`;
      siteFavicon.setAttribute("href", `data:image/svg+xml,${encodeURIComponent(svg)}`);
    }
  }

  function sanitizeBgUrl(url) {
    const raw = url.trim();
    if (!raw) return null;
    try {
      const parsed = new URL(raw, window.location.href);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href.replace(/"/g, "%22");
      }
    } catch {
      return null;
    }
    return null;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(label || "Copied to clipboard");
    } catch {
      showToast("Copy failed — copy manually");
    }
  }

  function updateCycleUI() {
    cycleToggleBtn.setAttribute("aria-pressed", String(autoCycle));
    const label = cycleToggleBtn.querySelector(".cycle-label");
    if (label) label.textContent = autoCycle ? "Auto" : "Paused";
    if (themesCycleBtn) {
      themesCycleBtn.textContent = `Auto-Cycle: ${autoCycle ? "On" : "Off"}`;
    }
    if (mobileCycleState) {
      mobileCycleState.textContent = autoCycle ? "On" : "Off";
    }
  }

  function startCycle() {
    clearInterval(cycleTimer);
    if (!autoCycle) return;
    cycleTimer = setInterval(() => {
      applyPreset(activeIndex + 1);
    }, CYCLE_MS);
  }

  function setAutoCycle(enabled) {
    autoCycle = enabled;
    updateCycleUI();
    if (autoCycle) {
      startCycle();
    } else {
      clearInterval(cycleTimer);
    }
  }

  function applyAtmosphere(accent, hover, imageUrl, immediate = false) {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--accent", accent);
    rootStyle.setProperty("--accent-hover", hover);
    rootStyle.setProperty("--accent-fg", contrastFg(accent));
    rootStyle.setProperty("--accent-glow", hexToRgba(accent, 0.42));
    rootStyle.setProperty("--accent-soft", hexToRgba(accent, 0.16));
    if (metaThemeColor) metaThemeColor.setAttribute("content", accent);
    updateLogoTheme(accent);

    const resolvedBg = new URL(imageUrl, window.location.href).href;
    const nextBg = activeLayer === "a" ? bgB : bgA;
    const prevBg = activeLayer === "a" ? bgA : bgB;

    if (immediate) {
      bgA.style.backgroundImage = `url("${resolvedBg}")`;
      bgA.classList.add("is-active");
      bgB.classList.remove("is-active");
      activeLayer = "a";
    } else {
      nextBg.style.backgroundImage = `url("${resolvedBg}")`;
      nextBg.classList.add("is-active");
      prevBg.classList.remove("is-active");
      activeLayer = activeLayer === "a" ? "b" : "a";
    }
  }

  const preloadedImages = new Set();

  function preloadAdjacent(index) {
    const len = THEMES.length;
    [(index - 1 + len) % len, (index + 1) % len].forEach((adjIdx) => {
      const src = THEMES[adjIdx]?.image;
      if (!src || preloadedImages.has(src)) return;
      preloadedImages.add(src);
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }

  function applyPreset(index, immediate = false) {
    activeIndex = (index + THEMES.length) % THEMES.length;
    const t = THEMES[activeIndex];

    applyAtmosphere(t.uiAccent, t.uiHover, t.image, immediate);
    preloadAdjacent(activeIndex);

    if (navThemeDot) navThemeDot.style.background = t.uiAccent;
    if (navThemeName) navThemeName.textContent = t.name;
    if (heroCopyName) heroCopyName.textContent = t.name;
    if (previewThemeLabel) previewThemeLabel.textContent = t.name;
    if (installCdnSample) installCdnSample.textContent = `${getVer().themesBase}${t.file}`;

    document.querySelectorAll(".dock-pill").forEach((pill, idx) => {
      const isAct = idx === activeIndex;
      pill.classList.toggle("is-active", isAct);
      pill.setAttribute("aria-selected", String(isAct));
      if (isAct && presetDock && presetDock.scrollWidth > presetDock.clientWidth) {
        const left = pill.offsetLeft - (presetDock.clientWidth - pill.offsetWidth) / 2;
        presetDock.scrollTo({ left: Math.max(0, left), behavior: immediate ? "auto" : "smooth" });
      }
    });

    document.querySelectorAll(".theme-card").forEach((card, idx) => {
      const isAct = idx === activeIndex;
      card.classList.toggle("is-active", isAct);
      const tag = card.querySelector(".theme-active-tag");
      if (tag) tag.hidden = !isAct;
    });

    loadPresetIntoStudio(t);
  }

  function loadPresetIntoStudio(t) {
    studio.presetId = t.id;
    studio.name = t.name;
    studio.main = t.main;
    studio.hover = t.hover;
    studio.unread = t.unread;
    studio.bgUrl = "";
    studio.brightness = t.brightness;
    studio.contrast = t.contrast;
    studio.saturate = t.saturate;
    studio.blur = t.blur;
    studio.shadingPct = 100;
    studio.grad1 = t.uiAccent;
    studio.grad2 = t.uiHover;

    syncStudioInputs();
    syncPreviewAndCode();
  }

  function syncStudioInputs() {
    const preset = THEMES.find((x) => x.id === studio.presetId) || THEMES[0];
    stPreset.value = studio.presetId;
    stName.value = studio.name;
    stAuthor.value = studio.author;

    stImpVc.classList.toggle("is-on", studio.importVencord);
    stImpVc.setAttribute("aria-pressed", String(studio.importVencord));
    stImpBd.classList.toggle("is-on", studio.importBD);
    stImpBd.setAttribute("aria-pressed", String(studio.importBD));

    stMainColor.value = studio.main;
    stMainHex.value = studio.main;
    stHoverColor.value = studio.hover;
    stHoverHex.value = studio.hover;
    stUnreadColor.value = studio.unread;
    stUnreadHex.value = studio.unread;

    stBgUrl.value = studio.bgUrl;
    stBgUrl.placeholder = `${ASSETS_IMG_BASE}${preset.imageName}`;

    stBrightness.value = studio.brightness;
    stContrast.value = studio.contrast;
    stSaturate.value = studio.saturate;
    stBlur.value = studio.blur;
    stShading.value = studio.shadingPct;
    stFont.value = studio.font;

    stAddonGradients.checked = studio.gradientsOn;
    stGradientsOpts.hidden = !studio.gradientsOn;
    stGrad1.value = studio.grad1;
    stGrad1Hex.value = studio.grad1;
    stGrad2.value = studio.grad2;
    stGrad2Hex.value = studio.grad2;
    stGradDeg.value = studio.gradDeg;

    stAddonServerSize.checked = studio.serverSizeOn;
    stServerSizeOpts.hidden = !studio.serverSizeOn;
    stServerSize.value = studio.serverSize;
  }

  function syncPreviewAndCode() {
    const preset = THEMES.find((x) => x.id === studio.presetId) || THEMES[0];
    const safeCustomUrl = sanitizeBgUrl(studio.bgUrl);
    const previewImgUrl = safeCustomUrl || preset.image;
    const resolvedPreviewImg = new URL(previewImgUrl, window.location.href).href;
    const exportImgUrl = safeCustomUrl || `${ASSETS_IMG_BASE}${preset.imageName}`;

    // Readout outputs
    document.getElementById("out-brightness").textContent = Number(studio.brightness).toFixed(2);
    document.getElementById("out-contrast").textContent = Number(studio.contrast).toFixed(2);
    document.getElementById("out-saturate").textContent = Number(studio.saturate).toFixed(2);
    document.getElementById("out-blur").textContent = `${studio.blur}px`;
    document.getElementById("out-shading").textContent = `${studio.shadingPct}%`;
    document.getElementById("out-grad-deg").textContent = `${studio.gradDeg}deg`;
    document.getElementById("out-server-size").textContent = `${studio.serverSize}px`;

    // Live CSS Variables on both Discord previews
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--pv-main", studio.main);
    rootStyle.setProperty("--pv-hover", studio.hover);
    rootStyle.setProperty("--pv-main-fg", contrastFg(studio.main));
    rootStyle.setProperty("--pv-unread", studio.unread);
    rootStyle.setProperty("--pv-bg-url", `url("${resolvedPreviewImg}")`);
    if (discordWallpaper) discordWallpaper.style.backgroundImage = `url("${resolvedPreviewImg}")`;
    if (studioMiniBg) studioMiniBg.style.backgroundImage = `url("${resolvedPreviewImg}")`;
    if (dcPopoutBanner) dcPopoutBanner.style.backgroundImage = `url("${resolvedPreviewImg}")`;
    updateLogoTheme(studio.main);
    rootStyle.setProperty(
      "--pv-filter",
      `brightness(${studio.brightness}) contrast(${studio.contrast}) saturate(${studio.saturate})`
    );
    rootStyle.setProperty("--pv-blur", `${studio.blur}px`);
    rootStyle.setProperty("--pv-shading-factor", String(studio.shadingPct / 100));
    rootStyle.setProperty("--pv-font", studio.font);
    rootStyle.setProperty("--pv-server-size", `${studio.serverSizeOn ? Math.round(studio.serverSize * 0.88) : 42}px`);
    rootStyle.setProperty("--pv-grad-1", studio.grad1);
    rootStyle.setProperty("--pv-grad-2", studio.grad2);
    rootStyle.setProperty("--pv-grad-deg", `${studio.gradDeg}deg`);

    discordApp.classList.toggle("is-gradients", studio.gradientsOn);
    studioMiniDiscord.classList.toggle("is-gradients", studio.gradientsOn);
    if (previewGradBtn) previewGradBtn.setAttribute("aria-pressed", String(studio.gradientsOn));
    if (dcSetGradToggle) dcSetGradToggle.setAttribute("aria-pressed", String(studio.gradientsOn));
    if (dcSetPresetName) dcSetPresetName.textContent = preset.name;
    if (inVoiceStage && voiceScreenOn) renderVoiceStage();

    // Generate clean ready-to-use Solunar .theme.css
    const cleanName = studio.name.trim() || preset.name;
    const cleanAuthor = studio.author.trim() || "frozenofcl";
    const slug = cleanName.replace(/[^a-zA-Z0-9]+/g, "") || "SolunarCustom";
    studioFilename.textContent = `${slug}.theme.css`;

    const v = getVer();
    const isV2 = activeVersion === "v2";
    const imports = [`@import url("${v.coreBase}main.css");`];
    if (studio.importVencord) imports.push(`@import url("${v.coreBase}vencord.css");`);
    if (studio.importBD) imports.push(`@import url("${v.coreBase}betterdiscord.css");`);
    if (studio.gradientsOn) imports.push(`@import url("${v.addonsBase}gradients.css");`);
    if (studio.serverSizeOn) imports.push(`@import url("${v.addonsBase}serversize.css");`);

    const addonVars = [];
    if (studio.gradientsOn) {
      addonVars.push(
        ``,
        `  /* Gradients Add-on */`,
        `  --gradient-color1: ${studio.grad1};`,
        `  --gradient-color2: ${studio.grad2};`,
        `  --gradient-direction: ${studio.gradDeg}deg;`
      );
    }
    if (studio.serverSizeOn) {
      addonVars.push(
        ``,
        `  /* Server Size Add-on */`,
        `  --server-size: ${studio.serverSize}px;`
      );
    }

    const css = isV2
      ? `/**
 * @name Solunar — ${cleanName}
 * @author ${cleanAuthor}
 * @version 2.0.0
 * @description Custom Solunar v2 glassmorphic theme generated via Solunar Studio.
 * @source https://github.com/solunarofcl/Solunar/tree/v2
 */

${imports.join("\n")}

:root {
  /* Palette */
  --main-color: ${studio.main};
  --hover-color: ${studio.hover};
  --success-color: ${preset.success};
  --danger-color: ${preset.danger};

  /* Wallpaper & Glass */
  --background-shading-percent: ${studio.shadingPct}%;
  --background-image: url(${exportImgUrl});
  --background-position: center;
  --background-size: cover;
  --background-attachment: fixed;
  --background-filter: brightness(${studio.brightness}) contrast(${studio.contrast}) saturate(${studio.saturate});
  --glass-blur: ${studio.blur}px;

  /* User Popout / Modal */
  --user-popout-image: var(--background-image);
  --user-popout-position: var(--background-position);
  --user-popout-size: var(--background-size);
  --user-popout-attachment: var(--background-attachment);
  --user-popout-filter: var(--background-filter);

  --user-modal-image: var(--background-image);
  --user-modal-position: var(--background-position);
  --user-modal-size: var(--background-size);
  --user-modal-attachment: var(--background-attachment);
  --user-modal-filter: var(--background-filter);

  /* Channels & Typography */
  --channel-selected-bg: linear-gradient(90deg, ${hexToRgba(studio.main, 0.3)} 0%, ${hexToRgba(studio.main, 0.08)} 100%);
  --channel-unread: ${studio.unread};
  --channel-unread-hover: ${studio.unread};
  --focus-color: var(--main-color);
  --main-font: ${studio.font};
  --code-font: Consolas, "gg mono", monospace;
  --home-icon: ${DEFAULT_HOME_ICON};
  --home-size: cover;${addonVars.join("\n")}
}`
      : `/**
 * @name Solunar — ${cleanName}
 * @author ${cleanAuthor}
 * @version 1.0.0
 * @description Custom Solunar glassmorphic theme generated via Solunar Studio.
 * @source https://github.com/solunarofcl/Solunar
 */

${imports.join("\n")}

:root {
  /* Palette */
  --main-color: ${studio.main};
  --hover-color: ${studio.hover};
  --success-color: ${preset.success};
  --danger-color: ${preset.danger};

  /* Background */
  --background-shading-percent: ${studio.shadingPct}%;
  --background-image: url(${exportImgUrl});
  --background-position: center;
  --background-size: cover;
  --background-attachment: fixed;
  --background-filter: brightness(${studio.brightness}) contrast(${studio.contrast}) saturate(${studio.saturate});
  --modal-blur: ${studio.blur}px;
  --popout-blur: ${studio.blur}px;

  /* User Popout / Modal */
  --user-popout-image: var(--background-image);
  --user-popout-position: var(--background-position);
  --user-popout-size: var(--background-size);
  --user-popout-attachment: var(--background-attachment);
  --user-popout-filter: var(--background-filter);

  --user-modal-image: var(--background-image);
  --user-modal-position: var(--background-position);
  --user-modal-size: var(--background-size);
  --user-modal-attachment: var(--background-attachment);
  --user-modal-filter: var(--background-filter);

  /* Channels & Typography */
  --channel-selected-bg: ${hexToRgba(studio.main, 0.28)};
  --channel-unread: ${studio.unread};
  --channel-unread-hover: ${studio.unread};
  --focus-color: var(--main-color);
  --main-font: ${studio.font};
  --code-font: Consolas, "gg mono", monospace;
  --home-icon: ${DEFAULT_HOME_ICON};
  --home-size: cover;${addonVars.join("\n")}
}

/* Glass Blur Depth */
[class*="sidebar_"][class*="settings"],
[class*="sidebarRegion_"],
[class*="layers_"] [class*="sidebar_"],
[class*="contentRegion_"] {
  backdrop-filter: blur(${studio.blur}px);
  -webkit-backdrop-filter: blur(${studio.blur}px);
}`;

    studioCodeOutput.textContent = css;
  }

  function renderDock() {
    presetDock.innerHTML = "";
    THEMES.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dock-pill";
      btn.setAttribute("role", "tab");
      btn.style.setProperty("--pill-accent", t.uiAccent);
      btn.style.setProperty("--pill-swatch", t.uiAccent);
      btn.innerHTML = `<span class="dock-swatch" aria-hidden="true"></span><span>${t.name}</span>`;
      btn.addEventListener("click", () => {
        setAutoCycle(false);
        applyPreset(idx);
      });
      presetDock.appendChild(btn);
    });
  }

  function renderThemeGallery() {
    const v = getVer();
    const isV2 = activeVersion === "v2";
    themeGrid.innerHTML = "";
    THEMES.forEach((t, idx) => {
      const card = document.createElement("article");
      card.className = "theme-card";
      card.dataset.tone = t.tone;
      card.dataset.search = `${t.name} ${t.desc} ${t.main}`.toLowerCase();
      card.style.setProperty("--card-accent", t.uiAccent);
      card.style.setProperty("--card-swatch", t.uiAccent);
      card.style.setProperty("--card-fg", contrastFg(t.uiAccent));

      const dlHref = isV2 ? `themes/${t.file}` : `${v.rawThemesBase}${t.file}`;
      const dlAttr = isV2 ? `download="${t.file}"` : 'target="_blank" rel="noopener"';

      card.innerHTML = `
        <div class="theme-thumb" role="button" tabindex="0" aria-label="Preview ${t.name} live">
          <img src="${t.image}" alt="${t.name} wallpaper" loading="lazy" />
          <div class="theme-thumb-overlay"></div>
          <span class="theme-active-tag" hidden>Active</span>
        </div>
        <div class="theme-body">
          <div class="theme-title-row">
            <h3 class="theme-title">${t.name}</h3>
            <div class="theme-dna" aria-label="Palette swatches">
              <span class="dna-dot" style="background:${t.main}" title="Main: ${t.main}"></span>
              <span class="dna-dot" style="background:${t.hover}" title="Hover: ${t.hover}"></span>
              <span class="dna-dot" style="background:${t.unread}" title="Unread: ${t.unread}"></span>
            </div>
          </div>
          <p class="theme-desc">${t.desc}</p>
          <div class="theme-actions">
            <button type="button" class="theme-act is-primary btn-card-preview">Preview</button>
            <button type="button" class="theme-act btn-customize">Studio</button>
            <button type="button" class="theme-act btn-copy-cdn" title="Copy Vencord Online Theme URL">Copy CDN</button>
            <a class="theme-act theme-act-icon" href="${dlHref}" ${dlAttr} title="${isV2 ? `Download ${t.file}` : `View ${t.file} (v1)`}" aria-label="Download ${t.file}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            </a>
          </div>
        </div>
      `;

      const selectAndScroll = (targetId) => {
        setAutoCycle(false);
        applyPreset(idx);
        showToast(`Previewing ${t.name}`);
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        }
      };

      const thumb = card.querySelector(".theme-thumb");
      thumb.addEventListener("click", () => selectAndScroll("preview"));
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectAndScroll("preview");
        }
      });

      card.querySelector(".btn-card-preview").addEventListener("click", () => selectAndScroll("preview"));
      card.querySelector(".btn-customize").addEventListener("click", () => selectAndScroll("studio"));
      card.querySelector(".btn-copy-cdn").addEventListener("click", () => {
        copyText(`${getVer().themesBase}${t.file}`, `Copied ${t.name} (${activeVersion}) CDN URL`);
      });

      themeGrid.appendChild(card);
    });
  }

  function renderModules() {
    moduleGrid.innerHTML = "";
    getModules().forEach((m) => {
      const tile = document.createElement("div");
      tile.className = "module-tile";
      const dlAttr = m.downloadable ? "download" : 'target="_blank" rel="noopener"';
      const dlText = m.downloadable ? "Download" : "Raw v1";
      tile.innerHTML = `
        <div>
          <div class="module-name">${m.name}</div>
          <div class="module-desc">${m.desc}</div>
        </div>
        <div class="module-btns">
          <button type="button" class="btn btn-sm btn-ghost btn-mod-copy">Copy CDN</button>
          <a class="btn btn-sm btn-glass" href="${m.localHref}" ${dlAttr}>${dlText}</a>
        </div>
      `;
      tile.querySelector(".btn-mod-copy").addEventListener("click", () => {
        copyText(m.cdnUrl, `Copied ${m.name} (${activeVersion}) CDN URL`);
      });
      moduleGrid.appendChild(tile);
    });
  }

  function setVersion(ver, silent = false) {
    activeVersion = ver === "v1" ? "v1" : "v2";
    const v = getVer();

    document.querySelectorAll("[data-version-btn]").forEach((btn) => {
      const isAct = btn.dataset.versionBtn === activeVersion;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });

    if (brandVersionEl) brandVersionEl.textContent = v.label;
    if (mobileVersionState) mobileVersionState.textContent = v.mobileLabel;
    if (heroEyebrowText) heroEyebrowText.textContent = v.eyebrow;
    if (dcMemberVersionActivity) dcMemberVersionActivity.textContent = v.activity;
    if (installBuildCmd) installBuildCmd.textContent = v.cloneCmd;
    if (footerAttribution) footerAttribution.innerHTML = v.footerHtml;

    const currentPreset = THEMES[activeIndex];
    if (installCdnSample && currentPreset) {
      installCdnSample.textContent = `${v.themesBase}${currentPreset.file}`;
    }

    CHANNELS.showcase.messages[0].embed.title = v.embedTitle;
    renderThemeGallery();
    filterThemes(activeTone);
    document.querySelectorAll(".theme-card").forEach((card, idx) => {
      const isAct = idx === activeIndex;
      card.classList.toggle("is-active", isAct);
      const tag = card.querySelector(".theme-active-tag");
      if (tag) tag.hidden = !isAct;
    });
    renderModules();
    renderChannelMessages(activeChannel);
    syncSelfStatusText();
    syncPreviewAndCode();

    if (!silent) {
      showToast(`Switched links & Studio to Solunar ${activeVersion}`);
    }
  }

  function renderStudioPresetOptions() {
    stPreset.innerHTML = "";
    THEMES.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.name;
      stPreset.appendChild(opt);
    });
  }

  function iconUse(id, size = 15) {
    return `<svg width="${size}" height="${size}" aria-hidden="true"><use href="#${id}"/></svg>`;
  }

  function formatDiscordText(raw) {
    return escapeHtml(raw)
      .replace(/`([^`]+)`/g, '<code class="dc-inline-code">$1</code>')
      .replace(/#([a-z0-9-]+)/g, (match, slug) =>
        CHANNELS[slug] ? `<span class="dc-mention-pill" data-jump-channel="${slug}">#${slug}</span>` : match
      );
  }

  function syncSelfStatusText() {
    if (!dcSelfStatus) return;
    dcSelfStatus.textContent = connectedVoiceId ? "In Voice" : `Building Solunar ${activeVersion}`;
  }

  function syncVoiceButtonsUI() {
    const toggleAttr = (id, state) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute("aria-pressed", String(state));
    };
    const effectiveMic = micMuted || audioDeafened;
    toggleAttr("dc-mic-btn", effectiveMic);
    toggleAttr("dc-stage-mic-btn", effectiveMic);
    toggleAttr("dc-deaf-btn", audioDeafened);
    toggleAttr("dc-cam-btn", voiceCamOn);
    toggleAttr("dc-stage-cam-btn", voiceCamOn);
    toggleAttr("dc-screen-btn", voiceScreenOn);
    toggleAttr("dc-stage-screen-btn", voiceScreenOn);
    toggleAttr("dc-activity-btn", voiceActivityOn);
    toggleAttr("dc-soundboard-btn", voiceSoundOn);
    toggleAttr("dc-stage-sound-btn", voiceSoundOn);

    if (dcVoicePanel) dcVoicePanel.hidden = !connectedVoiceId;
    if (connectedVoiceId && VOICE_ROOMS[connectedVoiceId] && dcVoiceSub) {
      const room = VOICE_ROOMS[connectedVoiceId];
      dcVoiceSub.textContent = `${room.name} / ${room.serverName}`;
    }
    syncSelfStatusText();
    if (inVoiceStage) renderVoiceStage();
  }

  function showVoiceStage(show) {
    inVoiceStage = Boolean(show && connectedVoiceId);
    if (dcChatView) dcChatView.hidden = inVoiceStage;
    if (dcVoiceStage) dcVoiceStage.hidden = !inVoiceStage;
    if (inVoiceStage) renderVoiceStage();
  }

  function enterVoiceChannel(voiceId) {
    const room = VOICE_ROOMS[voiceId];
    if (!room) return;
    connectedVoiceId = voiceId;
    if (dcStageTitle) dcStageTitle.textContent = room.name;
    renderSidebar();
    syncVoiceButtonsUI();
    showVoiceStage(true);
    discordApp?.classList.remove("is-mobile-nav-open");
  }

  function disconnectVoice() {
    connectedVoiceId = null;
    voiceCamOn = false;
    voiceScreenOn = false;
    voiceActivityOn = false;
    voiceSoundOn = false;
    showVoiceStage(false);
    renderSidebar();
    syncVoiceButtonsUI();
    showToast("Disconnected from voice");
  }

  function renderVoiceStage() {
    if (!dcStageGrid || !connectedVoiceId) return;
    const room = VOICE_ROOMS[connectedVoiceId];
    if (!room) return;
    const tiles = [];

    if (voiceScreenOn) {
      const preset = THEMES[activeIndex];
      tiles.push(`
        <div class="dc-stage-tile is-screen">
          <div class="dc-stage-screen-preview">
            <span class="dc-stage-screen-meta">Streaming Solunar · ${escapeHtml(preset ? preset.name : "Live Preview")} (${activeVersion})</span>
          </div>
          <div class="dc-stage-name">${iconUse("dc-i-screen", 14)} <span>frozenofcl's Screen</span></div>
        </div>
      `);
    }

    const participants = ["frozenofcl", ...room.peers];
    participants.forEach((key, idx) => {
      const prof = POPOUT_PROFILES[key] || POPOUT_PROFILES.frozenofcl;
      const isSelf = key === "frozenofcl";
      const speaking = isSelf ? !(micMuted || audioDeafened) : idx === 1;
      const badge = isSelf && (micMuted || audioDeafened) ? iconUse("dc-i-mic-off", 13) : "";
      tiles.push(`
        <div class="dc-stage-tile${speaking ? " is-speaking" : ""}">
          <div class="dc-avatar dc-avatar-lg ${prof.avatarClass}">
            <span>${escapeHtml(prof.initial)}</span>
            <span class="dc-status-dot status-online"></span>
          </div>
          <div class="dc-stage-name">${badge}<span>${escapeHtml(prof.name)}</span></div>
        </div>
      `);
    });

    dcStageGrid.innerHTML = tiles.join("");
  }

  function renderSidebar() {
    if (!dcChannelScroll) return;
    const srv = SERVERS[activeGuild] || SERVERS.solunar;
    if (dcServerName) dcServerName.textContent = srv.name;
    if (dcTitlebarTitle) dcTitlebarTitle.textContent = srv.titlebar;

    document.querySelectorAll("[data-dc-guild]").forEach((item) => {
      item.classList.toggle("is-selected", item.dataset.dcGuild === activeGuild);
    });

    dcChannelScroll.innerHTML = "";
    srv.categories.forEach((cat) => {
      const catEl = document.createElement("div");
      catEl.className = "dc-cat-label";
      catEl.textContent = cat.label;
      dcChannelScroll.appendChild(catEl);

      cat.channels.forEach((ch) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isConnVoice = ch.isVoice && connectedVoiceId === ch.id;
        const isSelected = (!inVoiceStage && ch.id === activeChannel) || (inVoiceStage && isConnVoice);
        btn.className = `dc-channel${isSelected ? " is-selected" : ""}${ch.unread ? " is-unread" : ""}${isConnVoice ? " is-connected" : ""}`;
        btn.dataset.dcChannel = ch.id;

        if (ch.unread) {
          const dot = document.createElement("span");
          dot.className = "dc-unread-dot";
          dot.setAttribute("aria-hidden", "true");
          btn.appendChild(dot);
        }

        const iconMap = {
          megaphone: "dc-i-megaphone",
          speaker: "dc-i-speaker",
          at: "dc-i-at",
          hash: "dc-i-hash"
        };
        const iconSpan = document.createElement("span");
        iconSpan.className = "dc-ch-icon";
        iconSpan.innerHTML = iconUse(iconMap[ch.icon] || "dc-i-hash", 15);
        btn.appendChild(iconSpan);

        const nameSpan = document.createElement("span");
        nameSpan.className = "dc-ch-name";
        nameSpan.textContent = ch.label;
        btn.appendChild(nameSpan);

        btn.addEventListener("click", () => {
          ch.unread = false;
          if (ch.isVoice) enterVoiceChannel(ch.id);
          else selectChannel(ch.id);
        });

        dcChannelScroll.appendChild(btn);

        if (isConnVoice && VOICE_ROOMS[ch.id]) {
          const vWrap = document.createElement("div");
          vWrap.className = "dc-voice-users";
          const room = VOICE_ROOMS[ch.id];
          ["frozenofcl", ...room.peers].forEach((uKey, uIdx) => {
            const p = POPOUT_PROFILES[uKey];
            if (!p) return;
            const speaking = uKey === "frozenofcl" ? !(micMuted || audioDeafened) : uIdx === 1;
            const row = document.createElement("div");
            row.className = `dc-voice-user${speaking ? " is-speaking" : ""}`;
            row.innerHTML = `<span class="dc-mini-avatar ${p.avatarClass}">${escapeHtml(p.initial)}</span><span>${escapeHtml(p.name)}</span>`;
            vWrap.appendChild(row);
          });
          dcChannelScroll.appendChild(vWrap);
        }
      });
    });
  }

  function findChannelIcon(chId) {
    for (const srv of Object.values(SERVERS)) {
      for (const cat of srv.categories) {
        const hit = cat.channels.find((c) => c.id === chId);
        if (hit) return hit.icon;
      }
    }
    return "hash";
  }

  function clearReply() {
    activeReply = null;
    if (dcReplyBar) dcReplyBar.hidden = true;
  }

  function setReply(author, snippet) {
    activeReply = { author, snippet: snippet.slice(0, 64) };
    if (dcReplyTarget) dcReplyTarget.textContent = `@${author}`;
    if (dcReplyBar) dcReplyBar.hidden = false;
    document.getElementById("dc-composer-input")?.focus();
  }

  function renderPins(channelId) {
    if (!dcPinsList) return;
    const pins = (CHANNELS[channelId] && CHANNELS[channelId].pins) || [];
    dcPinsList.innerHTML = pins.length
      ? pins.map((p) => `<div class="dc-pin-card"><strong>${escapeHtml(p.author)}</strong>${formatDiscordText(p.text)}</div>`).join("")
      : `<div class="dc-pin-card"><strong>No pinned messages</strong>Pin important notes to keep them quick to find here.</div>`;
  }

  function selectChannel(channelId) {
    if (!CHANNELS[channelId]) return;
    activeChannel = channelId;
    clearReply();
    showVoiceStage(false);
    discordApp?.classList.remove("is-mobile-nav-open");

    const iconKey = findChannelIcon(channelId);
    const iconId = iconKey === "at" ? "dc-i-at" : iconKey === "megaphone" ? "dc-i-megaphone" : "dc-i-hash";
    if (dcHeaderIcon) dcHeaderIcon.innerHTML = iconUse(iconId, 18);

    const inputEl = document.getElementById("dc-composer-input");
    if (inputEl) {
      const chData = CHANNELS[channelId];
      inputEl.placeholder = chData.isDm ? `Message @${channelId.replace(/^dm-/, "")}` : `Message #${channelId}`;
    }

    renderSidebar();
    renderChannelMessages(channelId);
    renderPins(channelId);
  }

  function selectGuild(guildId) {
    const srv = SERVERS[guildId];
    if (!srv) return;
    activeGuild = guildId;
    if (guildId === "themes") {
      const badge = document.getElementById("dc-themes-badge");
      if (badge) badge.hidden = true;
      document.querySelector('[data-dc-guild="themes"]')?.classList.remove("has-unread");
    }
    const firstTextCat = srv.categories.find((c) => c.channels.some((ch) => !ch.isVoice));
    const firstCh = firstTextCat?.channels.find((ch) => !ch.isVoice);
    if (firstCh) selectChannel(firstCh.id);
    else renderSidebar();
  }

  function renderChannelMessages(channelId) {
    const ch = CHANNELS[channelId] || CHANNELS.showcase;
    const displayTitle = channelId.startsWith("dm-") ? channelId.replace(/^dm-/, "") : channelId;
    if (dcActiveChName) dcActiveChName.textContent = displayTitle;
    if (dcActiveChTopic) dcActiveChTopic.textContent = ch.topic;

    const filterQ = activeChatSearch.trim().toLowerCase();
    const visibleMsgs = filterQ
      ? ch.messages.filter((m) => `${m.author} ${m.text} ${m.embed?.title || ""}`.toLowerCase().includes(filterQ))
      : ch.messages;

    dcMessagesEl.innerHTML = "";
    visibleMsgs.forEach((m, idx) => {
      const prev = idx > 0 ? visibleMsgs[idx - 1] : null;
      const isCompact = Boolean(prev && prev.author === m.author && !m.replyTo && !m.embed && !prev.embed);

      const msgEl = document.createElement("div");
      msgEl.className = `dc-msg${isCompact ? " is-compact" : ""}`;

      const replyHtml = m.replyTo
        ? `<div class="dc-msg-reply-ref"><span class="dc-reply-author">@${escapeHtml(m.replyTo.author)}</span><span>${escapeHtml(m.replyTo.snippet)}</span></div>`
        : "";

      const embedHtml = m.embed
        ? `<div class="dc-embed">
            <div class="dc-embed-title">${escapeHtml(m.embed.title)}</div>
            <p class="dc-embed-desc">${escapeHtml(m.embed.desc)}</p>
          </div>`
        : "";

      const reactionsHtml =
        m.reactions && m.reactions.length
          ? `<div class="dc-reactions">${m.reactions
              .map(
                (r, rIdx) =>
                  `<button type="button" class="dc-react-pill${r.active ? " is-active" : ""}" data-react-idx="${rIdx}">${r.emoji} <span>${r.count}</span></button>`
              )
              .join("")}</div>`
          : "";

      const avatarCol = isCompact
        ? `<span class="dc-msg-gutter-time">${escapeHtml(m.time.replace(/^.*\s/, ""))}</span>`
        : `<div class="dc-avatar ${m.avatarClass}${m.userKey ? " is-clickable" : ""}"${m.userKey ? ` data-msg-user="${m.userKey}"` : ""}><span>${escapeHtml(m.initial)}</span></div>`;

      const headHtml = isCompact
        ? ""
        : `<div class="dc-msg-head">
            <span class="dc-msg-author${m.accentAuthor ? " is-accent" : ""}"${m.userKey ? ` data-msg-user="${m.userKey}"` : ""}>${escapeHtml(m.author)}</span>
            ${m.tag ? `<span class="dc-msg-tag">${escapeHtml(m.tag)}</span>` : ""}
            <span class="dc-msg-time">${escapeHtml(m.time)}</span>
          </div>`;

      msgEl.innerHTML = `
        <div class="dc-msg-actions">
          <button type="button" class="dc-msg-act btn-quick-react" title="Add ✨ reaction" aria-label="Add reaction">✨</button>
          <button type="button" class="dc-msg-act btn-msg-reply" title="Reply" aria-label="Reply">${iconUse("dc-i-reply", 13)}</button>
        </div>
        <div class="dc-msg-body-wrap" style="display:flex;gap:12px;width:100%;align-items:flex-start;min-width:0;">
          ${avatarCol}
          <div class="dc-msg-body">
            ${replyHtml}
            ${headHtml}
            <p class="dc-msg-text">${formatDiscordText(m.text)}</p>
            ${embedHtml}
            ${reactionsHtml}
          </div>
        </div>
      `;

      msgEl.querySelectorAll(".dc-react-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const rIdx = Number(pill.dataset.reactIdx);
          const target = m.reactions[rIdx];
          if (!target) return;
          target.active = !target.active;
          target.count += target.active ? 1 : -1;
          renderChannelMessages(channelId);
        });
      });

      msgEl.querySelector(".btn-quick-react")?.addEventListener("click", () => {
        m.reactions = m.reactions || [];
        const existing = m.reactions.find((r) => r.emoji === "✨");
        if (existing) {
          existing.active = !existing.active;
          existing.count += existing.active ? 1 : -1;
        } else {
          m.reactions.push({ emoji: "✨", count: 1, active: true });
        }
        renderChannelMessages(channelId);
      });

      msgEl.querySelector(".btn-msg-reply")?.addEventListener("click", () => {
        setReply(m.author, m.text);
      });

      msgEl.querySelectorAll("[data-msg-user]").forEach((el) => {
        el.addEventListener("click", () => showPopout(el.dataset.msgUser));
      });

      msgEl.querySelectorAll("[data-jump-channel]").forEach((el) => {
        el.addEventListener("click", () => {
          const targetCh = el.dataset.jumpChannel;
          if (CHANNELS[targetCh]) selectChannel(targetCh);
        });
      });

      dcMessagesEl.appendChild(msgEl);
    });
    dcMessagesEl.scrollTop = dcMessagesEl.scrollHeight;
  }

  function showPopout(userKey) {
    const profile = POPOUT_PROFILES[userKey] || POPOUT_PROFILES.frozenofcl;
    currentPopoutUser = userKey in POPOUT_PROFILES ? userKey : "frozenofcl";
    document.getElementById("popout-display-name").textContent = profile.name;
    document.getElementById("popout-handle").textContent = profile.handle;
    document.getElementById("popout-bio").textContent = profile.bio;
    const popAv = dcPopout.querySelector(".dc-avatar-lg");
    popAv.className = `dc-avatar dc-avatar-lg ${profile.avatarClass}`;
    popAv.querySelector("span").textContent = profile.initial;
    const rolesEl = document.getElementById("dc-popout-roles");
    if (rolesEl && profile.roles) {
      rolesEl.innerHTML = profile.roles
        .map((role) => `<span class="dc-role-chip"><span class="dc-role-dot"></span>${escapeHtml(role)}</span>`)
        .join("");
    }
    const dmInput = document.getElementById("dc-popout-dm-input");
    if (dmInput) dmInput.placeholder = `Message @${profile.name}`;
    dcPopout.hidden = false;
    previewPopoutBtn.setAttribute("aria-pressed", "true");
  }

  function hidePopout() {
    dcPopout.hidden = true;
    previewPopoutBtn.setAttribute("aria-pressed", "false");
  }

  function updateFullscreenUI(active) {
    if (!showcaseFrame) return;
    showcaseFrame.classList.toggle("is-fullscreen", active);
    document.body.classList.toggle("has-discord-fullscreen", active);
    if (previewFsBtn) {
      previewFsBtn.setAttribute("aria-pressed", String(active));
      const lbl = previewFsBtn.querySelector(".fs-label");
      if (lbl) lbl.textContent = active ? "Exit Full Screen" : "Full Screen";
      previewFsBtn.title = active ? "Exit Full Screen (Esc)" : "Open live Discord client in Full Screen";
    }
    if (dcWinFsBtn) {
      dcWinFsBtn.title = active ? "Exit Full Screen" : "Enter Full Screen";
    }
  }

  function isShowcaseFullscreen() {
    return Boolean(
      (showcaseFrame && document.fullscreenElement === showcaseFrame) ||
      showcaseFrame?.classList.contains("is-fullscreen")
    );
  }

  function toggleFullscreen() {
    if (!showcaseFrame) return;
    if (isShowcaseFullscreen()) {
      if (document.fullscreenElement === showcaseFrame && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      updateFullscreenUI(false);
    } else {
      updateFullscreenUI(true);
      if (showcaseFrame.requestFullscreen) {
        showcaseFrame.requestFullscreen().catch(() => {});
      }
    }
  }

  function filterThemes(tone) {
    activeTone = tone;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.tone === tone);
    });
    const q = activeQuery.trim().toLowerCase();
    document.querySelectorAll(".theme-card").forEach((card) => {
      const toneOk = tone === "all" || card.dataset.tone === tone;
      const queryOk = !q || (card.dataset.search || "").includes(q);
      card.hidden = !(toneOk && queryOk);
    });
  }

  // Wire Color Picker + Hex Sync
  function bindColorPair(pickerEl, hexEl, stateKey) {
    pickerEl.addEventListener("input", () => {
      setAutoCycle(false);
      studio[stateKey] = pickerEl.value;
      hexEl.value = pickerEl.value;
      syncPreviewAndCode();
    });
    hexEl.addEventListener("input", () => {
      const valid = normalizeHex(hexEl.value);
      if (valid) {
        setAutoCycle(false);
        studio[stateKey] = valid;
        pickerEl.value = valid;
        syncPreviewAndCode();
      }
    });
  }

  function initEvents() {
    // Nav Prev / Next / Auto Cycle
    document.getElementById("prev-theme").addEventListener("click", () => {
      setAutoCycle(false);
      applyPreset(activeIndex - 1);
    });

    document.getElementById("next-theme").addEventListener("click", () => {
      setAutoCycle(false);
      applyPreset(activeIndex + 1);
    });

    cycleToggleBtn.addEventListener("click", () => setAutoCycle(!autoCycle));
    if (mobileCycleToggle) {
      mobileCycleToggle.addEventListener("click", () => setAutoCycle(!autoCycle));
    }
    if (themesCycleBtn) {
      themesCycleBtn.addEventListener("click", () => setAutoCycle(!autoCycle));
    }

    document.querySelectorAll("[data-version-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setVersion(btn.dataset.versionBtn));
    });
    if (mobileVersionToggle) {
      mobileVersionToggle.addEventListener("click", () => {
        setVersion(activeVersion === "v2" ? "v1" : "v2");
      });
    }

    heroCopyCdnBtn.addEventListener("click", () => {
      const t = THEMES[activeIndex];
      copyText(`${getVer().themesBase}${t.file}`, `Copied ${t.name} (${activeVersion}) CDN URL`);
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Discord Toolbar & Fullscreen
    document.getElementById("preview-prev-theme")?.addEventListener("click", () => {
      setAutoCycle(false);
      applyPreset(activeIndex - 1);
    });

    document.getElementById("preview-next-theme")?.addEventListener("click", () => {
      setAutoCycle(false);
      applyPreset(activeIndex + 1);
    });

    const applyShadeMode = (mode) => {
      discordApp.dataset.shade = mode;
      document.querySelectorAll("[data-shade-mode]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.shadeMode === mode);
      });
    };

    document.querySelectorAll("[data-shade-mode]").forEach((btn) => {
      btn.addEventListener("click", () => applyShadeMode(btn.dataset.shadeMode));
    });

    const toggleGradientsAddon = () => {
      setAutoCycle(false);
      studio.gradientsOn = !studio.gradientsOn;
      stAddonGradients.checked = studio.gradientsOn;
      stGradientsOpts.hidden = !studio.gradientsOn;
      syncPreviewAndCode();
    };

    previewGradBtn?.addEventListener("click", toggleGradientsAddon);
    dcSetGradToggle?.addEventListener("click", toggleGradientsAddon);

    previewPopoutBtn?.addEventListener("click", () => {
      if (dcPopout.hidden) showPopout("frozenofcl");
      else hidePopout();
    });

    previewFsBtn?.addEventListener("click", toggleFullscreen);
    dcWinFsBtn?.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", () => {
      const fsActive = document.fullscreenElement === showcaseFrame;
      if (!fsActive && showcaseFrame?.classList.contains("is-fullscreen")) {
        updateFullscreenUI(false);
      } else if (fsActive) {
        updateFullscreenUI(true);
      }
    });

    document.getElementById("dc-popout-close")?.addEventListener("click", hidePopout);

    document.querySelectorAll("[data-popout-user]").forEach((btn) => {
      btn.addEventListener("click", () => showPopout(btn.dataset.popoutUser));
    });

    document.getElementById("dc-popout-dm-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const dmInput = document.getElementById("dc-popout-dm-input");
      const text = dmInput?.value.trim();
      if (!text) return;
      const prof = POPOUT_PROFILES[currentPopoutUser] || POPOUT_PROFILES.luna;
      const targetDm = prof.dmChannel || "dm-luna";
      CHANNELS[targetDm]?.messages.push({
        author: "You",
        tag: "PREVIEW",
        avatarClass: "av-2",
        initial: "Y",
        time: "Just now",
        accentAuthor: false,
        text,
        reactions: []
      });
      dmInput.value = "";
      hidePopout();
      activeGuild = "dms";
      selectChannel(targetDm);
    });

    // Guild Rail & Mobile Drawer
    document.querySelectorAll("[data-dc-guild]").forEach((item) => {
      item.addEventListener("click", () => selectGuild(item.dataset.dcGuild));
    });
    document.getElementById("dc-discover-btn")?.addEventListener("click", () => {
      selectGuild("themes");
      showToast("Browsing Solunar Presets server");
    });
    document.getElementById("dc-mobile-nav-btn")?.addEventListener("click", () => {
      discordApp?.classList.toggle("is-mobile-nav-open");
    });
    document.getElementById("dc-win-inbox")?.addEventListener("click", () => {
      dcPinsBtn?.click();
    });

    // Header Actions, Search, Pins & Member List Toggle
    const toggleMemberList = () => {
      if (!discordApp) return;
      const hidden = discordApp.classList.toggle("is-members-hidden");
      ["dc-members-toggle-btn", "dc-stage-members-btn"].forEach((id) => {
        const b = document.getElementById(id);
        if (b) {
          b.classList.toggle("is-active", !hidden);
          b.setAttribute("aria-pressed", String(!hidden));
        }
      });
    };
    document.getElementById("dc-members-toggle-btn")?.addEventListener("click", toggleMemberList);
    document.getElementById("dc-stage-members-btn")?.addEventListener("click", toggleMemberList);

    dcPinsBtn?.addEventListener("click", () => {
      if (!dcPinsPopout) return;
      const open = dcPinsPopout.hidden;
      if (open) renderPins(activeChannel);
      dcPinsPopout.hidden = !open;
      dcPinsBtn.setAttribute("aria-expanded", String(open));
    });
    document.getElementById("dc-pins-close")?.addEventListener("click", () => {
      if (dcPinsPopout) dcPinsPopout.hidden = true;
      dcPinsBtn?.setAttribute("aria-expanded", "false");
    });
    document.getElementById("dc-threads-btn")?.addEventListener("click", () => showToast("All channel threads up to date"));
    document.getElementById("dc-notif-btn")?.addEventListener("click", () => showToast("Notifications: Only @mentions"));

    dcSearchInput?.addEventListener("input", () => {
      activeChatSearch = dcSearchInput.value;
      renderChannelMessages(activeChannel);
    });

    // Composer, Reply, Attach & Emoji Picker
    document.getElementById("dc-reply-cancel")?.addEventListener("click", clearReply);
    document.getElementById("dc-attach-btn")?.addEventListener("click", () => {
      const input = document.getElementById("dc-composer-input");
      if (!input) return;
      const preset = THEMES[activeIndex];
      input.value = `Using \`${preset ? preset.name : "Solunar"}\` in ${activeVersion}!`;
      input.focus();
    });
    document.getElementById("dc-emoji-btn")?.addEventListener("click", () => {
      if (dcEmojiPicker) dcEmojiPicker.hidden = !dcEmojiPicker.hidden;
    });
    dcEmojiPicker?.querySelectorAll("[data-emoji]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById("dc-composer-input");
        if (input) {
          input.value += btn.dataset.emoji;
          input.focus();
        }
        dcEmojiPicker.hidden = true;
      });
    });

    document.getElementById("dc-composer-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("dc-composer-input");
      const text = input?.value.trim();
      if (!text) return;
      const msg = {
        author: "You",
        tag: "PREVIEW",
        avatarClass: "av-2",
        initial: "Y",
        time: "Just now",
        accentAuthor: false,
        text,
        reactions: []
      };
      if (activeReply) msg.replyTo = { ...activeReply };
      CHANNELS[activeChannel].messages.push(msg);
      input.value = "";
      clearReply();
      renderChannelMessages(activeChannel);
    });

    // Voice Dock & Stage Controls
    const toggleMic = () => {
      micMuted = !micMuted;
      if (!micMuted && audioDeafened) audioDeafened = false;
      renderSidebar();
      syncVoiceButtonsUI();
    };
    const toggleDeaf = () => {
      audioDeafened = !audioDeafened;
      renderSidebar();
      syncVoiceButtonsUI();
    };
    const toggleCam = () => {
      voiceCamOn = !voiceCamOn;
      syncVoiceButtonsUI();
    };
    const toggleScreen = () => {
      voiceScreenOn = !voiceScreenOn;
      if (voiceScreenOn && connectedVoiceId && !inVoiceStage) showVoiceStage(true);
      syncVoiceButtonsUI();
    };
    const toggleSound = () => {
      voiceSoundOn = !voiceSoundOn;
      syncVoiceButtonsUI();
    };

    document.getElementById("dc-mic-btn")?.addEventListener("click", toggleMic);
    document.getElementById("dc-stage-mic-btn")?.addEventListener("click", toggleMic);
    document.getElementById("dc-deaf-btn")?.addEventListener("click", toggleDeaf);
    document.getElementById("dc-cam-btn")?.addEventListener("click", toggleCam);
    document.getElementById("dc-stage-cam-btn")?.addEventListener("click", toggleCam);
    document.getElementById("dc-screen-btn")?.addEventListener("click", toggleScreen);
    document.getElementById("dc-stage-screen-btn")?.addEventListener("click", toggleScreen);
    document.getElementById("dc-activity-btn")?.addEventListener("click", () => {
      voiceActivityOn = !voiceActivityOn;
      syncVoiceButtonsUI();
    });
    document.getElementById("dc-soundboard-btn")?.addEventListener("click", toggleSound);
    document.getElementById("dc-stage-sound-btn")?.addEventListener("click", toggleSound);
    document.getElementById("dc-voice-disconnect")?.addEventListener("click", disconnectVoice);
    document.getElementById("dc-stage-disconnect-btn")?.addEventListener("click", disconnectVoice);
    document.getElementById("dc-voice-jump-stage")?.addEventListener("click", () => showVoiceStage(true));
    document.getElementById("dc-stage-chat-btn")?.addEventListener("click", () => showVoiceStage(false));

    // In-Client User Settings Overlay
    const stopMicTest = () => {
      clearInterval(micTestTimer);
      micTestTimer = null;
      const testBtn = document.getElementById("dc-mic-test-btn");
      const fill = document.getElementById("dc-notch-fill");
      if (testBtn) {
        testBtn.setAttribute("aria-pressed", "false");
        testBtn.textContent = "Let's Check";
      }
      if (fill) fill.style.width = "42%";
    };

    const closeSettingsModal = () => {
      if (dcSettingsModal) dcSettingsModal.hidden = true;
      stopMicTest();
    };

    document.getElementById("dc-settings-btn")?.addEventListener("click", () => {
      if (dcSettingsModal) dcSettingsModal.hidden = false;
    });
    document.getElementById("dc-settings-close")?.addEventListener("click", closeSettingsModal);
    document.getElementById("dc-set-next-theme")?.addEventListener("click", () => {
      setAutoCycle(false);
      applyPreset(activeIndex + 1);
    });

    document.querySelectorAll("[data-dc-settings-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.dataset.dcSettingsTab;
        document.querySelectorAll("[data-dc-settings-tab]").forEach((b) => {
          b.classList.toggle("is-selected", b.dataset.dcSettingsTab === target);
        });
        document.querySelectorAll("[data-dc-settings-pane]").forEach((pane) => {
          pane.hidden = pane.dataset.dcSettingsPane !== target;
        });
        const heading = document.getElementById("dc-settings-heading");
        if (heading) heading.textContent = tabBtn.textContent;
      });
    });

    document.getElementById("dc-mic-test-btn")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const active = btn.getAttribute("aria-pressed") === "true";
      if (active) {
        stopMicTest();
      } else {
        btn.setAttribute("aria-pressed", "true");
        btn.textContent = "Stop Testing";
        const fill = document.getElementById("dc-notch-fill");
        micTestTimer = setInterval(() => {
          if (fill) fill.style.width = `${22 + Math.floor(Math.random() * 68)}%`;
        }, 160);
      }
    });

    document.getElementById("dc-studio-jump")?.addEventListener("click", () => {
      closeSettingsModal();
      if (isShowcaseFullscreen()) toggleFullscreen();
      document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (dcSettingsModal && !dcSettingsModal.hidden) {
        closeSettingsModal();
      } else if (dcPinsPopout && !dcPinsPopout.hidden) {
        dcPinsPopout.hidden = true;
        dcPinsBtn?.setAttribute("aria-expanded", "false");
      } else if (dcEmojiPicker && !dcEmojiPicker.hidden) {
        dcEmojiPicker.hidden = true;
      } else if (dcPopout && !dcPopout.hidden) {
        hidePopout();
      } else if (isShowcaseFullscreen()) {
        toggleFullscreen();
      }
    });

    // Tone Filter Pills & Search
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => filterThemes(pill.dataset.tone));
    });
    if (themeSearch) {
      themeSearch.addEventListener("input", () => {
        activeQuery = themeSearch.value;
        filterThemes(activeTone);
      });
    }

    // Studio Controls
    stPreset.addEventListener("change", () => {
      setAutoCycle(false);
      const idx = THEMES.findIndex((t) => t.id === stPreset.value);
      if (idx >= 0) applyPreset(idx);
    });

    stName.addEventListener("input", () => {
      setAutoCycle(false);
      studio.name = stName.value;
      syncPreviewAndCode();
    });

    stAuthor.addEventListener("input", () => {
      setAutoCycle(false);
      studio.author = stAuthor.value;
      syncPreviewAndCode();
    });

    stImpVc.addEventListener("click", () => {
      setAutoCycle(false);
      studio.importVencord = !studio.importVencord;
      stImpVc.classList.toggle("is-on", studio.importVencord);
      stImpVc.setAttribute("aria-pressed", String(studio.importVencord));
      syncPreviewAndCode();
    });

    stImpBd.addEventListener("click", () => {
      setAutoCycle(false);
      studio.importBD = !studio.importBD;
      stImpBd.classList.toggle("is-on", studio.importBD);
      stImpBd.setAttribute("aria-pressed", String(studio.importBD));
      syncPreviewAndCode();
    });

    bindColorPair(stMainColor, stMainHex, "main");
    bindColorPair(stHoverColor, stHoverHex, "hover");
    bindColorPair(stUnreadColor, stUnreadHex, "unread");
    bindColorPair(stGrad1, stGrad1Hex, "grad1");
    bindColorPair(stGrad2, stGrad2Hex, "grad2");

    stBgUrl.addEventListener("input", () => {
      setAutoCycle(false);
      studio.bgUrl = stBgUrl.value;
      syncPreviewAndCode();
    });

    [
      [stBrightness, "brightness"],
      [stContrast, "contrast"],
      [stSaturate, "saturate"],
      [stBlur, "blur"],
      [stShading, "shadingPct"],
      [stGradDeg, "gradDeg"],
      [stServerSize, "serverSize"]
    ].forEach(([el, key]) => {
      el.addEventListener("input", () => {
        setAutoCycle(false);
        studio[key] = Number(el.value);
        syncPreviewAndCode();
      });
    });

    stFont.addEventListener("change", () => {
      setAutoCycle(false);
      studio.font = stFont.value;
      syncPreviewAndCode();
    });

    stAddonGradients.addEventListener("change", () => {
      setAutoCycle(false);
      studio.gradientsOn = stAddonGradients.checked;
      stGradientsOpts.hidden = !studio.gradientsOn;
      syncPreviewAndCode();
    });

    stAddonServerSize.addEventListener("change", () => {
      setAutoCycle(false);
      studio.serverSizeOn = stAddonServerSize.checked;
      stServerSizeOpts.hidden = !studio.serverSizeOn;
      syncPreviewAndCode();
    });

    document.getElementById("studio-reset-btn").addEventListener("click", () => {
      const t = THEMES[activeIndex];
      studio.author = "frozenofcl";
      studio.importVencord = true;
      studio.importBD = false;
      studio.font = '"gg sans", "Helvetica Neue", Helvetica, Arial, sans-serif';
      studio.gradientsOn = false;
      studio.serverSizeOn = false;
      studio.gradDeg = 130;
      studio.serverSize = 48;
      loadPresetIntoStudio(t);
      showToast(`Reset Studio to ${t.name}`);
    });

    document.getElementById("studio-copy-css").addEventListener("click", () => {
      copyText(studioCodeOutput.textContent, "Copied custom Solunar CSS");
    });

    document.getElementById("studio-download-css").addEventListener("click", () => {
      const blob = new Blob([studioCodeOutput.textContent], { type: "text/css;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = studioFilename.textContent;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${studioFilename.textContent}`);
    });

    // Install Tabs
    document.querySelectorAll("[data-install-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.installTab;
        document.querySelectorAll("[data-install-tab]").forEach((t) => {
          const isAct = t.dataset.installTab === target;
          t.classList.toggle("is-active", isAct);
          t.setAttribute("aria-selected", String(isAct));
        });
        document.querySelectorAll("[data-install-panel]").forEach((panel) => {
          const match = panel.dataset.installPanel === target;
          panel.hidden = !match;
          panel.classList.toggle("is-active", match);
        });
      });
    });

    // Copy Codeblocks
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetEl = document.getElementById(btn.dataset.copyTarget);
        if (targetEl) copyText(targetEl.textContent.trim(), "Copied to clipboard");
      });
    });

    // Scroll-Spy for Floating Nav
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-nav-link]"));
    const sections = Array.from(document.querySelectorAll("[data-section]"));
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.dataset.section;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.dataset.navLink === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  // Initialize
  renderDock();
  renderSidebar();
  syncVoiceButtonsUI();
  renderPins(activeChannel);
  renderStudioPresetOptions();
  initEvents();
  applyPreset(activeIndex, true);
  setVersion("v2", true);
  updateCycleUI();
  startCycle();
})();
