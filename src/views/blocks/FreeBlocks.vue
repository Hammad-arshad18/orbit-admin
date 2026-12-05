<script setup>
import { reactive } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

/*
 * Each block is plain HTML styled by the `.b-*` classes at the bottom of this file.
 * The same string is rendered as the preview and shown as the code, so they never drift apart.
 */
const blocks = [
    {
        id: 'hero',
        title: 'Hero',
        description: 'Headline, supporting copy, two calls to action and a product visual.',
        html: `<section class="b-hero">
  <div class="b-hero-copy">
    <span class="b-eyebrow">New · Orbit 2.0</span>
    <h2>Run your whole store from one calm dashboard</h2>
    <p>Orders, customers and inventory in one place, with reports your team will actually read.</p>
    <div class="b-actions">
      <button class="b-btn">Start free trial</button>
      <button class="b-btn b-btn-ghost">Book a demo</button>
    </div>
    <ul class="b-checks">
      <li>14-day trial</li>
      <li>No credit card</li>
      <li>Cancel anytime</li>
    </ul>
  </div>
  <div class="b-hero-art" aria-hidden="true">
    <div class="b-window">
      <span></span><span></span><span></span>
      <div class="b-bars"><i style="height:40%"></i><i style="height:65%"></i><i style="height:50%"></i><i style="height:85%"></i><i style="height:70%"></i><i style="height:95%"></i></div>
    </div>
  </div>
</section>`
    },
    {
        id: 'features',
        title: 'Feature grid',
        description: 'Six features with icons, laid out in a responsive grid.',
        html: `<section class="b-features">
  <header class="b-section-head">
    <span class="b-eyebrow">Features</span>
    <h2>Everything you need to grow</h2>
    <p>Tools that stay out of your way until you need them.</p>
  </header>
  <div class="b-feature-grid">
    <article><i class="pi pi-chart-line"></i><h3>Live analytics</h3><p>Revenue, traffic and conversion update as orders come in.</p></article>
    <article><i class="pi pi-users"></i><h3>Customer profiles</h3><p>Every order, note and conversation on one timeline.</p></article>
    <article><i class="pi pi-box"></i><h3>Inventory sync</h3><p>Stock levels stay correct across every sales channel.</p></article>
    <article><i class="pi pi-bolt"></i><h3>Automations</h3><p>Send follow-ups and restock alerts without lifting a finger.</p></article>
    <article><i class="pi pi-shield"></i><h3>Roles & access</h3><p>Give each teammate exactly the access they need.</p></article>
    <article><i class="pi pi-globe"></i><h3>Multi-currency</h3><p>Sell worldwide with automatic local pricing.</p></article>
  </div>
</section>`
    },
    {
        id: 'stats',
        title: 'Stats',
        description: 'A strip of headline numbers for social proof.',
        html: `<section class="b-stats">
  <div><strong>12k+</strong><span>Stores running on Orbit</span></div>
  <div><strong>$1.4B</strong><span>Sales processed last year</span></div>
  <div><strong>99.99%</strong><span>Uptime over 12 months</span></div>
  <div><strong>4.9/5</strong><span>Average customer rating</span></div>
</section>`
    },
    {
        id: 'pricing',
        title: 'Pricing',
        description: 'Three plans with a highlighted recommended tier.',
        html: `<section class="b-pricing">
  <header class="b-section-head">
    <span class="b-eyebrow">Pricing</span>
    <h2>Simple plans that scale with you</h2>
  </header>
  <div class="b-plans">
    <article class="b-plan">
      <h3>Starter</h3>
      <p class="b-price"><strong>$19</strong>/month</p>
      <ul><li>1 store</li><li>2 team seats</li><li>Core reports</li></ul>
      <button class="b-btn b-btn-ghost">Choose Starter</button>
    </article>
    <article class="b-plan b-plan-featured">
      <span class="b-ribbon">Most popular</span>
      <h3>Growth</h3>
      <p class="b-price"><strong>$49</strong>/month</p>
      <ul><li>3 stores</li><li>10 team seats</li><li>Automations</li><li>Priority support</li></ul>
      <button class="b-btn">Choose Growth</button>
    </article>
    <article class="b-plan">
      <h3>Scale</h3>
      <p class="b-price"><strong>$129</strong>/month</p>
      <ul><li>Unlimited stores</li><li>Unlimited seats</li><li>SSO & audit log</li></ul>
      <button class="b-btn b-btn-ghost">Talk to sales</button>
    </article>
  </div>
</section>`
    },
    {
        id: 'testimonials',
        title: 'Testimonials',
        description: 'Customer quotes with names and roles.',
        html: `<section class="b-testimonials">
  <figure>
    <blockquote>“Month-end reporting used to take two days. Now it takes one coffee.”</blockquote>
    <figcaption><span class="b-avatar">PM</span><span><strong>Priya Mehta</strong>Head of Operations, Lumen & Co</span></figcaption>
  </figure>
  <figure>
    <blockquote>“The inventory sync alone paid for the plan in the first month.”</blockquote>
    <figcaption><span class="b-avatar">KT</span><span><strong>Kenji Tanaka</strong>Founder, Kestrel Systems</span></figcaption>
  </figure>
  <figure>
    <blockquote>“Our support team finally sees every order and message in one place.”</blockquote>
    <figcaption><span class="b-avatar">FL</span><span><strong>Freya Larsen</strong>Support Lead, Quill Studio</span></figcaption>
  </figure>
</section>`
    },
    {
        id: 'cta',
        title: 'Call to action',
        description: 'A bold banner that closes a page.',
        html: `<section class="b-cta">
  <div>
    <h2>Ready to launch your store?</h2>
    <p>Set up in minutes. Import products from a spreadsheet or another platform.</p>
  </div>
  <div class="b-actions">
    <button class="b-btn b-btn-light">Get started</button>
    <button class="b-btn b-btn-outline-light">Contact sales</button>
  </div>
</section>`
    },
    {
        id: 'newsletter',
        title: 'Newsletter',
        description: 'Email sign-up with a short privacy note.',
        html: `<section class="b-newsletter">
  <span class="b-icon"><i class="pi pi-envelope"></i></span>
  <h2>Get the monthly growth notes</h2>
  <p>One email a month with ideas from stores that are growing fast.</p>
  <form class="b-subscribe">
    <label for="b-email" class="b-sr">Email address</label>
    <input id="b-email" type="email" placeholder="you@company.com" />
    <button class="b-btn" type="button">Subscribe</button>
  </form>
  <small>No spam. Unsubscribe in one click.</small>
</section>`
    },
    {
        id: 'footer',
        title: 'Footer',
        description: 'Brand, link columns and a bottom bar.',
        html: `<footer class="b-footer">
  <div class="b-footer-brand">
    <strong><i class="pi pi-circle-fill"></i> Orbit</strong>
    <p>Commerce tools for small teams with big plans.</p>
  </div>
  <nav><h4>Product</h4><a href="#">Features</a><a href="#">Pricing</a><a href="#">Integrations</a></nav>
  <nav><h4>Company</h4><a href="#">About</a><a href="#">Careers</a><a href="#">Press</a></nav>
  <nav><h4>Support</h4><a href="#">Help center</a><a href="#">Status</a><a href="#">Contact</a></nav>
  <div class="b-footer-bottom"><span>© 2026 Orbit Inc.</span><span>Privacy · Terms</span></div>
</footer>`
    }
];

