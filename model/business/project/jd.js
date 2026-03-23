/*
 * @Author: yxc
 * @Description:
 * @Date: 2026-01-25 19:58:44
 * @LastEditTime: 2026-02-01 23:19:28
 * @FilePath: /Augustus/model/business/project/jd.js
 */
module.exports = {
  name: "京东",
  desc: "京东项目描述",
  homePage: "/schema?proj_key=jd&key=product",
  menu: [
    {
      key: "shop-setting",
      name: "店铺设置",
      menuType: "group",
      subMenu: [
        {
          key: "info-setting",
          name: "店铺信息",
          menuType: "module",
          moduleType: "custom",
          customConfig: {
            path: "/todo",
          },
        },
        {
          key: "quality-setting",
          name: "店铺资质",
          menuType: "module",
          moduleType: "iframe",
          iframeConfig: {
            path: "https://www.jd.com",
          },
        },
      ],
    },
  ],
};
