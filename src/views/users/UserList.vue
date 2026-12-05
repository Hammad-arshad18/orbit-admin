<script setup>
import { ref, computed } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Select from 'primevue/select';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Menu from 'primevue/menu';
import { useToast } from 'primevue/usetoast';
import { team, roles } from '@/data/shop';
import { OAvatar, OCard, OEmptyState, OPageHeader, OStatCard, OStatusBadge, OUserCell } from '@/components/orbit';

const toast = useToast();
const members = ref(team.map((m, i) => ({ ...m, id: i + 1 })));

const view = ref('table');
const viewOptions = [
    { icon: 'pi pi-list', value: 'table', label: 'Table view' },
    { icon: 'pi pi-th-large', value: 'grid', label: 'Grid view' }
];
const query = ref('');
const roleFilter = ref(null);
const statusFilter = ref(null);

const filtered = computed(() => {
    const q = query.value.trim().toLowerCase();
    return members.value.filter(
        (m) =>
            (!q || m.name.toLowerCase().includes(q) || m.email.includes(q) || m.team.toLowerCase().includes(q)) &&
            (!roleFilter.value || m.role === roleFilter.value) &&
            (!statusFilter.value || m.status === statusFilter.value)
    );
});

const stats = computed(() => [
    { label: 'Members', value: members.value.length, icon: 'pi pi-users' },
    { label: 'Active', value: members.value.filter((m) => m.status === 'Active').length, icon: 'pi pi-check-circle' },
    { label: 'Pending invites', value: members.value.filter((m) => m.status === 'Invited').length, icon: 'pi pi-envelope' },
    { label: 'Seats left', value: 15 - members.value.length, icon: 'pi pi-ticket' }
]);

const clearFilters = () => {
    query.value = '';
    roleFilter.value = null;
    statusFilter.value = null;
};
const online = (m) => (m.lastActive === 'Online now' ? 'online' : '');

const statusSeverity = (s) => ({ Active: 'success', Invited: 'warn', Suspended: 'danger' })[s] || 'secondary';
const roleTone = (r) => ({ Owner: 'tone-primary', Admin: 'tone-sky', Editor: 'tone-green', Analyst: 'tone-amber', Support: 'tone-rose' })[r] || '';

// Row actions menu
const actionMenu = ref();
const target = ref(null);
const actionItems = computed(() => [
    { label: 'Edit profile', icon: 'pi pi-pencil' },
    { label: 'Change role', icon: 'pi pi-shield' },
    target.value?.status === 'Invited'
        ? { label: 'Resend invite', icon: 'pi pi-send', command: () => toast.add({ severity: 'success', summary: 'Invite resent', detail: target.value.email, life: 2000 }) }
        : {
              label: target.value?.status === 'Suspended' ? 'Reactivate' : 'Suspend',
              icon: target.value?.status === 'Suspended' ? 'pi pi-replay' : 'pi pi-ban',
              command: () => (target.value.status = target.value.status === 'Suspended' ? 'Active' : 'Suspended')
          },
    { separator: true },
    {
        label: 'Remove from team',
        icon: 'pi pi-trash',
        class: 'danger-item',
        command: () => {
            members.value = members.value.filter((m) => m.id !== target.value.id);
            toast.add({ severity: 'info', summary: 'Member removed', detail: target.value.name, life: 2000 });
        }
    }
]);
const openActions = (event, m) => {
    target.value = m;
    actionMenu.value.toggle(event);
};

// Invite dialog
const inviteOpen = ref(false);
const invite = ref({ emails: '', role: 'Editor', message: '' });
const inviteError = ref('');
const sendInvites = () => {
    const emails = invite.value.emails
        .split(/[\s,;]+/)
        .map((e) => e.trim())
        .filter(Boolean);
    if (!emails.length || emails.some((e) => !/^\S+@\S+\.\S+$/.test(e))) {
        inviteError.value = 'Enter one or more valid email addresses.';
        return;
    }
    for (const email of emails) {
        const name = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        members.value.push({ id: Date.now() + Math.random(), name, email, role: invite.value.role, team: '—', status: 'Invited', lastActive: '—' });
    }
    toast.add({ severity: 'success', summary: `${emails.length} invite${emails.length > 1 ? 's' : ''} sent`, life: 2500 });
    inviteOpen.value = false;
    invite.value = { emails: '', role: 'Editor', message: '' };
    inviteError.value = '';
};
</script>

