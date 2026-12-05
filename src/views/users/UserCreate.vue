<script setup>
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import ToggleSwitch from 'primevue/toggleswitch';
import Password from 'primevue/password';
import { useToast } from 'primevue/usetoast';
import { roles, permissionAreas, permissionActions, rolePresets } from '@/data/shop';
import { initials } from '@/utils/format';

const toast = useToast();
const router = useRouter();

const form = ref({
    first: '',
    last: '',
    email: '',
    phone: '',
    title: '',
    team: null,
    role: 'Editor',
    sendInvite: true,
    password: '',
    requireTwoFactor: false,
    hue: 262
});
const teams = ['Leadership', 'Operations', 'Content', 'Marketing', 'Finance', 'Customer care', 'Partners'];
const hues = [262, 221, 189, 160, 38, 12, 330];
const submitted = ref(false);

const fullName = computed(() => `${form.value.first} ${form.value.last}`.trim());
const avatarText = computed(() => (fullName.value ? initials(fullName.value) : '?'));

const clone = (preset) => Object.fromEntries(permissionAreas.map((a) => [a, [...(preset[a] || [])]]));
const permissions = ref(clone(rolePresets[form.value.role]));
const customized = ref(false);

watch(
    () => form.value.role,
    (r) => {
        permissions.value = clone(rolePresets[r]);
        customized.value = false;
    }
);
watch(permissions, () => (customized.value = true), { deep: true, flush: 'sync' });

const toggleArea = (area) => {
    const all = permissions.value[area].length === permissionActions.length;
    permissions.value[area] = all ? [] : [...permissionActions];
};

const granted = computed(() => permissionAreas.reduce((a, area) => a + permissions.value[area].length, 0));

const errors = computed(() => ({
    first: !form.value.first.trim(),
    last: !form.value.last.trim(),
    email: !/^\S+@\S+\.\S+$/.test(form.value.email),
    password: !form.value.sendInvite && form.value.password.length < 8
}));

const save = () => {
    submitted.value = true;
    if (Object.values(errors.value).some(Boolean)) return;
    toast.add({
        severity: 'success',
        summary: 'User created',
        detail: form.value.sendInvite ? `Invite sent to ${form.value.email}` : `${fullName.value} can sign in now`,
        life: 3000
    });
    router.push('/users');
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Create user</h1>
                <p>Add someone to the workspace and choose what they can access.</p>
            </div>
            <div class="page-actions">
                <router-link to="/users"><Button label="Cancel" severity="secondary" text /></router-link>
                <Button label="Create user" icon="pi pi-check" @click="save" />
            </div>
        </div>

        <div class="create-layout">
            <aside class="card profile-card">
                <div class="avatar-preview" :style="{ '--h': form.hue }">{{ avatarText }}</div>
                <strong class="preview-name">{{ fullName || 'New user' }}</strong>
                <span class="muted">{{ form.title || 'Job title' }}</span>
                <span class="role-chip">{{ form.role }}</span>

                <div class="hue-picker" role="radiogroup" aria-label="Avatar color">
                    <button
                        v-for="h in hues"
                        :key="h"
                        type="button"
                        role="radio"
                        class="hue"
                        :class="{ selected: form.hue === h }"
                        :aria-checked="form.hue === h"
                        :aria-label="`Avatar color ${h}`"
                        :style="{ '--h': h }"
                        @click="form.hue = h"
                    />
                </div>

                <dl class="summary">
                    <dt>Email</dt>
                    <dd>{{ form.email || '—' }}</dd>
                    <dt>Team</dt>
                    <dd>{{ form.team || '—' }}</dd>
                    <dt>Permissions</dt>
                    <dd>{{ granted }} of {{ permissionAreas.length * permissionActions.length }}</dd>
                </dl>
            </aside>

            <div class="main-col">
                <section class="card">
                    <div class="card-title section-title">Profile</div>
                    <div class="fields">
                        <div class="field">
                            <label for="uc-first">First name *</label>
                            <InputText id="uc-first" v-model="form.first" autocomplete="off" :invalid="submitted && errors.first" fluid />
                        </div>
                        <div class="field">
                            <label for="uc-last">Last name *</label>
                            <InputText id="uc-last" v-model="form.last" autocomplete="off" :invalid="submitted && errors.last" fluid />
                        </div>
                        <div class="field">
                            <label for="uc-email">Email *</label>
                            <InputText id="uc-email" v-model="form.email" type="email" autocomplete="off" :invalid="submitted && errors.email" fluid />
                            <small v-if="submitted && errors.email" class="error">Enter a valid email address.</small>
                        </div>
                        <div class="field">
                            <label for="uc-phone">Phone</label>
                            <InputText id="uc-phone" v-model="form.phone" type="tel" fluid />
                        </div>
                        <div class="field">
                            <label for="uc-title">Job title</label>
                            <InputText id="uc-title" v-model="form.title" fluid />
                        </div>
                        <div class="field">
                            <label for="uc-team">Team</label>
                            <Select id="uc-team" v-model="form.team" :options="teams" placeholder="Choose a team" fluid />
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-title section-title">Access</div>
                    <div class="switch-row">
                        <div>
                            <label for="uc-invite">Send an email invite</label>
                            <span class="muted">They set their own password from the link.</span>
                        </div>
                        <ToggleSwitch v-model="form.sendInvite" input-id="uc-invite" />
                    </div>
                    <div v-if="!form.sendInvite" class="field pw">
                        <label for="uc-pw">Temporary password *</label>
                        <Password v-model="form.password" input-id="uc-pw" toggle-mask :invalid="submitted && errors.password" fluid />
                        <small :class="submitted && errors.password ? 'error' : 'muted'">At least 8 characters. They’ll be asked to change it.</small>
                    </div>
                    <div class="switch-row">
                        <div>
                            <label for="uc-2fa">Require two-factor authentication</label>
                            <span class="muted">Sign-in needs a code from an authenticator app.</span>
                        </div>
                        <ToggleSwitch v-model="form.requireTwoFactor" input-id="uc-2fa" />
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <div>
                            <div class="card-title">Role &amp; permissions</div>
                            <div class="card-subtitle">Pick a role to start from, then adjust individual permissions.</div>
                        </div>
                        <span v-if="customized" class="custom-badge"><i class="pi pi-sliders-h" /> Customized</span>
                    </div>

                    <div class="role-grid" role="radiogroup" aria-label="Role">
                        <button
                            v-for="r in roles"
                            :key="r"
                            type="button"
                            role="radio"
                            class="role-option"
                            :class="{ selected: form.role === r }"
                            :aria-checked="form.role === r"
                            @click="form.role = r"
                        >
                            {{ r }}
                        </button>
                    </div>

                    <div class="matrix-wrap">
                        <table class="matrix">
                            <thead>
                                <tr>
                                    <th scope="col">Area</th>
                                    <th v-for="a in permissionActions" :key="a" scope="col">{{ a }}</th>
                                    <th scope="col"><span class="sr-only">Toggle all</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="area in permissionAreas" :key="area">
                                    <th scope="row">{{ area }}</th>
                                    <td v-for="a in permissionActions" :key="a">
                                        <Checkbox v-model="permissions[area]" :value="a" :input-id="`perm-${area}-${a}`" :aria-label="`${a} ${area}`" />
                                    </td>
                                    <td>
                                        <Button
                                            :label="permissions[area].length === permissionActions.length ? 'None' : 'All'"
                                            text
                                            size="small"
                                            :aria-label="`Toggle all ${area} permissions`"
                                            @click="toggleArea(area)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.create-layout {
    display: grid;
    grid-template-columns: 19rem minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
}

