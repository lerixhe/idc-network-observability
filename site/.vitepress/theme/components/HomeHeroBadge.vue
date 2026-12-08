<script setup lang="ts">
/**
 * 首页英雄区里、主标题上方的版本徽章（挂到 default theme 的 home-hero-info-before 插槽）。
 */
</script>

<template>
	<p class="lp-eyebrow">
		<span class="lp-dot" aria-hidden="true" />
		全文完结 · 实验随时可跑
	</p>
</template>

<style scoped>
.lp-eyebrow {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	width: fit-content;
	margin: 0 auto 1.25rem;
	padding: 0.35rem 0.85rem 0.35rem 0.65rem;
	border: 1px solid var(--lp-border-strong);
	border-radius: 999px;
	background: var(--lp-surface);
	backdrop-filter: blur(12px);
	-webkit-backdrop-filter: blur(12px);
	color: var(--lp-muted);
	font-size: var(--sl-text-xs);
	letter-spacing: 0.02em;
	box-shadow: 0 2px 8px -2px var(--lp-glow-a);
}

.lp-dot {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: var(--lp-accent);
	box-shadow: 0 0 0 3px color-mix(in srgb, var(--lp-accent) 25%, transparent);
}
</style>
