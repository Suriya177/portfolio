export const profile = {
  name: 'SuRiYa',
  fullName: 'Suriya N',
  role: 'Associate DevOps Engineer',
  tagline: 'AWS Cloud · Automation & CI/CD · Java Full Stack',
  location: 'Tamil Nadu, India',
  city: 'Chennai, India',
  timezone: 'Asia/Kolkata',
  email: 'nsuriya177@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nsuriya177',
  github: 'https://github.com/Suriya177',
  summary:
    'DevOps engineer with a Java full stack foundation, building reliable, automated and secure cloud infrastructure on AWS. Currently an Associate DevOps Engineer at Agaram Solutions, with three consecutive SOLVER Awards for ownership in security, infrastructure modernization and deployment automation.',
}

export const stats = [
  { n: '3', label: 'SOLVER Awards in a row' },
  { n: '130+', label: 'Node services managed' },
  { n: '200+', label: 'S3 & CloudFront deployments' },
  { n: '82', label: 'events led as club president' },
]

export const services = [
  { t: 'Cloud on AWS', d: 'EC2, RDS, S3, CloudFront, ALB, ECR, ECS/Fargate, CloudWatch and IAM. My primary ground.' },
  { t: 'CI/CD & Delivery', d: 'GitLab CI/CD pipelines and Git workflows that take code to production without drama.' },
  { t: 'Infrastructure as Code', d: 'Terraform, Ansible, CloudFormation and the AWS CLI. Repeatable, reviewable, boring.' },
  { t: 'Containers & Servers', d: 'Docker, Nginx, PM2 and Linux administration, with Kubernetes in active study.' },
  { t: 'Monitoring', d: 'CloudWatch, Prometheus, Loki and Grafana to see problems before users do.' },
  { t: 'Full Stack Foundation', d: 'Java, Spring Boot, JSP, SQL, JavaScript, HTML/CSS and Python, so I speak developer too.' },
]

export const skills = [
  ['Cloud', 'AWS (EC2, RDS, S3, CloudFront, ALB, ECR, ECS/Fargate, CloudWatch, IAM), GCP basics'],
  ['Containers', 'Docker, Kubernetes (strengthening)'],
  ['IaC & Automation', 'Terraform, Ansible, CloudFormation, AWS CLI'],
  ['CI/CD', 'GitLab CI/CD, Git'],
  ['Monitoring', 'Grafana, Prometheus, Loki, CloudWatch'],
  ['Servers', 'Currently managing 30 servers: Linux, Nginx, PM2, Cloudflare DNS'],
  ['AI Tooling', 'Multica (self-hosted), AI agents and workflows'],
  ['Development', 'Java, Python, JavaScript, HTML, CSS, Bootstrap, JSP, Spring / Spring Boot, SQL'],
]

export const work = [
  {
    tag: 'Deployment automation · Nov 2026',
    title: 'Angular UX deployment, 3–4 hours down to ~10 minutes',
    body: 'Replaced a separate ~14-minute build per tenant with a single S3 origin and CloudFront origin mapping and behaviors, across 20+ tenant environments.',
    stack: ['S3', 'CloudFront', 'Angular', 'CI/CD'],
  },
  {
    tag: 'Modernization · Sep 2026',
    title: 'Legacy Redmine, rebuilt and revived',
    body: 'Took ownership of an outdated Redmine system holding 6,000+ open tasks. Deployed a fresh instance with Docker, migrated and connected the existing database, and used AI to process and close every task.',
    stack: ['Docker', 'Redmine', 'Migration', 'AI'],
  },
  {
    tag: 'Security · Jul 2026',
    title: 'Suspicious RDS access, caught and closed',
    body: 'Spotted repeated suspicious access attempts in an RDS instance’s logs, raised the exposure with the team and fixed it immediately by restricting database access to the authorized service instance.',
    stack: ['RDS', 'Security Groups', 'Log analysis'],
  },
  {
    tag: 'AI platform · Agaram Solutions',
    title: 'Self-hosted Multica for the dev team',
    body: 'Hosted and operate a self-hosted Multica platform, and work with AI agents, tools and workflows on it. Used by the development team.',
    stack: ['Self-hosted', 'AI agents', 'Linux'],
  },
]

