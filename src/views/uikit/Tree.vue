<script setup>
import { ref, computed } from 'vue';
import Tree from 'primevue/tree';
import OrganizationChart from 'primevue/organizationchart';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';
import { fileTree, orgChart } from '@/data/uikit';
import { initials, avatarStyle } from '@/utils/format';

const nodes = ref(fileTree);
const expandedKeys = ref({ 0: true });
const selectedKey = ref(null);
const checkedKeys = ref({ '1-0': { checked: true, partialChecked: false } });

const allKeys = (list, acc = {}) => {
    for (const n of list) {
        if (n.children?.length) {
            acc[n.key] = true;
            allKeys(n.children, acc);
        }
    }
    return acc;
};
const expandAll = () => (expandedKeys.value = allKeys(nodes.value));
const collapseAll = () => (expandedKeys.value = {});

const checkedCount = computed(() => Object.values(checkedKeys.value || {}).filter((v) => v.checked).length);
const org = ref(orgChart);
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Tree</h1>
                <p>Hierarchical data as trees and an organization chart.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card xl-4">
                <div class="card-header">
                    <div class="card-title">Basic</div>
                    <div class="row">
                        <Button icon="pi pi-plus" text rounded size="small" aria-label="Expand all" @click="expandAll" />
                        <Button icon="pi pi-minus" text rounded size="small" aria-label="Collapse all" @click="collapseAll" />
                    </div>
                </div>
                <Tree v-model:expanded-keys="expandedKeys" :value="nodes" class="tree" />
            </section>

            <section class="card xl-4">
                <div class="card-header">
                    <div class="card-title">Single selection + filter</div>
                </div>
                <Tree v-model:selection-keys="selectedKey" :value="nodes" selection-mode="single" filter filter-mode="lenient" filter-placeholder="Find a file" class="tree" />
            </section>

            <section class="card xl-4">
                <div class="card-header">
                    <div class="card-title">Checkbox selection</div>
                    <span class="muted">{{ checkedCount }} checked</span>
                </div>
                <Tree v-model:selection-keys="checkedKeys" :value="nodes" selection-mode="checkbox" class="tree" />
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Organization chart</div>
                        <div class="card-subtitle">Leadership and teams. Click a node to collapse its branch.</div>
                    </div>
                </div>
                <div class="org-wrap">
                    <OrganizationChart :value="org" collapsible>
                        <template #person="{ node }">
                            <div class="org-person">
                                <span class="initials big" :style="avatarStyle(node.data.name)">{{ initials(node.data.name) }}</span>
                                <strong>{{ node.data.name }}</strong>
                                <span class="muted">{{ node.data.title }}</span>
                            </div>
                        </template>
                        <template #team="{ node }">
                            <div class="org-team">
                                <Avatar icon="pi pi-users" shape="circle" class="team-avatar" />
                                <strong>{{ node.data.name }}</strong>
                                <span class="muted">{{ node.data.title }}</span>
                            </div>
                        </template>
                    </OrganizationChart>
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.row {
    display: flex;
    gap: 0.25rem;
}

.card-header {
    margin-bottom: 0.75rem;
}

.tree {
    padding: 0;
    border: 0;
    background: transparent;
}

.org-wrap {
    overflow-x: auto;
    padding-bottom: 0.5rem;
}

.org-person,
.org-team {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    min-width: 8rem;
    font-size: 0.875rem;
}

.initials.big {
    width: 3rem;
    height: 3rem;
    font-size: 1rem;
    margin-bottom: 0.25rem;
}

.team-avatar.p-avatar {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    margin-bottom: 0.25rem;
}
</style>
