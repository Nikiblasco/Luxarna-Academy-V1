import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="px-6 py-10 md:px-10">
      <h1 className="font-display text-3xl text-oxblood">This page doesn't exist</h1>
      <Link
        to="/"
        className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-oxblood px-5 text-porcelain transition active:scale-[0.97]"
      >
        Go to Home
      </Link>
    </section>
  )
}