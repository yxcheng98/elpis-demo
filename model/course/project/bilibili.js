/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:04:24
 * @LastEditTime: 2026-01-23 22:19:58
 * @FilePath: /Augustus/model/course/project/bilibili.js
 */
module.exports = {
  name: "B站课堂",
  desc: "B站在线教育平台",
  homePage: "/todo?proj_key=bilibili&key=video",
  menu: [
    {
      key: "video",
      name: "视频管理（B站）",
    },
    {
      key: "user",
      name: "用户管理",
    },
    {
      key: "classic",
      name: "课程资料",
      menuType: "module",
      moduleType: "sider",
      siderConfig: {
        menu: [
          {
            key: "pdf", //菜单唯一值
            name: "PDF", //菜单名称
            menuType: "module", //枚举值，group/module
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "excel", //菜单唯一值
            name: "Excel", //菜单名称
            menuType: "module", //枚举值，group/module
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "word", //菜单唯一值
            name: "Word", //菜单名称
            menuType: "module", //枚举值，group/module
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
        ],
      },
    },
  ],
};
