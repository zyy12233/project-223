<script setup lang="ts">
import heroImage from '@/assets/government-portal-hero.png';

const navItems = ['首页', '政务公开', '网上办事', '互动交流', '数据开放', '专题专栏'];

const quickServices = [
  { title: '个人办事', desc: '社保、户籍、公积金、证照办理', value: '128项' },
  { title: '法人办事', desc: '企业开办、经营许可、纳税服务', value: '96项' },
  { title: '便民查询', desc: '进度、网点、政策、结果公开', value: '42类' },
  { title: '一件事一次办', desc: '跨部门联办主题服务专区', value: '18项' },
];

const notices = [
  '关于推进政务服务事项标准化便利化的公告',
  '本市优化营商环境重点改革任务清单发布',
  '公共资源交易平台服务时间调整通知',
  '社会保障卡线上申领渠道维护提示',
];

const policyNews = [
  { tag: '政策解读', title: '解读：数字政府建设年度重点工作安排', date: '07-05' },
  { tag: '部门动态', title: '市行政审批服务局推出惠企服务专窗', date: '07-03' },
  { tag: '民生服务', title: '高频事项实现全程网办和异地通办', date: '07-01' },
];

const dataCards = [
  { label: '累计服务人次', value: '2,846万', trend: '同比提升 18.6%' },
  { label: '网上可办事项', value: '1,372项', trend: '全程网办率 91%' },
  { label: '平均办理时长', value: '1.8天', trend: '压缩 46%' },
];

const topicLinks = ['优化营商环境', '惠民惠农政策', '重点项目公开', '基层政务公开', '信用信息服务'];
</script>

<template>
  <main class="gov-home">
    <header class="site-header">
      <div class="top-strip">
        <div class="container top-strip__inner">
          <span>政务服务统一门户</span>
          <span>无障碍浏览 · 长者专区 · 登录 / 注册</span>
        </div>
      </div>

      <div class="container header-main">
        <div class="brand">
          <span class="brand__mark">政</span>
          <div>
            <strong>市民政务服务平台</strong>
            <span>Government Service Portal</span>
          </div>
        </div>

        <nav class="main-nav" aria-label="主导航">
          <a v-for="item in navItems" :key="item" href="#">{{ item }}</a>
        </nav>
      </div>
    </header>

    <section class="hero" :style="{ backgroundImage: `url(${heroImage})` }">
      <div class="hero__shade"></div>
      <div class="container hero__content">
        <p class="eyebrow">一网通办 · 一窗受理 · 一次办成</p>
        <h1>让政务服务更高效，让城市治理更智慧</h1>
        <p class="hero__lead">
          聚合办事服务、政策公开、互动咨询和数据开放能力，为企业和群众提供统一、便捷、可信的线上政务入口。
        </p>

        <div class="search-panel">
          <span>请输入事项名称、政策关键词或办理编号</span>
          <button type="button">搜索</button>
        </div>

        <div class="hero-actions">
          <a href="#">办事指南</a>
          <a href="#">进度查询</a>
          <a href="#">智能咨询</a>
        </div>
      </div>
    </section>

    <section class="container quick-grid" aria-label="快捷服务">
      <article v-for="service in quickServices" :key="service.title" class="service-card">
        <span class="service-card__value">{{ service.value }}</span>
        <h2>{{ service.title }}</h2>
        <p>{{ service.desc }}</p>
      </article>
    </section>

    <section class="content-band">
      <div class="container two-column">
        <section class="panel panel--large">
          <div class="section-head">
            <div>
              <p>通知公告</p>
              <h2>最新政务动态</h2>
            </div>
            <a href="#">更多</a>
          </div>
          <ul class="notice-list">
            <li v-for="notice in notices" :key="notice">
              <span>{{ notice }}</span>
              <time>2026-07</time>
            </li>
          </ul>
        </section>

        <section class="panel">
          <div class="section-head">
            <div>
              <p>政策发布</p>
              <h2>政策与解读</h2>
            </div>
            <a href="#">更多</a>
          </div>
          <div class="policy-list">
            <article v-for="item in policyNews" :key="item.title" class="policy-item">
              <span>{{ item.tag }}</span>
              <h3>{{ item.title }}</h3>
              <time>{{ item.date }}</time>
            </article>
          </div>
        </section>
      </div>
    </section>

    <section class="container data-section">
      <div class="section-title">
        <p>数据公开</p>
        <h2>政务服务运行概览</h2>
      </div>
      <div class="data-grid">
        <article v-for="item in dataCards" :key="item.label" class="data-card">
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
          <p>{{ item.trend }}</p>
        </article>
      </div>
    </section>

    <section class="topic-band">
      <div class="container topic-inner">
        <div>
          <p>专题专栏</p>
          <h2>重点服务专题</h2>
        </div>
        <div class="topic-links">
          <a v-for="topic in topicLinks" :key="topic" href="#">{{ topic }}</a>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>市民政务服务平台</span>
        <span>主办单位：市人民政府办公厅</span>
        <span>服务热线：12345</span>
      </div>
    </footer>
  </main>
