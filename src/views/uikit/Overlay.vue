<script setup>
import { ref } from 'vue';
import Dialog from 'primevue/dialog';
import Drawer from 'primevue/drawer';
import Popover from 'primevue/popover';
import ConfirmDialog from 'primevue/confirmdialog';
import ConfirmPopup from 'primevue/confirmpopup';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import { useConfirm } from 'primevue/useconfirm';
import { useToast } from 'primevue/usetoast';
import { tableCustomers } from '@/data/uikit';
import { initials, avatarStyle } from '@/utils/format';

const confirm = useConfirm();
const toast = useToast();

const dialogOpen = ref(false);
const maxDialog = ref(false);
const drawerSide = ref(null);
const drawerVisible = ref(false);
const openDrawer = (side) => {
    drawerSide.value = side;
    drawerVisible.value = true;
};

const memberPanel = ref();
const pickedMember = ref(null);
const members = tableCustomers.slice(0, 6);
const pickMember = (m) => {
    pickedMember.value = m;
    memberPanel.value.hide();
};

const sharePanel = ref();

const confirmDelete = () => {
    confirm.require({
        group: 'dialog',
        header: 'Delete project?',
        message: 'This removes the project and its 24 tasks for everyone. You can’t undo this.',
        icon: 'pi pi-exclamation-triangle',
        rejectProps: { label: 'Cancel', severity: 'secondary', outlined: true },
        acceptProps: { label: 'Delete', severity: 'danger' },
        accept: () => toast.add({ severity: 'success', summary: 'Project deleted', life: 2500 }),
        reject: () => toast.add({ severity: 'info', summary: 'Kept the project', life: 2000 })
    });
};

const confirmSave = () => {
    confirm.require({
        group: 'dialog',
        header: 'Publish changes?',
        message: 'Your edits will be visible to all customers right away.',
        icon: 'pi pi-info-circle',
        rejectProps: { label: 'Not yet', severity: 'secondary', text: true },
        acceptProps: { label: 'Publish' },
        accept: () => toast.add({ severity: 'success', summary: 'Published', life: 2000 })
    });
};

