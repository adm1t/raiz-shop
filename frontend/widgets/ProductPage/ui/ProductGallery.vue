<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import 'swiper/css/navigation'
import { BREAKPOINT_DESKTOP_MIN } from '~/common/variables'
import type { SwiperOptions } from 'swiper/types'
import { getFullImageUrl } from '~/common/utils'

const props = defineProps<{
  images: string[]
}>()

const breakpointsConfig: SwiperOptions['breakpoints'] = {
  0: {
    enabled: true,
    direction: 'horizontal',
  },
  [BREAKPOINT_DESKTOP_MIN]: {
    enabled: false,
    direction: 'vertical',
  },
}
</script>

<template>
  <div class="product-gallery">
    <Swiper
      :breakpoints="breakpointsConfig"
      slides-per-view="auto"
      class="product-gallery__swiper"
    >
      <SwiperSlide
        v-for="(image, index) in props.images"
        :key="index"
        class="product-gallery__slide"
      >
        <img
          :src="getFullImageUrl(image)"
          :alt="`Фото ${index + 1}`"
          class="product-gallery__image"
        >
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style lang="scss" scoped>
  .product-gallery {
    position: relative;
    display: grid;

    &__swiper {
      @include media-mobile {
        width: calc(100% + 2 * var(--container-padding));
        margin: 0 calc(-1 * var(--container-padding));
      }

      &:not(.swiper-initialized) {
        display: flex;
        overflow: hidden;
      }
    }

    &__slide {
      @include media-mobile {
        width: rem(336);
        margin-left: rem(8);

        &:last-child {
          margin-right: calc(100% - #{rem(336)} - var(--container-padding));
        }
      }

      @include media-desktop {
        height: auto;

        &:not(:first-child) {
          margin-top: rem(8);
        }
      }
    }

    &__image {
      display: block;
      width: 100%;
      height: auto;
    }
  }
</style>
