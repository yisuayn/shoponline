module.exports = {
  presets: ["@vue/cli-plugin-babel/preset"],
  plugins: [
    // Element UI 按需引入配置
    [
      'import',
      {
        libraryName: 'element-ui',
        styleLibraryName: 'theme-chalk'
      },
      'element'
    ],
    // Ant Design Vue 按需引入配置
    [
      'import',
      {
        libraryName: 'ant-design-vue',
        libraryDirectory: 'es',
        style: 'css'
      },
      'antd'
    ]
  ]
};
