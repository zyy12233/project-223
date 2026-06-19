# Vibe Coding 原型模板规范

此项目是**页面原型模板**，不是业务系统脚手架。目标是用最小成本快速产出可交互的业务页面原型。

## 定位边界

**受众**：设计师 + AI。设计师不关心代码架构，只关心交互效果。

**核心原则：原型速度 > 代码优雅。** 产出"看得见、点得动"的页面是唯一目标，不为可维护性牺牲原型速度。

### 这是什么

- 快速产出业务页面原型的底座
- 设计师 / AI 直接生成可运行、可交互的页面
- 关注视觉还原和交互体验，不关注数据持久化

### 这不是什么

- ❌ 不是业务系统脚手架（没有 Layout、没有登录/权限）
- ❌ 不需要 API 层（不调后端接口，用 Mock 数据）
- ❌ 不需要状态管理（没有 Pinia/Vuex）
- ❌ 不需要 axios（已移除）

### 设计师场景下的取舍

| 场景 | ✅ 这样做 | ❌ 不要这样 |
|---|---|---|
| 数据 | 使用 `src/mock/` 工具生成 Mock 数据 | 抽数据层、建 mock service |
| 组件复用 | 同一页面内直接复制粘贴 | 提前抽象"可复用组件" |
| 类型 | 简单 `interface` 或内联类型 | 抽类型文件、建 types 目录 |
| 样式 | UnoCSS 原子类一把梭 | 精心设计 CSS 架构 |
| 交互 | 能跑就行，按钮能点、表单能填 | 追求边界情况、错误处理完美 |
| 页面拆分 | 单文件搞定一个页面 | 为了"职责分离"拆 5 个子组件 |

> 原型阶段，一个 300 行的单文件页面 > 5 个各 60 行的"优雅"组件。等页面跑通再考虑拆分。

## 技术栈约定

| 层面 | 选型 | 说明 |
|---|---|---|
| 框架 | Vue 3 + TypeScript | `<script setup lang="ts">` |
| 构建 | Vite | — |
| UI 组件库 | Arco Design Vue | 全量注册，直接用 `<a-xxx>` |
| 原子样式 | UnoCSS (presetWind3) | 优先用 shortcuts，其次用原子类 |
| 路由 | Vue Router | 页面级切换 |
| 图标 | SVG Sprite | 放入 `src/assets/icons/` 自动注册 |
| 日期 | Dayjs | — |
| 工具 | Lodash-es | 按需引入 |
| Mock | mockjs | `src/mock/` 工具层 |

## 目录结构

```
src
 ├─ assets/
 │    ├─ icons/       SVG 图标（放入即注册，用 <svg-icon> 引用）
 │    └─ images/      图片资源
 ├─ components/       通用业务组件（AI 按需创建，见下方规范）
 ├─ composables/      可复用逻辑（AI 按需创建，见下方规范）
 ├─ mock/
 │    ├─ index.ts     Mock 工具函数（generateList, mockRecord, patterns）
 │    └─ business.ts  业务 Mock 数据模板（按模块扩展）
 ├─ router/
 │    ├─ index.ts     路由实例 + 守卫
 │    ├─ routes.ts    路由表
 │    └─ type.ts      RouteMeta 类型扩展
 ├─ styles/
 │    ├─ index.css    样式入口
 │    ├─ reset.css    样式重置 + 思源黑体
 │    ├─ arco.css     Arco 组件样式覆盖
 │    └─ custom.css   自定义通用样式
 ├─ views/            页面（按功能建子目录）
 ├─ App.vue
 ├─ main.ts
 └─ vite-env.d.ts
```

## 页面生成规则

### 1. 新页面流程

1. 在 `src/views/` 下建子目录：`src/views/{feature}/{feature}-page.vue`
2. 在 `src/router/routes.ts` 添加路由
3. 页面使用 Mock 数据，**不引入 axios**

### 2. 页面文件命名

