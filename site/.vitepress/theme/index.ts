/**
 * 全站主题入口：继承 VitePress 默认主题。
 *
 * 1) 首页 hero 插槽（徽章挂在标题上方 / 指标条挂在 hero 下方）；
 * 2) doc-before 插槽补一个 h1；
 * 3) 全局注册 HomeSections；
 * 4) 引入主题微调样式。
 */

import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import HomeHeroBadge from './components/HomeHeroBadge.vue'
import HomeHeroMetrics from './components/HomeHeroMetrics.vue'
import HomeSections from './components/HomeSections.vue'
import DocTitle from './components/DocTitle.vue'

import './style.css'

export default {
	extends: DefaultTheme,
	Layout() {
		return h(DefaultTheme.Layout, null, {
			'home-hero-info-before': () => h(HomeHeroBadge),
			'home-hero-after': () => h(HomeHeroMetrics),
			'doc-before': () => h(DocTitle),
		})
	},
	enhanceApp({ app }) {
		app.component('HomeSections', HomeSections)
	},
} satisfies Theme
