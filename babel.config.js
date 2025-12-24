module.exports = {
  presets: [
    'module:@react-native/babel-preset'
  ],
  plugins: [
    [
      "module-resolver",
      {
        root: ["./src"],
        alias: {
          "@app": "./src/App", // Alias for App.js
          "@assets": "./src/assets",
          "@components": "./src/components",
          "@constants": "./src/constants",
          "@navigation": "./src/navigation",
          "@screens": "./src/screens",
          "@utils": "./src/utils",
        },
      },
    ],
  ],
};
