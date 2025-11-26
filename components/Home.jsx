import React from "react";
import { Link } from "react-router-dom"; // <-- import Link

const Home = () => {
    return (
        <section className="home" id="home">
            <div className="home-left text-animate">
                <h1>Hi, I’m Marasigan, John Angelo M.</h1>
                <p>Transforming imagination into 3D worlds that inspire, connect, and captivate.</p>

                <div className="home-buttons">
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=john.angelo.marasigan@gmail.com&su=Hiring%20Inquiry&body=Hi%20John,%0A%0AI%20would%20like%20to%20discuss%20opportunities."
                        target="_blank"
                        className="btn btn-primary"
                    >
                        Hire Me
                    </a>

                    <Link to="/contact" className="btn btn-outline">Let’s Talk</Link>

                </div>

            </div>

            <div className="home-img">
                <img src="/images/xiao.jpg" alt="Profile"/>
            </div>
        </section>
    );
};

export default Home;
