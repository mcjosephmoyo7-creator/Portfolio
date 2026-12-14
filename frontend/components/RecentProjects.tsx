"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  return (
    <div id="projects" className="py-20">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-purple">recent projects</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => (
          <div
            className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <PinContainer
              title={
                "linkType" in item && item.linkType === "repository"
                  ? "View GitHub repo"
                  : "Visit live site"
              }
              href={item.link}
              containerClassName="py-2"
            >
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <Image src="/bg.png" alt="" fill className="object-cover" />
                </div>
                {"imageLayout" in item && item.imageLayout === "portrait" ? (
                  <Image
                    src={item.img}
                    alt={`${item.title} preview`}
                    fill
                    sizes="(max-width: 640px) 45vw, 160px"
                    className="z-10 object-contain p-3 sm:p-4"
                  />
                ) : (
                  <Image
                    src={item.img}
                    alt={`${item.title} preview`}
                    width={300}
                    height={200}
                    className="z-10 absolute bottom-0 object-contain"
                  />
                )}
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {item.title}
              </h1>

              <p
                className="lg:text-base lg:font-normal font-light text-sm leading-relaxed line-clamp-3"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <Image src={icon} alt="icon5" width={24} height={24} className="p-2" />
                    </div>
                  ))}
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm md:text-base text-purple font-medium hover:gap-3 transition-all"
                >
                  <FaArrowRight className="text-purple/80" />
                  <span>
                    {"linkType" in item &&
                    item.linkType === "repository"
                      ? "View GitHub repo"
                      : "View project"}
                  </span>
                </a>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
