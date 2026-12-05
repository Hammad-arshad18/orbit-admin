<script setup>
import { asset } from '@/utils/asset';
import { ref } from 'vue';
import Toolbar from 'primevue/toolbar';
import Button from 'primevue/button';
import SplitButton from 'primevue/splitbutton';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Panel from 'primevue/panel';
import Fieldset from 'primevue/fieldset';
import Card from 'primevue/card';
import Divider from 'primevue/divider';
import Splitter from 'primevue/splitter';
import SplitterPanel from 'primevue/splitterpanel';
import ScrollPanel from 'primevue/scrollpanel';
import Stepper from 'primevue/stepper';
import StepList from 'primevue/steplist';
import Step from 'primevue/step';
import StepPanels from 'primevue/steppanels';
import StepPanel from 'primevue/steppanel';
import Menu from 'primevue/menu';

const panelMenu = ref();
const menuItems = [
    { label: 'Refresh', icon: 'pi pi-refresh' },
    { label: 'Export', icon: 'pi pi-upload' }
];
const splitItems = [{ label: 'Duplicate', icon: 'pi pi-copy' }, { label: 'Archive', icon: 'pi pi-inbox' }];

const faqs = [
    { q: 'How do I invite teammates?', a: 'Open Settings → Members, enter their email addresses and pick a role. They get an invite link valid for 7 days.' },
    { q: 'Can I export my data?', a: 'Yes. Every table has an export button that downloads CSV. Full workspace exports are available from Settings → Data.' },
    { q: 'Which payment methods are supported?', a: 'All major cards, bank transfer for annual plans, and invoices for enterprise customers.' }
];
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Panel</h1>
                <p>Containers for grouping and organizing content.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card">
                <div class="card-title">Toolbar</div>
                <Toolbar>
                    <template #start>
                        <Button icon="pi pi-plus" label="New" class="mr" />
                        <Button icon="pi pi-print" severity="secondary" text aria-label="Print" />
                        <Button icon="pi pi-upload" severity="secondary" text aria-label="Upload" />
                    </template>
                    <template #center>
                        <IconField>
                            <InputIcon class="pi pi-search" />
                            <InputText placeholder="Search" />
                        </IconField>
                    </template>
                    <template #end>
                        <SplitButton label="Save" :model="splitItems" />
                    </template>
                </Toolbar>
            </section>

            <section class="card md-6">
                <div class="card-title">Accordion</div>
                <Accordion value="0">
                    <AccordionPanel v-for="(f, i) in faqs" :key="f.q" :value="String(i)">
                        <AccordionHeader>{{ f.q }}</AccordionHeader>
                        <AccordionContent>
                            <p class="body">{{ f.a }}</p>
                        </AccordionContent>
                    </AccordionPanel>
                </Accordion>
            </section>

            <section class="card md-6">
                <div class="card-title">Tabs</div>
                <Tabs value="overview">
                    <TabList>
                        <Tab value="overview">Overview</Tab>
                        <Tab value="activity">Activity</Tab>
                        <Tab value="team">Team</Tab>
                        <Tab value="disabled" disabled>Billing</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel value="overview">
                            <p class="body">The project is on track. 18 of 24 tasks are complete and the next milestone ships on December 12.</p>
                        </TabPanel>
                        <TabPanel value="activity">
                            <p class="body">Kenji merged three pull requests today and Amara updated the launch checklist.</p>
                        </TabPanel>
                        <TabPanel value="team">
                            <p class="body">Six people work on this project across design, engineering and marketing.</p>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </section>

            <section class="card md-6">
                <Panel header="Panel with menu" toggleable>
                    <template #icons>
                        <Button icon="pi pi-cog" severity="secondary" rounded text aria-label="Options" @click="panelMenu.toggle($event)" />
                        <Menu ref="panelMenu" :model="menuItems" popup />
                    </template>
                    <p class="body">Panels group related content under a header. This one can be collapsed with the toggle button and has its own options menu.</p>
                    <template #footer>
                        <span class="muted small">Updated 2 hours ago</span>
                    </template>
                </Panel>
            </section>

            <section class="card md-6">
                <Fieldset legend="Fieldset" toggleable>
                    <p class="body">Fieldsets group form controls or related information. Click the legend to collapse it.</p>
                </Fieldset>
            </section>

            <section class="md-6">
                <Card class="demo-card">
                    <template #header>
                        <img :src="asset('images/uikit/lagoon.svg')" alt="Lagoon illustration" class="card-img" />
                    </template>
                    <template #title>Card</template>
                    <template #subtitle>With header image, content and footer</template>
                    <template #content>
                        <p class="body">Cards are flexible containers for a single subject: an article, a product or a profile.</p>
                    </template>
                    <template #footer>
                        <div class="row">
                            <Button label="Cancel" severity="secondary" outlined class="grow" />
                            <Button label="Save" class="grow" />
                        </div>
                    </template>
                </Card>
            </section>

            <section class="card md-6">
                <div class="card-title">Divider</div>
                <p class="body">Content above a plain horizontal divider.</p>
                <Divider />
                <p class="body">Dividers can also carry a label.</p>
                <Divider align="center" type="dashed"><b>OR</b></Divider>
                <div class="vdiv">
                    <span>Left</span>
                    <Divider layout="vertical" />
                    <span>Middle</span>
                    <Divider layout="vertical"><i class="pi pi-star" /></Divider>
                    <span>Right</span>
                </div>
            </section>

            <section class="card">
                <div class="card-title">Splitter</div>
                <Splitter class="splitter">
                    <SplitterPanel :size="30" :min-size="15" class="sp">Navigation</SplitterPanel>
                    <SplitterPanel :size="70">
                        <Splitter layout="vertical">
                            <SplitterPanel :size="60" class="sp">Editor</SplitterPanel>
                            <SplitterPanel :size="40" class="sp">Console</SplitterPanel>
                        </Splitter>
                    </SplitterPanel>
                </Splitter>
            </section>

            <section class="card md-6">
                <div class="card-title">ScrollPanel</div>
                <ScrollPanel style="width: 100%; height: 12rem">
                    <p v-for="n in 6" :key="n" class="body para">
                        Paragraph {{ n }}. Release notes keep the whole team aligned: what shipped, what changed for customers, and what we learned
                        along the way. Long content like this scrolls inside its own panel with a themed scrollbar.
                    </p>
                </ScrollPanel>
            </section>

            <section class="card md-6">
                <div class="card-title">Stepper</div>
                <Stepper value="1">
                    <StepList>
                        <Step value="1">Account</Step>
                        <Step value="2">Profile</Step>
                        <Step value="3">Done</Step>
                    </StepList>
                    <StepPanels>
                        <StepPanel v-slot="{ activateCallback }" value="1">
                            <p class="body step-body">Choose an email and password for your new account.</p>
                            <div class="row end"><Button label="Next" icon="pi pi-arrow-right" icon-pos="right" @click="activateCallback('2')" /></div>
                        </StepPanel>
                        <StepPanel v-slot="{ activateCallback }" value="2">
                            <p class="body step-body">Add your name, photo and time zone.</p>
                            <div class="row between">
                                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                                <Button label="Next" icon="pi pi-arrow-right" icon-pos="right" @click="activateCallback('3')" />
                            </div>
                        </StepPanel>
                        <StepPanel v-slot="{ activateCallback }" value="3">
                            <p class="body step-body">All set — your workspace is ready.</p>
                            <div class="row"><Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" /></div>
                        </StepPanel>
                    </StepPanels>
                </Stepper>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.mr {
    margin-right: 0.5rem;
}

.body {
    line-height: 1.65;
    color: var(--app-text);
}

.small {
    font-size: 0.85rem;
}

.row {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.row.end {
    justify-content: flex-end;
}

.row.between {
    justify-content: space-between;
}

.grow {
    flex: 1;
}

.demo-card {
    overflow: hidden;
    height: 100%;
    border: 1px solid var(--app-border);
    border-radius: var(--radius);
    box-shadow: var(--app-shadow);
}

.card-img {
    display: block;
    width: 100%;
    height: 11rem;
    object-fit: cover;
}

.vdiv {
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 3rem;
    margin-top: 1rem;
}

.splitter {
    height: 18rem;
}

.sp {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--app-muted);
    font-weight: 600;
}

.para + .para {
    margin-top: 0.75rem;
}

.step-body {
    padding: 1rem 0;
}

:deep(.p-toolbar) {
    flex-wrap: wrap;
    gap: 0.75rem;
}
</style>
