import React from "react";

function AboutMe() {
  return (
    <>
      <section id="aboutme" className="">
        <div className=" px-4 max-w-full m-0 py-12">
          <div className="flex items-center flex-col m-5 py-12">
            <h3 className="py-4 text-2xl font-bold text-blue-500 ">ABOUT ME</h3>
            <p className="text-center text-gray-700 text-xl ">
              <span>
                Here you have more information about me, current activities and
                skills honing in on technology and programming
              </span>
            </p>
          </div>
          <div
            class="content"
            className="flex place-content-evenly flex flex-wrap md:flex-wrap-reverse gap-20"
          >
            <div class="content-detail shadow-lg p-8 bg-gray-100 rounded-md">
              <h4 className="font-semibold text-xl mb-4">
                Get to Know Me! <br />
              </h4>
              <p className="text-lg text-gray-500 w-80 ">
                Front-end Developer based in Poland 📍 Hey!, my name is Maciej,
                and I'm a Frontend Developer. My passion is to create and
                develop a clean UI/UX experience.
                <br />
                <br />
                My main stack currently is React/Next.js in combination with
                Tailwind CSS and Typescript.
              </p>
            </div>
            <div
              class="techstack"
              className="shadow-lg p-8 bg-gray-100 rounded-md"
            >
              <div className="flex justify-between flex-col h-70 w-80 font-semibold text-xl mb-4">
                <h3>Tech Stack</h3>
                <div className="flex justify-between">
                  <img
                    className="h-32 w-32 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300"
                    src="https://skillicons.dev/icons?i=html,css"
                    alt="skill-icon"
                  />
                  <img
                    className="h-32 w-32 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110  duration-300"
                    src="https://skillicons.dev/icons?i=js,ts"
                    alt="skill-icon"
                  />
                </div>
                <div className="flex justify-between">
                  <img
                    className="h-32 w-32 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110  duration-300"
                    src="https://skillicons.dev/icons?i=react,nextjs"
                    alt="skill-icon"
                  />
                  <img
                    className="h-32 w-32 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110  duration-300"
                    src="https://skillicons.dev/icons?i=tailwind,postgres"
                    alt="skill-icon"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
