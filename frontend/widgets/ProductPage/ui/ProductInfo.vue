<script setup lang="ts">
import { VButton } from '~/common/ui/Button'

const props = defineProps<{
  name: string
  price: number
  sizes: string[]
  defaultSize?: string
  description: string
  collectionLink?: string
  details: string[]
  careInstructions: string[]
}>()

const emit = defineEmits<{
  'update:selectedSize': [size: string]
}>()

const selectedSize = computed({
  get: () => props.defaultSize || props.sizes[0],
  set: (size: string) => emit('update:selectedSize', size),
})

const formattedPrice = computed(() => {
  return props.price.toLocaleString('ru-RU') + ' ₽'
})

function selectSize(size: string) {
  selectedSize.value = size
}
</script>

<template>
  <div class="product-info">
    <div class="product-info__header">
      <h1 class="product-info__title">
        {{ props.name }}
      </h1>
      <div class="product-info__price">
        {{ formattedPrice }}
      </div>
    </div>

    <div class="product-info__section">
      <div class="product-info__label">
        Размер
      </div>
      <div class="product-info__sizes">
        <button
          v-for="size in props.sizes"
          :key="size"
          type="button"
          class="product-info__size-btn"
          :class="{ 'product-info__size-btn--active': size === selectedSize }"
          @click="selectSize(size)"
        >
          {{ size }}
        </button>
      </div>
    </div>

    <div class="product-info__actions">
      <VButton class="product-info__cart-btn">
        Добавить в корзину
      </VButton>
      <VButton
        icon="heart"
        only-icon
      />
    </div>

    <div class="product-info__section">
      <div class="product-info__text-block">
        <p class="product-info__text">
          {{ props.description }}
        </p>
        <a
          v-if="props.collectionLink"
          :href="props.collectionLink"
          class="product-info__link"
        >
          о коллекции
        </a>
      </div>
    </div>

    <div class="product-info__section">
      <div class="product-info__label">
        Детали
      </div>
      <div class="product-info__details">
        <p
          v-for="(detail, index) in props.details"
          :key="index"
          class="product-info__text"
        >
          {{ detail }}
        </p>
      </div>
    </div>

    <div class="product-info__section">
      <div class="product-info__label">
        Уход, поскольку хорошие вещи — любят заботу
      </div>
      <div class="product-info__care">
        <p
          v-for="(item, index) in props.careInstructions"
          :key="index"
          class="product-info__text"
        >
          {{ item }}
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .product-info {
    &__header {
      display: flex;
      flex-direction: column;
      margin-bottom: rem(32);
      gap: rem(12);

      @include media-mobile {
        margin-bottom: rem(24);
      }
    }

    &__title {
      @include typo-h1;

      color: $color-main;
    }

    &__price {
      @include typo-main;

      color: $color-main;
    }

    &__section {
      &:not(:first-child) {
        margin-top: rem(32);

        @include media-mobile {
          margin-top: rem(24);
        }
      }
    }

    &__label {
      @include typo-h4;

      margin-bottom: rem(8);
    }

    &__sizes {
      display: flex;
      flex-wrap: wrap;
      gap: rem(8);
    }

    &__size-btn {
      @include reset-btn;
      @include typo-h4;

      display: flex;
      width: rem(48);
      height: rem(48);
      align-items: center;
      justify-content: center;
      border: rem(1) solid $color-grey;
      color: $color-main;
      cursor: pointer;

      &--active {
        border: rem(2) solid $color-main;
      }
    }

    &__actions {
      display: flex;
      margin-top: rem(32);
      gap: rem(8);

      @include media-mobile {
        margin-top: rem(24);
      }
    }

    &__cart-btn {
      flex: 1;
    }

    &__text-block {
      display: flex;
      flex-direction: column;
      gap: rem(12);
    }

    &__text {
      @include typo-main;
    }

    &__link {
      @include typo-link;

      color: $color-main;
    }

    &__details,
    &__care {
      display: flex;
      flex-direction: column;
      gap: 0;
    }
  }
</style>
