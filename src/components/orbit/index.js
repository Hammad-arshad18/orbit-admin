/**
 * Orbit components: building blocks for admin screens that follow the theme
 * settings (primary color, surface, preset, dark mode, background, density).
 *
 * Import what a page needs:
 *     import { OStatCard, OCard } from '@/components/orbit';
 *
 * or register them all once in main.js and use them anywhere without imports:
 *     import OrbitComponents from '@/components/orbit';
 *     app.use(OrbitComponents);
 */
import OActivityFeed from './OActivityFeed.vue';
import OAvatar from './OAvatar.vue';
import OAvatarGroup from './OAvatarGroup.vue';
import OBarList from './OBarList.vue';
import OCalendarHeatmap from './OCalendarHeatmap.vue';
import OCard from './OCard.vue';
import OCodeBlock from './OCodeBlock.vue';
import OCohortTable from './OCohortTable.vue';
import OCreditCard from './OCreditCard.vue';
import ODeltaBadge from './ODeltaBadge.vue';
import OEmptyState from './OEmptyState.vue';
import OFileDrop from './OFileDrop.vue';
import OFunnel from './OFunnel.vue';
import OGauge from './OGauge.vue';
import OKanban from './OKanban.vue';
import OKanbanCard from './OKanbanCard.vue';
import OOrderTracker from './OOrderTracker.vue';
import OPageHeader from './OPageHeader.vue';
import OProgressRing from './OProgressRing.vue';
import ORoadmap from './ORoadmap.vue';
import OSparkline from './OSparkline.vue';
import OStatCard from './OStatCard.vue';
import OStatusBadge from './OStatusBadge.vue';
import OStepper from './OStepper.vue';
import OTreemap from './OTreemap.vue';
import OUserCell from './OUserCell.vue';

export const components = {
    OActivityFeed,
    OAvatar,
    OAvatarGroup,
    OBarList,
    OCalendarHeatmap,
    OCard,
    OCodeBlock,
    OCohortTable,
    OCreditCard,
    ODeltaBadge,
    OEmptyState,
    OFileDrop,
    OFunnel,
    OGauge,
    OKanban,
    OKanbanCard,
    OOrderTracker,
    OPageHeader,
    OProgressRing,
    ORoadmap,
    OSparkline,
    OStatCard,
    OStatusBadge,
    OStepper,
    OTreemap,
    OUserCell
};

export {
    OActivityFeed,
    OAvatar,
    OAvatarGroup,
    OBarList,
    OCalendarHeatmap,
    OCard,
    OCodeBlock,
    OCohortTable,
    OCreditCard,
    ODeltaBadge,
    OEmptyState,
    OFileDrop,
    OFunnel,
    OGauge,
    OKanban,
    OKanbanCard,
    OOrderTracker,
    OPageHeader,
    OProgressRing,
    ORoadmap,
    OSparkline,
    OStatCard,
    OStatusBadge,
    OStepper,
    OTreemap,
    OUserCell
};

export default {
    install(app) {
        for (const [name, component] of Object.entries(components)) app.component(name, component);
    }
};
