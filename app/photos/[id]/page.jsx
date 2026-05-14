import Image from "next/image";
import Link from "next/link";
import wondersImages from "../../wonders";

export default async function PhotoPage({ params }) {
    const { id } = await params; // 👈 await params in Next.js 15

    const wonder = wondersImages.find((w) => w.id === id);

    return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center px-6 py-10">

            <div className="max-w-3xl w-full">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-block mb-6 text-sm text-gray-400 hover:text-white transition"
                >
                    ← Back to Gallery
                </Link>

                {/* Photo */}
                <div className="rounded-2xl overflow-hidden">
                    <Image
                        src={wonder.src}
                        alt={wonder.name}
                        placeholder="blur"
                        className="w-full object-cover"
                    />
                </div>

                {/* Info */}
                <div className="mt-6 space-y-1">
                    <h1 className="text-2xl font-bold tracking-wide">{wonder.name}</h1>
                    <p className="text-gray-400 text-sm">{wonder.location}</p>
                    <p className="text-gray-600 text-xs pt-2">{wonder.photographer}</p>
                </div>
            </div>

        </div>
    );
}