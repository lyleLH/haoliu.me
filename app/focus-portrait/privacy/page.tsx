import { genPageMetadata } from 'app/seo'
import { Container } from '~/components/ui/container'
import { Link } from '~/components/ui/link'
import { PageHeader } from '~/components/ui/page-header'

const title = 'Focus Portrait Privacy Policy'
const description =
  'Focus Portrait edits photos on your device. The app does not upload your photos or edits to the developer.'

export const metadata = genPageMetadata({ title, description })

export default function FocusPortraitPrivacyPolicyPage() {
  return (
    <Container className="pt-4 lg:pt-12">
      <PageHeader
        title={title}
        description={description}
        className="border-b border-gray-200 dark:border-gray-700"
      />
      <article className="prose py-5 dark:prose-invert lg:prose-lg md:py-10">
        <h2>Choosing and editing a photo</h2>
        <p>
          Focus Portrait reads the image you choose in the system photo picker. It uses Apple’s
          Vision framework on your device to find people in the photo and separate them from the
          background. Brush strokes and color changes are applied on your device.
        </p>
        <h2>Saving and sharing</h2>
        <p>
          <strong>Save a copy</strong> requests permission to add photos to your library. It saves
          the edited image as a new JPEG and leaves the original unchanged.
        </p>
        <p>
          <strong>Share</strong> opens the system share sheet with the edited JPEG. You choose the
          destination. If you send the image to another app or service, that destination handles it
          under its own privacy policy.
        </p>
        <h2>Free exports</h2>
        <p>
          The app stores weekly counts of successful free exports in its local settings to calculate
          how many you have left. These counts do not include the photos themselves.
        </p>
        <h2>Purchases through Apple</h2>
        <p>
          Apple processes the optional one-time purchase. Focus Portrait uses Apple’s StoreKit to
          look up the price, check whether you have unlocked unlimited exports, and restore
          purchases. These steps may connect to Apple. The app uses transaction details, including
          the product and transaction IDs and revocation status, to verify access. It does not send
          photos as part of a purchase or restoration.
        </p>
        <h2>Analytics and tracking</h2>
        <p>
          Focus Portrait does not track you or include third-party advertising or analytics SDKs.
        </p>
        <h2>Questions</h2>
        <p>
          For privacy questions, contact the developer through the{' '}
          <Link href="/about">About page</Link>. For help using the app, visit{' '}
          <Link href="/focus-portrait/support">Focus Portrait Support</Link>.
        </p>
      </article>
    </Container>
  )
}