const modes = reactive(Object.fromEntries(blocks.map((b) => [b.id, 'Preview'])));
const widths = reactive(Object.fromEntries(blocks.map((b) => [b.id, 'Desktop'])));

const copy = async (block) => {
    try {
        await navigator.clipboard.writeText(block.html);
        toast.add({ severity: 'success', summary: 'Copied', detail: `${block.title} markup copied to the clipboard.`, life: 2000 });
    } catch {
        toast.add({ severity: 'warn', summary: 'Copy failed', detail: 'Select the code and copy it manually.', life: 2500 });
    }
};

// Placeholder links inside the previews shouldn't navigate away.
const stopDemoLinks = (e) => {
    if (e.target.closest('a')) e.preventDefault();
};

// Scroll in-page instead of changing the URL hash (the router would reset the scroll position).
const jumpTo = (id) => {
    const el = document.getElementById(`block-${id}`);
    el?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Free blocks</h1>
                <p>Ready-made page sections. Preview them, then copy the markup into your own pages.</p>
            </div>
        </div>

        <nav class="jump card" aria-label="Blocks">
            <a v-for="b in blocks" :key="b.id" :href="`#block-${b.id}`" @click.prevent="jumpTo(b.id)">{{ b.title }}</a>
        </nav>

        <section v-for="b in blocks" :id="`block-${b.id}`" :key="b.id" class="card flush block-card">
            <header class="block-head">
                <div>
                    <div class="card-title">{{ b.title }}</div>
                    <div class="card-subtitle">{{ b.description }}</div>
                </div>
                <div class="block-tools">
                    <SelectButton
                        v-if="modes[b.id] === 'Preview'"
                        v-model="widths[b.id]"
                        :options="['Desktop', 'Mobile']"
                        :allow-empty="false"
                        size="small"
                        class="width-toggle"
                        :aria-label="`${b.title} preview width`"
                    />
                    <SelectButton v-model="modes[b.id]" :options="['Preview', 'Code']" :allow-empty="false" size="small" :aria-label="`${b.title} view`" />
                    <Button icon="pi pi-copy" text rounded severity="secondary" size="small" :aria-label="`Copy ${b.title} markup`" @click="copy(b)" />
                </div>
            </header>
            <div v-if="modes[b.id] === 'Preview'" class="preview-stage">
                <!-- eslint-disable-next-line vue/no-v-html -- static markup authored in this file -->
                <div class="blocks-preview" :class="{ mobile: widths[b.id] === 'Mobile' }" @submit.prevent @click="stopDemoLinks" v-html="b.html" />
            </div>
            <pre v-else class="code"><code>{{ b.html }}</code></pre>
        </section>
    </div>
</template>

<style scoped>
.jump {
    display: flex;
    gap: 0.4rem;
    flex-wrap: wrap;
    padding: 0.6rem;
    margin-bottom: 1.25rem;
    position: sticky;
    top: calc(var(--topbar-h) + 0.5rem);
    z-index: 5;
}

.jump a {
    padding: 0.35rem 0.8rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--app-muted);
}