</template>

<style scoped>
.gov-home {
  min-height: 100vh;
  color: #162033;
  background: #f5f7fb;
  font-family:
    'Source Han Sans CN',
    'Noto Sans CJK SC',
    'Microsoft YaHei',
    sans-serif;
}

.container {
  width: min(1180px, calc(100% - 40px));
  margin: 0 auto;
}

.top-strip {
  background: #12396f;
  color: rgba(255, 255, 255, 0.86);
  font-size: 13px;
}

.top-strip__inner,
.header-main,
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.top-strip__inner {
  min-height: 36px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 2px 18px rgba(19, 54, 103, 0.08);
  backdrop-filter: blur(12px);
}

.header-main {
  min-height: 76px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 260px;
}

.brand__mark {
  display: grid;
  width: 48px;
  height: 48px;
  place-items: center;
  border-radius: 8px;
  background: #c51f2f;
  color: #fff;
  font-size: 24px;
  font-weight: 800;
}

.brand strong,
.brand span {
  display: block;
}

.brand strong {
  font-size: 22px;
  letter-spacing: 0;
}

.brand div > span {
  margin-top: 2px;
  color: #6a7484;
  font-size: 12px;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.main-nav a {
  padding: 14px 15px;
  border-radius: 6px;
  color: #263854;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.main-nav a:first-child,
.main-nav a:hover {
  color: #0d4d9a;
  background: #eef5ff;
}

.hero {
  position: relative;
  min-height: 540px;
  overflow: hidden;
  background-position: center;
  background-size: cover;
}

.hero__shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(8, 31, 67, 0.84) 0%, rgba(11, 51, 104, 0.58) 44%, rgba(12, 47, 95, 0.08) 100%),
    linear-gradient(180deg, rgba(255, 255, 255, 0) 78%, #f5f7fb 100%);
}

.hero__content {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 540px;
  flex-direction: column;
  justify-content: center;
  padding: 52px 0 88px;
  color: #fff;
}

.eyebrow {
  margin: 0 0 16px;
  color: #cfe4ff;
  font-size: 16px;
  font-weight: 700;
}

.hero h1 {
  max-width: 720px;
  margin: 0;
  font-size: clamp(36px, 5vw, 58px);
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: 0;
}

.hero__lead {
  max-width: 690px;
  margin: 22px 0 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 18px;
  line-height: 1.8;
}

.search-panel {
  display: flex;
  width: min(680px, 100%);
  min-height: 62px;
  margin-top: 34px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.96);
  box-shadow: 0 16px 36px rgba(2, 18, 43, 0.25);
}

.search-panel span {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 22px;
  color: #7a8594;
  font-size: 16px;
}

.search-panel button {
  width: 120px;
  border: 0;
  background: #c51f2f;
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
}

.hero-actions a {
  min-width: 112px;
  padding: 11px 18px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 6px;
  color: #fff;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}

.quick-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: -52px;
}

.service-card,
.panel,
.data-card {
  border: 1px solid #dfe7f2;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 10px 28px rgba(21, 54, 96, 0.08);
}

