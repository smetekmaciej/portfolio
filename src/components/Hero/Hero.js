import React from "react";
import gitImg from "../../Assets/images/git2.png";
import instaImg from "../../Assets/images/instagram.png";
import linkdImg from "../../Assets/images/linkedin.png";
import heroImg from "../../Assets/images/hero.jpg";
import "./Hero.css";

function Hero() {
  return (
    <>
      <section
        id="home"
        className="flex flex-col w-full min-h-screen relative py-28 bg-gray-100 pattern-hive-gray-300/50 pattern-hive-scale-[1]"
      >
        {/* container */}
        <div className="m-auto ">
          {/* content */}
          <div className="flex justify-center items-center h-75 p-12 gap-10 relative md:flex-col-reverse md:text-center">
            {/* hero-main */}
            <div className="flex justify-center text-left relative items-center">
              {/* hero text */}
              <div className="flex flex-col max-w-full relative md:flex-col md:text-center">
                <h1 className="text-gray-800 text-left text-7xl my-4 mt-8 leading-15 md:text-center md:text-5xl">
                  Front-End React Developer
                </h1>
                <p className="text-gray-500 text-lg p-1 font-medium leading-7">
                  Hey!, <br />
                  I'm Maciej Smetek, Front-end Developer based in Poland. 📍
                </p>
                <div className="flex gap-4 rounded w-8 py-2">
                  <img
                    className="hover:rounded-lg transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300"
                    src={gitImg}
                    alt="Logo"
                  />
                  <img
                    className=" hover:rounded-lg  transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300"
                    src={instaImg}
                    alt="Logo"
                  />
                  <img
                    className="hover:rounded-lg transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300"
                    src={linkdImg}
                    alt="Logo"
                  />
                </div>
              </div>
            </div>
            <img
              class="rounded-full w-72 h-72 r-50 animate-morph border-solid border-4 border-black"
              alt="profile-pic"
              src={heroImg}
            ></img>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
