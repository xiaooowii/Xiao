import React from "react";

const About = () => {
    return (
        <section id="about" className="about">
            <h1>About <span>Me</span></h1>
            <div className="about-content">
                <div className="about-img">
                    <img src="/images/xiao.jpg" alt="About" />
                </div>
                <div className="about-text">
                    <h3>3D Artist & Designer</h3>
                    <p>Hello, I’m <strong>John Angelo M. Marasigan</strong>, a fourth-year BSEMC-DAT student at Jose Rizal University. I specialize in 3D modeling, 2D/3D artwork, and digital experiences.</p>
                    <p>Skills: 3D modeling, texturing, digital art, animation, photography.</p>
                    <p>Tools: Blender, Photoshop, Illustrator, After Effects.</p>
                </div>
            </div>
        </section>
    );
};

export default About;
