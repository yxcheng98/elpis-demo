/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:03:39
 * @LastEditTime: 2026-02-02 00:03:13
 * @FilePath: /Augustus/model/business/project/taobao.js
 */
module.exports = {
  name: "淘宝",
  desc: "淘宝电商系统",
  homePage: "/schema?proj_key=taobao&key=product",
  menu: [
    {
      key: "order",
      name: "订单",
      moduleType: "iframe",
      iframeConfig: {
        path: "http://www.baidu.com",
      },
    },
    {
      key: "operating",
      name: "运营活动",
      menuType: "module",
      moduleType: "sider",
      siderConfig: {
        menu: [
          {
            key: "coupon",
            name: "优惠券",
            menuType: "module",
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "limited",
            name: "限量购",
            menuType: "module",
            moduleType: "custom",
            customConfig: {
              path: "/todo",
            },
          },
          {
            key: "festival",
            name: "节日活动",
            menuType: "module",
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
