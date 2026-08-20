import Head from "next/head";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getAllSlugs, getProjectBySlug } from "@/data/projects";

export default function ProjectPage({ project }) {
  return (
    <>
      <Head>
        <title>{`${project.title} | Harshit Srivastava`}</title>
        <meta name="description" content={project.tagline} />
      </Head>
      <Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
        <ProjectCaseStudy project={project} />
      </motion.main>
      <Footer />
    </>
  );
}

export function getStaticPaths() {
  return {
    paths: getAllSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return { notFound: true };
  }
  return { props: { project } };
}
