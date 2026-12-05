<script setup>
import Timeline from 'primevue/timeline';
import Tag from 'primevue/tag';
import { events } from '@/data/uikit';
import { initials, avatarStyle } from '@/utils/format';

const simple = ['Ordered', 'Processing', 'Shipped', 'Delivered'];

const releases = [
    { version: 'v3.2', date: 'Dec 2026', title: 'Mail and chat apps', text: 'Two new apps with threads, attachments and read receipts.', tag: 'Feature', severity: 'success' },
    { version: 'v3.1', date: 'Oct 2026', title: 'Faster tables', text: 'Virtual scrolling and frozen columns for 100k+ rows.', tag: 'Performance', severity: 'info' },
    { version: 'v3.0', date: 'Aug 2026', title: 'New theme engine', text: 'Presets, surfaces and seven menu layouts.', tag: 'Major', severity: 'contrast' },
    { version: 'v2.9', date: 'Jun 2026', title: 'Security fixes', text: 'Patched session handling and added audit logs.', tag: 'Security', severity: 'warn' }
];

const activity = [
    { who: 'Amara Okafor', what: 'commented on', target: 'Launch checklist', time: '10 min ago', note: '“Can we move the press release to Thursday?”' },
    { who: 'Kenji Tanaka', what: 'merged', target: 'PR #482 — chart theming', time: '1 h ago' },
    { who: 'Leila Haddad', what: 'uploaded 3 files to', target: 'Brand assets', time: '3 h ago' },
    { who: 'Diego Silva', what: 'closed', target: 'Bug #219 — export timeout', time: 'Yesterday' }
];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Timeline</h1>
                <p>Sequences of events in vertical and horizontal layouts.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6 xl-3">
                <div class="card-title">Left aligned</div>
                <Timeline :value="simple">
                    <template #content="{ item }">{{ item }}</template>
                </Timeline>
            </section>

            <section class="card md-6 xl-3">
                <div class="card-title">Right aligned</div>
                <Timeline :value="simple" align="right">
                    <template #content="{ item }">{{ item }}</template>
                </Timeline>
            </section>

            <section class="card md-6 xl-3">
                <div class="card-title">Alternate</div>
                <Timeline :value="simple" align="alternate">
                    <template #content="{ item }">{{ item }}</template>
                </Timeline>
            </section>

            <section class="card md-6 xl-3">
                <div class="card-title">Opposite content</div>
                <Timeline :value="events">
                    <template #opposite="{ item }"><span class="muted small">{{ item.date.split(',')[0] }}</span></template>
                    <template #content="{ item }">{{ item.status }}</template>
                </Timeline>
            </section>

            <section class="card xl-6">
                <div class="card-title">Order tracking</div>
                <Timeline :value="events" class="custom">
                    <template #marker="{ item }">
                        <span class="marker"><i :class="item.icon" /></span>
                    </template>
                    <template #content="{ item }">
                        <div class="event">
                            <div class="event-head">
                                <strong>{{ item.status }}</strong>
                                <span class="muted small">{{ item.date }}</span>
                            </div>
                            <p class="muted">{{ item.text }}</p>
                        </div>
                    </template>
                </Timeline>
            </section>

            <section class="card xl-6">
                <div class="card-title">Changelog</div>
                <Timeline :value="releases" class="changelog">
                    <template #opposite="{ item }">
                        <div class="ver">
                            <strong class="mono">{{ item.version }}</strong>
                            <span class="muted small">{{ item.date }}</span>
                        </div>
                    </template>
                    <template #content="{ item }">
                        <div class="release">
                            <div class="event-head">
                                <strong>{{ item.title }}</strong>
                                <Tag :value="item.tag" :severity="item.severity" />
                            </div>
                            <p class="muted">{{ item.text }}</p>
                        </div>
                    </template>
                </Timeline>
            </section>

            <section class="card">
                <div class="card-title">Horizontal</div>
                <div class="h-scroll">
                    <Timeline :value="events" layout="horizontal" align="top" class="horizontal">
                        <template #marker="{ item }">
                            <span class="marker small"><i :class="item.icon" /></span>
                        </template>
                        <template #content="{ item }">
                            <strong>{{ item.status }}</strong>
                            <div class="muted small">{{ item.date }}</div>
                        </template>
                    </Timeline>
                </div>
            </section>

            <section class="card">
                <div class="card-title">Team activity</div>
                <ul class="feed">
                    <li v-for="a in activity" :key="a.time + a.who">
                        <span class="initials" :style="avatarStyle(a.who)">{{ initials(a.who) }}</span>
                        <div class="feed-body">
                            <p>
                                <strong>{{ a.who }}</strong> {{ a.what }} <strong class="accent">{{ a.target }}</strong>
                            </p>
                            <blockquote v-if="a.note">{{ a.note }}</blockquote>
                            <span class="muted small">{{ a.time }}</span>
                        </div>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.small {
    font-size: 0.8rem;
}

.marker {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    box-shadow: 0 0 0 4px var(--app-primary-soft);
    font-size: 0.9rem;
}

.marker.small {
    width: 2rem;
    height: 2rem;
    font-size: 0.8rem;
}

.event,
.release {
    padding: 0 0 1.25rem 0.25rem;
}

.event-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-bottom: 0.25rem;
}

.event p,
.release p {
    font-size: 0.9rem;
}

.custom :deep(.p-timeline-event-opposite),
.changelog :deep(.p-timeline-event-opposite) {
    flex: 0 0 auto;
}

.custom :deep(.p-timeline-event-opposite) {
    display: none;
}

.ver {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    min-width: 4.5rem;
}

.h-scroll {
    overflow-x: auto;
}

.horizontal {
    min-width: 36rem;
}

.feed {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
}

.feed li {
    display: flex;
    gap: 0.9rem;
    padding: 0.9rem 0;
    border-bottom: 1px solid var(--app-border);
}

.feed li:last-child {
    border-bottom: 0;
}

.feed-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    min-width: 0;
}

.accent {
    color: var(--app-primary-text);
}

blockquote {
    margin: 0.25rem 0;
    padding: 0.6rem 0.85rem;
    border-left: 3px solid var(--p-primary-color);
    background: var(--app-bg);
    border-radius: 0 8px 8px 0;
    font-size: 0.9rem;
}
</style>