<template>
    <div>
        <OPageHeader title="Team members" description="Manage who has access to your workspace and what they can do.">
            <template #actions>
                <Button label="Invite people" icon="pi pi-user-plus" severity="secondary" outlined @click="inviteOpen = true" />
                <router-link to="/users/create"><Button label="Create user" icon="pi pi-plus" /></router-link>
            </template>
        </OPageHeader>

        <div class="grid stats">
            <OStatCard v-for="s in stats" :key="s.label" class="xs-6 xl-3" :label="s.label" :value="s.value" :icon="s.icon" />
        </div>

        <div class="card toolbar">
            <IconField class="search">
                <InputIcon class="pi pi-search" />
                <InputText v-model="query" placeholder="Search name, email or team" fluid />
            </IconField>
            <Select v-model="roleFilter" :options="roles" placeholder="All roles" show-clear class="filter" />
            <Select v-model="statusFilter" :options="['Active', 'Invited', 'Suspended']" placeholder="Any status" show-clear class="filter" />
            <div class="spacer" />
            <SelectButton v-model="view" :options="viewOptions" option-label="label" option-value="value" :allow-empty="false" aria-label="Layout">
                <template #option="{ option }">
                    <i :class="option.icon" :aria-label="option.label" :title="option.label" />
                </template>
            </SelectButton>
        </div>

        <div v-if="view === 'table'" class="card flush">
            <DataTable :value="filtered" data-key="id" paginator :rows="8" scrollable sort-field="name" :sort-order="1" removable-sort>
                <template #empty>
                    <OEmptyState icon="pi pi-search" title="No members match your filters" description="Try another name or email, or clear the filters." compact>
                        <Button label="Clear filters" outlined size="small" @click="clearFilters" />
                    </OEmptyState>
                </template>
                <Column field="name" header="Member" sortable style="min-width: 15rem">
                    <template #body="{ data }">
                        <OUserCell :name="data.name" :subtitle="data.email" :status="online(data)" />
                    </template>
                </Column>
                <Column field="role" header="Role" sortable style="min-width: 8rem">
                    <template #body="{ data }">
                        <span class="role-pill" :class="roleTone(data.role)">{{ data.role }}</span>
                    </template>
                </Column>
                <Column field="team" header="Team" sortable style="min-width: 9rem" />
                <Column field="status" header="Status" sortable style="min-width: 8rem">
                    <template #body="{ data }"><OStatusBadge :status="data.status" :severity="statusSeverity(data.status)" /></template>
                </Column>
                <Column field="lastActive" header="Last active" style="min-width: 9rem">
                    <template #body="{ data }">
                        <span :class="data.lastActive === 'Online now' ? 'online' : 'muted'">{{ data.lastActive }}</span>
                    </template>
                </Column>
                <Column header-style="width: 4rem">
                    <template #body="{ data }">
                        <Button icon="pi pi-ellipsis-v" text rounded severity="secondary" size="small" :aria-label="`Actions for ${data.name}`" aria-haspopup="true" @click="openActions($event, data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <div v-else-if="filtered.length" class="member-grid">
            <article v-for="m in filtered" :key="m.id" class="card member">
                <Button icon="pi pi-ellipsis-v" text rounded severity="secondary" size="small" class="member-menu" :aria-label="`Actions for ${m.name}`" aria-haspopup="true" @click="openActions($event, m)" />
                <OAvatar :name="m.name" size="xl" :status="online(m)" class="member-avatar" />
                <strong>{{ m.name }}</strong>
                <span class="muted small">{{ m.email }}</span>
                <div class="member-tags">
                    <span class="role-pill" :class="roleTone(m.role)">{{ m.role }}</span>
                    <OStatusBadge :status="m.status" :severity="statusSeverity(m.status)" />
                </div>
                <div class="member-foot">
                    <span><i class="pi pi-users" /> {{ m.team }}</span>
                    <span><i class="pi pi-clock" /> {{ m.lastActive }}</span>
                </div>
            </article>
        </div>
        <OCard v-else>
            <OEmptyState icon="pi pi-search" title="No members match your filters" description="Try another name or email, or clear the filters.">
                <Button label="Clear filters" outlined @click="clearFilters" />
            </OEmptyState>
        </OCard>

        <Menu ref="actionMenu" :model="actionItems" popup />

        <Dialog v-model:visible="inviteOpen" header="Invite people" modal :style="{ width: '32rem' }" :breakpoints="{ '575px': '92vw' }">
            <div class="form-stack">
                <div class="field">
                    <label for="inv-emails">Email addresses</label>
                    <Textarea id="inv-emails" v-model="invite.emails" rows="3" placeholder="name@company.com, another@company.com" :invalid="!!inviteError" fluid />
                    <small v-if="inviteError" class="error">{{ inviteError }}</small>
                    <small v-else class="muted">Separate multiple addresses with commas or new lines.</small>
                </div>
                <div class="field">
                    <label for="inv-role">Role</label>
                    <Select id="inv-role" v-model="invite.role" :options="roles.filter((r) => r !== 'Owner')" fluid />
                </div>
                <div class="field">
                    <label for="inv-msg">Personal message (optional)</label>
                    <Textarea id="inv-msg" v-model="invite.message" rows="2" fluid />
                </div>
            </div>
            <template #footer>
                <Button label="Cancel" text severity="secondary" @click="inviteOpen = false" />
                <Button label="Send invites" icon="pi pi-send" @click="sendInvites" />
            </template>
        </Dialog>
    </div>
