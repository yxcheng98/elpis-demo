/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:03:28
 * @LastEditTime: 2026-02-02 00:03:03
 * @FilePath: /Augustus/model/business/project/pdd.js
 */
module.exports = {
  name: "拼多多",
  desc: "拼多多电商系统",
  homePage: "/schema?proj_key=pdd&key=product",
  menu: [
    {
      key: "product",
      name: "商品管理拼多多",
    },
    {
      key: "client",
      name: "客户管理拼多多",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/client",
        schema: {},
      },
    },
    {
      key: "data",
      name: "数据分析",
      menuType: "module",
      moduleType: "sider",
      siderConfig: {
        menu: [
          {
            key: "analysis",
            name: "电商罗盘",
            menuType: "module",
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "sider-search",
            name: "信息查询",
            menuType: "module",
            moduleType: "iframe",
            iframeConfig: {
              path: "http://www.baidu.com",
            },
          },
          {
            key: "categories",
            name: "分类数据",
            menuType: "group",
            subMenu: [
              {
                key: "categories-1",
                name: "分类数据1",
                menuType: "module",
                moduleType: "custom",
                customConfig: {
                  path: "/todo",
                },
              },
              {
                key: "categories-2",
                name: "分类数据2",
                menuType: "module",
                moduleType: "iframe",
                iframeConfig: {
                  path: "https://www.baidu.com",
                },
              },
              {
                key: "tags",
                name: "标签",
                moduleType: "schema",
                schemaConfig: {
                  api: "/api/client",
                  schema: {},
                },
              },
            ],
          },
        ],
      },
    },
    {
      key: "search",
      name: "信息查询",
      moduleType: "iframe",
      menuType: "module",
      iframeConfig: {
        path: "http://www.baidu.com",
      },
    },
  ],
};
