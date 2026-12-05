import Image from "next/image";
import photo from "../../public/sample.jpg";

export default function ImagePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Image page</h1>
      <Image
        src={photo}
        alt="Sample photo"
        placeholder="blur"
        style={{ width: "100%", height: "auto", maxWidth: 800 }}
      />
    </main>
  );
}