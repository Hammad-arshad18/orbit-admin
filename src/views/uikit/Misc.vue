<script setup>
import { asset } from '@/utils/asset';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Badge from 'primevue/badge';
import OverlayBadge from 'primevue/overlaybadge';
import Avatar from 'primevue/avatar';
import AvatarGroup from 'primevue/avatargroup';
import Chip from 'primevue/chip';
import Tag from 'primevue/tag';
import ProgressBar from 'primevue/progressbar';
import ProgressSpinner from 'primevue/progressspinner';
import Skeleton from 'primevue/skeleton';
import ScrollTop from 'primevue/scrolltop';
import ScrollPanel from 'primevue/scrollpanel';
import Inplace from 'primevue/inplace';
import MeterGroup from 'primevue/metergroup';
import Divider from 'primevue/divider';
import BlockUI from 'primevue/blockui';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Knob from 'primevue/knob';
import { initials, avatarStyle } from '@/utils/format';
import { customers } from '@/data/mock';

const team = customers.slice(0, 5).map((c) => c.name);

const progress = ref(20);
let timer;
onMounted(() => {
    timer = setInterval(() => (progress.value = progress.value >= 100 ? 0 : progress.value + Math.round(Math.random() * 12) + 4), 900);
});
onBeforeUnmount(() => clearInterval(timer));

const chips = ref(['Design', 'Vue', 'TypeScript', 'Analytics']);
const removeChip = (c) => (chips.value = chips.value.filter((x) => x !== c));

const storage = ref([
    { label: 'Apps', value: 16, color: 'var(--p-primary-color)', icon: 'pi pi-th-large' },
    { label: 'Messages', value: 8, color: 'rgb(14, 165, 233)', icon: 'pi pi-envelope' },
    { label: 'Media', value: 24, color: 'rgb(245, 158, 11)', icon: 'pi pi-image' },
    { label: 'System', value: 10, color: 'rgb(16, 185, 129)', icon: 'pi pi-cog' }
]);

