import { useNavigate } from "react-router-dom";
import projects from "../../data/projects";
import "./Projects.css";
import { motion } from "framer-motion";

export default function Projects() {
  const navigate = useNavigate();

  // animation للـ container (يخلّي الكروت تظهر واحدة واحدة)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // animation لكل كارت
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="Collection" className="projects-section">
      <div className="container">

        {/* TITLE */}
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Collection
        </motion.h2>

        {/* GRID */}
        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          {projects.map((p) => (
            <motion.div
              key={p.id}
              className="project-card"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate(`/project/${p.id}`)}
            >

              <div className="img-wrapper">
                <img src={p.images[0]} alt={p.name} />
                <div className="overlay"></div>
              </div>

              <div className="project-info">
                <h3>{p.name}</h3>
                <p>{p.description}</p>

                <div className="bottom">
                  <span className="price">${p.price}</span>
                  <span className="view">View Details →</span>
                </div>
              </div>

            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}