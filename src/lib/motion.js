// The same values as the --duration-* and --ease-standard tokens, in the form Framer Motion needs.

export const ease = [0.2, 0.8, 0.2, 1]

export const duration = {
  feedback: 0.14,
  change: 0.24,
  scene: 0.42,
  reducedChange: 0.1,
}

// For things that follow the visitor's hand.
export const spring = {
  scroll: { stiffness: 700, damping: 53, restDelta: 0.001 },
  lean: { stiffness: 120, damping: 22 },
  cursor: { stiffness: 700, damping: 45, mass: 0.6 },
}
