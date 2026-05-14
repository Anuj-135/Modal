"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import wondersImages from "../../../wonders";
import { use } from "react";

export default function PhotoModal({ params }) {
    const router = useRouter();
    const { id } = use(params); // 👈 use() for params in client components

    const wonder = wondersImages.find((w) => w.id === id);

    return (
        // Backdrop — clicking outside closes the modal
        <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={() => router.back()}
        >
            {/* Modal Card — stop click from bubbling to backdrop */}
            <div
                className="relative bg-neutral-900 rounded-2xl overflow-hidden max-w-2xl w-full mx-4 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={() => router.back()}
                    className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-black text-white rounded-full w-8 h-8 flex items-center justify-center transition"
                >
                    ✕
                </button>

                {/* Photo */}
                <Image
                    src={wonder.src}
                    alt={wonder.name}
                    placeholder="blur"
                    className="w-full object-cover max-h-[70vh]"
                />

                {/* Info */}
                <div className="px-6 py-4 space-y-1">
                    <h2 className="text-white text-xl font-bold">{wonder.name}</h2>
                    <p className="text-gray-400 text-sm">{wonder.location}</p>
                    <p className="text-gray-600 text-xs pt-1">{wonder.photographer}</p>
                </div>
            </div>
        </div>
    );
}