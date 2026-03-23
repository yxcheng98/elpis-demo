/*
 * @Author: yxc
 * @Description:
 * @Date: 2026-03-22 15:03:44
 * @LastEditTime: 2026-03-22 15:05:58
 * @FilePath: /studyZX/elpis-demo/app/router-schema/business.js
 */
module.exports = {
  "/api/proj/product/list": {
    get: {
      query: {
        type: "object",
        properties: {
          page: {
            type: "string",
          },
          size: {
            type: "string",
          },
        },
        required: ["page", "size"],
      },
    },
  },
  "/api/product": {
    post: {
      body: {
        type: "object",
        properties: {
          product_name: {
            type: "string",
          },
          price: {
            type: "number",
          },
          inventory: {
            type: "number",
          },
        },
        required: ["product_name"],
      },
    },
    put: {
      body: {
        type: "object",
        properties: {
          product_id: {
            type: "string",
          },
          product_name: {
            type: "string",
          },
          price: {
            type: "number",
          },
          inventory: {
            type: "number",
          },
        },
        required: ["product_id", "product_name"],
      },
    },
    delete: {
      body: {
        type: "object",
        properties: {
          product_id: {
            type: "string",
          },
        },
        required: ["product_id"],
      },
    },
    get: {
      query: {
        type: "object",
        properties: {
          product_id: {
            type: "string",
          },
        },
        required: ["product_id"],
      },
    },
  },
  "/api/proj/product_enum/list": {
    get: {},
  },
};
