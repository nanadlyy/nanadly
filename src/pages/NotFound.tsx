import { Seo } from '../components/shared/Seo'
import { ActionLink } from '../components/shared/Primitives'
import { CreativeOrnament } from '../components/shared/CreativeOrnament'

export default function NotFound() {
  return (
    <section className="paper-grain grid min-h-[80svh] place-items-center bg-softpink px-6 text-center">
      <Seo
        title="Page not found — Nanadly"
        description="This page could not be found."
      />
      <div>
        <CreativeOrnament
          name="asterisk"
          className="mx-auto h-14 w-14 text-cherry"
          float
          rotate={-14}
        />
        <p className="mt-8 font-display text-[clamp(4rem,18vw,11rem)] leading-none font-extrabold tracking-[-0.07em] text-cherry">
          404
        </p>
        <h1 className="mt-4 font-editorial text-[clamp(1.5rem,4vw,2.5rem)] italic">
          This page went exploring.
        </h1>
        <ActionLink to="/" variant="solid" className="mt-9">
          Back home
        </ActionLink>
      </div>
    </section>
  )
}
