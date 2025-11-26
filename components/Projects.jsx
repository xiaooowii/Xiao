import React from "react";
import "./Projects.css";

const projectsData = {
    "3D Models": [
        "/images/3D/pinish.png",
        "/images/3D/ABIIII.png",
        "/images/3D/meiji.jpg",
        "/images/3D/phone.jpg"
    ],
    "2D Artworks": [
        "/images/2D/Train.png",
        "/images/2D/jeysi.png",
        "/images/2D/lotus.png",
        "/images/2D/cat.gif",
        "/images/2D/corrupt.png",
        "/images/2D/doc.png",
        "/images/2D/film.png",
        "/images/2D/people.png",
        "/images/2D/kid.jpg"
    ],
    "Photography": [
        "/images/Photography/B&W.jpg",
        "/images/Photography/Black and white.jpg",
        "/images/Photography/Fill the frame (1).jpg",
        "/images/Photography/Fill the Frame.jpg",
        "/images/Photography/Rule of thirds .jpg",
        "/images/Photography/Low key (1).jpg",
        "/images/Photography/Low key .jpg",
        "/images/Photography/cheese.png",
        "/images/Photography/High key.jpg"
    ]
};

const Projects = () => {
    return (
        <section id="projects" className="projects-section">
            <h1>Projects</h1>
            {Object.keys(projectsData).map((category) => (
                <div key={category} className="project-category">
                    <h2 className="category-title">{category}</h2>
                    <div className="masonry-grid">
                        {projectsData[category].map((imgSrc, index) => (
                            <div className="grid-item" key={index}>
                                <img src={imgSrc} alt={`${category} ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default Projects;
import "./Projects.css";

