import Image from "next/image";
import Link from "next/link";
import wondersImages from "./wonders";

export default function Gallery() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white px-6 py-10">
      <h1 className="text-center text-3xl font-bold tracking-widest uppercase mb-10">
        7 Wonders of the World
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {wondersImages.map((wonder) => (
          <Link key={wonder.id} href={`/photos/${wonder.id}`}>
            <div className="relative overflow-hidden rounded-xl cursor-pointer group">
              <Image
                src={wonder.src}
                alt={wonder.name}
                placeholder="blur"
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 w-full px-4 py-3 bg-gradient-to-t from-black/80 to-transparent">
                <h2 className="text-sm font-semibold">{wonder.name}</h2>
                <p className="text-xs text-gray-400">{wonder.location}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}