export const more = [
  { t: 'AI-Based Irrigation Analysis using Drone', d: 'Final-year project: drone live-video streaming for paddy fields with an image-processing model that detects crop diseases in real time for precise irrigation.' },
  { t: 'Smart Shopper', d: 'Full stack e-commerce site with product and order management, built with HTML, CSS, JavaScript, Bootstrap, JSP, Java Servlets and SQL.' },
  { t: 'Java Learning Project', d: '2,500+ lines of Java documented in a 47-page guide covering syntax, OOP, collections, exception and file handling. Shared publicly on LinkedIn.' },
]

export const experience = [
  {
    when: 'Apr 2026 – Present',
    role: 'Associate DevOps Engineer',
    org: 'Agaram Solutions, Tamil Nadu',
    pts: [
      'Three consecutive SOLVER Awards for security, modernization and deployment automation.',
      'Day to day on AWS, GitLab CI/CD, Docker, Nginx, PM2, Terraform and Ansible.',
    ],
  },
  {
    when: 'Jul – Aug 2025',
    role: 'Java Development Intern',
    org: 'Techvolt Software Pvt. Ltd., Coimbatore',
    pts: ['Strengthened Java full stack skills on real-time projects.'],
  },
  {
    when: 'Mar 2025',
    role: 'Web Development Intern (Virtual)',
    org: 'CodSoft',
    pts: ['Applied web development on real-world projects; completed with “wonderful remarks” on the certificate.'],
  },
  {
    when: 'Mar 2025',
    role: 'Web Development Workshop',
    org: 'NIT Trichy',
    pts: ['Hands-on workshop on web development.'],
  },
]

export const awards = [
  ['Nov 2026', 'SOLVER Award, Agaram Solutions', 'Angular UX deployment optimization'],
  ['Sep 2026', 'SOLVER Award, Agaram Solutions', 'Redmine modernization'],
  ['Jul 2026', 'SOLVER Award, Agaram Solutions', 'RDS security fix'],
  ['Jun 2026', 'Outstanding President Award', 'RI District 3000 GREEDAM’26'],
  ['Apr 2026', 'Five awards, 27th Annual Day', 'Best Presidency of RAC-SACS, Overall Best Leadership & more'],
  ['Apr 2024', '1st Prize, Web Wizardry', 'EINSTEINIUM 2K24, built an e-commerce site in one hour'],
  ['Jan 2024', 'Campus Ambassador', 'National Voters’ Day, awarded by the Chief Electoral Officer of Tamil Nadu'],
]

export const leadership = {
  role: 'President, Rotaract Club of SACS MAVMM Engineering College',
  when: 'Aug 2025 – Jul 2026',
  pts: [
    'Led the club through 82 events in the 2025–26 term.',
    'Organized “Voice of SACS ’26”, a voter awareness rally with 1,000+ students and members of the public, inaugurated by the District Collector and the Deputy Commissioner of Police.',
    'Club earned 10 awards at the RI District 3000 GREEDAM’26 ceremony.',
  ],
}

export const offClock = {
  languages: 'English, Tamil',
  interests: ['Learning new technologies', 'Calisthenics', 'Reading books'],
}

// What the robot guide says as it flies beside each section (id = section element id)
export const guide = [
  { id: 'top', say: 'Hey! 👋 Welcome to my portfolio. Let’s explore together.' },
  { id: 'about', say: 'The short version of me: DevOps, AWS and a Java full stack base.' },
  { id: 'services', say: 'Pipelines, servers, containers. This is what I do.' },
  { id: 'work', say: 'Real projects, shipped to production. Take a look!' },
  { id: 'experience', say: 'My journey so far, newest first.' },
  { id: 'awards', say: 'Three SOLVER Awards in a row. I’m proud of these!' },
  { id: 'contact', say: 'Like what you see? Let’s build something reliable.' },
]
