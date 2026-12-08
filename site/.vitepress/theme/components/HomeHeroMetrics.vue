<script setup lang="ts">
/**
 * 首页 hero 下方的指标条（挂到 default theme 的 home-hero-after 插槽）。
 *
 * 数字取自 themeConfig.idcStats，由 config.mts 在构建期扫描文件系统算出。
 */

import { computed } from 'vue'
import { useData } from 'vitepress'

const { theme } = useData()

const metrics = computed(() => {
	const s = theme.value.idcStats
	return [
		{ value: s?.lessons ?? 0, label: '讲课时' },
		{ value: s?.modules ?? 0, label: '大核心模块' },
		{ value: s?.labs ?? 0, label: '个独立实验' },
		{ value: 3, label: '套实战路径' },
	]
})
</script>

<template>
	<div class="lp-hero-metrics">
		<ul class="lp-metrics">
			<li v-for="m in metrics" :key="m.label">
				<span class="lp-metrics__value">{{ m.value }}</span>
				<span class="lp-metrics__label">{{ m.label }}</span>
			</li>
		</ul>
	</div>
</template>

<style scoped>
.lp-hero-metrics {
	display: flex;
	justify-content: center;
	padding-inline: 24px;
	margin-block: clamp(1.5rem, 4vw, 2.5rem) 0;
}

.lp-metrics {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: clamp(1.5rem, 6vw, 3.5rem);
	margin: 0;
	padding: clamp(1.25rem, 3vw, 1.75rem) 0 0;
	list-style: none;
	border-top: 1px solid var(--lp-border);
	width: min(100%, 46rem);
}

.lp-metrics li {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 0.2rem;
}

.lp-metrics__value {
	font-size: clamp(1.6rem, 2vw + 0.8rem, 2.15rem);
	font-weight: 700;
	line-height: 1.1;
	letter-spacing: -0.03em;
	font-variant-numeric: tabular-nums;
	color: var(--lp-fg);
	background: linear-gradient(135deg, var(--lp-fg) 60%, var(--lp-accent));
	-webkit-background-clip: text;
	background-clip: text;
	-webkit-text-fill-color: transparent;
}

.lp-metrics__label {
	font-size: var(--sl-text-xs);
	color: var(--lp-muted);
	font-weight: 500;
}
</style>
