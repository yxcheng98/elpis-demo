/*
 * @Author: yxc
 * @Description:
 * @Date: 2026-03-22 15:04:45
 * @LastEditTime: 2026-03-22 15:05:55
 * @FilePath: /studyZX/elpis-demo/app/router/business.js
 */
module.exports = (app, router) => {
  const { business: businessController } = app.controller;
  router.put(
    "/api/proj/product",
    businessController.update.bind(businessController),
  );
  router.post(
    "/api/proj/product",
    businessController.create.bind(businessController),
  );
  router.delete(
    "/api/proj/product",
    businessController.remove.bind(businessController),
  );
  router.get(
    "/api/proj/product",
    businessController.get.bind(businessController),
  );
  router.get(
    "/api/proj/product/list",
    businessController.getList.bind(businessController),
  );
  router.get(
    "/api/proj/product_enum/list",
    businessController.getProductEnumList.bind(businessController),
  );
};
