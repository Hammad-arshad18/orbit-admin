<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import Textarea from 'primevue/textarea';
import Select from 'primevue/select';
import ToggleSwitch from 'primevue/toggleswitch';
import Checkbox from 'primevue/checkbox';
import RadioButton from 'primevue/radiobutton';
import Tag from 'primevue/tag';
import DatePicker from 'primevue/datepicker';
import { useToast } from 'primevue/usetoast';
import { money2 } from '@/utils/format';

const toast = useToast();
const router = useRouter();

const form = ref({
    name: '',
    description: '',
    category: null,
    brand: '',
    tags: ['new', 'wireless'],
    price: null,
    compareAt: null,
    cost: null,
    taxable: true,
    sku: '',
    barcode: '',
    stock: 0,
    trackStock: true,
    allowBackorder: false,
    weight: null,
    hasVariants: false,
    status: 'draft',
    publishAt: null,
    channels: ['Online store'],
    seoTitle: '',
    seoDescription: '',
    slug: ''
});

const categories = ['Audio', 'Home', 'Photo', 'Travel', 'Wearables', 'Workspace'];
const channelOptions = ['Online store', 'Point of sale', 'Marketplace', 'Social shop'];
const tagInput = ref('');
const submitted = ref(false);

const addTag = () => {
    const t = tagInput.value.trim().toLowerCase();
    if (t && !form.value.tags.includes(t)) form.value.tags.push(t);
    tagInput.value = '';
};
const removeTag = (t) => (form.value.tags = form.value.tags.filter((x) => x !== t));

// Variants
const optionGroups = ref([
    { name: 'Color', values: ['Graphite', 'Sand'] },
    { name: 'Size', values: ['Standard'] }
]);
const newValue = ref({});
const addValue = (g) => {
    const val = (newValue.value[g.name] || '').trim();
    if (val && !g.values.includes(val)) g.values.push(val);
    newValue.value[g.name] = '';
};
const variants = computed(() => {
    const groups = optionGroups.value.filter((g) => g.values.length);
    if (!groups.length) return [];
    return groups.reduce((acc, g) => acc.flatMap((combo) => g.values.map((v) => [...combo, v])), [[]]).map((combo) => combo.join(' / '));
});

// Media (local previews only — nothing is uploaded)
const media = ref([]);
const dragging = ref(false);
const fileInput = ref();
const addFiles = (files) => {
    for (const f of files) {
        if (!f.type.startsWith('image/')) continue;
        media.value.push({ name: f.name, url: URL.createObjectURL(f), size: f.size });
    }
};
const onDrop = (e) => {
    dragging.value = false;
    addFiles(e.dataTransfer.files);
};
const removeMedia = (i) => {
    URL.revokeObjectURL(media.value[i].url);
    media.value.splice(i, 1);
};

const margin = computed(() => {
    const { price, cost } = form.value;
    if (!price || !cost) return null;
    return Math.round(((price - cost) / price) * 100);
});

const slugPreview = computed(() => form.value.slug || form.value.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'product-name');
const seoTitlePreview = computed(() => form.value.seoTitle || form.value.name || 'Product title');
const seoDescPreview = computed(() => form.value.seoDescription || form.value.description.slice(0, 155) || 'A short description of the product appears here in search results.');

const errors = computed(() => ({
    name: !form.value.name.trim(),
    category: !form.value.category,
    price: !form.value.price
}));

