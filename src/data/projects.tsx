/**
 * Every project shown in the Projects section. To add one, see "Adding a
 * project" in the README: images first (with scripts/make-thumbs.sh), then an
 * entry here. Reuse existing tag names so the filter and the clickable hero
 * tech icons group projects correctly.
 */
export const projects = [
  {
    description: "GSAP • React • Interactive Cocktail Experience",
    title: "Awwwards-Style Cocktail Bar Website",
    tags: [
      "GSAP",
      "Vite",
      "ScrollTrigger",
      "React",
      "Tailwind CSS",
      "Animations",
      "UI/UX",
    ],
    src: "/assets/projectimages/cocktail-bar-project.webp",
    ctaText: "View Live",
    ctaLink: "https://gsap-cocktail-lab.vercel.app/",
    githubText: "GitHub",
    githubLink: "https://github.com/YaseenKannemeyer/gsap-cocktail-lab",
    content: () => (
      <p>
        A modern, animation-driven cocktail bar website built with GSAP and
        React, inspired by Awwwards-level design. This project focuses on
        creating a highly immersive user experience using smooth transitions,
        scroll-based storytelling, and dynamic UI interactions. <br />
        <br />
        The hero section features advanced text animations powered by SplitText,
        where each character animates individually with staggered timing and
        gradient styling. A scroll-controlled background video enhances the
        experience by syncing playback with user scroll, creating a cinematic
        effect. <br />
        <br />
        Throughout the site, parallax animations bring decorative elements like
        leaves to life, moving in opposite directions to create depth and
        motion. The cocktail menu is dynamically rendered and enhanced with
        subtle scroll interactions for a polished, responsive feel. <br />
        <br />
        <strong>Key features:</strong>
        <br />
        • Character-level text animations using GSAP SplitText
        <br />
        • Scroll-synced video playback with pinning effect
        <br />
        • Parallax leaf animations using ScrollTrigger
        <br />
        • Smooth staggered entrance animations for content
        <br />
        • Responsive animation behavior based on screen size
        <br />
        • Dynamic cocktail & mocktail menu rendering
        <br />
        • Modern UI with Tailwind CSS styling
        <br />
        <br />
        <strong>Core concepts learned:</strong>
        <br />
        1. GSAP fundamentals: gsap.to(), gsap.from(), gsap.timeline()
        <br />
        2. ScrollTrigger: pinning, scrubbing, and scroll-based animations
        <br />
        3. Text animation: SplitText for characters, words, and lines
        <br />
        4. Advanced timelines: sequencing and syncing animations
        <br />
        5. Video control: syncing playback with scroll position
        <br />
        6. Parallax effects: layered motion for depth
        <br />
        7. Responsive animation logic using media queries
        <br />
        8. React + GSAP integration with useGSAP and refs
        <br />
        9. Performance considerations for smooth animations
      </p>
    ),
  },
  {
    description: "Three.js • Tween.js • 3D Interactive Gallery",
    title: "3D Rotating Art Gallery",
    tags: ["Three.js", "Tween.js", "3D", "WebGL", "JavaScript"],
    src: "/assets/projectimages/3d-gallery-project.webp",
    ctaText: "View Live",
    ctaLink: "https://artwork-gallary.vercel.app/",
    githubText: "GitHub" as string | undefined,
    githubLink: "https://github.com/YaseenKannemeyer/Artwork-Gallary" as
      | string
      | undefined,
    content: () => (
      <p>
        A fully interactive 3D art gallery built with Three.js featuring six
        artworks arranged in a 360° circular layout. Users can navigate between
        artworks using raycast-enabled left/right arrows, while smooth tween.js
        animations handle rotation with quadratic easing. <br />
        <br />
        Each artwork is encased in a realistic gold frame, constructed with
        layered BoxGeometry and metallic MeshStandardMaterials to simulate true
        gallery frames. Museum-style plaques dynamically display the artwork's
        title, artist, year, and a short description, fading in and out as the
        gallery rotates. <br />
        <br />
        The gallery includes a mirror floor using Reflector for a polished
        aesthetic, dramatic overhead spotlighting for immersive lighting, and
        ambient fill for balance. <br />
        <br />
        <strong>Key features:</strong>
        <br />
        • Circular rotating gallery with 6 artworks
        <br />
        • Smooth tween.js transitions with Quadratic.InOut easing
        <br />
        • Gold ornate frames with realistic sheen
        <br />
        • Museum-style plaques with fading UI content
        <br />
        • Mirror floor for reflection and depth
        <br />
        • Raycasting navigation via 3D arrow buttons
        <br />
        • Spotlight lighting with ambient fill
        <br />
        <br />
        <strong>Original changes from tutorial:</strong>
        <br />
        • Redesigned frames with two-layer gold and inner bevel for depth
        <br />
        • Custom HTML plaques connected to 3D scene with opacity fade
        transitions
        <br />
        <br />
        <strong>Core concepts learned:</strong>
        <br />
        1. Three.js fundamentals: Scene, PerspectiveCamera, WebGLRenderer,
        setAnimationLoop
        <br />
        2. 3D objects & geometry: BoxGeometry, CircleGeometry,
        MeshStandardMaterial
        <br />
        3. Textures & image mapping: TextureLoader, sRGB color space
        <br />
        4. Scene graph & transformations: Object3D grouping, positioning,
        rotation
        <br />
        5. Lighting & realism: AmbientLight, SpotLight, material response
        <br />
        6. Advanced visual effects: Reflector for reflective floor, immersive
        depth
        <br />
        7. Interactivity: Raycaster for mouse click detection and navigation
        <br />
        8. Animations: tween.js for smooth gallery rotation with easing
        <br />
        9. UI + 3D integration: Dynamic plaques, opacity transitions
      </p>
    ),
  },
  {
    description: "Next.js • Framer Motion • TypeScript",
    title: "Framer Motion — React Animation Blog",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    src: "/assets/projectimages/framer-motion-project.webp",
    ctaText: "View Live",
    ctaLink: "https://framer-motion-react-beta.vercel.app/",
    githubText: "GitHub" as string | undefined,
    githubLink: "https://github.com/YaseenKannemeyer/framer-motion-react" as
      | string
      | undefined,
    content: () => (
      <p>
        An interactive animation blog built with Next.js that teaches React
        animation from the ground up using Framer Motion. Every concept is
        paired with a live demo so readers can instantly understand what the
        code produces. <br />
        <br />
        The blog covers 14 animation concepts — from basic entrance animations
        and easing curves to advanced topics like AnimatePresence, layout FLIP
        animations, and keyframe loops. Each section includes source code,
        interactive controls such as sliders and toggles, and annotated notes
        explaining the mental model behind each animation technique. <br />
        <br />
        Features include a scroll-spy sidebar navigation, animated gradient
        dividers, word-by-word hero animations, spring-based micro-interactions,
        and a fully responsive layout that adapts cleanly to mobile devices.
      </p>
    ),
  },
  {
    description: "Next.js • React Hooks Learning Platform",
    title: "How To React Hooks",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    src: "/assets/projectimages/hooks-project.webp",
    ctaText: "View Live",
    ctaLink: "https://how-to-react-hooks.vercel.app/",
    githubText: "GitHub" as string | undefined,
    githubLink: "https://github.com/YaseenKannemeyer/how-to-react-hooks" as
      | string
      | undefined,
    content: () => (
      <p>
        A visual, example-driven guide to mastering React hooks built with
        Next.js, TypeScript, and Framer Motion. Each hook has its own dedicated
        page explaining the mental model, common pitfalls, and includes a live
        interactive demo users can experiment with directly in the browser.
        <br />
        <br />
        The platform currently covers all 9 core React hooks from useState to
        useImperativeHandle, with more planned. It also serves as a showcase of
        modern frontend architecture featuring animated page transitions,
        responsive sidebar navigation with a mobile bottom sheet, and a
        consistent purple editorial design system.
      </p>
    ),
  },
  {
    description: "Java Swing • Apache Derby • Desktop App",
    title: "CampusCompanion",
    tags: ["Java", "Java Swing", "Apache Derby"],
    src: "/assets/projectimages/campus-companion.webp",
    ctaText: "GitHub",
    ctaLink: "https://github.com/YaseenKannemeyer/CampusCompanion",
    githubText: undefined as string | undefined,
    githubLink: undefined as string | undefined,
    content: () => (
      <p>
        A modern Java Swing desktop application designed to help students stay
        organized and productive. The application includes an interactive
        dashboard, timetable manager, grade calculator, and real-time
        notifications powered by an Apache Derby database. <br />
        <br />
        As Group Leader and Lead Front-End Designer, I coordinated development
        efforts and designed the main UI architecture to ensure a clean, modern,
        and user-friendly experience inspired by contemporary web design
        patterns.
      </p>
    ),
  },
  {
    description: "UI/UX Design • Figma • Mobile App Redesign",
    title: "MyCiTi Bus App — UX Redesign Case Study",
    tags: ["Figma", "UI/UX", "Mobile Design", "User Research"],
    src: "/assets/projectimages/myciti-redesign.webp",

    ctaText: "Prototype",
    ctaLink:
      "https://www.figma.com/proto/YYuOtxbjpZf5YxaIg5Gdql/MAF?node-id=0-1&t=jVuFhMHgyd9kqhmI-1",

    githubText: "Design File",
    githubLink:
      "https://www.figma.com/design/YYuOtxbjpZf5YxaIg5Gdql/MAF?node-id=375-2133&t=X9LMQMifEB9c97zZ-1",

    content: () => (
      <p>
        This project is a UX/UI redesign of the MyCiTi bus app, inspired by
        negative user feedback on the Google Play Store. Many users reported
        that the existing interface feels outdated, difficult to navigate, and
        unreliable — especially for daily commuters who depend on the app.{" "}
        <br />
        <br />
        The redesign focuses on improving usability, clarity, and overall user
        experience by introducing a modern, intuitive interface. Two key areas
        were prioritised: the dashboard and the About Us page. <br />
        <br />
        The dashboard was redesigned as the central hub of the app, giving users
        quick access to essential features such as live bus tracking, saved card
        details, and timetables. A major usability issue identified was the
        difficulty in saving and accessing MyCiTi cards. The current system
        requires repeated scanning, which is slow and often unreliable. This
        redesign introduces a secure method for saving or manually entering card
        details, making the process faster and more efficient. <br />
        <br />
        Another major improvement is live tracking. Due to frequent delays and
        breakdowns, commuters need accurate real-time updates. The redesigned
        dashboard places live tracking at the forefront, ensuring users always
        know where their bus is and when it will arrive. <br />
        <br />
        The About Us page, while a smaller feature, was also refined to improve
        transparency and trust. It provides clear information about services,
        company values, and support channels, helping users feel more confident
        in the system. <br />
        <br />
        Overall, this redesign aims to create a smoother, more reliable, and
        user-friendly experience tailored to the real needs of everyday
        commuters.
      </p>
    ),
  },
];

export type Project = (typeof projects)[number];

/** Every tag used by at least one project. */
export const projectTags = new Set(projects.flatMap((p) => p.tags));