const confirmInline = (event) => {
    confirm.require({
        target: event.currentTarget,
        group: 'popup',
        message: 'Archive this conversation?',
        icon: 'pi pi-inbox',
        rejectProps: { label: 'No', severity: 'secondary', outlined: true, size: 'small' },
        acceptProps: { label: 'Archive', size: 'small' },
        accept: () => toast.add({ severity: 'info', summary: 'Archived', life: 2000 })
    });
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Overlay</h1>
                <p>Dialogs, drawers, popovers, confirmations and tooltips.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">Dialog</div>
                <p class="muted desc">Modal windows for focused tasks.</p>
                <div class="wrap">
                    <Button label="Edit profile" icon="pi pi-external-link" @click="dialogOpen = true" />
                    <Button label="Maximizable" icon="pi pi-window-maximize" severity="secondary" outlined @click="maxDialog = true" />
                </div>

                <Dialog v-model:visible="dialogOpen" header="Edit profile" modal :style="{ width: '28rem' }" :breakpoints="{ '575px': '92vw' }">
                    <p class="muted desc">Update your details. Changes apply right away.</p>
                    <div class="form">
                        <label for="dlg-name">Name</label>
                        <InputText id="dlg-name" model-value="Alex Morgan" fluid />
                        <label for="dlg-email">Email</label>
                        <InputText id="dlg-email" model-value="alex@orbit.example" fluid />
                    </div>
                    <template #footer>
                        <Button label="Cancel" text severity="secondary" @click="dialogOpen = false" />
                        <Button label="Save" @click="dialogOpen = false" />
                    </template>
                </Dialog>

                <Dialog v-model:visible="maxDialog" header="Release notes" modal maximizable :style="{ width: '40rem' }" :breakpoints="{ '768px': '92vw' }">
                    <p v-for="n in 4" :key="n" class="para">
                        Version 2.{{ n }} — faster dashboards, a redesigned file manager, and better keyboard navigation across every table. We also fixed
                        a dozen small layout issues reported by customers.
                    </p>
                </Dialog>
            </section>

            <section class="card md-6">
                <div class="card-title">Drawer</div>
                <p class="muted desc">Panels that slide in from any edge.</p>
                <div class="wrap">
                    <Button icon="pi pi-arrow-right" label="Left" severity="secondary" outlined @click="openDrawer('left')" />
                    <Button icon="pi pi-arrow-left" label="Right" severity="secondary" outlined @click="openDrawer('right')" />
                    <Button icon="pi pi-arrow-down" label="Top" severity="secondary" outlined @click="openDrawer('top')" />
                    <Button icon="pi pi-arrow-up" label="Bottom" severity="secondary" outlined @click="openDrawer('bottom')" />
                    <Button icon="pi pi-window-maximize" label="Full" severity="secondary" outlined @click="openDrawer('full')" />
                </div>
                <Drawer v-model:visible="drawerVisible" :position="drawerSide" header="Filters" :class="{ 'side-drawer': drawerSide === 'left' || drawerSide === 'right' }">
                    <p class="muted desc">Narrow down the list with these options.</p>
                    <div class="form">
                        <label for="dr-search">Keyword</label>
                        <InputText id="dr-search" placeholder="Search…" fluid />
                        <label for="dr-note">Notes</label>
                        <Textarea id="dr-note" rows="3" fluid />
                    </div>
                    <Button label="Apply filters" class="apply" @click="drawerVisible = false" />
                </Drawer>
            </section>

            <section class="card md-6">
                <div class="card-title">Popover</div>
                <p class="muted desc">Lightweight panels anchored to a trigger.</p>
                <div class="wrap">
                    <Button :label="pickedMember ? pickedMember.name : 'Assign to…'" icon="pi pi-user-plus" @click="memberPanel.toggle($event)" />
                    <Button label="Share" icon="pi pi-share-alt" severity="secondary" outlined @click="sharePanel.toggle($event)" />
                </div>

                <Popover ref="memberPanel">
                    <div class="pop">
                        <strong>Team members</strong>
                        <DataTable :value="members" selection-mode="single" size="small" data-key="id" class="pop-table" @row-select="pickMember($event.data)">
                            <Column header="Name">
                                <template #body="{ data }">
                                    <div class="avatar-cell">
                                        <span class="initials" :style="avatarStyle(data.name)">{{ initials(data.name) }}</span>
                                        <div>
                                            <div class="name">{{ data.name }}</div>
                                            <div class="sub">{{ data.company }}</div>
                                        </div>
                                    </div>
                                </template>
                            </Column>
                        </DataTable>
                    </div>
                </Popover>

                <Popover ref="sharePanel">
                    <div class="pop">
                        <strong>Share this document</strong>
                        <span class="muted small">Anyone with the link can view.</span>
                        <div class="share-row">
                            <InputText model-value="https://orbit.example/d/8f2k1" readonly fluid aria-label="Share link" />
                            <Button icon="pi pi-copy" aria-label="Copy link" @click="sharePanel.hide()" />
                        </div>
                    </div>
                </Popover>
            </section>

            <section class="card md-6">
                <div class="card-title">ConfirmDialog &amp; ConfirmPopup</div>
                <p class="muted desc">Ask before destructive or public actions.</p>
                <div class="wrap">
                    <Button label="Delete project" icon="pi pi-trash" severity="danger" outlined @click="confirmDelete" />
                    <Button label="Publish" icon="pi pi-send" @click="confirmSave" />
                    <Button label="Archive (popup)" icon="pi pi-inbox" severity="secondary" @click="confirmInline($event)" />
                </div>
            </section>

            <section class="card">
                <div class="card-title">Tooltip</div>
                <p class="muted desc">Hover or focus the buttons.</p>
                <div class="wrap">
                    <Button v-tooltip.top="'Shown above'" label="Top" severity="secondary" outlined />
                    <Button v-tooltip.right="'Shown on the right'" label="Right" severity="secondary" outlined />
                    <Button v-tooltip.bottom="'Shown below'" label="Bottom" severity="secondary" outlined />
                    <Button v-tooltip.left="'Shown on the left'" label="Left" severity="secondary" outlined />
                    <InputText v-tooltip.focus.top="'Tooltip on focus'" placeholder="Focus me" />
                    <Button v-tooltip="{ value: 'Delayed by 600ms', showDelay: 600 }" label="Delayed" severity="secondary" outlined />
                </div>
            </section>
        </div>

        <ConfirmDialog group="dialog" :style="{ width: '26rem' }" :breakpoints="{ '575px': '92vw' }" />
        <ConfirmPopup group="popup" />
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 0.25rem;
}

.desc {
    margin-bottom: 1rem;
    font-size: 0.9rem;
}

.wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
}

.form label {
    font-weight: 600;
    font-size: 0.9rem;
    margin-top: 0.5rem;
}

.para + .para {
    margin-top: 0.75rem;
}

.para {
    line-height: 1.65;
}

.apply {
    margin-top: 1.25rem;
}

.pop {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    width: min(22rem, calc(100vw - 3rem));
}

.small {
    font-size: 0.85rem;
}

.share-row {
    display: flex;
    gap: 0.5rem;
}

:global(.side-drawer.p-drawer) {
    width: min(22rem, 90vw);
}
</style>