.profile-card {
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.25rem;
}

.avatar-preview {
    width: 6rem;
    height: 6rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 0.75rem;
    background: hsl(var(--h) 70% 50% / 0.16);
    color: hsl(var(--h) 55% 45%);
    box-shadow: 0 0 0 6px hsl(var(--h) 70% 50% / 0.08);
    transition: background 0.2s, color 0.2s;
}

.app-dark .avatar-preview {
    color: hsl(var(--h) 70% 72%);
}

.preview-name {
    font-size: 1.15rem;
    overflow-wrap: anywhere;
}

.role-chip {
    margin-top: 0.5rem;
    padding: 0.2rem 0.7rem;
    border-radius: 999px;
    font-size: 0.8rem;
    font-weight: 700;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.hue-picker {
    display: flex;
    gap: 0.5rem;
    margin: 1.25rem 0;
}

.hue {
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    border: 0;
    cursor: pointer;
    background: hsl(var(--h) 65% 55%);
    outline: 2px solid transparent;
    outline-offset: 2px;
}

.hue.selected,
.hue:focus-visible {
    outline-color: var(--app-text);
}

.summary {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.5rem 1rem;
    width: 100%;
    margin: 0;
    padding-top: 1rem;
    border-top: 1px solid var(--app-border);
    text-align: left;
    font-size: 0.88rem;
}

.summary dt {
    color: var(--app-muted);
}

.summary dd {
    margin: 0;
    text-align: right;
    overflow-wrap: anywhere;
}

.main-col {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
}

.section-title {
    margin-bottom: 1.1rem;
}

.fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 1rem;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
}

.field label,
.switch-row label {
    font-weight: 600;
    font-size: 0.9rem;
}

.error {
    color: var(--p-red-500);
}

.switch-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.9rem 0;
    border-bottom: 1px solid var(--app-border);
}

.switch-row:last-child {
    border-bottom: 0;
    padding-bottom: 0;
}

.switch-row:first-of-type {
    padding-top: 0;
}

.switch-row > div {
    display: flex;
    flex-direction: column;
    font-size: 0.9rem;
}

.pw {
    padding: 1rem 0;
    border-bottom: 1px solid var(--app-border);
}

.custom-badge {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--app-primary-text);
}

.role-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
    gap: 0.5rem;
    margin-bottom: 1.25rem;
}

.role-option {
    padding: 0.6rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    background: var(--app-card);
    color: var(--app-text);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.15s, background 0.15s;
}

.role-option:hover {
    border-color: var(--p-primary-color);
}

.role-option.selected {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

.role-option:focus-visible {
    outline: 2px solid var(--p-primary-color);
    outline-offset: 2px;
}

.matrix-wrap {
    /* Keeps the hidden column labels inside the scroll area, so the page itself never scrolls sideways */
    position: relative;
    overflow-x: auto;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
}

.matrix {
    width: 100%;
    border-collapse: collapse;
    min-width: 30rem;
}

.matrix th,
.matrix td {
    padding: 0.7rem 1rem;
    text-align: center;
    border-bottom: 1px solid var(--app-border);
}

.matrix tbody tr:last-child th,
.matrix tbody tr:last-child td {
    border-bottom: 0;
}

.matrix thead th {
    font-size: 0.75rem;
    color: var(--app-muted);
    background: var(--app-bg);
}

.matrix th[scope='row'],
.matrix thead th:first-child {
    text-align: left;
    font-weight: 600;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}

@media (max-width: 1100px) {
    .create-layout {
        grid-template-columns: 1fr;
    }
    .profile-card {
        position: static;
    }
}

@media (max-width: 640px) {
    .fields {
        grid-template-columns: 1fr;
    }
}
</style>