const save = (status) => {
    submitted.value = true;
    if (Object.values(errors.value).some(Boolean)) {
        toast.add({ severity: 'warn', summary: 'Missing details', detail: 'Add a name, category and price.', life: 3000 });
        return;
    }
    form.value.status = status;
    toast.add({ severity: 'success', summary: status === 'active' ? 'Product published' : 'Draft saved', detail: form.value.name, life: 2500 });
    if (status === 'active') router.push('/ecommerce/products');
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>New product</h1>
                <p>Add a product to your catalog. Required fields are marked with *.</p>
            </div>
            <div class="page-actions">
                <Button label="Discard" severity="secondary" text @click="router.back()" />
                <Button label="Save draft" severity="secondary" outlined @click="save('draft')" />
                <Button label="Publish" icon="pi pi-check" @click="save('active')" />
            </div>
        </div>

        <div class="layout-grid">
            <div class="main-col">
                <section class="card">
                    <div class="card-title section-title">General information</div>
                    <div class="fields">
                        <div class="field full">
                            <label for="np-name">Product name *</label>
                            <InputText id="np-name" v-model="form.name" placeholder="e.g. Nimbus Headphones" :invalid="submitted && errors.name" fluid />
                            <small v-if="submitted && errors.name" class="error">Give the product a name.</small>
                        </div>
                        <div class="field full">
                            <label for="np-desc">Description</label>
                            <Textarea id="np-desc" v-model="form.description" rows="5" auto-resize placeholder="What makes this product great?" fluid />
                            <small class="muted">{{ form.description.length }} / 2000 characters</small>
                        </div>
                        <div class="field">
                            <label for="np-cat">Category *</label>
                            <Select id="np-cat" v-model="form.category" :options="categories" placeholder="Choose a category" :invalid="submitted && errors.category" fluid />
                        </div>
                        <div class="field">
                            <label for="np-brand">Brand</label>
                            <InputText id="np-brand" v-model="form.brand" placeholder="Orbit" fluid />
                        </div>
                        <div class="field full">
                            <label for="np-tags">Tags</label>
                            <div class="tags-input">
                                <Tag v-for="t in form.tags" :key="t" class="tag-chip">
                                    <span>{{ t }}</span>
                                    <button type="button" :aria-label="`Remove ${t}`" @click="removeTag(t)"><i class="pi pi-times" /></button>
                                </Tag>
                                <input id="np-tags" v-model="tagInput" placeholder="Add a tag and press Enter" @keydown.enter.prevent="addTag" @keydown.,.prevent="addTag" />
                            </div>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <div>
                            <div class="card-title">Media</div>
                            <div class="card-subtitle">Images are previewed locally in this demo; nothing is uploaded.</div>
                        </div>
                    </div>
                    <div
                        class="dropzone"
                        :class="{ dragging }"
                        role="button"
                        tabindex="0"
                        @click="fileInput.click()"
                        @keydown.enter.prevent="fileInput.click()"
                        @keydown.space.prevent="fileInput.click()"
                        @dragover.prevent="dragging = true"
                        @dragleave="dragging = false"
                        @drop.prevent="onDrop"
                    >
                        <span class="icon-chip tone-primary"><i class="pi pi-cloud-upload" /></span>
                        <strong>Drop images here or click to browse</strong>
                        <span class="muted">PNG, JPG or WEBP, up to 10 MB each</span>
                        <input ref="fileInput" type="file" accept="image/*" multiple hidden @change="addFiles($event.target.files)" />
                    </div>
                    <div v-if="media.length" class="media-grid">
                        <figure v-for="(m, i) in media" :key="m.url" class="media-item">
                            <img :src="m.url" :alt="m.name" />
                            <Tag v-if="i === 0" value="Cover" severity="contrast" class="cover-tag" />
                            <Button icon="pi pi-trash" rounded severity="danger" size="small" class="media-remove" :aria-label="`Remove ${m.name}`" @click="removeMedia(i)" />
                        </figure>
                    </div>
                </section>

                <section class="card">
                    <div class="card-title section-title">Pricing</div>
                    <div class="fields three">
                        <div class="field">
                            <label for="np-price">Price *</label>
                            <InputNumber id="np-price" v-model="form.price" mode="currency" currency="USD" locale="en-US" :invalid="submitted && errors.price" fluid />
                        </div>
                        <div class="field">
                            <label for="np-compare">Compare-at price</label>
                            <InputNumber id="np-compare" v-model="form.compareAt" mode="currency" currency="USD" locale="en-US" fluid />
                        </div>
                        <div class="field">
                            <label for="np-cost">Cost per item</label>
                            <InputNumber id="np-cost" v-model="form.cost" mode="currency" currency="USD" locale="en-US" fluid />
                        </div>
                    </div>
                    <div class="pricing-foot">
                        <div class="inline">
                            <Checkbox v-model="form.taxable" input-id="np-tax" binary />
                            <label for="np-tax">Charge tax on this product</label>
                        </div>
                        <div v-if="margin !== null" class="margin">
                            Margin <strong class="mono">{{ margin }}%</strong> · Profit <strong class="mono">{{ money2(form.price - form.cost) }}</strong>
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-title section-title">Inventory</div>
                    <div class="fields three">
                        <div class="field">
                            <label for="np-sku">SKU</label>
                            <InputText id="np-sku" v-model="form.sku" placeholder="ORB-0001" fluid />
                        </div>
                        <div class="field">
                            <label for="np-barcode">Barcode</label>
                            <InputText id="np-barcode" v-model="form.barcode" placeholder="ISBN, UPC, GTIN…" fluid />
                        </div>
                        <div class="field">
                            <label for="np-stock">Quantity</label>
                            <InputNumber id="np-stock" v-model="form.stock" show-buttons :min="0" fluid />
                        </div>
                        <div class="field">
                            <label for="np-weight">Weight (kg)</label>
                            <InputNumber id="np-weight" v-model="form.weight" :min-fraction-digits="1" :max-fraction-digits="2" fluid />
                        </div>
                    </div>
                    <div class="switch-list">
                        <div class="switch-row">
                            <div>
                                <label for="np-track">Track quantity</label>
                                <span class="muted">Reduce stock automatically when orders come in.</span>
                            </div>
                            <ToggleSwitch v-model="form.trackStock" input-id="np-track" />
                        </div>
                        <div class="switch-row">
                            <div>
                                <label for="np-backorder">Continue selling when out of stock</label>
                                <span class="muted">Customers can still order; you ship when restocked.</span>
                            </div>
                            <ToggleSwitch v-model="form.allowBackorder" input-id="np-backorder" />
                        </div>
                    </div>
                </section>

                <section class="card">
                    <div class="card-header">
                        <div>
                            <div class="card-title">Variants</div>
                            <div class="card-subtitle">Offer options like color or size.</div>
                        </div>
                        <ToggleSwitch v-model="form.hasVariants" aria-label="This product has variants" />
                    </div>
                    <div v-if="form.hasVariants">
                        <div v-for="g in optionGroups" :key="g.name" class="option-group">
                            <strong>{{ g.name }}</strong>
                            <div class="values">
                                <Tag v-for="val in g.values" :key="val" class="tag-chip">
                                    <span>{{ val }}</span>
                                    <button type="button" :aria-label="`Remove ${val}`" @click="g.values = g.values.filter((x) => x !== val)"><i class="pi pi-times" /></button>
                                </Tag>
                                <InputText v-model="newValue[g.name]" size="small" :placeholder="`Add ${g.name.toLowerCase()}`" class="value-input" @keydown.enter.prevent="addValue(g)" />
                            </div>
                        </div>
                        <div class="variant-table">
                            <div class="vt-head">
                                <span>Variant</span>
                                <span>Price</span>
                                <span>Stock</span>
                            </div>
                            <div v-for="variant in variants" :key="variant" class="vt-row">
                                <span class="strong">{{ variant }}</span>
                                <span class="mono">{{ form.price ? money2(form.price) : '—' }}</span>
                                <span class="mono">{{ form.stock }}</span>
                            </div>
                        </div>
                    </div>
                    <p v-else class="muted">Turn this on to add options. {{ variants.length }} combinations are ready from the sample options.</p>
                </section>

                <section class="card">
                    <div class="card-title section-title">Search engine listing</div>
                    <div class="seo-preview">
                        <span class="seo-url">orbit.example › products › {{ slugPreview }}</span>
                        <span class="seo-title">{{ seoTitlePreview }}</span>
                        <span class="seo-desc">{{ seoDescPreview }}</span>
                    </div>
                    <div class="fields">
                        <div class="field full">
                            <label for="np-seo-title">Page title</label>
                            <InputText id="np-seo-title" v-model="form.seoTitle" :placeholder="form.name || 'Product title'" fluid />
                            <small class="muted">{{ seoTitlePreview.length }} / 70</small>
                        </div>
                        <div class="field full">
                            <label for="np-seo-desc">Meta description</label>
                            <Textarea id="np-seo-desc" v-model="form.seoDescription" rows="2" fluid />
                        </div>
                        <div class="field full">
                            <label for="np-slug">URL handle</label>
                            <InputText id="np-slug" v-model="form.slug" :placeholder="slugPreview" fluid />
                        </div>
                    </div>
                </section>
            </div>

            <aside class="side-col">
                <section class="card">
                    <div class="card-title section-title">Status</div>
                    <div class="status-options">
                        <label v-for="s in [{ v: 'active', l: 'Active', d: 'Visible in all selected channels' }, { v: 'draft', l: 'Draft', d: 'Hidden until you publish' }, { v: 'scheduled', l: 'Scheduled', d: 'Publish at a set time' }]" :key="s.v" class="status-option" :class="{ selected: form.status === s.v }">
                            <RadioButton v-model="form.status" :value="s.v" name="np-status" :input-id="`np-status-${s.v}`" />
                            <div>
                                <strong>{{ s.l }}</strong>
                                <span class="muted">{{ s.d }}</span>
                            </div>
                        </label>
                    </div>
                    <div v-if="form.status === 'scheduled'" class="field mt">
                        <label for="np-date">Publish on</label>
                        <DatePicker v-model="form.publishAt" input-id="np-date" show-time hour-format="12" show-icon fluid />
                    </div>
                </section>

                <section class="card">
                    <div class="card-title section-title">Sales channels</div>
                    <div class="channel-list">
                        <div v-for="c in channelOptions" :key="c" class="inline">
                            <Checkbox v-model="form.channels" :input-id="`ch-${c}`" :value="c" />
                            <label :for="`ch-${c}`">{{ c }}</label>
                        </div>
                    </div>
                </section>

                <section class="card preview-card">
                    <div class="card-title section-title">Preview</div>
                    <div class="mini-visual"><i class="pi pi-box" /></div>
                    <strong>{{ form.name || 'Product name' }}</strong>
                    <span class="muted">{{ form.category || 'Category' }}</span>
                    <span class="mono price">{{ form.price ? money2(form.price) : '$0.00' }}</span>
                </section>
            </aside>
        </div>
    </div>
</template>

<style scoped>
.layout-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 20rem;
    gap: 1.25rem;
    align-items: start;
}

