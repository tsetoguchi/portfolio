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
  "Software and audio projects by Tao Seto: JUCE audio plugins, web apps, tools, and games.";

const PROJECTS = [
  {
    title: "LyricLike.com",
    href: "https://lyriclike.com/",
    image: LyricLike,
    description:
      "A lyric editor with a rhyme finder built in. Click any word for rhymes that match how it sounds, and the syllable counts and rhyme letters update as you type.",
    year: "2026",
    stack: ["JavaScript", "Cloudflare Pages + D1", "Durable Objects", "Capacitor (iOS)"],
  },
  {
    title: "airy",
    href: "https://github.com/tsetoguchi/airy",
    image: airyPoster,
    description:
      "A real-time oscilloscope audio plugin. Visually pleasing and has an adjustable zoom knob.",
    year: "2026",
    stack: ["C++", "JUCE DSP"],
  },
  {
    title: "Currently VST",
    href: "https://github.com/tsetoguchi/CurrentlyVST",
    image: CurrentlyVST,
    description:
      "Built for DAWs that give you no clear time display. It puts the playhead's timecode on screen and sizes itself to whatever resolution it lands on.",
    year: "2025",
    stack: ["C++", "JUCE", "AudioPlayHead API"],
  },
  {
    title: "Valolytics",
    href: "https://github.com/tsetoguchi/Valolytics",
    image: Valorant,
    description:
      "Point it at a VLR tournament's match pages and it scrapes the results, rates every team by ELO, and weighs a given matchup.",
    year: "2025",
    stack: ["Python", "selectolax", "pandas"],
  },
  {
    title: "The Slushie Machine",
    href: "https://github.com/tsetoguchi/The-Slushie-Machine",
    image: TheSlushieMachine,
    description:
      "An audio processing plugin that is comprised of a mysterious chain of effects. Heavily inspired by great sounding applications with simple GUIs.",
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
