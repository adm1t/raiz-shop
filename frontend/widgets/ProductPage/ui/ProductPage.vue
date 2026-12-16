<script setup lang="ts">
import ProductGallery from './ProductGallery.vue'
import ProductInfo from './ProductInfo.vue'
import RelatedProducts from './RelatedProducts.vue'
import { useScrollPin } from '~/common/composables'

const props = defineProps<{
  name: string
  price: number
  description: string
  collectionLink?: string
  details: string[]
  careInstructions: string[]
  sizes: string[]
  defaultSize?: string
  images: string[]
}>()

const selectedSize = ref(props.defaultSize || props.sizes[0])

const mainElement = useTemplateRef('mainElement')
const infoElement = useTemplateRef('infoElement')

useScrollPin(mainElement, infoElement)
</script>

<template>
  <div class="product-page">
    <div
      ref="mainElement"
      class="product-page__main"
    >
      <div class="product-page__gallery">
        <ProductGallery
          :images="props.images"
        />
      </div>
      <div
        ref="infoElement"
        class="product-page__info"
      >
        <ProductInfo
          v-model:selected-size="selectedSize"
          :name="props.name"
          :price="props.price"
          :sizes="props.sizes"
          :default-size="props.defaultSize"
          :description="props.description"
          :collection-link="props.collectionLink"
          :details="props.details"
          :care-instructions="props.careInstructions"
        />
      </div>
    </div>
    <RelatedProducts title="заверши свой образ." />
    <RelatedProducts title="больше для тебя." />
  </div>
</template>

<style lang="scss" scoped>
  .product-page {
    display: grid;
    gap: rem(72);
    grid-template-rows: auto auto auto;

    @include media-mobile {
      gap: rem(48);
    }

    &__main {
      @include container;

      display: grid;
      gap: rem(8);
      grid-template-columns: 1fr rem(569);

      @include media-mobile {
        display: block;
      }
    }

    &__info {
      align-self: start;
      padding: rem(72) 0 rem(72) rem(32);

      @include media-mobile {
        padding: rem(24) 0 0;
      }
    }
  }
</style>