const blocked = ref(false);
const loadingSkeleton = ref(true);
const editTitle = ref('Quarterly planning');
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Misc</h1>
                <p>Badges, avatars, tags, progress, loading states and more.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">Badge</div>
                <div class="wrap center">
                    <Badge value="2" />
                    <Badge value="8" severity="secondary" />
                    <Badge value="12" severity="success" />
                    <Badge value="4" severity="info" />
                    <Badge value="9+" severity="warn" />
                    <Badge value="New" severity="danger" />
                    <Badge value="Pro" severity="contrast" />
                </div>
                <div class="wrap center gap-top">
                    <OverlayBadge value="4" severity="danger"><i class="pi pi-bell big-icon" /></OverlayBadge>
                    <OverlayBadge value="12"><i class="pi pi-envelope big-icon" /></OverlayBadge>
                    <OverlayBadge severity="success"><i class="pi pi-calendar big-icon" /></OverlayBadge>
                    <Button label="Inbox" icon="pi pi-inbox" badge="5" badge-severity="contrast" outlined />
                    <Badge value="Large" size="large" />
                    <Badge value="XL" size="xlarge" severity="warn" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Avatar</div>
                <div class="wrap center">
                    <Avatar label="AM" size="large" shape="circle" class="primary-avatar" />
                    <Avatar icon="pi pi-user" size="large" shape="circle" />
                    <Avatar label="K" size="xlarge" class="primary-avatar" />
                    <Avatar icon="pi pi-star" size="xlarge" shape="circle" class="amber-avatar" />
                    <OverlayBadge value="3" severity="danger">
                        <Avatar label="LH" size="large" class="primary-avatar" />
                    </OverlayBadge>
                </div>
                <div class="card-title second">AvatarGroup</div>
                <AvatarGroup>
                    <Avatar v-for="n in team" :key="n" :label="initials(n)" shape="circle" size="large" :style="avatarStyle(n)" class="ring" />
                    <Avatar label="+8" shape="circle" size="large" class="ring more" />
                </AvatarGroup>
            </section>

            <section class="card md-6">
                <div class="card-title">Tag</div>
                <div class="wrap">
                    <Tag value="Primary" />
                    <Tag value="Secondary" severity="secondary" />
                    <Tag value="Success" severity="success" />
                    <Tag value="Info" severity="info" />
                    <Tag value="Warn" severity="warn" />
                    <Tag value="Danger" severity="danger" />
                    <Tag value="Contrast" severity="contrast" />
                </div>
                <div class="wrap gap-top">
                    <Tag value="Rounded" rounded />
                    <Tag icon="pi pi-check" value="With icon" severity="success" />
                    <Tag icon="pi pi-exclamation-triangle" value="Attention" severity="warn" rounded />
                    <Tag icon="pi pi-user" severity="info" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Chip</div>
                <div class="wrap">
                    <Chip v-for="c in chips" :key="c" :label="c" removable @remove="removeChip(c)" />
                    <Chip label="Mail" icon="pi pi-envelope" />
                    <Chip :label="team[0]" class="person-chip">
                        <span class="initials tiny" :style="avatarStyle(team[0])">{{ initials(team[0]) }}</span>
                        <span>{{ team[0] }}</span>
                    </Chip>
                    <Button v-if="chips.length < 4" label="Reset" text size="small" @click="chips = ['Design', 'Vue', 'TypeScript', 'Analytics']" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">ProgressBar</div>
                <div class="stack">
                    <ProgressBar :value="progress" />
                    <ProgressBar :value="64" :show-value="false" class="thin" />
                    <ProgressBar mode="indeterminate" class="thin" />
                    <ProgressBar :value="38">{{ 38 }}/100 tasks</ProgressBar>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">ProgressSpinner &amp; Knob</div>
                <div class="wrap center between">
                    <ProgressSpinner style="width: 48px; height: 48px" stroke-width="6" aria-label="Loading" />
                    <ProgressSpinner style="width: 48px; height: 48px" stroke-width="3" animation-duration=".6s" aria-label="Loading fast" />
                    <i class="pi pi-spin pi-spinner big-icon accent" aria-hidden="true" />
                    <Knob :model-value="72" readonly :size="80" value-template="{value}%" />
                </div>
            </section>

            <section class="card">
                <div class="card-title">MeterGroup</div>
                <MeterGroup :value="storage" label-position="end" />
                <MeterGroup :value="storage" class="vertical-meter" orientation="horizontal">
                    <template #label="{ value }">
                        <div class="meter-cards">
                            <div v-for="m in value" :key="m.label" class="meter-card">
                                <span class="dot" :style="{ background: m.color }"><i :class="m.icon" /></span>
                                <div>
                                    <div class="muted small">{{ m.label }}</div>
                                    <strong class="mono">{{ m.value }} GB</strong>
                                </div>
                            </div>
                        </div>
                    </template>
                </MeterGroup>
            </section>

            <section class="card md-6">
                <div class="card-header">
                    <div class="card-title">Skeleton</div>
                    <Button :label="loadingSkeleton ? 'Show content' : 'Show loading'" text size="small" @click="loadingSkeleton = !loadingSkeleton" />
                </div>
                <div v-if="loadingSkeleton" class="skel">
                    <div class="skel-row">
                        <Skeleton shape="circle" size="3.5rem" />
                        <div class="grow">
                            <Skeleton width="60%" class="mb" />
                            <Skeleton width="40%" />
                        </div>
                    </div>
                    <Skeleton height="8rem" class="mb" />
                    <div class="skel-row between">
                        <Skeleton width="5rem" height="2.2rem" />
                        <Skeleton width="5rem" height="2.2rem" />
                    </div>
                </div>
                <div v-else class="skel">
                    <div class="skel-row">
                        <span class="initials big" :style="avatarStyle(team[1])">{{ initials(team[1]) }}</span>
                        <div class="grow">
                            <strong>{{ team[1] }}</strong>
                            <div class="muted small">Posted 2 hours ago</div>
                        </div>
                    </div>
                    <img :src="asset('images/uikit/forest.svg')" alt="Forest illustration" class="skel-img" />
                    <div class="skel-row between">
                        <Button label="Like" icon="pi pi-heart" outlined size="small" />
                        <Button label="Share" icon="pi pi-share-alt" text size="small" />
                    </div>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">BlockUI</div>
                <div class="wrap">
                    <Button label="Block" icon="pi pi-lock" :disabled="blocked" @click="blocked = true" />
                    <Button label="Unblock" icon="pi pi-lock-open" severity="secondary" :disabled="!blocked" @click="blocked = false" />
                </div>
                <BlockUI :blocked="blocked" class="block-area">
                    <p class="para">
                        While a save is in progress you can block a region so nobody edits it twice. The overlay uses the theme’s mask color and
                        traps clicks until the work is done.
                    </p>
                    <InputText placeholder="Try typing while blocked" fluid />
                    <div v-if="blocked" class="block-msg"><i class="pi pi-spin pi-spinner" /> Saving…</div>
                </BlockUI>
            </section>

            <section class="card md-6">
                <div class="card-title">Inplace</div>
                <p class="muted small desc">Click the title to edit it in place.</p>
                <Inplace>
                    <template #display>
                        <span class="inplace-display"><i class="pi pi-pencil" /> {{ editTitle }}</span>
                    </template>
                    <template #content="{ closeCallback }">
                        <div class="inplace-edit">
                            <InputText v-model="editTitle" autofocus aria-label="Title" />
                            <Button icon="pi pi-check" aria-label="Done" @click="closeCallback" />
                        </div>
                    </template>
                </Inplace>
                <Divider />
                <Inplace>
                    <template #display><span class="inplace-display"><i class="pi pi-image" /> Show image</span></template>
                    <template #content><img :src="asset('images/uikit/canyon.svg')" alt="Canyon illustration" class="inplace-img" /></template>
                </Inplace>
            </section>

            <section class="card md-6">
                <div class="card-title">ScrollTop</div>
                <p class="muted small desc">Scroll inside the panel; a button appears to jump back up. A page-level one shows after you scroll this page.</p>
                <ScrollPanel style="width: 100%; height: 12rem">
                    <p v-for="n in 8" :key="n" class="para">
                        Section {{ n }}. Long guides and policies are easier to read with a quick way back to the top, especially on phones.
                    </p>
                    <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up" />
                </ScrollPanel>
            </section>
        </div>
        <ScrollTop />
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.card-title.second {
    margin: 1.5rem 0 0.75rem;
}

.wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.center {
    align-items: center;
}

.between {
    justify-content: space-around;
}

.gap-top {
    margin-top: 1.25rem;
}

.big-icon {
    font-size: 1.5rem;
}

.accent {
    color: var(--p-primary-color);
}

.primary-avatar.p-avatar {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-weight: 700;
}

.amber-avatar.p-avatar {
    background: rgb(245 158 11 / 0.15);
    color: rgb(217, 119, 6);
}

.ring.p-avatar {
    border: 2px solid var(--app-card);
    font-weight: 700;
    font-size: 0.85rem;
}

.more.p-avatar {
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.person-chip :deep(.p-chip-label) {
    display: none;
}

.person-chip {
    gap: 0.5rem;
    padding-left: 0.25rem;
}

.initials.tiny {
    width: 1.6rem;
    height: 1.6rem;
    font-size: 0.65rem;
}

.initials.big {
    width: 3.5rem;
    height: 3.5rem;
    font-size: 1rem;
}

.stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.thin {
    height: 6px;
}

.vertical-meter {
    margin-top: 1.5rem;
}

.meter-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 0.75rem;
    width: 100%;
    margin-top: 0.75rem;
}

.meter-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.dot {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 10px;
    display: grid;
    place-items: center;
    color: #fff;
    flex-shrink: 0;
}

.small {
    font-size: 0.8rem;
}

.skel {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.skel-row {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.skel-row.between {
    justify-content: space-between;
}

.grow {
    flex: 1;
}

.mb {
    margin-bottom: 0.5rem;
}

.skel-img {
    width: 100%;
    height: 8rem;
    object-fit: cover;
    border-radius: 8px;
}

.block-area {
    margin-top: 1rem;
    padding: 1rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    position: relative;
}

.block-msg {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    z-index: 2000;
    color: #fff;
    font-weight: 600;
    pointer-events: none;
}

.para {
    line-height: 1.6;
    margin-bottom: 0.75rem;
}

.desc {
    margin: -0.5rem 0 1rem;
}

.inplace-display {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
}

.inplace-edit {
    display: flex;
    gap: 0.5rem;
}

.inplace-img {
    width: 100%;
    max-height: 10rem;
    object-fit: cover;
    border-radius: 8px;
}
</style>
