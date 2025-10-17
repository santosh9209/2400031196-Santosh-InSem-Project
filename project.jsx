<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KL Student Portfolio - Santosh</title>

  <style>
    /* Basic Reset */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: "Poppins", sans-serif;
      line-height: 1.6;
      background-color: #f5f7fa;
      color: #333;
    }

    /* Header */
    header {
      background-color: #004aad;
      color: #fff;
      text-align: center;
      padding: 1.5rem;
    }

    header h1 {
      font-size: 2rem;
    }

    header p {
      font-size: 1rem;
      opacity: 0.9;
    }

    /* Layout Section */
    main {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      padding: 2rem;
      gap: 2rem;
    }

    /* About Section */
    section.about {
      flex: 1;
      background-color: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    section.about h2 {
      color: #004aad;
      margin-bottom: 1rem;
    }

    /* Projects Section */
    section.projects {
      flex: 2;
      background-color: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }

    section.projects h2 {
      color: #004aad;
      margin-bottom: 1rem;
    }

    .project-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
    }

    .project {
      background-color: #e9efff;
      padding: 1rem;
      border-radius: 8px;
      transition: transform 0.2s ease;
    }

    .project:hover {
      transform: scale(1.05);
    }

    /* Footer */
    footer {
      background-color: #004aad;
      color: #fff;
      text-align: center;
      padding: 1rem;
      margin-top: 2rem;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      main {
        flex-direction: column;
        padding: 1rem;
      }

      header h1 {
        font-size: 1.6rem;
      }

      section {
        width: 100%;
      }
    }
  </style>
</head>
<body>
  <header>
    <h1>Santosh Reddy - KL University</h1>
    <p>Student | Web Developer | Tech Enthusiast</p>
  </header>

  <main>
    <section class="about">
      <h2>About Me</h2>
      <p>
        Hi! I'm Santosh, a passionate KL University student learning Web
        Development and Java. I love creating clean, responsive websites and
        exploring new technologies.
      </p>
    </section>

    <section class="projects">
      <h2>My Projects</h2>
      <div class="project-list">
        <div class="project">
          <h3>Student Portal</h3>
          <p>
            A responsive portal for KL students to view attendance, grades, and
            announcements.
          </p>
        </div>
        <div class="project">
          <h3>Todo List App</h3>
          <p>
            A simple JavaScript app to manage daily tasks with local storage
            support.
          </p>
        </div>
        <div class="project">
          <h3>Portfolio Website</h3>
          <p>
            A modern personal portfolio showcasing projects and achievements.
          </p>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <p>© 2025 Santosh Reddy | KL Student Portal</p>
  </footer>
</body>
</html>
