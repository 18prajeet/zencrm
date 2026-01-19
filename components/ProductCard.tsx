import Link from 'next/link'

interface ProductCardProps {
  title: string
  description: string
  href: string
}

export default function ProductCard({
  title,
  description,
  href,
}: ProductCardProps) {
  return (
    <Link
      href={href}
      className="
        group relative rounded-2xl border border-white/10 
        bg-white/5 p-6 backdrop-blur-md
        transition-all duration-300
        hover:border-cyan-400/40 hover:bg-white/10
      "
    >
      <div className="flex h-full flex-col justify-between">
        
        <div>
          <h3 className="text-xl font-semibold text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm text-gray-400">
            {description}
          </p>
        </div>

        <span className="mt-6 text-sm text-cyan-400 group-hover:translate-x-1 transition-transform">
          View product →
        </span>

      </div>
    </Link>
  )
}