.main-col,
.side-col {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    min-width: 0;
}

.side-col {
    position: sticky;
    top: calc(var(--topbar-h) + 1rem);
}

.section-title {
    margin-bottom: 1.1rem;
}

.fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem 1rem;
}

.fields.three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    min-width: 0;
}

.field.full {
    grid-column: 1 / -1;
}

.field label,
.switch-row label {
    font-weight: 600;
    font-size: 0.9rem;
}

.mt {
    margin-top: 1rem;
}

.error {
    color: var(--p-red-500);
}

.tags-input {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    align-items: center;
    padding: 0.4rem 0.5rem;
    border: 1px solid var(--p-inputtext-border-color);
    border-radius: var(--p-inputtext-border-radius);
    background: var(--p-inputtext-background);
    min-height: 2.6rem;
}

.tags-input:focus-within {
    border-color: var(--p-primary-color);
}

.tags-input input {
    flex: 1;
    min-width: 8rem;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--app-text);
    font: inherit;
}

.tag-chip {
    gap: 0.35rem;
}

.tag-chip button {
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0;
    cursor: pointer;
    display: grid;
    place-items: center;
}

.tag-chip .pi {
    font-size: 0.65rem;
}

.dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    padding: 2rem 1rem;
    border: 2px dashed var(--app-border);
    border-radius: var(--radius);
    text-align: center;
    cursor: pointer;
    transition: border-color 0.15s, background 0.15s;
}

