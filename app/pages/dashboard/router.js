/*
 * @Author: yxc
 * @Description:
 * @Date: 2026-03-21 21:46:39
 * @LastEditTime: 2026-03-21 21:59:06
 * @FilePath: /studyZX/elpis-demo/app/pages/dashboard/router.js
 */
module.exports = ({ routes, siderRoutes }) => {
  // 头部路由
  routes.push({
    path: "/view/dashboard/todo",
    component: () => import("./todo/todo.vue"),
  });
  // 侧边路由
  siderRoutes.push({
    path: "todo",
    component: () => import("./todo/todo.vue"),
  });
};
