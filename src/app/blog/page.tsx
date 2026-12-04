import type { Metadata } from "next";
import { posts } from "@/lib/blog";
import { CtaBand, PageHero } from "@/components/ui";
import { images } from "@/lib/images";
import { BlogList } from "./BlogList";

export const metadata: Metadata = {
  title: "Blog : conseils en marketing digital, sites web et entrepreneuriat",
  description:
    "Conseils pratiques de Digit Nexus sur le marketing digital, les réseaux sociaux, les sites web, l'IA et l'entrepreneuriat en Afrique.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Conseils pour <span className="text-grad">grandir en ligne</span></>}
        text="Des idées pratiques sur le marketing digital, les réseaux sociaux, les sites web, l'IA et l'entrepreneuriat."
        photo={images.blogHero}
      />
      <section className="section">
        <div className="container">
          <BlogList posts={posts} />
        </div>
      </section>
      <CtaBand eyebrow="Un sujet manque ?" title="Posez-nous votre question" text="Elle peut devenir le prochain article." />
    </>
  );
}
