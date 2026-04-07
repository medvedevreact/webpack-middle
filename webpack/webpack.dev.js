const { merge } = require("webpack-merge");
const common = require("./webpack.common");
const ReactRefreshPlugin = require("@pmmmwh/react-refresh-webpack-plugin");

module.exports = merge(common, {
  mode: "development",

  devtool: "eval-source-map",

  // Настройки для локальной разработки

  devServer: {
    port: 3000,
    hot: true,
    historyApiFallback: true,
    open: true,
  },

  output: {
    publicPath: "/",
  },

  plugins: [new ReactRefreshPlugin()],
});