.jump a:hover,
.jump a:focus-visible {
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    outline: none;
}

.block-card {
    margin-bottom: 1.5rem;
    scroll-margin-top: calc(var(--topbar-h) + 4.5rem);
}

.block-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
    padding: 1.1rem 1.35rem;
    border-bottom: 1px solid var(--app-border);
}

.block-tools {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
}

.preview-stage {
    background: var(--app-bg);
    padding: 1.5rem;
    overflow: hidden;
}

.blocks-preview {
    max-width: 100%;
    margin: 0 auto;
    background: var(--app-card);
    border: 1px solid var(--app-border);
    border-radius: var(--radius);
    overflow: hidden;
    transition: max-width 0.3s ease;
    container-type: inline-size;
}

.blocks-preview.mobile {
    max-width: 375px;
}

.code {
    margin: 0;
    padding: 1.25rem 1.35rem;
    max-height: 26rem;
    overflow: auto;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.82rem;
    line-height: 1.6;
    background: var(--p-surface-900);
    color: var(--p-surface-100);
    white-space: pre;
}

.app-dark .code {
    background: var(--p-surface-950);
}

@media (max-width: 640px) {
    .preview-stage {
        padding: 0.75rem;
    }
    .width-toggle {
        display: none;
    }
}

/* ---------- Block styles (rendered through v-html, hence :deep) ---------- */

.blocks-preview :deep(h2) {
    font-size: 1.9rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    line-height: 1.2;
}

.blocks-preview :deep(h3) {
    font-size: 1.05rem;
    font-weight: 700;
}

.blocks-preview :deep(p) {
    color: var(--app-muted);
    line-height: 1.6;
}

.blocks-preview :deep(.b-eyebrow) {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--app-primary-text);
    margin-bottom: 0.6rem;
}

.blocks-preview :deep(.b-section-head) {
    text-align: center;
    max-width: 36rem;
    margin: 0 auto 2rem;
}

.blocks-preview :deep(.b-section-head p) {
    margin-top: 0.5rem;
}

.blocks-preview :deep(.b-actions) {
    display: flex;
    gap: 0.6rem;
    flex-wrap: wrap;
}

.blocks-preview :deep(.b-btn) {
    padding: 0.7rem 1.2rem;
    border-radius: 10px;
    border: 1px solid var(--p-primary-color);
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    transition: filter 0.15s;
}

.blocks-preview :deep(.b-btn:hover) {
    filter: brightness(1.07);
}

.blocks-preview :deep(.b-btn-ghost) {
    background: transparent;
    color: var(--app-text);
    border-color: var(--app-border);
}

.blocks-preview :deep(.b-btn-light) {
    background: #fff;
    border-color: #fff;
    color: var(--p-primary-700);
}

.blocks-preview :deep(.b-btn-outline-light) {
    background: transparent;
    border-color: rgb(255 255 255 / 0.6);
    color: #fff;
}

/* Hero */
.blocks-preview :deep(.b-hero) {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 2.5rem;
    align-items: center;
    padding: 3rem;
    background: radial-gradient(circle at 90% 10%, var(--app-primary-soft), transparent 50%);
}

