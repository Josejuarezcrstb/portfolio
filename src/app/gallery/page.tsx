import { Flex, Meta, Schema } from "@once-ui-system/core";
import GalleryView from "@/components/gallery/GalleryView";
import { about, baseURL, gallery, person } from "@/resources";
import styles from "@/components/animations.module.scss";

export async function generateMetadata() {
  const imageUrl = `/api/og/generate?title=${encodeURIComponent(gallery.title)}`;

  const metadata = {
    title: gallery.title,
    description: gallery.description,
    baseURL: baseURL,
    image: imageUrl,
    path: gallery.path,
  };
  return Meta.generate(metadata);
}

export default function Gallery() {
  return (
    <Flex className={styles.fadeInUp} maxWidth="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <GalleryView />
    </Flex>
  );
}
