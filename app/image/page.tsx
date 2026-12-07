import Image from "next/image";
import photo from "../../public/sample.jpg";
import { PageHeader, Code } from "../components/ui";

export default function ImagePage() {
  return (
    <div>
      <PageHeader badge="Image · optimized on the server" title="Optimized image">
        The original is a large JPEG in <Code>public/</Code>. Next.js resizes it for
        your screen, converts it to WebP or AVIF, and caches the result on disk.
      </PageHeader>
      <figure className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
        <Image
          src={photo}
          alt="Layered purple mountains under a pale sun at dusk"
          placeholder="blur"
          sizes="(max-width: 896px) 100vw, 848px"
          className="h-auto w-full"
        />
        <figcaption className="px-5 py-3 text-sm text-stone-500">
          Original: {photo.width} × {photo.height} JPEG, served through{" "}
          <Code>/_next/image</Code>
        </figcaption>
      </figure>
    </div>
  );
}
