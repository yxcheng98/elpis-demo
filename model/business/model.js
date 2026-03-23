/*
 * @Author: yxc
 * @Description:
 * @Date: 2025-08-28 23:02:48
 * @LastEditTime: 2026-03-22 14:10:33
 * @FilePath: /studyZX/elpis-demo/model/business/model.js
 */
module.exports = {
  model: "dashboard",
  name: "电商系统",
  menu: [
    {
      key: "product",
      name: "商品管理",
      menuType: "module",
      moduleType: "schema",
      schemaConfig: {
        api: "/api/proj/product",
        schema: {
          type: "object",
          properties: {
            product_id: {
              type: "string",
              label: "商品ID",
              tableOption: {
                width: 300,
                "show-overflow-tooltip": true,
              },
              editFormOption: {
                comType: "input",
                disabled: true,
              },
              detailPanelOption: {},
            },
            product_name: {
              type: "string",
              label: "商品名称",
              maxLength: 10,
              minLength: 3,
              tableOption: {
                width: 200,
              },
              searchOption: {
                comType: "dynamicSelect",
                api: "/api/proj/product_enum/list",
              },
              createFormOption: {
                comType: "input",
                default: "新课程",
              },
              editFormOption: {
                comType: "input",
              },
              detailPanelOption: {},
            },
            price: {
              type: "number",
              label: "价格",
              minimum: 10,
              maximum: 999999,
              tableOption: {
                width: 200,
              },
              searchOption: {
                comType: "select",
                enumList: [
                  { label: "全部", value: -1 },
                  { label: "￥99.99", value: 99.9 },
                  { label: "￥199.99", value: 199.99 },
                ],
              },
              createFormOption: {
                comType: "inputNumber",
              },
              editFormOption: {
                comType: "inputNumber",
              },
              detailPanelOption: {},
            },
            inventory: {
              type: "number",
              label: "库存",
              tableOption: {
                width: 200,
              },
              searchOption: {
                comType: "input",
              },
              createFormOption: {
                comType: "select",
                enumList: [
                  { label: "100", value: 100 },
                  { label: "200", value: 200 },
                  { label: "300", value: 300 },
                ],
              },
              editFormOption: {
                comType: "inputNumber",
              },
              detailPanelOption: {},
            },
            create_time: {
              type: "string",
              label: "创建时间",
              tableOption: {},
              searchOption: {
                comType: "dateRange",
              },
              detailPanelOption: {},
            },
          },
          required: ["product_name"],
        },
        tableConfig: {
          headerButtons: [
            {
              label: "新增商品",
              type: "primary",
              eventKey: "showComponent",
              eventOption: {
                comName: "createForm",
              },
              plain: true,
            },
          ],
          rowButtons: [
            {
              label: "查看",
              eventKey: "showComponent",
              eventOption: {
                comName: "detailPanel",
              },
              type: "primary",
            },
            {
              label: "修改",
              eventKey: "showComponent",
              eventOption: {
                comName: "editForm",
              },
              type: "warning",
            },
            {
              label: "删除",
              eventKey: "remove",
              type: "danger",
              eventOption: {
                params: {
                  product_id: "schema::product_id",
                },
              },
            },
          ],
        },
        componentConfig: {
          createForm: {
            title: "新增商品",
            saveBtnText: "新增商品",
          },
          editForm: {
            mainKey: "product_id",
            title: "修改商品",
            saveBtnText: "修改商品",
          },
          detailPanel: {
            mainKey: "product_id",
            title: "商品详情",
          },
        },
      },
    },
    {
      key: "order",
      name: "订单管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
    {
      key: "client",
      name: "客户管理",
      menuType: "module",
      moduleType: "custom",
      customConfig: {
        path: "/todo",
      },
    },
  ],
};
