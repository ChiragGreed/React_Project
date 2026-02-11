import MacWindow from '../../window/MacWindow.jsx'
import './Cli.scss'
import Terminal from 'react-console-emulator'
const Cli = () => {
  const commands = {
    whoami: {
      description: 'Display current user information',
      usage: 'whoami',
      fn: () => 'User: Chirag greed @ Portfolio\nRole: MERN Stack Developer\nStatus: Open to Opportunities'
    },
    about: {
      description: 'Learn about me and my background',
      usage: 'about',
      fn: () => `
About Me
--------
Hello! I'm a passionate developer with a strong interest in building 
innovative web and mobile applications. I specialize in React, JavaScript,
and other modern web technologies.

� Email: chiraggreed02@gmail.com
🔗 LinkedIn: www.linkedin.com/in/chirag-greed-1b816234b
🐙 GitHub: https://github.com/ChiragGreed
🎓 Focus: MERN Stack development
      `
    },
    skills: {
      description: 'List technical skills',
      usage: 'skills',
      fn: () => `
Technical Skills
----------------
Frontend:      React, JavaScript (ES6+), HTML5, CSS -> Tailwind ,SCSS , CSS3
Languages:     JavaScript ,C ,C++
Tools:         Git, VS Code, Webpack, Vite
Libraries:     React Router, Axios
Databases:     MongoDB, MySQL
Other:         REST APIs, Responsive Design, Web Performance
      `
    },
    projects: {
      description: 'View notable projects',
      usage: 'projects',
      fn: () => `
Notable Projects
----------------
1. React Portfolio
   Description: Interactive portfolio with CLI terminal
   Tech: React, SCSS, Vite
   
2. E-commerce Platform
   Description: Full-stack e-commerce application
   Tech: React, Node.js, MongoDB

3. Note Taking App
   Description: Real-time note application
   Tech: React, Firebase

4. PDF Viewer
   Description: PDF document viewer and processor
   Tech: React, PDF.js

Run 'projects [number]' for more details about a specific project.
      `
    },
    contact: {
      description: 'Get contact information',
      usage: 'contact',
      fn: () => `
Contact Information
-------------------
📧 Email: your.email@example.com
🔗 LinkedIn: linkedin.com/in/yourprofile
🐙 GitHub: github.com/yourprofile
🌐 Website: yourportfolio.com
💬 Twitter: @yourhandle
      `
    },
    portfolio: {
      description: 'Display portfolio summary',
      usage: 'portfolio',
      fn: () => `
╔════════════════════════════════════════╗
║      WELCOME TO MY PORTFOLIO CLI       ║
╠════════════════════════════════════════╣
║ A modern, interactive portfolio        ║
║ built with React and CLI interface     ║
╚════════════════════════════════════════╝

Type 'help' to see all available commands.
Type 'about' to learn more about me.
Type 'projects' to see my work.
      `
    },
    echo: {
      description: 'Echo a passed string.',
      usage: 'echo <string>',
      fn: (...args) => args.join(' ')
    },
  }
  return (
    <MacWindow>
      <div className="cli">
        <Terminal
          commands={commands}
          welcomeMessage={'Welcome to the React terminal!'}
          promptLabel={'chiraggreed:~$'}
        />
      </div>
    </MacWindow>
  )
}

export default Cli
