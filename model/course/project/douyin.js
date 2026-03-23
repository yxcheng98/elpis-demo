/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:04:09
 * @LastEditTime: 2026-01-23 22:43:13
 * @FilePath: /Augustus/model/course/project/douyin.js
 */
module.exports = {
  name: "抖音课堂",
  desc: "一个基于抖音短视频的在线教育平台",
  homePage: "/todo?proj_key=douyin&key=video",
  menu: [
    {
      key: "traffic",
      name: "流量管理",
      menuType: "module",
      moduleType: "sider",
      siderConfig: {
        menu: [
          {
            key: "user-traffic", //菜单唯一值
            name: "学员流量", //菜单名称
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