.blocks-preview :deep(.b-hero p) {
    margin: 1rem 0 1.5rem;
    font-size: 1.05rem;
}

.blocks-preview :deep(.b-checks) {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0 0;
    display: flex;
    gap: 1.25rem;
    flex-wrap: wrap;
    font-size: 0.85rem;
    color: var(--app-muted);
}

.blocks-preview :deep(.b-checks li::before) {
    content: '✓';
    color: var(--app-primary-text);
    font-weight: 700;
    margin-right: 0.4rem;
}

.blocks-preview :deep(.b-window) {
    position: relative;
    aspect-ratio: 4 / 3;
    border-radius: 16px;
    border: 1px solid var(--app-border);
    background: var(--app-bg);
    padding: 2.25rem 1.5rem 1.5rem;
    box-shadow: 0 20px 50px color-mix(in srgb, var(--p-primary-500) 18%, transparent);
}

.blocks-preview :deep(.b-window > span) {
    position: absolute;
    top: 0.85rem;
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: var(--app-border);
}

.blocks-preview :deep(.b-window > span:nth-child(1)) { left: 1rem; }
.blocks-preview :deep(.b-window > span:nth-child(2)) { left: 2rem; }
.blocks-preview :deep(.b-window > span:nth-child(3)) { left: 3rem; }

.blocks-preview :deep(.b-bars) {
    height: 100%;
    display: flex;
    align-items: flex-end;
    gap: 8%;
}

.blocks-preview :deep(.b-bars i) {
    flex: 1;
    border-radius: 8px 8px 3px 3px;
    background: linear-gradient(180deg, var(--p-primary-400), var(--p-primary-600));
}

/* Features */
.blocks-preview :deep(.b-features) {
    padding: 3rem;
}

.blocks-preview :deep(.b-feature-grid) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
}

.blocks-preview :deep(.b-feature-grid article) {
    padding: 1.25rem;
    border: 1px solid var(--app-border);
    border-radius: 14px;
}

.blocks-preview :deep(.b-feature-grid .pi) {
    width: 2.5rem;
    height: 2.5rem;
    display: grid;
    place-items: center;
    border-radius: 10px;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    margin-bottom: 0.85rem;
}

.blocks-preview :deep(.b-feature-grid p) {
    font-size: 0.9rem;
    margin-top: 0.35rem;
}

/* Stats */
.blocks-preview :deep(.b-stats) {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding: 2.25rem 1.5rem;
}

.blocks-preview :deep(.b-stats div) {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.25rem;
    padding: 0 1rem;
}

.blocks-preview :deep(.b-stats div + div) {
    border-left: 1px solid var(--app-border);
}

.blocks-preview :deep(.b-stats strong) {
    font-size: 2rem;
    font-weight: 800;
    color: var(--app-primary-text);
}

.blocks-preview :deep(.b-stats span) {
    font-size: 0.88rem;
    color: var(--app-muted);
}

/* Pricing */
.blocks-preview :deep(.b-pricing) {
    padding: 3rem;
}

.blocks-preview :deep(.b-plans) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
    align-items: stretch;
}

.blocks-preview :deep(.b-plan) {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 1.5rem;
    border: 1px solid var(--app-border);
    border-radius: 16px;
}

.blocks-preview :deep(.b-plan-featured) {
    border: 2px solid var(--p-primary-color);
    box-shadow: 0 12px 32px color-mix(in srgb, var(--p-primary-500) 15%, transparent);
}

.blocks-preview :deep(.b-ribbon) {
    position: absolute;
    top: -0.75rem;
    right: 1.25rem;
    padding: 0.15rem 0.65rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 700;
    background: var(--p-primary-color);
    color: var(--p-primary-contrast-color);
}

.blocks-preview :deep(.b-price strong) {
    font-size: 2.2rem;
    color: var(--app-text);
}

.blocks-preview :deep(.b-plan ul) {
    list-style: none;
    padding: 0;
    margin: 0 0 0.75rem;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.9rem;
}

.blocks-preview :deep(.b-plan li::before) {
    content: '✓';
    color: var(--app-primary-text);
    font-weight: 700;
    margin-right: 0.5rem;
}

/* Testimonials */
.blocks-preview :deep(.b-testimonials) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
    padding: 2.5rem;
}

.blocks-preview :deep(.b-testimonials figure) {
    margin: 0;
    padding: 1.5rem;
    border-radius: 16px;
    background: var(--app-bg);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
}

