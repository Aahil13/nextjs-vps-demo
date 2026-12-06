import { Suspense } from "react";
import { io } from "next/cache";
import { ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3, bucket } from "@/lib/s3";
import { uploadFile } from "./actions";

export default function UploadsPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Uploads</h1>
      <form action={uploadFile}>
        <input type="file" name="file" accept="image/*" required />
        <button type="submit">Upload</button>
      </form>
      <Suspense fallback={<p>Loading files...</p>}>
        <FileList />
      </Suspense>
    </main>
  );
}

async function FileList() {
  await io();
  const { Contents = [] } = await s3.send(
    new ListObjectsV2Command({ Bucket: bucket })
  );
  if (Contents.length === 0) return <p>No files yet.</p>;

  const files = await Promise.all(
    Contents.map(async (obj) => ({
      key: obj.Key!,
      url: await getSignedUrl(
        s3,
        new GetObjectCommand({ Bucket: bucket, Key: obj.Key! }),
        { expiresIn: 3600 }
      ),
    }))
  );

  return (
    <ul>
      {files.map((f) => (
        <li key={f.key}>
          <a href={f.url}>{f.key}</a>
        </li>
      ))}
    </ul>
  );
}