- 页面组件：`{feature}-page.vue`（如 `user-list-page.vue`）
- 页面私有子组件：与页面同目录，`{feature}-{section}.vue`

### 3. 页面模板结构

```vue
<script setup lang="ts">
// 数据用 ref/reactive 在组件内 Mock
import { ref, reactive } from 'vue';
</script>

<template>
  <!-- 使用 .page 或 .system-page 全局样式类，或用 UnoCSS 原子类 -->
  <section class="system-page">
    <!-- 页面内容 -->
  </section>
</template>

<style scoped>
/* 仅写页面私有样式，优先用 UnoCSS 原子类 */
</style>
```

### 4. 样式优先级

**必须按此顺序选择样式方案**：

1. **UnoCSS shortcuts**（首选）— `flex-center`、`overflow-ellipsis`、`absolute-lt` 等
2. **UnoCSS 原子类** — `p-16px`、`mt-20px`、`bg-white` 等
3. **全局样式类** — `.page`、`.system-page`（定义在 `custom.css`）
4. **Arco CSS 变量** — `var(--color-text-1)`、`var(--color-bg-2)` 等
5. **scoped style**（最后手段）— 仅页面私有样式

**禁止**：在 scoped style 中重复写可被 UnoCSS 替代的样式。

### 5. 组件使用

- 直接使用 `<a-xxx>` 前缀的 Arco 组件，无需局部引入
- Arco Icon 全量注册，直接用 `<icon-xxx />`
- SVG 自定义图标放入 `src/assets/icons/`，用 `<svg-icon name="xxx" />` 引用

### 6. 数据 Mock 规范

项目提供 `src/mock/` 工具层，**优先使用**，避免每个页面手写假数据。

```typescript
// ✅ 推荐：使用 mock 工具生成分页列表
import { generateList, patterns } from '@/mock';
import Mock from 'mockjs';

const users = generateList(() => Mock.mock({
  id: patterns.id,
  name: patterns.cname,
  'status|1': [1, 0],
  createTime: patterns.datetime,
}), 86);

// 在组件中使用
const page = ref(1);
const pageSize = ref(10);
const tableData = computed(() => users.byPage(page.value, pageSize.value));

// ✅ 也可以：少量数据直接 ref/reactive
const formState = reactive({
  name: '',
  type: undefined,
});

// ❌ 错误：引入 axios 调接口
import axios from 'axios'; // 此项目已移除 axios
```

### Mock 工具 API

| 导出 | 用途 |
|---|---|
| `generateList(factory, total)` | 生成分页列表，返回 `{ list, total, byPage(page, size), toPage(page, size) }` |
| `mockRecord(template)` | 生成单条 Mock 记录 |
| `patterns` | 常用模板片段（id, cname, email, phone, date, datetime 等） |
| `Mock` | mockjs 原始导出 |

业务 Mock 数据模板在 `src/mock/business.ts`，按模块扩展。已有：`userList`、`deviceList`、`alarmList`。

## UnoCSS 常用 Shortcuts 速查

| Shortcut | 等效 | 用途 |
|---|---|---|
| `full` | `w-full h-full` | 撑满父容器 |
| `full-v` | `w-100vw h-100vh` | 全屏 |
| `flex-center` | `flex justify-center items-center` | 水平垂直居中 |
| `flex-x-center` | `flex justify-center` | 水平居中 |
| `flex-y-center` | `flex items-center` | 垂直居中 |
| `flex-col` | `flex flex-col` | 纵向排列 |
| `flex-col-center` | `flex-col flex-center` | 纵向居中 |
| `text-success` | `color-green-5` | 成功色文字 |
| `text-error` | `color-red-5` | 失败色文字 |
| `pointer` | `cursor-pointer` | 小手指针 |
| `border` | `border border-solid border-gray-3` | 通用边框 |
| `transition` | `transition-all duration-300 ease-in-out` | 通用过渡 |
| `overflow-ellipsis` | `whitespace-nowrap overflow-hidden text-ellipsis` | 文字省略号 |
| `absolute-lt` | `absolute left-0 top-0` | 绝对定位-左上 |
| `fixed-lt` | `fixed left-0 top-0` | 固定定位-左上 |