.blocks-preview :deep(.b-testimonials blockquote) {
    margin: 0;
    font-size: 1.02rem;
    line-height: 1.6;
}

.blocks-preview :deep(.b-testimonials figcaption) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.82rem;
    color: var(--app-muted);
}

.blocks-preview :deep(.b-testimonials figcaption strong) {
    display: block;
    font-size: 0.92rem;
    color: var(--app-text);
}

.blocks-preview :deep(.b-avatar) {
    width: 2.5rem;
    height: 2.5rem;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-weight: 700;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
}

/* CTA */
.blocks-preview :deep(.b-cta) {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
    padding: 2.75rem 3rem;
    background: radial-gradient(circle at 85% 0%, var(--p-primary-400), transparent 50%), linear-gradient(135deg, var(--p-primary-600), var(--p-primary-800));
    color: #fff;
}

.blocks-preview :deep(.b-cta p) {
    color: rgb(255 255 255 / 0.8);
    margin-top: 0.4rem;
}

/* Newsletter */
.blocks-preview :deep(.b-newsletter) {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 0.6rem;
    padding: 3rem 2rem;
}

.blocks-preview :deep(.b-icon) {
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--app-primary-soft);
    color: var(--app-primary-text);
    font-size: 1.2rem;
}

.blocks-preview :deep(.b-subscribe) {
    display: flex;
    gap: 0.5rem;
    width: 100%;
    max-width: 26rem;
    margin-top: 0.75rem;
}

.blocks-preview :deep(.b-subscribe input) {
    flex: 1;
    min-width: 0;
    padding: 0.7rem 0.9rem;
    border-radius: 10px;
    border: 1px solid var(--app-border);
    background: var(--app-card);
    color: var(--app-text);
    font: inherit;
}

.blocks-preview :deep(.b-subscribe input:focus) {
    outline: 2px solid var(--p-primary-color);
    outline-offset: -1px;
}

.blocks-preview :deep(.b-newsletter small) {
    color: var(--app-muted);
}

.blocks-preview :deep(.b-sr) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}

/* Footer */
.blocks-preview :deep(.b-footer) {
    display: grid;
    grid-template-columns: 2fr repeat(3, 1fr);
    gap: 2rem;
    padding: 2.5rem 3rem 1.5rem;
    background: var(--app-bg);
}

.blocks-preview :deep(.b-footer-brand strong) {
    font-size: 1.2rem;
}

.blocks-preview :deep(.b-footer-brand .pi) {
    color: var(--p-primary-color);
    font-size: 0.8rem;
}

.blocks-preview :deep(.b-footer-brand p) {
    font-size: 0.9rem;
    margin-top: 0.5rem;
    max-width: 16rem;
}

.blocks-preview :deep(.b-footer nav) {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.9rem;
}

.blocks-preview :deep(.b-footer h4) {
    margin: 0 0 0.25rem;
    font-size: 0.8rem;
    color: var(--app-muted);
}

.blocks-preview :deep(.b-footer a:hover) {
    color: var(--app-primary-text);
}

.blocks-preview :deep(.b-footer-bottom) {
    grid-column: 1 / -1;
    display: flex;
    justify-content: space-between;
    padding-top: 1.25rem;
    border-top: 1px solid var(--app-border);
    font-size: 0.82rem;
    color: var(--app-muted);
}

/* Narrow previews (Mobile toggle or small screens) */
@container (max-width: 720px) {
    .blocks-preview :deep(.b-hero),
    .blocks-preview :deep(.b-feature-grid),
    .blocks-preview :deep(.b-plans),
    .blocks-preview :deep(.b-testimonials) {
        grid-template-columns: 1fr;
    }
    .blocks-preview :deep(.b-hero),
    .blocks-preview :deep(.b-features),
    .blocks-preview :deep(.b-pricing),
    .blocks-preview :deep(.b-testimonials),
    .blocks-preview :deep(.b-cta) {
        padding: 1.75rem 1.25rem;
    }
    .blocks-preview :deep(h2) {
        font-size: 1.5rem;
    }
    .blocks-preview :deep(.b-stats) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        row-gap: 1.5rem;
    }
    .blocks-preview :deep(.b-stats div + div) {
        border-left: 0;
    }
    .blocks-preview :deep(.b-footer) {
        grid-template-columns: repeat(2, 1fr);
        padding: 1.75rem 1.25rem 1.25rem;
    }
    .blocks-preview :deep(.b-footer-brand) {
        grid-column: 1 / -1;
    }
    .blocks-preview :deep(.b-subscribe) {
        flex-direction: column;
    }
}
</style>
