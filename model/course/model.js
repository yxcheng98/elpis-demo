/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:03:08
 * @LastEditTime: 2025-09-03 22:30:09
 * @FilePath: /Augustus/model/course/model.js
 */
module.exports = {
  model: "dashboard",
  name: "课程系统",
  menu: [
    {
      key: "video",
      name: "视频管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
    {
      key: "user",
      name: "用户管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
  ],
};