</template>

<style scoped>
.stats {
    margin-bottom: 1.25rem;
}

.toolbar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    padding: 0.85rem;
    margin-bottom: 1.25rem;
}

.search {
    flex: 1 1 16rem;
    max-width: 22rem;
}

.filter {
    min-width: 9.5rem;
}

.spacer {
    flex: 1;
}

.role-pill {
    display: inline-block;
    padding: 0.15rem 0.6rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 600;
    background: var(--app-bg);
    color: var(--app-muted);
}

.online {
    color: #10b981;
    font-weight: 600;
}

.member-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
    gap: 1.25rem;
}

.member {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.3rem;
    padding-top: 1.75rem;
}

.member-menu {
    position: absolute;
    top: 0.6rem;
    right: 0.6rem;
}

.member-avatar {
    margin-bottom: 0.5rem;
}

.small {
    font-size: 0.85rem;
    overflow-wrap: anywhere;
}

.member-tags {
    display: flex;
    gap: 0.4rem;
    align-items: center;
    margin: 0.6rem 0;
}

.member-foot {
    display: flex;
    justify-content: space-between;
    width: 100%;
    gap: 0.5rem;
    padding-top: 0.85rem;
    margin-top: auto;
    border-top: 1px solid var(--app-border);
    font-size: 0.8rem;
    color: var(--app-muted);
}

.member-foot .pi {
    font-size: 0.75rem;
    margin-right: 0.25rem;
}

.form-stack {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
}

.field label {
    font-weight: 600;
    font-size: 0.9rem;
}

.error {
    color: var(--p-red-500);
}

/* The popup menu is teleported to <body>, so this has to be global. */
:global(.danger-item .p-menu-item-label),
:global(.danger-item .p-menu-item-icon) {
    color: var(--p-red-500);
}

@media (max-width: 640px) {
    .search {
        max-width: none;
    }
    .filter {
        flex: 1;
    }
}
</style>
