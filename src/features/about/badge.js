import { about } from '../../data/site.js'

// The same proportions as the card in vendor/Lanyard.jsx.
const CARD = { width: 1024, height: 1440 }
const EDGE = 60
const PHOTO = { top: 168, height: 1000 }
// Long, so the band repeats it less than once and shows a single W.
const STRAP = { width: 1680, height: 250 }
// How far the W stands from the end that meets the card.
const STRAP_MARK = 380

const font = (size) => `600 ${size}px "Schibsted Grotesk Variable", sans-serif`

function draw({ width, height }, paint) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height })
  paint(canvas.getContext('2d'))
  return canvas.toDataURL('image/png')
}

const loadPhoto = async () => {
  const photo = new Image()
  photo.src = '/about/wayne-627.webp'
  await photo.decode()
  return photo
}

/*
 * Draws both sides of the card and the band, with the colours of the page. The card itself is always light,
 * like a real one, so `paper` comes from an element in the light theme.
 */
export async function drawBadge(paper) {
  const [photo] = await Promise.all([loadPhoto(), document.fonts.load(font(100))])
  const page = getComputedStyle(document.documentElement)
  const light = getComputedStyle(paper)
  const color = (name, from = page) => from.getPropertyValue(`--raw-${name}`).trim()
  const accent = color('accent')
  const onAccent = color('on-accent')

  const front = draw(CARD, (ctx) => {
    ctx.fillStyle = color('surface-raised', light)
    ctx.fillRect(0, 0, CARD.width, CARD.height)

    const width = CARD.width - EDGE * 2
    const scale = width / photo.width
    // A little off the top, because the photo is taller than its place.
    ctx.drawImage(photo, 0, 60, photo.width, PHOTO.height / scale, EDGE, PHOTO.top, width, PHOTO.height)

    ctx.fillStyle = color('text-primary', light)
    ctx.font = font(100)
    ctx.letterSpacing = '-3px'
    ctx.fillText(about.photoName, EDGE, 1290)
    ctx.fillStyle = color('text-muted', light)
    ctx.font = font(50)
    ctx.letterSpacing = '0px'
    ctx.fillText(about.photoRole, EDGE, 1370)
    ctx.fillStyle = accent
    ctx.fillRect(CARD.width - EDGE - 64, 1306, 64, 64)
  })

  const back = draw(CARD, (ctx) => {
    ctx.fillStyle = accent
    ctx.fillRect(0, 0, CARD.width, CARD.height)
    ctx.fillStyle = onAccent
    ctx.font = font(520)
    ctx.letterSpacing = '-20px'
    ctx.textAlign = 'center'
    ctx.fillText('W.', CARD.width / 2, 900)
  })

  const strap = draw(STRAP, (ctx) => {
    ctx.fillStyle = accent
    ctx.fillRect(0, 0, STRAP.width, STRAP.height)
    ctx.fillStyle = onAccent
    ctx.font = font(150)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('W.', STRAP.width - STRAP_MARK, STRAP.height / 2 + 8)
  })

  return { front, back, strap, accent, paper: color('surface-raised', light) }
}
