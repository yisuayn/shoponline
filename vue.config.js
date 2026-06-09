const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  // webpack代理跨域
  devServer: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', //目标后端服务器地址
        // pathRewrite: { '^/api': '' },
      },
    },
  },
});
