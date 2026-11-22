declare module 'vue-typewriter-effect' {
  import type { DefineComponent } from 'vue'

  const VueTypewriterEffect: DefineComponent<
    Record<string, unknown>,
    Record<string, unknown>,
    unknown
  >

  export default VueTypewriterEffect
}