/**
 * Mock 数据工具
 *
 * 原型阶段直接 import 使用，无需 API 层。
 * 产出业务页面时，用 generateList 生成分页列表数据，用 Mock.mock 生成单条记录。
 *
 * @example
 * import { generateList, mockRecord } from '@/mock';
 * import Mock from 'mockjs';
 *
 * // 生成分页列表
 * const users = generateList(() => Mock.mock({
 *   id: '@guid',
 *   name: '@cname',
 *   email: '@email',
 *   'status|1': ['active', 'inactive'],
 * }), 86);
 *
 * // 组件中使用
 * const page = ref(1);
 * const pageSize = ref(10);
 * const tableData = computed(() => users.byPage(page.value, pageSize.value));
 */

import Mock from 'mockjs';

/**
 * 生成分页列表数据
 * @param factory 单条记录生成函数，通常用 Mock.mock 实现
 * @param total 总条数，默认 100
 * @returns 列表数据 + 分页查询工具
 */
export function generateList<T>(factory: () => T, total = 100) {
  const list: T[] = Array.from({ length: total }, factory);

  return {
    /** 原始列表 */
    list,
    /** 总条数 */
    total,
    /**
     * 按页码切片
     * @param page 当前页码（从 1 开始）
     * @param pageSize 每页条数，默认 10
     */
    byPage(page: number, pageSize = 10) {
      const start = (page - 1) * pageSize;
      return list.slice(start, start + pageSize);
    },
    /**
     * 模拟分页响应（Arco Table 标准 format）
     * @param page 当前页码
     * @param pageSize 每页条数
     */
    toPage(page: number, pageSize = 10) {
      return {
        list: this.byPage(page, pageSize),
        total: this.total,
        page,
        pageSize,
      };
    },
  };
}

/**
 * 常用 Mock 模板片段，组合使用
 */
export const patterns = {
  /** ID */
  id: '@guid',
  /** 中文人名 */
  cname: '@cname',
  /** 英文姓名 */
  name: '@name',
  /** 邮箱 */
  email: '@email',
  /** 手机号 */
  phone: /^1[3-9]\d{9}$/,
  /** 日期 yyyy-MM-dd */
  date: '@date("yyyy-MM-dd")',
  /** 日期时间 yyyy-MM-dd HH:mm:ss */
  datetime: '@datetime("yyyy-MM-dd HH:mm:ss")',
  /** 省份 */
  province: '@province',
  /** 城市 */
  city: '@city',
  /** 地址 */
  address: '@county(true)',
  /** 组织名 */
  organization: '@ctitle(4,8)',
  /** 段落文本 */
  paragraph: '@cparagraph',
  /** 标题 */
  title: '@ctitle(5,15)',
  /** URL */
  url: '@url',
  /** IP */
  ip: '@ip',
};

/**
 * 快速生成单条 Mock 记录
 * @param template Mock.js 模板
 */
export function mockRecord<T extends Record<string, unknown>>(template: T): T {
  return Mock.mock(template);
}

export { Mock };
