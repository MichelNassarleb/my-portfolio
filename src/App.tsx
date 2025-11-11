import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import './App.css';

interface Project {
  title: string;
  description: string;
  images: string[];
}

function App() {
  // Dynamically import all images from each project folder
  const tipiImages = [
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.44.jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.45 (1).jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.45 (3).jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.45 (4).jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.45 (5).jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.45.jpeg'),
    require('./images/tipi/WhatsApp Image 2025-11-11 at 17.42.46.jpeg'),
  ];

  const idebidakImages = [
    require('./images/idebidak/WhatsApp Image 2025-11-11 at 17.37.39 (1).jpeg'),
    require('./images/idebidak/WhatsApp Image 2025-11-11 at 17.37.39 (2).jpeg'),
    require('./images/idebidak/WhatsApp Image 2025-11-11 at 17.37.39 (3).jpeg'),
    require('./images/idebidak/WhatsApp Image 2025-11-11 at 17.37.39 (4).jpeg'),
    require('./images/idebidak/WhatsApp Image 2025-11-11 at 17.37.39 (5).jpeg'),
  ];

  const furrbudImages = [
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.36.18.jpeg'),
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.36.19 (2).jpeg'),
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.36.19 (3).jpeg'),
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.37.38 (1).jpeg'),
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.37.38.jpeg'),
    require('./images/furrbud/WhatsApp Image 2025-11-11 at 17.37.39.jpeg'),
  ];

  const elloImages = [
    require('./images/ello/WhatsApp Image 2025-11-11 at 18.06.27.jpeg'),
    require('./images/ello/WhatsApp Image 2025-11-11 at 18.06.28 (1).jpeg'),
    require('./images/ello/WhatsApp Image 2025-11-11 at 18.06.28.jpeg'),
    require('./images/ello/WhatsApp Image 2025-11-11 at 18.06.29.jpeg'),
    require('./images/ello/WhatsApp Image 2025-11-11 at 18.06.30.jpeg'),
  ];

  const projects: Project[] = [
    {
      title: "Tipi",
      description: "Trainer to trainee mobile app, with video call on webrtc, real time biometrics from health app & in-app payment",
      images: tipiImages
    },
    {
      title: "Idebidak",
      description: "Made for people who left their homes because of the war to get help from the community",
      images: idebidakImages
    },
    {
      title: "Furrbud",
      description: "Pet adoption platform with an ecommerce shop",
      images: furrbudImages
    },
    {
      title: "Ello",
      description: "Teacher to student app with student to teacher chat & in-app payment through whish",
      images: elloImages
    },
  ];

  return (
    <div className="App">
      <Hero />
      <ProjectsList projects={projects} />
    </div>
  );
}

const Hero: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  return (
    <motion.section
      className="hero"
      style={{ opacity, scale }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Michel Nassar
        </motion.h1>

        <motion.div
          className="hero-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.span
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="gradient-text"
          >
            Full Stack Developer
          </motion.span>
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Crafting beautiful, functional digital experiences with modern technologies
        </motion.p>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="scroll-arrow"></div>
      </motion.div>
    </motion.section>
  );
};

interface ProjectsListProps {
  projects: Project[];
}

const ProjectsList: React.FC<ProjectsListProps> = ({ projects }) => {
  return (
    <section className="projects-section">
      <motion.h2
        className="projects-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Featured Projects
      </motion.h2>
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div
        className="project-content"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
      >
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </motion.div>

      <motion.div
        className="images-container"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
      >
        <div className="images-scroll">
          {project.images.map((image, imgIndex) => (
            <motion.div
              key={imgIndex}
              className="image-wrapper"
              whileHover={{ scale: 1.05, zIndex: 10 }}
              transition={{ duration: 0.3 }}
            >
              <img src={image} alt={`${project.title} ${imgIndex + 1}`} />
              <motion.div
                className="image-overlay"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default App;
