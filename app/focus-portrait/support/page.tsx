import { genPageMetadata } from 'app/seo'
import { Container } from '~/components/ui/container'
import { Link } from '~/components/ui/link'
import { PageHeader } from '~/components/ui/page-header'

const title = 'Focus Portrait Support'
const description = 'Keep people in color and turn the background black and white. Editing is free.'

export const metadata = genPageMetadata({ title, description })

export default function FocusPortraitSupportPage() {
  return (
    <Container className="pt-4 lg:pt-12">
      <PageHeader
        title={title}
        description={description}
        className="border-b border-gray-200 dark:border-gray-700"
      />
      <article className="prose py-5 dark:prose-invert lg:prose-lg md:py-10">
        <h2>How do I adjust the effect?</h2>
        <p>
          Tap <strong>Choose photo</strong>. Focus Portrait tries to keep people in color
          automatically. If it misses someone, select <strong>Color</strong> and paint over them
          with one finger. Use <strong>B&amp;W</strong> to remove color from the background. Adjust
          the brush size with the slider and use two fingers to move or zoom.
        </p>
        <p>
          Tap <strong>Invert</strong> to swap the color and black-and-white areas. Tap{' '}
          <strong>Original</strong> to compare, then <strong>Show edit</strong> to continue editing.
        </p>
        <h2>How many photos can I save for free?</h2>
        <p>
          You get three free exports each week. Saves and shares count toward the same limit. For
          example, after two saves and one share, you can still edit for free. Your next three
          exports become available on Monday at midnight (00:00 local time).
        </p>
        <p>
          Only successful exports count. A failed save or a canceled share uses no credit. Tap the
          export balance in the editor to see purchase options.
        </p>
        <h2>Why can’t I save a copy?</h2>
        <p>
          <strong>Save a copy</strong> adds a new photo without changing the original. If access was
          denied, allow Focus Portrait to add photos in Settings. If saving still fails, check your
          available storage. You can also tap <strong>Share</strong> to choose another destination.
        </p>
        <h2>How do I unlock unlimited exports?</h2>
        <p>
          On the starting screen, tap <strong>Unlimited exports &amp; restore purchases</strong>.
          Tap <strong>Unlock once</strong> next to the price and confirm the purchase with Apple.
          This is a one-time purchase with no subscription.
        </p>
        <h2>Already purchased?</h2>
        <p>
          Open <strong>Unlimited exports &amp; restore purchases</strong> and tap{' '}
          <strong>Restore purchases</strong>. You can also open this panel from the export balance
          in the editor. If the app cannot verify your purchase, check your connection and tap{' '}
          <strong>Check again</strong>.
        </p>
        <h2>Still need help?</h2>
        <p>
          Contact the developer through the <Link href="/about">About page</Link>. Include your
          device model, system version, and what happened. You don’t need to send your photo.
        </p>
        <p>
          <Link href="/focus-portrait/privacy">Focus Portrait Privacy Policy</Link>
        </p>
      </article>
    </Container>
  )
}
