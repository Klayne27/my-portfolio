// The colours of the site, in the order the button in the header goes through them.
// The button shows the label of the colour that is on now. The colours themselves are in styles/tokens.css and palettes.css.
export const palettes = [
  { id: 'lime', label: 'Try me' },
  { id: 'crimson', label: 'Try again?' },
  { id: 'ember', label: 'Another one?' },
  { id: 'yellow', label: 'How about this?' },
  { id: 'gold', label: 'OK, Last one' },
  // The last one leads back to the first.
  { id: 'navy', label: 'Start over' },
]

// Read out after the label, because the label alone does not say what the button does.
export const paletteHint = 'Changes the colours of the site'
