import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa6'
import Container from '../components/Container'

export default function NotFoundPage() {
  return (
    <div className="py-16">
      <Container>
        <div className="max-w-xl">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Page not found
          </h1>
          <p className="mt-3 text-white/70">
            The page you’re looking for doesn’t exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-neutral-950 hover:bg-white/90 transition"
          >
            Go home
            <FaArrowRight />
          </Link>
        </div>
      </Container>
    </div>
  )
}
