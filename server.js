/*
 * @Author: yxc
 * @Description:
 * @Date: 2026-03-19 20:56:03
 * @LastEditTime: 2026-03-20 10:58:33
 * @FilePath: /elpis-demo/server.js
 */
const { serverStart } = require("@yxcheng/augustus");
const app = serverStart({
  name: "elpis-demo",
  homePage: "/view/project-list",
});