.service-card {
  min-height: 156px;
  padding: 24px;
}

.service-card__value {
  color: #c51f2f;
  font-size: 24px;
  font-weight: 800;
}

.service-card h2 {
  margin: 16px 0 8px;
  font-size: 21px;
}

.service-card p {
  margin: 0;
  color: #697789;
  line-height: 1.7;
}

.content-band {
  margin-top: 56px;
  padding: 48px 0;
  background: #fff;
}

.two-column {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(340px, 0.85fr);
  gap: 24px;
}

.panel {
  padding: 26px;
  box-shadow: none;
}

.section-head,
.topic-inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
}

.section-head p,
.section-title p,
.topic-inner p {
  margin: 0 0 8px;
  color: #c51f2f;
  font-size: 14px;
  font-weight: 800;
}

.section-head h2,
.section-title h2,
.topic-inner h2 {
  margin: 0;
  font-size: 26px;
  letter-spacing: 0;
}

.section-head a {
  color: #0d4d9a;
  font-weight: 700;
  text-decoration: none;
}

.notice-list {
  display: grid;
  gap: 2px;
  margin: 24px 0 0;
  padding: 0;
  list-style: none;
}

.notice-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 54px;
  border-bottom: 1px solid #edf1f6;
  color: #263854;
  font-size: 16px;
}

.notice-list time,
.policy-item time {
  flex: 0 0 auto;
  color: #8691a0;
}

.policy-list {
  display: grid;
  gap: 14px;
  margin-top: 24px;
}

.policy-item {
  padding: 18px;
  border-radius: 8px;
  background: #f6f9fd;
}

.policy-item span {
  color: #0d4d9a;
  font-size: 13px;
  font-weight: 800;
}

.policy-item h3 {
  margin: 10px 0 12px;
  color: #263854;
  font-size: 16px;
  line-height: 1.55;
}

.data-section {
  padding: 54px 0;
}

.section-title {
  margin-bottom: 24px;
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.data-card {
  min-height: 170px;
  padding: 28px;
}

.data-card span {
  color: #657385;
  font-weight: 700;
}

.data-card strong {
  display: block;
  margin-top: 14px;
  color: #0d4d9a;
  font-size: 38px;
  line-height: 1;
}

.data-card p {
  margin: 18px 0 0;
  color: #c51f2f;
  font-weight: 700;
}

.topic-band {
  padding: 42px 0;
  background: #12396f;
  color: #fff;
}

.topic-inner p {
  color: #9fc8ff;
}

.topic-links {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
}

.topic-links a {
  padding: 12px 16px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 6px;
  color: #fff;
  text-decoration: none;
}

.site-footer {
  background: #0d274d;
  color: rgba(255, 255, 255, 0.78);
  font-size: 14px;
}

.footer-inner {
  min-height: 72px;
}

@media (max-width: 980px) {
  .header-main,
  .top-strip__inner,
  .section-head,
  .topic-inner,
  .footer-inner {
    align-items: flex-start;
    flex-direction: column;
  }

  .main-nav {
    width: 100%;
    overflow-x: auto;
  }

  .quick-grid,
  .data-grid,
  .two-column {
    grid-template-columns: 1fr 1fr;
  }

  .two-column {
    gap: 18px;
  }
}

@media (max-width: 680px) {
  .container {
    width: min(100% - 28px, 1180px);
  }

  .hero,
  .hero__content {
    min-height: 620px;
  }

  .hero__shade {
    background: linear-gradient(90deg, rgba(8, 31, 67, 0.9) 0%, rgba(11, 51, 104, 0.74) 100%);
  }

  .hero h1 {
    font-size: 34px;
  }

  .hero__lead {
    font-size: 16px;
  }

  .search-panel {
    flex-direction: column;
  }

  .search-panel span {
    min-height: 58px;
  }

  .search-panel button {
    width: 100%;
    min-height: 52px;
  }

  .quick-grid,
  .data-grid,
  .two-column {
    grid-template-columns: 1fr;
  }

  .notice-list li {
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    padding: 14px 0;
  }

  .topic-links {
    justify-content: flex-start;
  }
}
</style>
