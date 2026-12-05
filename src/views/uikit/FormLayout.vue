<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import Textarea from 'primevue/textarea';
import Select from 'primevue/select';
import Checkbox from 'primevue/checkbox';
import Button from 'primevue/button';
import FloatLabel from 'primevue/floatlabel';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import { countries } from '@/data/uikit';

const country = ref(null);
const state = ref(null);
const remember = ref(true);
const states = ['California', 'New York', 'Texas', 'Washington'];
const floatA = ref('');
const floatB = ref('');
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Form layout</h1>
                <p>Common ways to arrange labels and fields.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">Vertical</div>
                <div class="form">
                    <div class="field">
                        <label for="v-name">Name</label>
                        <InputText id="v-name" fluid />
                    </div>
                    <div class="field">
                        <label for="v-email">Email</label>
                        <InputText id="v-email" type="email" fluid />
                    </div>
                    <div class="field">
                        <label for="v-age">Age</label>
                        <InputText id="v-age" type="number" fluid />
                    </div>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Vertical grid</div>
                <div class="form two">
                    <div class="field">
                        <label for="g-first">First name</label>
                        <InputText id="g-first" fluid />
                    </div>
                    <div class="field">
                        <label for="g-last">Last name</label>
                        <InputText id="g-last" fluid />
                    </div>
                    <div class="field">
                        <label for="g-city">City</label>
                        <InputText id="g-city" fluid />
                    </div>
                    <div class="field">
                        <label for="g-zip">Postal code</label>
                        <InputText id="g-zip" fluid />
                    </div>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Horizontal</div>
                <div class="form">
                    <div class="field horizontal">
                        <label for="h-name">Name</label>
                        <InputText id="h-name" fluid />
                    </div>
                    <div class="field horizontal">
                        <label for="h-email">Email</label>
                        <InputText id="h-email" type="email" fluid />
                    </div>
                    <div class="field horizontal">
                        <label for="h-role">Role</label>
                        <Select id="h-role" :options="['Admin', 'Editor', 'Viewer']" placeholder="Choose" fluid />
                    </div>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Inline</div>
                <div class="inline">
                    <label for="i-first" class="sr-only">First name</label>
                    <InputText id="i-first" placeholder="First name" />
                    <label for="i-last" class="sr-only">Last name</label>
                    <InputText id="i-last" placeholder="Last name" />
                    <Button label="Submit" />
                </div>

                <div class="card-title sub">Help text</div>
                <div class="field">
                    <label for="help-user">Username</label>
                    <InputText id="help-user" aria-describedby="help-user-text" fluid />
                    <small id="help-user-text" class="muted">Letters, numbers and dashes. You can change it later.</small>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Floating labels</div>
                <div class="form">
                    <FloatLabel variant="on">
                        <InputText id="fl-a" v-model="floatA" fluid />
                        <label for="fl-a">Company</label>
                    </FloatLabel>
                    <FloatLabel variant="on">
                        <IconField>
                            <InputIcon class="pi pi-globe" />
                            <InputText id="fl-b" v-model="floatB" fluid />
                        </IconField>
                        <label for="fl-b">Website</label>
                    </FloatLabel>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Sign-in form</div>
                <div class="form">
                    <div class="field">
                        <label for="s-email">Email</label>
                        <IconField>
                            <InputIcon class="pi pi-envelope" />
                            <InputText id="s-email" type="email" fluid />
                        </IconField>
                    </div>
                    <div class="field">
                        <label for="s-pass">Password</label>
                        <IconField>
                            <InputIcon class="pi pi-lock" />
                            <InputText id="s-pass" type="password" fluid />
                        </IconField>
                    </div>
                    <div class="between">
                        <div class="opt">
                            <Checkbox v-model="remember" input-id="s-remember" binary />
                            <label for="s-remember">Remember me</label>
                        </div>
                        <a href="#" class="link">Forgot password?</a>
                    </div>
                    <Button label="Sign in" fluid />
                </div>
            </section>

            <section class="card">
                <div class="card-header">
                    <div>
                        <div class="card-title">Advanced</div>
                        <div class="card-subtitle">A shipping address form with mixed column widths.</div>
                    </div>
                </div>
                <div class="form advanced">
                    <div class="field span-6">
                        <label for="a-first">First name</label>
                        <InputText id="a-first" fluid />
                    </div>
                    <div class="field span-6">
                        <label for="a-last">Last name</label>
                        <InputText id="a-last" fluid />
                    </div>
                    <div class="field span-12">
                        <label for="a-address">Address</label>
                        <Textarea id="a-address" rows="3" fluid />
                    </div>
                    <div class="field span-4">
                        <label for="a-country">Country</label>
                        <Select id="a-country" v-model="country" :options="countries" option-label="name" placeholder="Country" filter fluid />
                    </div>
                    <div class="field span-4">
                        <label for="a-state">State</label>
                        <Select id="a-state" v-model="state" :options="states" placeholder="State" fluid />
                    </div>
                    <div class="field span-4">
                        <label for="a-zip">Zip</label>
                        <InputText id="a-zip" fluid />
                    </div>
                </div>
                <div class="actions">
                    <Button label="Cancel" severity="secondary" text />
                    <Button label="Save address" icon="pi pi-check" />
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1.1rem;
}

.card-title.sub {
    margin-top: 1.75rem;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
}

.form.two {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 1rem;
}

.form.advanced {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 1.1rem 1rem;
}

.span-4 { grid-column: span 4; }
.span-6 { grid-column: span 6; }
.span-12 { grid-column: span 12; }

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
}

.field label {
    font-weight: 600;
    font-size: 0.9rem;
}

.field.horizontal {
    display: grid;
    grid-template-columns: 6rem minmax(0, 1fr);
    align-items: center;
    gap: 1rem;
}

.inline {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.inline :deep(.p-inputtext) {
    flex: 1 1 9rem;
    min-width: 0;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}

.between {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.opt {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.link {
    color: var(--app-primary-text);
    font-weight: 600;
}

.actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: 1.5rem;
}

@media (max-width: 640px) {
    .form.two {
        grid-template-columns: 1fr;
    }
    .span-4,
    .span-6 {
        grid-column: span 12;
    }
    .field.horizontal {
        grid-template-columns: 1fr;
        gap: 0.45rem;
    }
}
</style>