## UnoCSS 主题色（桥接 Arco CSS 变量）

| 类名 | 值 | 用途 |
|---|---|---|
| `text` | `var(--color-text-1)` | 主文字 |
| `text-2` | `var(--color-text-2)` | 次文字 |
| `text-3` | `var(--color-text-3)` | 辅助文字 |
| `text-4` | `var(--color-text-4)` | 占位文字 |
| `bg` / `bg-1` | `var(--color-bg-1)` | 主背景 |
| `bg-2` | `var(--color-bg-2)` | 次背景 |
| `bg-3` | `var(--color-bg-3)` | 三级背景 |
| `bg-4` | `var(--color-bg-4)` | 四级背景 |
| `theme` | `var(--theme)` | 主题色 |

## Arco Design Vue 使用规范

Arco Design Vue 已全量注册（含 Icon），直接在 template 中使用，**无需 import**。

### 组件调用方式

```vue
<template>
  <!-- 组件用 <a-xxx> 前缀 -->
  <a-button type="primary">主要按钮</a-button>
  <a-input v-model="value" placeholder="请输入" />
  <a-table :data="tableData" :columns="columns" />
  <a-modal v-model:visible="showModal" title="弹窗" />

  <!-- 图标用 <icon-xxx /> 前缀 -->
  <icon-search />
  <icon-plus />
  <icon-delete />

  <!-- SVG 自定义图标（放入 src/assets/icons/ 即可） -->
  <svg-icon name="custom-icon" />
</template>
```

### 业务页面常用组件速查

**表格页**：`a-table` + `a-pagination` + `a-form` + `a-input` + `a-select` + `a-button` + `a-modal` + `a-space`

**表单页**：`a-form` + `a-form-item` + `a-input` + `a-textarea` + `a-select` + `a-radio-group` + `a-checkbox-group` + `a-date-picker` + `a-upload` + `a-switch`

**详情页**：`a-descriptions` + `a-tag` + `a-badge` + `a-divider` + `a-image`

**反馈**：`a-modal` + `a-drawer` + `a-message` + `a-notification` + `a-popconfirm` + `a-tooltip`

**布局**：`a-card` + `a-space` + `a-divider` + `a-tabs` + `a-collapse` + `a-breadcrumb` + `a-steps`

### Arco + UnoCSS 配合模式

```vue
<!-- ✅ 推荐：Arco 组件负责功能，UnoCSS 负责布局和间距 -->
<section class="system-page">
  <!-- 搜索区 -->
  <a-card class="mb-16px">
    <a-form layout="inline">
      <a-form-item label="名称">
        <a-input v-model="query.name" placeholder="请输入" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary">查询</a-button>
      </a-form-item>
    </a-form>
  </a-card>

  <!-- 表格区 -->
  <a-card class="flex-1">
    <a-table :data="tableData" :columns="columns" />
  </a-card>
</section>

<!-- ❌ 错误：用 scoped style 做 UnoCSS 能做的事 -->
<style scoped>
.search-card { margin-bottom: 16px; }  /* 应该用 class="mb-16px" */
.content { flex: 1; }                    /* 应该用 class="flex-1" */
</style>
```

### Arco 组件样式定制

- **微调**：通过组件 `class` 属性追加 UnoCSS 原子类（如 `<a-button class="ml-8px" />`）
- **覆盖**：在 `src/styles/arco.css` 中全局覆盖，使用 Arco CSS 变量保持一致性
- **禁止**：在页面 scoped style 中用深度选择器覆盖 Arco 样式（`:deep(.arco-xxx)`），应统一在 `arco.css` 处理

