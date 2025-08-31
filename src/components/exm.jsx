import React, { useEffect } from "react";
import Projects from "../components/project/Projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

function Project() {
  const projects = [
    {
      image1: "https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/Opto_Reseau_Brand/opto_thumbnail2-1280x960.jpg",
    },
    {
      image1: "https://k72.ca/uploads/caseStudies/COUP_FUMANT/CF_thumbnail-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg",
    },
    {
      image1: "https://k72.ca/uploads/caseStudies/BEST/BEST_site_menu_Thumbnail-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg",
    },
    {
      image1: "https://k72.ca/uploads/caseStudies/SollioAg/thumbnailimage_SollioAg-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg",
    },
    {
      image1: "https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/FRUITE/Fruite_thumbnail_bbq-1280x960.jpg",
    },
    {
      image1: "https://k72.ca/uploads/caseStudies/PME-MTL/PME-MTL_Thumbnail-1280x960.jpg",
      image2: "https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg",
    },
  ];

  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    const imgs = document.querySelectorAll(".project-img");

    imgs.forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 0.7, opacity: 0.5 },
        {
          scale: 1,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: img,
            start: "top 80%",
            end: "top 40%",
            scrub: true,
            // markers: true, // debug
          },
        }
      );
    });
  }, []);

  return (
    <div>
      <div className="p-2 bg-white pt-[45vh]">
        <h2 className="font-[font2] uppercase text-black text-[12vw]">
          project
        </h2>
      </div>

      <div className="lol font-[font1] -mt-20">
        {projects.map((elem, idx) => (
          <div
            key={idx}
            className="hero w-full text-white p-3 flex gap-5 h-[500px] bg-white"
          >
            {/* Add className="project-img" to target the images */}
            <Projects image1={elem.image1} image2={elem.image2} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
