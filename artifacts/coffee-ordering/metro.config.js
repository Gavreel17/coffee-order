const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Disable CSS module transformation — the workspace excludes lightningcss-win32-x64-msvc
// (a Linux-only Replit setup). This prevents Metro from crashing on Windows.
config.transformer = config.transformer ?? {};
config.transformer.unstable_allowRequireContext = true;

// Remove CSS from asset extensions so Metro doesn't try to transform it
if (config.resolver && config.resolver.assetExts) {
  config.resolver.assetExts = config.resolver.assetExts.filter(
    (ext) => ext !== "css"
  );
}

// Ensure .css files are treated as source (JS) so they get a stub, not lightningcss
if (config.resolver && config.resolver.sourceExts) {
  if (!config.resolver.sourceExts.includes("css")) {
    config.resolver.sourceExts = [...config.resolver.sourceExts, "css"];
  }
}

module.exports = config;