### 常用 Arco CSS 变量

| 变量 | 用途 |
|---|---|
| `--color-text-1` ~ `--color-text-4` | 文字色（1=主，4=弱） |
| `--color-bg-1` ~ `--color-bg-4` | 背景色 |
| `--color-border` | 边框色 |
| `--color-primary-6` | 主题色 |
| `--color-success-6` | 成功色 |
| `--color-warning-6` | 警告色 |
| `--color-danger-6` | 危险色 |
| `--border-radius-small` / `--border-radius-medium` | 圆角 |

> 这些变量已桥接到 UnoCSS theme，优先用 UnoCSS 类名：`text`、`text-2`、`bg-2` 等。

## 禁止事项

- ❌ 不要引入 `axios` 或创建 `src/api/` 目录
- ❌ 不要引入 `pinia` 或创建 `src/store/` 目录
- ❌ 不要创建 `src/layout/` 目录或布局组件
- ❌ 不要在 scoped style 中写 UnoCSS 能替代的样式
- ❌ 不要用 `as any`、`@ts-ignore`、`@ts-expect-error`
- ❌ 不要创建 `src/utils/` 目录（通用逻辑放 composables）
- ❌ 不要在页面中直接写内联 style（除极特殊情况）
- ❌ 不要提前创建 components/composables — 只在页面需要时按需生成

## 路由约定

```typescript
// src/router/routes.ts
{
  path: '/user-list',
  name: 'userList',
  component: () => import('@/views/user/user-list-page.vue'),
  meta: { title: '用户列表' },  // title 可选，用于页面标题
}
```

`RouteMeta` 类型扩展在 `src/router/type.ts`，所有字段均为可选。

## 代码规范

项目已配置 ESLint + Prettier，保存时自动格式化。遵循即可，无需额外配置。

## 通用业务组件（AI 按需创建）

当页面出现重复模式时，AI 应主动在 `src/components/` 下创建通用业务组件。**不要提前创建，只在需要时生成。**

### 目录规范

```
src/components/
 ├─ SearchTable/         搜索 + 表格 + 分页 一体
 │    └─ SearchTable.vue
 ├─ FormModal/           表单弹窗
 │    └─ FormModal.vue
 └─ PageContainer/       页面容器
      └─ PageContainer.vue
```

每个组件一个目录，目录名 = PascalCase 组件名，内含同名 `.vue` 文件。

### SearchTable — 搜索 + 表格 + 分页

业务页面最高频模式：上方搜索区 → 中间表格 → 底部分页。封装为一个组件减少重复。

**Props 设计：**

```typescript
interface SearchTableProps {
  /** 表格列定义，直接传 Arco Table 的 columns */
  columns: TableColumn[];
  /** 数据源（已分页的当前页数据） */
  data: Record<string, unknown>[];
  /** 总条数 */
  total: number;
  /** 当前页码，v-model */
  page: number;
  /** 每页条数，v-model */
  pageSize: number;
  /** 表格 loading 状态 */
  loading?: boolean;
  /** 行选择模式 */
  rowSelection?: { type: 'checkbox' | 'radio' };
}
```

**Slots 设计：**

| Slot | 用途 |
|---|---|
| `search` | 搜索表单区（放 a-form layout="inline"） |
| `toolbar` | 表格上方操作栏（新增按钮等） |
| `action` | 操作列（编辑/删除按钮） |
| `expand` | 展开行内容 |

**Emits：** `update:page`, `update:pageSize`, `search`, `reset`

**使用示例：**

