"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
  I'm a{" "}
  <span className="font-medium">DevOps Engineer</span> based in{" "}
  <span className="font-medium">Gilgit-Baltistan, Pakistan</span>. I
  started out learning the fundamentals of{" "}
  <span className="font-medium">Linux, Git, and shell scripting</span>,
  and grew that into hands-on experience with{" "}
  <span className="italic">containers, CI/CD, and cloud infrastructure</span>.
  My core stack is{" "}
  <span className="font-medium">
    Linux, Docker, Kubernetes, AWS, Jenkins, and Terraform
  </span>
  . I enjoy automating things that used to be done by hand, and I'm
  always looking to sharpen my skills around{" "}
  <span className="font-medium">CI/CD pipelines and monitoring</span>. I
  am currently looking for a{" "}
  <span className="font-medium">full-time position</span> as a DevOps
  Engineer.
</p>

<p>
  <span className="italic">When I'm not working</span>, I enjoy{" "}
  learning new tools and reading up on{" "}
  <span className="font-medium">cloud and infrastructure trends</span>.
  I'm currently sharpening my skills in{" "}
  <span className="font-medium">Kubernetes and Terraform</span>.
</p>
    </motion.section>
  );
}
