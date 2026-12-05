<script setup>
/**
 * The card OKanban shows by default. Use it inside your own #card slot to add
 * to it rather than start from scratch.
 * Reads: title, tags[], priority ('high' | 'medium' | 'low'), progress (0–100),
 * due, comments, attachments, assignee.
 *
 *   <template #card="{ item }"><OKanbanCard :item="item" :done="item.status === 'done'" /></template>
 */
import OAvatar from './OAvatar.vue';

defineProps({
    item: { type: Object, required: true },
    done: { type: Boolean, default: false }
});

const PRIORITY = { high: ['High', 'tone-rose'], medium: ['Medium', 'tone-amber'], low: ['Low', 'tone-green'] };
const dueLabel = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const overdue = (d) => new Date(d) < new Date(new Date().toDateString());
</script>

<template>
    <div class="o-kbc">
        <div v-if="item.tags?.length || PRIORITY[item.priority]" class="o-kbc-tags">
            <span v-if="PRIORITY[item.priority]" class="o-kbc-tag" :class="PRIORITY[item.priority][1]">{{ PRIORITY[item.priority][0] }}</span>
            <span v-for="t in item.tags" :key="t" class="o-kbc-tag neutral">{{ t }}</span>
        </div>
        <div class="o-kbc-title" :class="{ done }">{{ item.title }}</div>
        <div v-if="item.progress !== undefined" class="o-kbc-progress" role="progressbar" :aria-valuenow="item.progress" aria-valuemin="0" aria-valuemax="100" :aria-label="`${item.progress}% done`">
            <span :style="{ width: `${item.progress}%` }" />
        </div>
        <footer class="o-kbc-meta">
            <span v-if="item.due" class="o-kbc-stat" :class="{ late: !done && overdue(item.due) }" :title="!done && overdue(item.due) ? 'Overdue' : 'Due date'"><i class="pi pi-calendar" aria-hidden="true" />{{ dueLabel(item.due) }}</span>
            <span v-if="item.comments" class="o-kbc-stat" :title="`${item.comments} comments`"><i class="pi pi-comment" aria-hidden="true" />{{ item.comments }}</span>
            <span v-if="item.attachments" class="o-kbc-stat" :title="`${item.attachments} attachments`"><i class="pi pi-paperclip" aria-hidden="true" />{{ item.attachments }}</span>
            <OAvatar v-if="item.assignee" :name="item.assignee" size="sm" class="o-kbc-who" />
        </footer>
    </div>
</template>

<style scoped>
.o-kbc {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
}

.o-kbc-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.3rem;
}

.o-kbc-tag {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
}

.o-kbc-tag.neutral {
    background: var(--app-hover);
    color: var(--app-muted);
}

.o-kbc-title {
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.4;
}

.o-kbc-title.done {
    color: var(--app-muted);
}

.o-kbc-progress {
    height: 4px;
    border-radius: 999px;
    background: var(--app-border);
    overflow: hidden;
}

.o-kbc-progress span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--p-primary-color);
}

.o-kbc-meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.75rem;
    color: var(--app-muted);
    min-height: 1.75rem;
}

.o-kbc-stat {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
}

.o-kbc-meta .pi {
    font-size: 0.72rem;
}

.o-kbc-stat.late {
    color: #e11d48;
    font-weight: 600;
}

.app-dark .o-kbc-stat.late {
    color: #fb7185;
}

.o-kbc-who {
    margin-left: auto;
}
</style>