.dropzone:hover,
.dropzone:focus-visible,
.dropzone.dragging {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
    outline: none;
}

.media-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
    gap: 0.75rem;
    margin-top: 1rem;
}

.media-item {
    position: relative;
    margin: 0;
    aspect-ratio: 1;
    border-radius: var(--radius-sm);
    overflow: hidden;
    border: 1px solid var(--app-border);
}

.media-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.cover-tag {
    position: absolute;
    left: 0.4rem;
    top: 0.4rem;
}

.media-remove {
    position: absolute;
    right: 0.35rem;
    bottom: 0.35rem;
}

.pricing-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 1.1rem;
}

.inline {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.margin {
    font-size: 0.9rem;
    color: var(--app-muted);
}

.margin strong {
    color: var(--app-text);
}

.switch-list {
    margin-top: 1.25rem;
    border-top: 1px solid var(--app-border);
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

.switch-row > div {
    display: flex;
    flex-direction: column;
    font-size: 0.9rem;
}

.option-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.values {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    align-items: center;
}

.value-input {
    width: 10rem;
}

.variant-table {
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    overflow: hidden;
}

.vt-head,
.vt-row {
    display: grid;
    grid-template-columns: minmax(0, 2fr) 1fr 1fr;
    gap: 1rem;
    padding: 0.65rem 1rem;
}

.vt-head {
    font-size: 0.78rem;
    color: var(--app-muted);
    background: var(--app-bg);
}

.vt-row {
    border-top: 1px solid var(--app-border);
}

.strong {
    font-weight: 600;
}

.seo-preview {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    padding: 1rem;
    border-radius: var(--radius-sm);
    background: var(--app-bg);
    margin-bottom: 1.25rem;
    overflow-wrap: anywhere;
}

.seo-url {
    font-size: 0.8rem;
    color: var(--app-muted);
}

.seo-title {
    font-size: 1.1rem;
    color: var(--app-primary-text);
    font-weight: 600;
}

.seo-desc {
    font-size: 0.9rem;
    color: var(--app-muted);
}

.status-options {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
}

.status-option {
    display: flex;
    gap: 0.65rem;
    align-items: flex-start;
    padding: 0.75rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    cursor: pointer;
}

.status-option.selected {
    border-color: var(--p-primary-color);
    background: var(--app-primary-soft);
}

.status-option div {
    display: flex;
    flex-direction: column;
    font-size: 0.85rem;
}

.channel-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.preview-card {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
}

.mini-visual {
    height: 8rem;
    border-radius: var(--radius-sm);
    display: grid;
    place-items: center;
    font-size: 2.5rem;
    margin-bottom: 0.6rem;
    background: radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--p-primary-300) 45%, transparent), transparent 60%), var(--app-primary-soft);
    color: var(--app-primary-text);
}

.preview-card .price {
    font-weight: 700;
    font-size: 1.15rem;
    margin-top: 0.3rem;
}

@media (max-width: 1199px) {
    .layout-grid {
        grid-template-columns: 1fr;
    }
    .side-col {
        position: static;
    }
}

@media (max-width: 640px) {
    .fields,
    .fields.three {
        grid-template-columns: 1fr;
    }
}
</style>
