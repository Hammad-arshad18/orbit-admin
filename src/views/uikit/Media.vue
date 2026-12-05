<script setup>
import { ref } from 'vue';
import Carousel from 'primevue/carousel';
import Galleria from 'primevue/galleria';
import Image from 'primevue/image';
import Button from 'primevue/button';
import Tag from 'primevue/tag';
import { images, tableProducts } from '@/data/uikit';
import { money2 } from '@/utils/format';

const products = tableProducts.slice(0, 8);
const responsive = [
    { breakpoint: '1400px', numVisible: 3, numScroll: 1 },
    { breakpoint: '1024px', numVisible: 2, numScroll: 1 },
    { breakpoint: '640px', numVisible: 1, numScroll: 1 }
];
const galleriaResponsive = [
    { breakpoint: '1024px', numVisible: 4 },
    { breakpoint: '640px', numVisible: 3 }
];

const activeIndex = ref(0);
const fullscreen = ref(false);
const openFull = (i) => {
    activeIndex.value = i;
    fullscreen.value = true;
};
</script>

<template>
    <div>
        <div class="page-header">
            <div>
                <h1>Media</h1>
                <p>Carousels, galleries and zoomable images.</p>
            </div>
        </div>

        <div class="grid">
            <section class="card">
                <div class="card-title">Carousel</div>
                <Carousel :value="products" :num-visible="4" :num-scroll="1" :responsive-options="responsive" circular :autoplay-interval="4000">
                    <template #item="{ data }">
                        <div class="slide">
                            <div class="slide-media" :style="{ '--h': data.hue }">
                                <i :class="data.icon" />
                                <Tag :value="data.category" severity="secondary" class="slide-tag" />
                            </div>
                            <strong>{{ data.name }}</strong>
                            <div class="slide-foot">
                                <span class="mono price">{{ money2(data.price) }}</span>
                                <div class="slide-btns">
                                    <Button icon="pi pi-heart" severity="secondary" outlined rounded size="small" aria-label="Save" />
                                    <Button icon="pi pi-shopping-cart" rounded size="small" aria-label="Add to cart" />
                                </div>
                            </div>
                        </div>
                    </template>
                </Carousel>
            </section>

            <section class="card xl-7">
                <div class="card-title">Galleria</div>
                <Galleria :value="images" :num-visible="5" :responsive-options="galleriaResponsive" :show-item-navigators="true" container-class="galleria">
                    <template #item="{ item }">
                        <img :src="item.src" :alt="item.caption" class="g-main" />
                    </template>
                    <template #thumbnail="{ item }">
                        <img :src="item.src" :alt="item.title" class="g-thumb" />
                    </template>
                    <template #caption="{ item }">
                        <strong>{{ item.title }}</strong>
                        <p>{{ item.caption }}</p>
                    </template>
                </Galleria>
            </section>

            <section class="card xl-5">
                <div class="card-title">Image preview</div>
                <p class="muted desc">Click an image to zoom, rotate and inspect it.</p>
                <div class="image-grid">
                    <Image v-for="img in images.slice(0, 4)" :key="img.src" :src="img.src" :alt="img.caption" preview image-class="thumb-img" />
                </div>

                <div class="card-title second">Fullscreen gallery</div>
                <div class="image-grid small">
                    <button v-for="(img, i) in images" :key="img.src" type="button" class="thumb-btn" :aria-label="`Open ${img.title}`" @click="openFull(i)">
                        <img :src="img.src" :alt="img.title" />
                    </button>
                </div>
                <Galleria
                    v-model:visible="fullscreen"
                    v-model:active-index="activeIndex"
                    :value="images"
                    :num-visible="6"
                    full-screen
                    :show-item-navigators="true"
                    :show-thumbnails="false"
                    container-style="max-width: 80vw"
                >
                    <template #item="{ item }">
                        <img :src="item.src" :alt="item.caption" class="g-full" />
                    </template>
                </Galleria>
            </section>
        </div>
    </div>
</template>

<style scoped>
.card-title {
    margin-bottom: 1rem;
}

.card-title.second {
    margin-top: 1.75rem;
}

.desc {
    font-size: 0.9rem;
    margin: -0.5rem 0 1rem;
}

.slide {
    margin: 0 0.5rem;
    padding: 0.85rem;
    border: 1px solid var(--app-border);
    border-radius: var(--radius-sm);
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
}

.slide-media {
    position: relative;
    height: 9rem;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: hsl(var(--h) 70% 55% / 0.14);
    color: hsl(var(--h) 60% 45%);
}

.app-dark .slide-media {
    color: hsl(var(--h) 70% 70%);
}

.slide-media > i {
    font-size: 2.75rem;
}

.slide-tag {
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
}

.slide-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.slide-btns {
    display: flex;
    gap: 0.4rem;
}

.price {
    font-weight: 700;
    font-size: 1.1rem;
}

.g-main {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
}

.g-thumb {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 6px;
}

:deep(.p-galleria) {
    border: 0;
}

:deep(.p-galleria-caption) p {
    margin: 0.15rem 0 0;
    font-size: 0.85rem;
    opacity: 0.85;
}

.image-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
}

.image-grid.small {
    grid-template-columns: repeat(3, minmax(0, 1fr));
}

.image-grid :deep(.thumb-img) {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 10px;
}

.image-grid :deep(.p-image) {
    display: block;
}

.thumb-btn {
    padding: 0;
    border: 0;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    aspect-ratio: 1;
    outline-offset: 2px;
}

.thumb-btn img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.2s;
}

.thumb-btn:hover img {
    transform: scale(1.06);
}

.g-full {
    display: block;
    width: 100%;
    max-height: 80vh;
    object-fit: contain;
}
</style>
