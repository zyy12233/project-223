import '@/styles/index.css'; // 全局样式入口文件
import ArcoVue from '@arco-design/web-vue';
import '@arco-design/web-vue/dist/arco.css';
import ArcoVueIcon from '@arco-design/web-vue/es/icon'; // Arco官方图标
import 'uno.css'; // UnoCSS 样式引入
import 'virtual:svg-icons-register'; // SVG图标自动注册
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

const app = createApp(App);

app.use(router);
app.use(ArcoVue);
app.use(ArcoVueIcon);

app.mount('#app');
