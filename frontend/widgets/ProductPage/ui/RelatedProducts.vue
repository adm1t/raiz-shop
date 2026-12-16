<script setup lang="ts">
import { computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { BREAKPOINT_DESKTOP_MIN } from '~/common/variables'
import type { SwiperOptions } from 'swiper/types'

import { VButton } from '~/common/ui/Button'
import ProductCard from '~/widgets/ProductCard/ui/ProductCard.vue'
import { PRODUCT_CARDS } from './related-products-data'

const prevBtnId = useId()
const nextBtnId = useId()

const navigation = computed(() => ({
  prevEl: `#prev-btn-${prevBtnId}`,
  nextEl: `#next-btn-${nextBtnId}`,
}))

const breakpointsConfig: SwiperOptions['breakpoints'] = {
  0: {
    enabled: false,
    slidesPerView: 2,
  },
  [BREAKPOINT_DESKTOP_MIN]: {
    enabled: true,
    slidesPerView: 3,
  },
}

defineProps<{
  title: string
}>()
</script>

<template>
  <div class="related-products">
    <div class="related-products__header">
      <h2 class="related-products__title">
        {{ title }}
      </h2>
    </div>

    <div class="related-products__carousel">
      <Swiper
        :breakpoints="breakpointsConfig"
        :space-between="16"
        :modules="[Navigation]"
        loop
        :navigation="navigation"
        class="related-products__swiper"
      >
        <SwiperSlide
          v-for="(card, index) in PRODUCT_CARDS"
          :key="index"
        >
          <ProductCard
            :images="card.images"
            :name="card.name"
            :price="card.price"
            :link="card.link"
          />
        </SwiperSlide>
      </Swiper>

      <div class="related-products__btns">
        <VButton
          :id="`prev-btn-${prevBtnId}`"
          icon="arrow-left"
          only-icon
          class="related-products__btn"
        />
        <VButton
          :id="`next-btn-${nextBtnId}`"
          icon="arrow-right"
          only-icon
          class="related-products__btn"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .related-products {
    @include container;

    @include media-mobile {
      :deep(.swiper-wrapper) {
        display: grid;
        gap: rem(24) rem(7);
        grid-template-columns: repeat(2, 1fr);
      }

      :deep(.swiper-slide) {
        margin-right: 0 !important;
      }
    }

    &__header {
      margin-bottom: rem(32);

      @include media-mobile {
        margin-bottom: rem(24);
      }
    }

    &__title {
      @include typo-h1;

      color: $color-main;
    }

    &__carousel {
      position: relative;
      display: grid;
    }

    &__swiper {
      width: 100%;
    }

    &__slide {
      height: auto;
    }

    &__btns {
      position: absolute;
      z-index: 1;
      top: 50%;
      right: 0;
      left: 0;
      display: flex;
      justify-content: space-between;
      pointer-events: none;
      transform: translateY(-50%);

      @include media-mobile {
        display: none;
      }
    }

    &__btn {
      --ui-button-size: #{rem(48)};

      pointer-events: all;
    }
  }
</style>
