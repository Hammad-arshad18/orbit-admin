<script setup>
import { ref } from 'vue';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import InputMask from 'primevue/inputmask';
import InputGroup from 'primevue/inputgroup';
import InputGroupAddon from 'primevue/inputgroupaddon';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';
import FloatLabel from 'primevue/floatlabel';
import IftaLabel from 'primevue/iftalabel';
import Textarea from 'primevue/textarea';
import AutoComplete from 'primevue/autocomplete';
import DatePicker from 'primevue/datepicker';
import Select from 'primevue/select';
import MultiSelect from 'primevue/multiselect';
import CascadeSelect from 'primevue/cascadeselect';
import TreeSelect from 'primevue/treeselect';
import Listbox from 'primevue/listbox';
import Checkbox from 'primevue/checkbox';
import RadioButton from 'primevue/radiobutton';
import ToggleSwitch from 'primevue/toggleswitch';
import ToggleButton from 'primevue/togglebutton';
import SelectButton from 'primevue/selectbutton';
import Slider from 'primevue/slider';
import Knob from 'primevue/knob';
import Rating from 'primevue/rating';
import ColorPicker from 'primevue/colorpicker';
import InputOtp from 'primevue/inputotp';
import Password from 'primevue/password';
import Button from 'primevue/button';
import { countries, cities, groupedCities, fileTree } from '@/data/uikit';

const text = ref('');
const filled = ref('Filled variant');
const iconValue = ref('');
const floatValue = ref('');
const floatIn = ref('');
const floatOn = ref('');
const ifta = ref('alex@orbit.example');
const groupPrice = ref(240);
const groupUser = ref('');
const phone = ref('');
const card = ref('');
const qty = ref(3);
const price = ref(1499.5);
const percent = ref(45);

const countryQuery = ref(null);
const countrySuggestions = ref([]);
const searchCountry = (e) => {
    const q = e.query.trim().toLowerCase();
    countrySuggestions.value = countries.filter((c) => c.name.toLowerCase().startsWith(q));
};
const tags = ref([]);

const date = ref(null);
const dateRange = ref(null);
const dateTime = ref(null);
const inlineDate = ref(new Date(2026, 11, 4));

const city = ref(null);
const multiCities = ref([]);
const cascade = ref(null);
const treeValue = ref(null);
const listCity = ref(null);

const checks = ref(['Email']);
const radio = ref('Monthly');
const toggle = ref(true);
const toggleBtn = ref(false);
const alignment = ref('Center');
const weekdays = ref(['Mon', 'Wed']);