```vue
<SearchTable
  v-model:page="page"
  v-model:pageSize="pageSize"
  :columns="columns"
  :data="users.byPage(page, pageSize)"
  :total="users.total"
  :loading="loading"
  @search="handleSearch"
>
  <template #search>
    <a-form layout="inline">
      <a-form-item label="名称">
        <a-input v-model="query.name" placeholder="请输入" />
      </a-form-item>
      <a-form-item>
        <a-button type="primary" html-type="submit">查询</a-button>
      </a-form-item>
    </a-form>
  </template>

  <template #toolbar>
    <a-button type="primary"><icon-plus /> 新增</a-button>
  </template>

  <template #action="{ record }">
    <a-button type="text" size="small">编辑</a-button>
    <a-popconfirm content="确认删除？">
      <a-button type="text" size="small" status="danger">删除</a-button>
    </a-popconfirm>
  </template>
</SearchTable>
```

**实现要点：**
- 内部用 `a-card` 包裹搜索区和表格区
- 分页用 `a-pagination`，置于表格底部 `a-card` 内
- 搜索区默认展示，点击"收起"可折叠（可选功能）
- 表格自动撑满剩余高度（`flex-1`）

### FormModal — 表单弹窗

新增/编辑弹窗的标准形态。

**Props 设计：**

```typescript
interface FormModalProps {
  /** 弹窗标题 */
  title: string;
  /** 是否可见，v-model */
  visible: boolean;
  /** 确认按钮 loading */
  confirmLoading?: boolean;
  /** 表单数据（编辑时传入已有数据） */
  formData?: Record<string, unknown>;
}
```

**Slots 设计：**

| Slot | 用途 |
|---|---|
| `default` | 表单内容（a-form-item 列表） |

**Emits：** `update:visible`, `confirm`, `cancel`

**使用示例：**

```vue
<FormModal
  v-model:visible="showModal"
  title="新增用户"
  :confirm-loading="submitting"
  @confirm="handleSubmit"
>
  <a-form-item label="姓名" field="name" required>
    <a-input v-model="form.name" placeholder="请输入姓名" />
  </a-form-item>
  <a-form-item label="部门" field="dept">
    <a-select v-model="form.dept" placeholder="请选择">
      <a-option value="研发部" />
      <a-option value="产品部" />
    </a-select>
  </a-form-item>
</FormModal>
```

**实现要点：**
- 内部用 `a-modal` + `a-form`，form 实例 ref 暴露给父组件（`defineExpose({ formRef })`）
- 页脚用 `custom-modal-footer` 样式类（已定义在 `arco.css`）
- 弹窗关闭时自动重置表单
- 宽度默认 `600px`，通过 `modal-width` prop 可调

### PageContainer — 页面容器

统一页面外壳：标题 + 面包屑 + 操作栏 + 内容。

**Props 设计：**

```typescript
interface PageContainerProps {
  /** 页面标题 */
  title?: string;
  /** 是否显示面包屑 */
  breadcrumb?: boolean;
}
```

**Slots 设计：**

| Slot | 用途 |
|---|---|
| `header-extra` | 标题右侧操作区 |
| `default` | 页面主体内容 |

**使用示例：**

```vue
<PageContainer title="用户管理">
  <template #header-extra>
    <a-button type="primary"><icon-plus /> 新增用户</a-button>
  </template>
  <!-- 页面内容 -->
</PageContainer>
```

**实现要点：**
- 外层用 `system-page` 样式类，内部分 header + content
- header 区域：标题 + header-extra slot
- content 区域：`flex-1 overflow-auto`

## Composables（AI 按需创建）

当页面逻辑超过 50 行或多个页面出现相同逻辑模式时，抽到 `src/composables/`。

### 目录规范

```
src/composables/
 ├─ useTable.ts          表格分页逻辑
 ├─ useFormModal.ts      表单弹窗逻辑
 └─ useModalVisible.ts   简单弹窗开关
```

文件名 = `use` + 功能名（camelCase）。

### useTable — 表格分页

封装分页状态和翻页逻辑，配合 SearchTable 使用。

