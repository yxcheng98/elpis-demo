module.exports = (app) => {
  const sleep = async (time) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, time);
    });
  };
  const baseController = require("@yxcheng/augustus").Controller.Base(app);
  return class BusinessController extends baseController {
    async create(ctx) {
      await sleep(500);
      const { product_name: productName, price, inventory } = ctx.request.body;
      this.success(ctx, {
        product_id: Date.now().toString(),
        product_name: productName,
        price: price,
        inventory: inventory,
      });
    }
    async update(ctx) {
      await sleep(500);
      const {
        product_id: productId,
        product_name: productName,
        price,
        inventory,
      } = ctx.request.body;
      this.success(ctx, {
        product_id: productId,
        product_name: productName,
        price: price,
        inventory: inventory,
      });
    }
    async remove(ctx) {
      await sleep(500);
      const { product_id: productId } = ctx.request.body;
      this.success(ctx, {
        product_id: productId,
        projKey: ctx.projKey,
      });
    }
    async get(ctx) {
      await sleep(500);
      const { product_id: productId } = ctx.request.query;
      const productList = this.getProductList(ctx);
      const productItem = productList.find(
        (item) => item.product_id === productId,
      );
      this.success(ctx, productItem);
    }
    async getList(ctx) {
      await sleep(500);
      const { product_name: productName, page, size } = ctx.request.query;
      let productList = this.getProductList(ctx);
      if (productName && productName !== "all") {
        productList = productList.filter(
          (item) => item.product_name == productName,
        );
      }
      this.success(ctx, productList, { total: 2, page, size });
    }
    getProductEnumList(ctx) {
      sleep(500);
      this.success(ctx, [
        {
          label: `全部`,
          value: `all`,
        },
        {
          label: `${ctx.projKey}商品1`,
          value: `${ctx.projKey}商品1`,
        },
        {
          label: `${ctx.projKey}商品2`,
          value: `${ctx.projKey}商品2`,
        },
      ]);
    }
    getProductList(ctx) {
      return [
        {
          product_id: "PDD001",
          product_name: `${ctx.projKey}商品1`,
          price: 99.99,
          inventory: 100,
          create_time: "2026-02-01 10:00:00",
        },
        {
          product_id: "PDD002",
          product_name: `${ctx.projKey}商品2`,
          price: 199.99,
          inventory: 50,
          create_time: "2026-02-02 11:00:00",
        },
      ];
    }
  };
};
