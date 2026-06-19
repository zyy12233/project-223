/**
 * 业务 Mock 数据模板
 *
 * 使用方式：import 后直接在组件中使用，或作为 generateList 的 factory。
 * 按业务模块拆分文件，此文件为示例模板。
 *
 * @example
 * import { userList } from '@/mock/business';
 * const data = userList.toPage(1, 10);
 */

import Mock from 'mockjs';
import { generateList, patterns } from './index';

/** 用户列表 */
export const userList = generateList(
  () =>
    Mock.mock({
      id: patterns.id,
      name: patterns.cname,
      email: patterns.email,
      phone: patterns.phone,
      department: '@pick(["研发部","产品部","市场部","运营部","财务部"])',
      'status|1': [1, 0],
      createTime: patterns.datetime,
    }),
  86
);

/** 设备列表（IoT 场景） */
export const deviceList = generateList(
  () =>
    Mock.mock({
      id: patterns.id,
      deviceName: '@pick(["温度传感器","湿度传感器","压力表","流量计","阀门控制器"])',
      deviceCode: /[A-Z]{2}\d{6}/,
      'status|1': ['online', 'offline', 'alarm'],
      location: patterns.address,
      lastReportTime: patterns.datetime,
    }),
  156
);

/** 告警列表 */
export const alarmList = generateList(
  () =>
    Mock.mock({
      id: patterns.id,
      'level|1': ['critical', 'major', 'minor', 'info'],
      message: '@cparagraph(1)',
      deviceCode: /[A-Z]{2}\d{6}/,
      'status|1': ['unhandled', 'handling', 'resolved'],
      createTime: patterns.datetime,
    }),
  42
);
