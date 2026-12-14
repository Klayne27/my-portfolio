import { QRCodeSVG } from 'qrcode.react'
import { siteUrl } from '../../data/pages.js'
import { contact } from '../../data/site.js'

/* A QR code with the address of the site. Always dark on light, because many phones cannot read it the other way round. */
export default function SiteCode() {
  return (
    <div data-theme="light" className="size-full bg-surface-raised text-text-primary">
      <QRCodeSVG
        value={siteUrl}
        level="M"
        marginSize={3}
        title={contact.codeTitle}
        bgColor="transparent"
        fgColor="currentColor"
        className="block size-full"
      />
    </div>
  )
}
