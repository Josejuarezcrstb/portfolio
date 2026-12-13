import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import styles from "@/components/animations.module.scss";

export async function generateMetadata() {
  const imageUrl = `/api/og/generate?title=${encodeURIComponent(work.title)}`;

  const metadata = {
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: imageUrl,
    path: work.path,
  };
  return Meta.generate(metadata);
}

export default function Work() {
  return (
    <Column className={styles.fadeInUp} maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Projects />
    </Column>
  );
}
