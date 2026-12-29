/** Whether the visitor has paused the hero animations. Shared by everything that moves by itself. */
export const useMotionPaused = () => useState('motion-paused', () => false)
