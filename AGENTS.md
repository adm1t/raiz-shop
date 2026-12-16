# Правила проекта Raiz Shop

## Общие

- **Фреймворк:** Nuxt 4 (Vue 3) + TypeScript
- **Сборка:** Nitro, деплой на GitHub Pages (`preset: 'github-pages'`)
- **CMS:** Strapi v5 (headless)
- **Менеджер пакетов:** Yarn 1.x
- **CSS:** SCSS с модульной структурой

## Стили

### Единицы измерения
- **Никогда не использовать `px`** — только функция `rem()`
- Для CSS custom properties использовать конструкцию `#{rem()}`:
  ```scss
  --ui-button-size: #{rem(48)};
  ```

### Медиа-запросы
- Писать на уровне каждого элемента, **не** в общем блоке:
  ```scss
  .product-info {
    &__header {
      margin-bottom: rem(32);

      @include media-mobile {
        margin-bottom: rem(24);
      }
    }
  }
  ```
- Использовать миксины `@include media-mobile` и `@include media-desktop`

### Container
- Для блоков, центрируемых по центру страницы, использовать `@include container`
- Сетка задаётся на уровне родителя через `grid-template-columns`
- У дочерних элементов **не должно быть фиксированной ширины**

### Порядок свойств в SCSS
- `color` перед `font-size` (согласно stylelint config `stylelint-config-idiomatic-order`)
- `gap` перед `grid-template-columns`

## Компоненты

### Кнопки
- Использовать компонент `VButton` вместо нативных `<button>`
- Иконки через `icon` prop и `only-icon`
- Пример:
  ```vue
  <VButton>Добавить в корзину</VButton>
  <VButton icon="heart" only-icon />
  ```

### Иконки
- Использовать `<NuxtIcon name="..." />`
- Размер задаётся через `font-size`, а не `width`/`height`
- Цвет задаётся через `color`, а не `fill`

### Swiper
- Использовать `breakpointsConfig` для управления инициализацией:
  ```ts
  const breakpointsConfig: SwiperOptions['breakpoints'] = {
    0: { enabled: false, columns: 2, slidesPerView: 2 },
    [BREAKPOINT_DESKTOP_MIN]: { enabled: true, columns: 3, slidesPerView: 3 },
  }
  ```
- На мобильных без swiper — CSS Grid `columns: 2`
- На десктопе swiper с навигацией

## Рефы

- Использовать `useTemplateRef` вместо `ref()` для DOM-элементов и компонентов
- Для Vue-компонентов приводить к `any` в конфигах Swiper (ref возвращает инстанс, не DOM)

## Композаблы

- `useScreen()` — возвращает `isMobile` и `isDesktop`
- `useScrollPin(trigger, pin)` — для пининга элементов при скролле

## Структура

```
frontend/
  assets/
    icons/          # SVG иконки для NuxtIcon
    images/         # статические изображения
    scss/
      helpers/      # mixins, functions, typography
      vars/         # цвета, breakpoints, layout
      shared/       # base, index
      vendors/      # swiper css и т.д.
  common/
    composables/    # useScreen, useScrollPin
    ui/             # VButton и другие UI-компоненты
    utils/          # утилиты
    variables/      # breakpoints.ts
  widgets/          # бизнес-компоненты
  pages/            # страницы
```

## Линтинг

- `yarn lint` — eslint + stylelint + types
- `yarn lint:fix` — автофикс stylelint и eslint
- Stylelint настроен через `@nuxtjs/stylelint-module`
- ESLint настроен через `@nuxt/eslint`