const sliderValue = ref(40);
const rangeValue = ref([25, 70]);
const verticalValue = ref(60);
const knob = ref(62);
const rating = ref(3);
const color = ref('7c3aed');
const colorInline = ref('0ea5e9');
const otp = ref('');
const textarea = ref('');
const password = ref('');
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Input</h1>
                <p>Every form control, styled by the active theme.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card md-6">
                <div class="card-title">InputText</div>
                <div class="stack">
                    <InputText v-model="text" placeholder="Default" fluid />
                    <InputText v-model="filled" variant="filled" fluid />
                    <div class="row">
                        <InputText placeholder="Small" size="small" />
                        <InputText placeholder="Large" size="large" />
                    </div>
                    <InputText placeholder="Invalid" invalid fluid />
                    <InputText placeholder="Disabled" disabled fluid />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Icons &amp; labels</div>
                <div class="stack">
                    <IconField>
                        <InputIcon class="pi pi-search" />
                        <InputText v-model="iconValue" placeholder="Search" fluid />
                    </IconField>
                    <IconField>
                        <InputText placeholder="Loading state" fluid />
                        <InputIcon class="pi pi-spin pi-spinner" />
                    </IconField>
                    <FloatLabel>
                        <InputText id="fl-over" v-model="floatValue" fluid />
                        <label for="fl-over">Float label (over)</label>
                    </FloatLabel>
                    <div class="row">
                        <FloatLabel variant="in" class="grow">
                            <InputText id="fl-in" v-model="floatIn" fluid />
                            <label for="fl-in">Float in</label>
                        </FloatLabel>
                        <FloatLabel variant="on" class="grow">
                            <InputText id="fl-on" v-model="floatOn" fluid />
                            <label for="fl-on">Float on</label>
                        </FloatLabel>
                    </div>
                    <IftaLabel>
                        <InputText id="ifta" v-model="ifta" fluid />
                        <label for="ifta">Email (ifta label)</label>
                    </IftaLabel>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">InputGroup &amp; InputMask</div>
                <div class="stack">
                    <InputGroup>
                        <InputGroupAddon><i class="pi pi-user" /></InputGroupAddon>
                        <InputText v-model="groupUser" placeholder="Username" />
                    </InputGroup>
                    <InputGroup>
                        <InputGroupAddon>$</InputGroupAddon>
                        <InputNumber v-model="groupPrice" placeholder="Price" />
                        <InputGroupAddon>.00</InputGroupAddon>
                    </InputGroup>
                    <InputGroup>
                        <InputText placeholder="Keyword" />
                        <Button icon="pi pi-search" aria-label="Search" />
                    </InputGroup>
                    <label class="lbl" for="mask-phone">Phone</label>
                    <InputMask id="mask-phone" v-model="phone" mask="(999) 999-9999" placeholder="(555) 123-4567" fluid />
                    <label class="lbl" for="mask-card">Card number</label>
                    <InputMask id="mask-card" v-model="card" mask="9999 9999 9999 9999" placeholder="4242 4242 4242 4242" fluid />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">InputNumber</div>
                <div class="stack">
                    <label class="lbl" for="num-qty">Quantity (buttons)</label>
                    <InputNumber v-model="qty" input-id="num-qty" show-buttons :min="0" :max="20" fluid />
                    <label class="lbl" for="num-hz">Horizontal buttons</label>
                    <InputNumber v-model="qty" input-id="num-hz" show-buttons button-layout="horizontal" :min="0" :max="20" fluid>
                        <template #incrementbuttonicon><span class="pi pi-plus" /></template>
                        <template #decrementbuttonicon><span class="pi pi-minus" /></template>
                    </InputNumber>
                    <label class="lbl" for="num-price">Currency</label>
                    <InputNumber v-model="price" input-id="num-price" mode="currency" currency="USD" locale="en-US" fluid />
                    <label class="lbl" for="num-pct">Suffix</label>
                    <InputNumber v-model="percent" input-id="num-pct" suffix="%" :min="0" :max="100" fluid />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">AutoComplete &amp; DatePicker</div>
                <div class="stack">
                    <AutoComplete v-model="countryQuery" :suggestions="countrySuggestions" option-label="name" placeholder="Country" dropdown fluid @complete="searchCountry" />
                    <AutoComplete v-model="tags" multiple :suggestions="countrySuggestions" option-label="name" placeholder="Pick several countries" fluid @complete="searchCountry" />
                    <DatePicker v-model="date" show-icon fluid placeholder="Single date" />
                    <DatePicker v-model="dateRange" selection-mode="range" :manual-input="false" show-icon fluid placeholder="Date range" />
                    <DatePicker v-model="dateTime" show-time hour-format="24" show-icon icon-display="input" fluid placeholder="Date and time" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Inline calendar</div>
                <div class="center">
                    <DatePicker v-model="inlineDate" inline show-week />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Select, MultiSelect, CascadeSelect, TreeSelect</div>
                <div class="stack">
                    <Select v-model="city" :options="cities" option-label="name" placeholder="Select a city" show-clear filter fluid />
                    <MultiSelect v-model="multiCities" :options="cities" option-label="name" placeholder="Select cities" display="chip" :max-selected-labels="3" filter fluid />
                    <CascadeSelect
                        v-model="cascade"
                        :options="groupedCities"
                        option-label="cname"
                        option-group-label="name"
                        :option-group-children="['states', 'cities']"
                        placeholder="Region → country → city"
                        fluid
                    >
                        <template #option="{ option }">
                            <span>{{ option.cname || option.name }}</span>
                        </template>
                    </CascadeSelect>
                    <TreeSelect v-model="treeValue" :options="fileTree" placeholder="Choose a file" selection-mode="single" fluid />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Listbox</div>
                <Listbox v-model="listCity" :options="cities" option-label="name" filter class="full" list-style="max-height: 16rem" />
            </section>

            <section class="card md-6">
                <div class="card-title">Checkbox, RadioButton, ToggleSwitch</div>
                <div class="split">
                    <div class="stack">
                        <span class="lbl">Notify me by</span>
                        <div v-for="c in ['Email', 'SMS', 'Push']" :key="c" class="opt">
                            <Checkbox v-model="checks" :input-id="`chk-${c}`" :value="c" />
                            <label :for="`chk-${c}`">{{ c }}</label>
                        </div>
                    </div>
                    <div class="stack">
                        <span class="lbl">Billing</span>
                        <div v-for="r in ['Monthly', 'Yearly', 'Lifetime']" :key="r" class="opt">
                            <RadioButton v-model="radio" :input-id="`rad-${r}`" name="billing" :value="r" />
                            <label :for="`rad-${r}`">{{ r }}</label>
                        </div>
                    </div>
                    <div class="stack">
                        <span class="lbl">Switches</span>
                        <div class="opt">
                            <ToggleSwitch v-model="toggle" input-id="sw-1" />
                            <label for="sw-1">Auto-save</label>
                        </div>
                        <div class="opt">
                            <ToggleSwitch :model-value="false" disabled input-id="sw-2" />
                            <label for="sw-2">Disabled</label>
                        </div>
                    </div>
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">ToggleButton &amp; SelectButton</div>
                <div class="stack">
                    <ToggleButton v-model="toggleBtn" on-label="Following" off-label="Follow" on-icon="pi pi-check" off-icon="pi pi-plus" class="fit" />
                    <SelectButton v-model="alignment" :options="['Left', 'Center', 'Right']" :allow-empty="false" />
                    <SelectButton v-model="weekdays" :options="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']" multiple />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Slider &amp; Knob</div>
                <div class="slider-grid">
                    <div class="stack grow">
                        <span class="lbl">Volume: {{ sliderValue }}</span>
                        <Slider v-model="sliderValue" />
                        <span class="lbl">Range: {{ rangeValue[0] }} – {{ rangeValue[1] }}</span>
                        <Slider v-model="rangeValue" range />
                        <span class="lbl">Stepped (20)</span>
                        <Slider v-model="sliderValue" :step="20" />
                    </div>
                    <Slider v-model="verticalValue" orientation="vertical" class="vertical" />
                    <Knob v-model="knob" :size="120" value-template="{value}%" />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Rating, ColorPicker, InputOtp</div>
                <div class="stack">
                    <div class="row">
                        <Rating v-model="rating" />
                        <span class="muted">{{ rating }} / 5</span>
                    </div>
                    <Rating :model-value="4" readonly />
                    <div class="row">
                        <ColorPicker v-model="color" />
                        <span class="mono">#{{ color }}</span>
                    </div>
                    <ColorPicker v-model="colorInline" inline />
                    <InputOtp v-model="otp" :length="6" integer-only />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Textarea</div>
                <div class="stack">
                    <Textarea v-model="textarea" rows="4" auto-resize placeholder="Auto-resizing textarea" fluid />
                    <Textarea rows="3" variant="filled" placeholder="Filled" fluid />
                </div>
            </section>

            <section class="card md-6">
                <div class="card-title">Password</div>
                <div class="stack">
                    <Password v-model="password" toggle-mask placeholder="With strength meter" fluid />
                    <Password :feedback="false" toggle-mask placeholder="No meter" fluid />
                </div>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1.1rem;
}

.stack {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    min-width: 0;
}

.row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
}

.row > :deep(.p-inputtext) {
    flex: 1 1 8rem;
    min-width: 0;
}

.grow {
    flex: 1 1 0;
    min-width: 0;
}

.lbl {
    font-weight: 600;
    font-size: 0.85rem;
    margin-bottom: -0.35rem;
}

.center {
    display: flex;
    justify-content: center;
    overflow-x: auto;
}

.full {
    width: 100%;
}

.split {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    gap: 1.25rem;
}

.opt {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.fit {
    align-self: flex-start;
}

.slider-grid {
    display: flex;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
}

.slider-grid .stack {
    min-width: 12rem;
}

.vertical {
    height: 10rem;
}
</style>
