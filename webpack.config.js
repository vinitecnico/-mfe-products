const {
  shareAll,
  withModuleFederationPlugin,
} = require("@angular-architects/module-federation/webpack");

module.exports = withModuleFederationPlugin({
  name: "mfe-products",
  exposes: {
    "./ListModule": "./src/app/modules/list/list.module.ts",
    "./DetailModule": "./src/app/modules/detail/detail.module.ts",
  },
  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    }),
  },
});
