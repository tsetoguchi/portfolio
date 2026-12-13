import { Fragment } from "react";
import { Helmet } from "react-helmet-async";

import airyPoster from "../../../assets/projects/airy-poster.jpg";
import CurrentlyVST from "../../../assets/projects/currentlyvst.webp";
import Valorant from "../../../assets/projects/valorant.webp";
import TheSlushieMachine from "../../../assets/projects/the_slushie_machine.webp";
import LyricLike from "../../../assets/projects/lyriclike.webp";
import styles from "./ProjectsV2.module.css";

const PAGE_TITLE = "Projects · tao seto";
const PAGE_URL = "https://taoseto.com/projects";
const PAGE_DESCRIPTION =
  "Software and audio projects by Tao Seto, including JUCE audio plugins, a songwriting web app and a Valorant stats tool.";

const PROJECTS = [
  {
    title: "LyricLike.com",
    href: "https://lyriclike.com/",
    image: LyricLike,
    // Wider than the 2:1 frame; anchor left so the crop spares the logo.
    imagePosition: "left center",
    description:
      "A rhyme finder for writing lyrics. Six kinds of rhyme, syllable counts and scheme analysis, all updating as you type.",
    year: "2026",
    stack: ["JavaScript", "Cloudflare Pages + D1"],
  },
  {
    title: "airy",
    href: "https://github.com/tsetoguchi/airy",
    image: airyPoster,
    description:
      "A real-time oscilloscope audio plugin. It draws the waveform as the audio plays, and a knob lets you zoom in and out.",
    year: "2026",
    stack: ["C++", "JUCE DSP"],
  },
  {
    title: "Currently VST",
    href: "https://github.com/tsetoguchi/CurrentlyVST",
    image: CurrentlyVST,
    description:
      "A plugin for DAWs that don't have a clear time display. It puts the playhead's timecode on screen and resizes to fit your screen resolution.",
    year: "2025",
    stack: ["C++", "JUCE", "AudioPlayHead API"],
  },
  {
    title: "Valolytics",
    href: "https://github.com/tsetoguchi/Valolytics",
    image: Valorant,
    description:
      "Give it a VLR tournament's match pages and it scrapes the results, rates every team by ELO, and predicts how a given matchup goes.",
    year: "2025",
    stack: ["Python", "selectolax", "pandas"],
  },
  {
    title: "The Slushie Machine",
    href: "https://github.com/tsetoguchi/The-Slushie-Machine",
    image: TheSlushieMachine,
    description:
      "An effects plugin that runs your audio through a chain of chorus, delay, filtering, distortion, widening and a limiter. Five knobs control the whole chain, since we wanted it simple to use.",
    year: "2023",
    stack: ["C++", "JUCE DSP", "VST3"],
  },
];

export const ProjectsV2 = () => {
  return (
    <section className={styles.container}>
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
      </Helmet>

      <div className={styles.content}>
        <header className={styles.pageHeader}>
          <h1 className={styles.pageHeading}>Projects</h1>
        </header>

        <div className={styles.projects}>
          {PROJECTS.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.project}
            >
              <div className={styles.media}>
                {/* The title below already names the link, so the image stays
                    silent rather than repeating it. */}
                <img
                  src={project.image}
                  alt=""
                  className={styles.projectImage}
                  style={{ objectPosition: project.imagePosition }}
                  loading="lazy"
                />
              </div>
              <div className={styles.projectText}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <p className={styles.projectMeta}>
                  <span>{project.year}</span>
                  <span className={styles.projectStack}>
                    {project.stack.map((tech, index) => (
                      <Fragment key={tech}>
                        {/* Spacing alone separates the entries on screen; the
                            hidden comma keeps the link's name from running
                            them together as one word. */}
                        {index > 0 && <span className={styles.visuallyHidden}>, </span>}
                        <span>{tech}</span>
                      </Fragment>
                    ))}
                  </span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsV2;
