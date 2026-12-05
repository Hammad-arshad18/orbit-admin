<script setup>
import { ref } from 'vue';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Select from 'primevue/select';
import ToggleSwitch from 'primevue/toggleswitch';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';
import Tag from 'primevue/tag';
import { useToast } from 'primevue/usetoast';

const toast = useToast();
const saved = (what) => toast.add({ severity: 'success', summary: `${what} saved`, life: 2000 });

const profile = ref({ name: 'Alex Morgan', email: 'alex@orbit.example', title: 'Workspace admin', timezone: 'GMT+05:00 Karachi', bio: 'Running operations and growth for the Orbit store.' });
const timezones = ['GMT-08:00 Los Angeles', 'GMT-05:00 New York', 'GMT+00:00 London', 'GMT+01:00 Berlin', 'GMT+04:00 Dubai', 'GMT+05:00 Karachi', 'GMT+09:00 Tokyo'];

const prefs = ref([
    { key: 'orders', label: 'New orders', desc: 'Get notified for every new order.', on: true },
    { key: 'stock', label: 'Low stock alerts', desc: 'When a product drops below 15 units.', on: true },
    { key: 'reviews', label: 'Product reviews', desc: 'New reviews from customers.', on: false },
    { key: 'digest', label: 'Weekly digest', desc: 'A summary of sales every Monday.', on: true }
]);

const twoFactor = ref(true);
const pw = ref({ current: '', next: '' });
const sessions = [
    { device: 'MacBook Pro · Chrome', place: 'Karachi, PK', when: 'Active now', current: true, icon: 'pi pi-desktop' },
    { device: 'iPhone 17 · Safari', place: 'Karachi, PK', when: '2 hours ago', icon: 'pi pi-mobile' },
    { device: 'Windows · Edge', place: 'Dubai, AE', when: '3 days ago', icon: 'pi pi-desktop' }
];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Settings</h1>
                <p>Manage your profile, notifications and security.</p>
            </div>
        </div>

        <div class="card settings-card">
            <Tabs value="profile">
                <TabList>
                    <Tab value="profile"><i class="pi pi-user" /> Profile</Tab>
                    <Tab value="notifications"><i class="pi pi-bell" /> Notifications</Tab>
                    <Tab value="security"><i class="pi pi-shield" /> Security</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="profile">
                        <div class="profile-head">
                            <Avatar label="AM" size="xlarge" shape="circle" class="user-avatar big" />
                            <div>
                                <strong>{{ profile.name }}</strong>
                                <div class="muted">PNG or JPG, at most 2 MB</div>
                            </div>
                            <Button label="Upload photo" severity="secondary" outlined size="small" />
                        </div>
                        <div class="settings-grid">
                            <div class="field">
                                <label for="s-name">Full name</label>
                                <InputText id="s-name" v-model="profile.name" fluid />
                            </div>
                            <div class="field">
                                <label for="s-email">Email</label>
                                <InputText id="s-email" v-model="profile.email" fluid />
                            </div>
                            <div class="field">
                                <label for="s-title">Job title</label>
                                <InputText id="s-title" v-model="profile.title" fluid />
                            </div>
                            <div class="field">
                                <label for="s-tz">Time zone</label>
                                <Select id="s-tz" v-model="profile.timezone" :options="timezones" fluid />
                            </div>
                            <div class="field full">
                                <label for="s-bio">Bio</label>
                                <Textarea id="s-bio" v-model="profile.bio" rows="3" fluid />
                            </div>
                        </div>
                        <div class="actions"><Button label="Save profile" @click="saved('Profile')" /></div>
                    </TabPanel>

                    <TabPanel value="notifications">
                        <ul class="pref-list">
                            <li v-for="p in prefs" :key="p.key">
                                <div>
                                    <label :for="`pref-${p.key}`" class="pref-label">{{ p.label }}</label>
                                    <div class="muted">{{ p.desc }}</div>
                                </div>
                                <ToggleSwitch v-model="p.on" :input-id="`pref-${p.key}`" />
                            </li>
                        </ul>
                        <div class="actions"><Button label="Save preferences" @click="saved('Preferences')" /></div>
                    </TabPanel>

                    <TabPanel value="security">
                        <div class="security-grid">
                            <section>
                                <h3>Change password</h3>
                                <div class="field">
                                    <label for="pw-current">Current password</label>
                                    <Password v-model="pw.current" input-id="pw-current" :feedback="false" toggle-mask fluid />
                                </div>
                                <div class="field">
                                    <label for="pw-next">New password</label>
                                    <Password v-model="pw.next" input-id="pw-next" toggle-mask fluid />
                                </div>
                                <Button label="Update password" class="mt" @click="saved('Password')" />
                            </section>
                            <section>
                                <h3>Two-factor authentication</h3>
                                <div class="tfa">
                                    <span class="icon-chip tone-green"><i class="pi pi-lock" /></span>
                                    <div>
                                        <strong>Authenticator app</strong>
                                        <div class="muted">Require a code from your authenticator app at sign-in.</div>
                                    </div>
                                    <ToggleSwitch v-model="twoFactor" aria-label="Two-factor authentication" />
                                </div>
                                <h3 class="mt-lg">Active sessions</h3>
                                <ul class="sessions">
                                    <li v-for="s in sessions" :key="s.device">
                                        <i :class="s.icon" />
                                        <div>
                                            <strong>{{ s.device }}</strong>
                                            <div class="muted">{{ s.place }} · {{ s.when }}</div>
                                        </div>
                                        <Tag v-if="s.current" value="This device" severity="success" />
                                        <Button v-else label="Revoke" text severity="danger" size="small" />
                                    </li>
                                </ul>
                            </section>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </div>
    </div>
</template>

<style scoped>
.settings-card {
    padding: 0.5rem 1.35rem 1.35rem;
}

.settings-card :deep(.p-tablist-tab-list),
.settings-card :deep(.p-tabpanels) {
    background: transparent;
}

.settings-card :deep(.p-tabpanels) {
    padding: 1.5rem 0 0;
}

.settings-card :deep(.p-tab) {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.profile-head {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1.5rem;
}

.user-avatar.big {
    width: 4rem;
    height: 4rem;
    font-size: 1.3rem;
}

.settings-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 1rem;
    max-width: 52rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
}

.field.full {
    grid-column: 1 / -1;
}

.field label {
    font-weight: 600;
    font-size: 0.9rem;
}

.actions {
    margin-top: 1.5rem;
}

.pref-list {
    list-style: none;
    margin: 0;
    padding: 0;
    max-width: 44rem;
}

.pref-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 0;
    border-bottom: 1px solid var(--app-border);
}

.pref-label {
    font-weight: 600;
}

.security-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.5rem;
}

.security-grid section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

h3 {
    font-size: 1rem;
}

.mt {
    align-self: flex-start;
}

.mt-lg {
    margin-top: 0.75rem;
}

.tfa {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.tfa > div {
    flex: 1;
}

.sessions {
    list-style: none;
    margin: 0;
    padding: 0;
}

.sessions li {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--app-border);
}

.sessions li > div {
    flex: 1;
}

.sessions .pi {
    font-size: 1.25rem;
    color: var(--app-muted);
}

@media (max-width: 900px) {
    .settings-grid,
    .security-grid {
        grid-template-columns: 1fr;
    }
}
</style>
