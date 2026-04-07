const path = require("path");
const HtmlPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const isDev = process.env.NODE_ENV !== "production";

module.exports = {
  entry: "./src/index.tsx",

  resolve: {
    extensions: [".tsx", ".ts", ".js"],
    alias: { "@": path.resolve(__dirname, "../src") },
  },

  module: {
    rules: [
      // typescript

      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            plugins: [isDev && "react-refresh/babel"].filter(Boolean),
          },
        },
      },

      // стили

      {
        test: /\.(css|scss)$/,
        use: [
          isDev ? "style-loader" : MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              modules: {
                auto: true,
                localIdentName: isDev ? "[name]__[local]" : "[hash:base64:5]",
              },
            },
          },
          "postcss-loader",
          "sass-loader",
        ],
      },

      // изображения и шрифты

      {
        test: /\.(png|jpg|gif|webp|woff2?)$/,
        type: "asset",
        parser: { dataUrlCondition: { maxSize: 8192 } },
      },

      // SVG как React-компонент

      {
        test: /\.svg$/,
        use: [{ loader: "@svgr/webpack" }],
      },
    ],
  },

  plugins: [
    new HtmlPlugin({ template: "./public/index.html" }),
    !isDev &&
      new MiniCssExtractPlugin({
        filename: "[name].[contenthash].css",
      }),
  ].filter(Boolean),
};
