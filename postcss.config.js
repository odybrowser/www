module.exports = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["{app,components,styles}/**/*.{ts,tsx}"],
      useCSSLayers: true,
    },
  },
};
