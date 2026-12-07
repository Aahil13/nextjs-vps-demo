import { Suspense } from "react";
import { io } from "next/cache";
import { ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3, bucket } from "@/lib/s3";
import { uploadFile } from "./actions";
import { SubmitButton } from "./SubmitButton";
import { PageHeader } from "../components/ui";

export default function UploadsPage() {
  return (
    <div>
      <PageHeader badge="Storage · UpCloud Object Storage" title="Uploads">
        Files go straight to Object Storage, not the server&apos;s disk, so they
        survive deploys and server rebuilds. The bucket is private, and each image
        is shown through a signed link that expires after an hour.
      </PageHeader>

      <form
        action={uploadFile}
        className="mb-10 flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-stone-300 bg-white p-5"
      >
        <input
          type="file"
          name="file"
          accept="image/*"
          required
          className="flex-1 text-sm text-stone-600 file:mr-4 file:rounded-lg file:border-0 file:bg-stone-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-stone-800 hover:file:bg-stone-200"
        />
        <SubmitButton />
        <p className="w-full text-xs text-stone-500">Images up to 10 MB.</p>
      </form>

      <Suspense
        fallback={<p className="text-sm text-stone-500">Loading files...</p>}
      >
        <FileList />
      </Suspense>
    </div>
  );
}

async function FileList() {
  await io();
  const { Contents = [] } = await s3.send(
    new ListObjectsV2Command({ Bucket: bucket })
  );
  if (Contents.length === 0) {
    return <p className="text-sm text-stone-500">No files yet. Upload the first one.</p>;
  }

  const sorted = [...Contents].sort(
    (a, b) => (b.LastModified?.getTime() ?? 0) - (a.LastModified?.getTime() ?? 0)
  );

  const files = await Promise.all(
    sorted.map(async (obj) => ({
      key: obj.Key!,
      name: obj.Key!.replace(/^\d+-/, ""),
      size: obj.Size ?? 0,
      url: await getSignedUrl(
        s3,
        new GetObjectCommand({ Bucket: bucket, Key: obj.Key! }),
        { expiresIn: 3600 }
      ),
    }))
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {files.map((f) => (
        <a
          key={f.key}
          href={f.url}
          className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.url} alt={f.name} className="aspect-video w-full bg-stone-100 object-cover" />
          <div className="px-4 py-3">
            <div className="truncate text-sm font-medium">{f.name}</div>
            <div className="text-xs text-stone-500">{(f.size / 1024).toFixed(0)} KB</div>
          </div>
        </a>
      ))}
    </div>
  );
}
