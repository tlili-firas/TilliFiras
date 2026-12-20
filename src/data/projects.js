// To add a project: add one object here. Nothing else to touch.
//  - images:    first one is the card thumbnail, all of them go in the modal slider
//  - liveUrl:   null  -> "Coming soon" in the modal
//  - githubUrl: null  -> "Coming soon" in the modal
//  - details:   optional longer text for the modal (falls back to `description`)
export const projects = [
  {
    id: "smart-notes",
    title: "Smart Notes",
    description:
      "A note-taking web application with AI-powered features.",
    details:"SmartNotes is a full-stack note-taking web application built for students and professionals. It allows users to create, organize, and manage their notes through a clean and modern interface. Notes can be grouped into folders, pinned for quick access, and tagged for better organization. The app also features AI-powered capabilities such as automatic note summarization and related notes suggestions, helping users connect ideas and study more efficiently. Built with React on the frontend and Spring Boot on the backend, SmartNotes combines a smooth user experience with a robust and scalable architecture.",
    images: ["/media/smart-notes.png"],
    tech: ["Java", "Spring Boot", "MySQL", "JWT", "React", "Tailwind CSS"],
    liveUrl: null,
    githubUrl: "https://github.com/tlili-firas/SmartNotesFrontEnd",
  },
  {
    id: "medcity",
    title: "MedCity",
    description:
      "A microservices-based healthcare coordination platform.",
    details:"MedCity is an academic prototype of a national healthcare coordination system, built by a team of six with synthetic data only. When an emergency is reported, the platform tracks it, coordinates ambulance missions and manages blood and equipment stock. It is made of 11 Spring Boot services behind an API gateway, communicating over REST, SOAP, gRPC, RabbitMQ and WebSocket, and run with Docker Compose.",
    images: ["/media/medcity/medcity.png","/media/medcity/medcity2.png","/media/medcity/medcity3.png","/media/medcity/medcity4.png","/media/medcity/medcity5.png","/media/medcity/medcity6.png"],
    tech: ["React","TypeScript","Vite","Axios","Tailwind CSS","Spring Boot","PostgreSQL","RabbitMQ","Docker"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "satex",
    title: "Satex",
    description:
      "A web platform for a wholesale fabric company.",
    details:`SATEX Commerce is a web platform for a wholesale fabric company. It helps garment makers and textile professionals find the right fabric for what they're making.

 - Accounts: users sign up and log in to a personal dashboard.

 - AI fabric matching: to create a product, the user picks the audience, style and brand, then describes the project. An AI recommends fabrics with composition, weight (GSM), width, stretch, finish, care instructions and price. If the AI is unavailable, a built-in rules engine takes over.

 - Product management: each product has Overview, Inventory, Orders and Deliveries tabs. Users can track stock of the recommended materials, place orders, and follow deliveries through to arrival.

 - 3D Showroom: an interactive 3D warehouse with four sections (natural fibers, color collection, upholstery, technical fabrics). Clicking a section shows live stock levels, low-stock alerts, and the fabrics that match the user's own products.
 
 - Landing page: a company presentation page with a contact form.`,
    images: ["/media/satex/satex1.png","/media/satex/satex2.png","/media/satex/satex3.png","/media/satex/satex4.png","/media/satex/satex5.png","/media/satex/satex6.png","/media/satex/satex7.png","/media/satex/satex8.png","/media/satex/satex9.png"],
    tech: ["React","Next.js","Tailwind CSS","Prisma 5","Three.js"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "guess-the-verse",
    title: "Guess The Verse",
    description:
      "Quran verse guessing game — a random verse appears and you have to identify which Surah it belongs to from a searchable list of all 114 chapters.",
    images: ["/media/guessTheVerse/guess-the-verse.png","/media/guessTheVerse/gtv2.png","/media/guessTheVerse/gtv3.png","/media/guessTheVerse/gtv4.png","/media/guessTheVerse/gtv5.png","/media/guessTheVerse/gtv6.png"],
    tech: ["React", "Vite"],
    liveUrl: "https://guess-the-verse.vercel.app/",
    githubUrl: null,
  },
  {
    id: "medica",
    title: "Medica",
    description:
      "An Android application that reminds users of their medication and appointment schedules.",
    images: ["/media/medica/medica.png","/media/medica/medica2.png","/media/medica/medica3.png","/media/medica/medica4.png"],
    tech: ["Java","XML","Android Studio","Room(SQLite)","MVVM","Gradle","Git & GitHub"],
    liveUrl: null,
    githubUrl: "https://github.com/tlili-firas/Medica",
  },
  {
    id: "daily-athkaar",
    title: "DailyAthkaar",
    description: "Mobile application that delivers Islamic reminders content to users.",
    images: ["/media/dailyathkaar.png"],
    tech: ["ReactNative", "Expo"],
    liveUrl: null,
    githubUrl: "https://github.com/saskiiTN/DailyAthkaar.github.io",
  },
  {
    id: "snake-game",
    title: "Snake Game",
    description: "Simple snake game using pygame engine.",
    images: ["/media/snakepy.png"],
    tech: ["Python", "pygame"],
    liveUrl: null,
    githubUrl: "https://github.com/saskiiTN/PythonSnake",
  },
  {
    id: "broken-tv",
    title: "BrokenTV",
    description:
      "Visual window experiment using C and SDL (Simple DirectMedia Layer) to test graphics simulation.",
    images: ["/media/brokenTV.png"],
    tech: ["C", "SDL3","cmake"],
    liveUrl: null,
    githubUrl: "https://github.com/saskiiTN/BrokenTV",
  },
  {
    id: "drxbac",
    title: "drxBAC",
    description: "Python desktop app that visualises Tunisian Bacalaureate results on PC.",
    images: ["/media/drxBAC.png"],
    tech: ["Python", "PyQt5", "adb"],
    liveUrl: null,
    githubUrl: "https://github.com/tlili-firas/drxBAC",
  },
  {
    id: "deleteDuplicates",
    title: "Delete Duplicates",
    description: "Java desktop app for deleting duplicate files.",
    images: ["/media/deleteDuplicates.png"],
    tech: ["Java", "JavaFX"],
    liveUrl: null,
    githubUrl: "https://github.com/tlili-firas/DeleteDuplicates",
  },
];
