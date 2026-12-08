import { useRef } from "react";
import clsx from "clsx";

const HoverHeroText = () => {
  const containerRef = useRef(null);

  const sentences = [
    <>
      Hi, I'm{" "}
      <span className="text-blue-200 font-bold">Yaseen Kannemeyer</span>{" "}
    </>,
    "A full-stack developer based in Cape Town, South Africa, focused on front-end development and UI/UX design.",
    <>
      I build interfaces with{" "}
      <span className="text-blue-200 font-semibold">React</span>,{" "}
      <span className="text-blue-200 font-semibold">TypeScript</span> and{" "}
      <span className="text-blue-200 font-semibold">Tailwind CSS</span>. In my
      internship I&apos;m moving{" "}
      <span className="text-blue-200 font-semibold">C#</span> services to{" "}
      <span className="text-blue-200 font-semibold">.NET 10</span>, and in my
      own projects I ship{" "}
      <span className="text-blue-200 font-semibold">Spring Boot</span> APIs
      through <span className="text-blue-200 font-semibold">GitHub Actions</span>{" "}
      CI/CD. I love turning ideas into clean, interactive web experiences.
    </>,
  ];

  const sentenceClasses = [
    "text-neutral-400 font-semibold tracking-tight leading-tight " +
      "text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.75rem] " +
      "animate-float",
    "text-neutral-200 font-medium leading-relaxed max-w-3xl " +
      "text-[1.1rem] sm:text-[1.25rem] md:text-[1.4rem] lg:text-[1.6rem] xl:text-[1.75rem] " +
      "animate-float delay-100",
    "text-neutral-100 font-normal leading-relaxed max-w-3xl " +
      "text-[1rem] sm:text-[1.1rem] md:text-[1.2rem] lg:text-[1.3rem] xl:text-[1.4rem] " +
      "animate-float delay-200",
  ];

  return (
    <div
      ref={containerRef}
      className="
        relative
        w-full
        flex
        flex-col
        items-center
        justify-center
        overflow-visible
        gap-6
        px-4
        pt-4
      "
    >
      {sentences.map((sentence, index) => {
        // The name is the page's most important keyword, so the first line is
        // the single <h1>. Tailwind Preflight zeroes heading margins and
        // inherits font-size, so this renders identically to the old <p>.
        const Tag = index === 0 ? "h1" : "p";
        return (
          <Tag
            key={index}
            className={clsx("text-center max-w-4xl", sentenceClasses[index])}
          >
            {sentence}
          </Tag>
        );
      })}
    </div>
  );
};

export default HoverHeroText;
