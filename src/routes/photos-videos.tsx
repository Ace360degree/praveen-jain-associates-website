import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Image } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";
import { getCMSPhotosVideosPage } from "@/services/cmsApi";
import type { PhotosVideosContent, PhotosVideosItem } from "@/types/photosVideos";
import capraveenjain from "@/assets/capraveenjain.webp";
import staff from "@/assets/staff.webp";
import outsideoffice from "@/assets/outsideoffice.webp";

const DEFAULT_PHOTOS_VIDEOS_CONTENT: PhotosVideosContent = {
  heading: "Photos & Videos",
  description: "Meet our founder, our team, and our office.",
  items: [
    {
      id: "founder-photo",
      kind: "photo",
      title: "CA Praveen Jain",
      caption: "Founder & Lead Consultant",
      src: capraveenjain,
      altText: "CA Praveen Jain"
    },
    {
      id: "team-photo",
      kind: "photo",
      title: "Our Team",
      caption: "Our team of professionals at work.",
      src: staff,
      altText: "Praveen J & Associates team in the office"
    },
    {
      id: "office-photo",
      kind: "photo",
      title: "Our Office",
      caption: "Visit us at our Mumbai office.",
      src: outsideoffice,
      altText: "Praveen J & Associates office"
    },
    {
      id: "firm-intro-video",
      kind: "video",
      title: "Firm Introduction",
      caption: "Watch the introduction video from our homepage.",
      src: "https://www.youtube.com/embed/bpllR6l2A5s?si=EOZ4d4GvSjsPz4yj",
      altText: ""
    }
  ]
};

const isDirectVideoFile = (item: PhotosVideosItem) => {
  try {
    return /\.(mp4|webm|ogg)$/i.test(new URL(item.src).pathname);
  } catch {
    return false;
  }
};

export const Route = createFileRoute("/photos-videos")({
  loader: async () => getCMSPhotosVideosPage(),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.meta_title?.trim() || "Photos & Videos - Praveen J & Associates" },
      {
        name: "description",
        content: loaderData?.meta_description?.trim() || "Photos and videos from Praveen J & Associates."
      }
    ],
    links: [{ rel: "canonical", href: "/photos-videos" }]
  }),
  component: PhotosVideosPage
});

function MediaItem({ item }: { item: PhotosVideosItem }) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="aspect-[4/3] bg-muted">
        {item.kind === "photo" ? (
          <img
            src={item.src}
            alt={item.altText}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : isDirectVideoFile(item) ? (
          <video
            src={item.src}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={item.title}
          />
        ) : (
          <iframe
            src={item.src}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full border-0"
          />
        )}
      </div>
      <div className="p-5">
        <h2 className="font-display text-lg font-bold text-ink">{item.title}</h2>
        {item.caption && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.caption}</p>}
      </div>
    </article>
  );
}

function PhotosVideosPage() {
  const page = Route.useLoaderData();
  const content = page?.blocks_json[0].data ?? DEFAULT_PHOTOS_VIDEOS_CONTENT;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-gradient-to-br from-brand/5 via-white to-brand/5 py-16 lg:py-20">
          <div className="container mx-auto max-w-5xl px-4 text-center">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
              <Image className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-bold text-ink md:text-5xl">{content.heading}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{content.description}</p>
          </div>
        </section>

        <section className="bg-muted/20 py-12 sm:py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {content.items.map((item) => (
                <MediaItem key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="container mx-auto px-4 text-center">
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-red px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Talk to our team <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
