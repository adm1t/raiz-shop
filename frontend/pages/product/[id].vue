<script setup lang="ts">
import { ProductPage } from '~/widgets/ProductPage'

// const route = useRoute()
// const productId = route.params.id as string

// TODO: Заменить на данные из Strapi API
const product = {
  name: 'штаны 010.',
  price: 33000,
  description: 'Эти спортивные штаны — не просто про комфорт, а про стиль на каждый день. Мягкие, эластичные и максимально универсальные. Сделаны из плотного трикотажа с крутой текстурой — садятся чётко, держат форму и выглядят дорого',
  collectionLink: '/collections',
  details: [
    '→ 92% хлопок, 8% эластан',
    '→ Приятный на ощупь материал с матовым финишем',
    '→ Удобный пояс с регулировкой — как надо',
    '→ Глубокие карманы (да, поместится всё)',
    '→ Манжеты снизу — и красиво, и практично',
  ],
  careInstructions: [
    '→ Стирай на деликатном режиме, максимум 30°C',
    '→ Лучше выверни наизнанку',
    '→ Не перегружай машинку',
    '→ Без сушки в барабане',
    '→ Утюгом — только на низкой температуре',
  ],
  sizes: ['xs', 'm', 'l', 'xl', 'xxl'],
  defaultSize: 'l',
  images: [
    '/images/product-page/product-1.webp',
    '/images/product-page/product-2.webp',
    '/images/product-page/product-3.webp',
  ],
}

useHead({
  title: product.name,
  meta: [
    { name: 'description', content: product.description },
  ],
})
</script>

<template>
  <ProductPage
    :name="product.name"
    :price="product.price"
    :description="product.description"
    :collection-link="product.collectionLink"
    :details="product.details"
    :care-instructions="product.careInstructions"
    :sizes="product.sizes"
    :default-size="product.defaultSize"
    :images="product.images"
  />
</template>
