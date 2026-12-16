import { BREAKPOINT_DESKTOP_MIN } from '../variables'

export function useScrollPin(
  triggerElement: Ref<HTMLDivElement | null | undefined>,
  pinElement: Ref<HTMLDivElement | null | undefined>,
) {
  const { $gsap, $ScrollTrigger } = useNuxtApp()

  const scrollTriggerInstance = ref()

  onMounted(() => {
    const mm = $gsap.matchMedia()
    const pageHeaderElement = document.querySelector('.page-header')

    mm.add(`(min-width: ${BREAKPOINT_DESKTOP_MIN}px)`, () => {
      scrollTriggerInstance.value = $ScrollTrigger.create({
        trigger: triggerElement.value,
        start: () => `top ${pageHeaderElement?.scrollHeight}`,
        end: () => {
          const pinHeight = pinElement.value?.scrollHeight ?? 0
          const headerHeight = pageHeaderElement?.scrollHeight ?? 0

          return `bottom ${pinHeight + headerHeight}`
        },
        pin: pinElement.value,
      })
    })
  })

  onUnmounted(() => {
    scrollTriggerInstance.value?.kill()
  })
}