```typescript
// src/composables/useTable.ts
interface UseTableOptions {
  /** 默认页码，默认 1 */
  defaultPage?: number;
  /** 默认每页条数，默认 10 */
  defaultPageSize?: number;
}

function useTable(options?: UseTableOptions) {
  const page = ref(options?.defaultPage ?? 1);
  const pageSize = ref(options?.defaultPageSize ?? 10);
  const loading = ref(false);

  function resetPage() {
    page.value = 1;
  }

  return { page, pageSize, loading, resetPage };
}
```

### useFormModal — 表单弹窗

封装弹窗可见性 + 表单初始化逻辑。

```typescript
// src/composables/useFormModal.ts
interface UseFormModalOptions<T> {
  /** 表单默认值 */
  defaultValue: T;
}

function useFormModal<T extends Record<string, unknown>>(options: UseFormModalOptions<T>) {
  const visible = ref(false);
  const confirmLoading = ref(false);
  const formData = ref({ ...options.defaultValue }) as Ref<T>;

  function open(data?: Partial<T>) {
    formData.value = { ...options.defaultValue, ...data };
    visible.value = true;
  }

  function close() {
    visible.value = false;
  }

  return { visible, confirmLoading, formData, open, close };
}
```

### useModalVisible — 简单弹窗开关

适用于确认弹窗、详情弹窗等不需要表单的场景。

```typescript
// src/composables/useModalVisible.ts
function useModalVisible(defaultValue = false) {
  const visible = ref(defaultValue);
  function open() { visible.value = true; }
  function close() { visible.value = false; }
  function toggle() { visible.value = !visible.value; }
  return { visible, open, close, toggle };
}
```

### Composable 使用示例（完整页面）

```vue
<script setup lang="ts">
import Mock from 'mockjs';
import { generateList, patterns } from '@/mock';
import SearchTable from '@/components/SearchTable/SearchTable.vue';
import FormModal from '@/components/FormModal/FormModal.vue';
import { useTable } from '@/composables/useTable';
import { useFormModal } from '@/composables/useFormModal';

// Mock 数据
const users = generateList(() => Mock.mock({
  id: patterns.id,
  name: patterns.cname,
  email: patterns.email,
  'status|1': [1, 0],
  createTime: patterns.datetime,
}), 86);

// 表格
const { page, pageSize, loading, resetPage } = useTable();
const columns = [
  { title: '姓名', dataIndex: 'name' },
  { title: '邮箱', dataIndex: 'email' },
  { title: '状态', dataIndex: 'status' },
  { title: '创建时间', dataIndex: 'createTime' },
  { title: '操作', slotName: 'action' },
];

// 新增弹窗
const { visible, formData, open, close } = useFormModal({
  defaultValue: { name: '', email: '', status: undefined },
});

function handleAdd() {
  open();
}

function handleSubmit() {
  // 原型阶段，直接关闭即可
  close();
}
</script>

<template>
  <SearchTable
    v-model:page="page"
    v-model:pageSize="pageSize"
    :columns="columns"
    :data="users.byPage(page, pageSize)"
    :total="users.total"
    :loading="loading"
  >
    <template #toolbar>
      <a-button type="primary" @click="handleAdd"><icon-plus /> 新增</a-button>
    </template>
    <template #action="{ record }">
      <a-button type="text" size="small">编辑</a-button>
      <a-popconfirm content="确认删除？">
        <a-button type="text" size="small" status="danger">删除</a-button>
      </a-popconfirm>
    </template>
  </SearchTable>

  <FormModal
    v-model:visible="visible"
    title="新增用户"
    @confirm="handleSubmit"
  >
    <a-form-item label="姓名" field="name" required>
      <a-input v-model="formData.name" placeholder="请输入姓名" />
    </a-form-item>
    <a-form-item label="邮箱" field="email">
      <a-input v-model="formData.email" placeholder="请输入邮箱" />
    </a-form-item>
  </FormModal>
</template>
```

> **这是 AI 生成业务页面的标准范式**：mock 数据 → useTable 管分页 → useFormModal 管弹窗 → SearchTable + FormModal 组装页面。
