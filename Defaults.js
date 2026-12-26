// Defaults.js - Stage Control Plus's settings: their defaults, and what each may be.
//
// Code rather than JSON files, so Stage Control Plus reads no files at run time. Settings
// are stored on Stage Control Plus's entry in shell.json (by the Omarchy shell), holding
// only what differs from DEFAULTS; Settings.merge() validates them against
// SCHEMA before anything uses them.

var DEFAULTS = {
  barIcon: true,
  gestureFingers: 4,
  appExposeGesture: true,
  desktopSwipeFingers: 0,
  shortcuts: true,
  stageKey: "SUPER + D",
  stageKeyAction: "cycle",
  appWindowsKey: "SUPER + ALT + A",
  macShortcuts: false,
  cornerTopLeft: "stage",
  cornerTopRight: "none",
  cornerBottomLeft: "none",
  cornerBottomRight: "none",
  hotCornerDelay: 90,
  hotCornerDisplays: "all",
  workspaceScope: "all",
  windowSource: "thisDisplay",
  quickLookPlacement: "in-place",
  groupByApp: false,
  windowTitles: "hover",
  appIcons: true,
  spacesBar: "expanded",
  renumberDesktops: true,
  closeButtons: true,
  middleClickClose: true,
  showMinimized: true,
  background: "blur",
  dim: 25,
  glass: "liquid",
  highlight: "accent",
  reduceMotion: false,
  speed: 100
}

var SCHEMA = {
  types: {
    barIcon: "bool",
    gestureFingers: "int",
    appExposeGesture: "bool",
    desktopSwipeFingers: "int",
    shortcuts: "bool",
    stageKey: "shortcut",
    stageKeyAction: "string",
    appWindowsKey: "shortcut",
    macShortcuts: "bool",
    cornerTopLeft: "string",
    cornerTopRight: "string",
    cornerBottomLeft: "string",
    cornerBottomRight: "string",
    hotCornerDelay: "int",
    hotCornerDisplays: "string",
    workspaceScope: "string",
    windowSource: "string",
    quickLookPlacement: "string",
    groupByApp: "bool",
    windowTitles: "string",
    appIcons: "bool",
    spacesBar: "string",
    renumberDesktops: "bool",
    closeButtons: "bool",
    middleClickClose: "bool",
    showMinimized: "bool",
    background: "string",
    dim: "int",
    glass: "string",
    highlight: "string",
    reduceMotion: "bool",
    speed: "int"
  },
  choices: {
    gestureFingers: [0, 3, 4, 5],
    desktopSwipeFingers: [0, 3, 4, 5],
    stageKeyAction: ["toggle", "cycle"],
    cornerTopLeft: ["none", "stage", "appWindows", "launchpad", "menu", "lock", "screensaver"],
    cornerTopRight: ["none", "stage", "appWindows", "launchpad", "menu", "lock", "screensaver"],
    cornerBottomLeft: ["none", "stage", "appWindows", "launchpad", "menu", "lock", "screensaver"],
    cornerBottomRight: ["none", "stage", "appWindows", "launchpad", "menu", "lock", "screensaver"],
    hotCornerDisplays: ["all", "outermost"],
    workspaceScope: ["all", "current"],
    windowSource: ["thisDisplay", "allDisplays"],
    quickLookPlacement: ["in-place", "centered"],
    windowTitles: ["hover", "always", "never"],
    spacesBar: ["auto", "expanded", "hidden"],
    background: ["blur", "dim"],
    glass: ["liquid", "frosted", "solid"],
    highlight: ["accent", "blue", "purple", "pink", "red", "orange", "yellow", "green", "graphite"]
  },
  ranges: {
    dim: [0, 80],
    speed: [50, 200],
    hotCornerDelay: [0, 1000]
  }
}
