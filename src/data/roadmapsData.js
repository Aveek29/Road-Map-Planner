export const roadmapsData = {
  java: {
    id: "java",
    title: "Java Developer",
    icon: "Coffee",
    description: "Master modern Java development from language basics to enterprise services using Spring Boot.",
    difficulty: "Intermediate",
    estimatedTime: "5-6 Months",
    color: "from-orange-500 to-amber-600",
    glowColor: "rgba(249, 115, 22, 0.4)",
    sections: [
      {
        id: "java-foundations",
        title: "Java Foundations",
        nodes: [
          {
            id: "java-basics",
            title: "Java Basics",
            difficulty: "Beginner",
            duration: "2 Weeks",
            description: "Learn the fundamentals of Java syntax, data types, variable scopes, operators, control flow statements (if-else, loops), arrays, and basic input/output operations.",
            resources: [
              { type: "video", title: "Java Programming Tutorial for Beginners", url: "https://www.youtube.com/watch?v=A74TOX803D0" },
              { type: "documentation", title: "Oracle Java Tutorials", url: "https://docs.oracle.com/javase/tutorial/" },
              { type: "article", title: "W3Schools Java Basics Guide", url: "https://www.w3schools.com/java/" }
            ]
          },
          {
            id: "java-oop",
            title: "OOP Principles",
            difficulty: "Beginner",
            duration: "2 Weeks",
            description: "Understand the core pillars of Object-Oriented Programming (OOP) in Java: Classes and Objects, Inheritance, Polymorphism, Encapsulation, Abstract Classes, and Interfaces. Learn how to write reusable, maintainable code structures.",
            resources: [
              { type: "video", title: "Java OOP Tutorial - Classes, Objects, Inheritance", url: "https://www.youtube.com/watch?v=Qi4u7M697yM" },
              { type: "article", title: "GeeksforGeeks Object Oriented Programming in Java", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/" },
              { type: "documentation", title: "Java Inheritance & Interfaces Docs", url: "https://docs.oracle.com/javase/tutorial/java/IandI/index.html" }
            ]
          }
        ]
      },
      {
        id: "java-advanced",
        title: "Advanced Core Java",
        nodes: [
          {
            id: "java-collections",
            title: "Collections Framework",
            difficulty: "Intermediate",
            duration: "3 Weeks",
            description: "Master Java's data structures using the Collections API. Understand the differences, complexities, and use cases of List (ArrayList, LinkedList), Set (HashSet, TreeSet), Map (HashMap, TreeMap), Queue, Deque, and Java 8 Streams and Lambdas.",
            resources: [
              { type: "video", title: "Java Collections Framework Crash Course", url: "https://www.youtube.com/watch?v=viTHc_R-y74" },
              { type: "article", title: "Baeldung Guide to Java Collections", url: "https://www.baeldung.com/java-collections" },
              { type: "documentation", title: "Official Oracle Collections Tutorial", url: "https://docs.oracle.com/javase/tutorial/collections/index.html" }
            ]
          },
          {
            id: "java-multithreading",
            title: "Multithreading & Concurrency",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Learn how to write asynchronous, concurrent code in Java. Understand Threads, Runnable, synchronized blocks, locks, ThreadPools, ExecutorService, Callable, Future, CompletableFuture, and avoiding deadlock/race conditions.",
            resources: [
              { type: "video", title: "Java Multithreading and Concurrency Tutorial", url: "https://www.youtube.com/watch?v=L5t_TkMcIdg" },
              { type: "article", title: "Baeldung Concurrency in Java", url: "https://www.baeldung.com/java-concurrency" },
              { type: "article", title: "How-To Java CompletableFuture Tutorial", url: "https://www.baeldung.com/java-completablefuture" }
            ]
          }
        ]
      },
      {
        id: "java-enterprise",
        title: "Enterprise Development",
        nodes: [
          {
            id: "spring-boot",
            title: "Spring Boot Foundations",
            difficulty: "Advanced",
            duration: "4 Weeks",
            description: "Enter the world of modern Java web servers. Learn Dependency Injection (DI), Inversion of Control (IoC), Spring MVC for REST APIs, Spring Data JPA for databases, and configuring application properties. Build complete full-stack-ready microservices.",
            resources: [
              { type: "video", title: "Spring Boot Tutorial for Beginners", url: "https://www.youtube.com/watch?v=35EQXmHKZYs" },
              { type: "documentation", title: "Official Spring Quickstart Guide", url: "https://spring.io/quickstart" },
              { type: "article", title: "Amigoscode Spring Boot Masterclass", url: "https://www.youtube.com/watch?v=9SGDpanrc8U" }
            ]
          }
        ]
      }
    ]
  },
  aws: {
    id: "aws",
    title: "AWS Cloud Solutions",
    icon: "Cloud",
    description: "Design scalable, fault-tolerant, and secure cloud infrastructures using Amazon Web Services.",
    difficulty: "Intermediate",
    estimatedTime: "4-5 Months",
    color: "from-sky-400 to-indigo-600",
    glowColor: "rgba(56, 189, 248, 0.4)",
    sections: [
      {
        id: "aws-basics",
        title: "Cloud Infrastructure Basics",
        nodes: [
          {
            id: "cloud-basics",
            title: "Cloud Computing Basics",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Understand the core concepts of cloud computing: IaaS vs PaaS vs SaaS, high availability, reliability, cost management, global infrastructure (Regions and Availability Zones), and basic shared responsibility models.",
            resources: [
              { type: "video", title: "AWS Certified Cloud Practitioner Course", url: "https://www.youtube.com/watch?v=SOTamWGuDKc" },
              { type: "video", title: "Ultimate AWS Solutions Architect (SAA-C03) - Stéphane Maarek", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/" },
              { type: "documentation", title: "AWS Overview Whitepaper", url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html" }
            ]
          },
          {
            id: "aws-iam",
            title: "Identity & Access (IAM)",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Learn cloud security fundamentals using AWS Identity and Access Management (IAM). Master Users, Groups, Roles, Policies, multi-factor authentication (MFA), least-privilege principles, and cross-account access rules.",
            resources: [
              { type: "video", title: "AWS IAM Tutorial for Beginners", url: "https://www.youtube.com/watch?v=I43_m42sFQA" },
              { type: "documentation", title: "AWS IAM Best Practices Guide", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" }
            ]
          }
        ]
      },
      {
        id: "aws-compute-storage",
        title: "Compute & Storage Core",
        nodes: [
          {
            id: "aws-ec2",
            title: "Elastic Compute Cloud (EC2)",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Launch and manage virtual servers in the cloud. Master EC2 instance types, Security Groups, Key Pairs, EBS storage volumes, Elastic IPs, Auto Scaling groups, and Elastic Load Balancing (ELB) to handle traffic drops or spikes.",
            resources: [
              { type: "video", title: "AWS EC2 Tutorial for Beginners", url: "https://www.youtube.com/watch?v=3h2pP_4G894" },
              { type: "documentation", title: "Amazon EC2 User Guide", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html" }
            ]
          },
          {
            id: "aws-s3",
            title: "Simple Storage Service (S3)",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Master object storage in the cloud. Learn S3 Buckets, Object versioning, Storage Classes (Standard, Glacier, Deep Archive), Access Control Lists (ACLs), Bucket policies, and configuring a fully static website hosting configuration.",
            resources: [
              { type: "video", title: "AWS S3 Masterclass - Complete Guide", url: "https://www.youtube.com/watch?v=e6oPhJcq5jQ" },
              { type: "documentation", title: "Amazon S3 Static Website Hosting Docs", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html" }
            ]
          }
        ]
      },
      {
        id: "aws-network-serverless",
        title: "Networking & Serverless",
        nodes: [
          {
            id: "aws-vpc",
            title: "Virtual Private Cloud (VPC)",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Build custom isolated software networks. Learn Subnets (Public vs Private), Internet Gateways, NAT Gateways, Route Tables, Network ACLs, Security Groups, and configuring VPC Peering connections between multiple VPC environments.",
            resources: [
              { type: "video", title: "AWS VPC Tutorial - Master Networking", url: "https://www.youtube.com/watch?v=g2JOHLHhNzI" },
              { type: "article", title: "Fargate/EC2 AWS VPC Architecture Essentials", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" }
            ]
          },
          {
            id: "aws-lambda",
            title: "AWS Lambda (Serverless)",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Run code without provisioning servers. Learn event-driven architectures, setting up AWS Lambda functions, cold starts, environments variables, triggering Lambdas with S3 or API Gateway, and basic cost models.",
            resources: [
              { type: "video", title: "AWS Lambda Tutorial - Serverless Functions", url: "https://www.youtube.com/watch?v=eOBqlydp5RI" },
              { type: "article", title: "AWS Serverless Application Model (SAM) Guide", url: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html" }
            ]
          }
        ]
      }
    ]
  },
  frontend: {
    id: "frontend",
    title: "Frontend Developer",
    icon: "Layout",
    description: "Build highly responsive, beautiful, user-centered, and fast loading client-side applications.",
    difficulty: "Beginner",
    estimatedTime: "4-5 Months",
    color: "from-cyan-400 to-teal-500",
    glowColor: "rgba(34, 211, 238, 0.4)",
    sections: [
      {
        id: "fe-foundations",
        title: "Web Core Foundations",
        nodes: [
          {
            id: "fe-html-css",
            title: "HTML5 & CSS3 Essentials",
            difficulty: "Beginner",
            duration: "2 Weeks",
            description: "Master page semantic structure, responsive CSS layouts using Flexbox and Grid, CSS variables, media queries, animations, typography, and accessibility (a11y) standards.",
            resources: [
              { type: "video", title: "CSS Flexbox & Grid Course", url: "https://www.youtube.com/watch?v=rg7Fvvl3taU" },
              { type: "video", title: "HTML/CSS Bootcamp - Jonas Schmedtmann", url: "https://www.udemy.com/course/html-css-bootcamp/" },
              { type: "article", title: "A Complete Guide to CSS Grid (CSS-Tricks)", url: "https://css-tricks.com/snippets/css/complete-guide-grid/" },
              { type: "documentation", title: "MDN Semantic Web Documentation", url: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics" }
            ]
          },
          {
            id: "fe-js",
            title: "Modern JavaScript (ES6+)",
            difficulty: "Beginner",
            duration: "3 Weeks",
            description: "Master variables, scope, functions, closures, DOM manipulation, asynchronous programming (Promises, async/await), fetching REST APIs, and error handling in modern JavaScript.",
            resources: [
              { type: "video", title: "JavaScript Course for Beginners (Mosh)", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk" },
              { type: "video", title: "The Complete JavaScript Course - Jonas Schmedtmann", url: "https://www.udemy.com/course/the-complete-javascript-course/" },
              { type: "video", title: "JavaScript: The Complete Guide - Maximilian Schwarzmüller", url: "https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/" },
              { type: "article", title: "Eloquent JavaScript Interactive Book", url: "https://eloquentjavascript.net/" }
            ]
          }
        ]
      },
      {
        id: "fe-tooling",
        title: "Modern Tooling & Styling",
        nodes: [
          {
            id: "fe-git",
            title: "Git & Version Control",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Learn collaborative source control. Master core Git commands (init, clone, add, commit, push, pull), branching, merging, handling merge conflicts, and publishing repos on GitHub.",
            resources: [
              { type: "video", title: "Git & GitHub Tutorial for Beginners", url: "https://www.youtube.com/watch?v=RGOj5yH7evk" },
              { type: "article", title: "GitHub Git Cheat Sheet", url: "https://education.github.com/git-cheat-sheet-education.pdf" }
            ]
          },
          {
            id: "fe-tailwind",
            title: "Tailwind CSS Styling",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Build clean layouts using utility-first styling. Master padding/margin, layouts, flex/grid utilities, custom spacing, pseudo-classes, hover effects, dark-mode variations, and performance configuration.",
            resources: [
              { type: "video", title: "Tailwind CSS Course - Utility First CSS", url: "https://www.youtube.com/watch?v=UBOj6rqRUME" },
              { type: "documentation", title: "Official Tailwind CSS Documentation", url: "https://tailwindcss.com/docs" }
            ]
          }
        ]
      },
      {
        id: "fe-frameworks",
        title: "Frameworks & Hosting",
        nodes: [
          {
            id: "fe-react",
            title: "React.js Framework",
            difficulty: "Intermediate",
            duration: "4 Weeks",
            description: "Understand React components, state, props, JSX, hooks (useState, useEffect, useContext, useMemo), virtual DOM principles, routing, custom data hooks, and elegant lifecycle management.",
            resources: [
              { type: "video", title: "React Course for Beginners", url: "https://www.youtube.com/watch?v=Ke90Tje7VS0" },
              { type: "video", title: "React - The Complete Guide - Maximilian Schwarzmüller", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/" },
              { type: "documentation", title: "React Official Docs (beta)", url: "https://react.dev/" }
            ]
          },
          {
            id: "fe-hosting",
            title: "Static Hosting & Deployment",
            difficulty: "Intermediate",
            duration: "1 Week",
            description: "Deploy client-side bundles globally. Build optimized distribution folders (`npm run build`), deploy to AWS S3 buckets, set up CloudFront CDN distribution, invalidate caches, and configure custom domain SSL.",
            resources: [
              { type: "video", title: "Deploy Vite React App to AWS S3 & CloudFront", url: "https://www.youtube.com/watch?v=h93l1vR11c8" },
              { type: "article", title: "AWS Guide on S3 Static App Deployments", url: "https://aws.amazon.com/getting-started/hands-on/host-static-website/" }
            ]
          }
        ]
      }
    ]
  },
  devops: {
    id: "devops",
    title: "DevOps Engineer",
    icon: "Cpu",
    description: "Automate delivery pipelines, containerize workloads, and oversee highly scalable infrastructures.",
    difficulty: "Advanced",
    estimatedTime: "6-7 Months",
    color: "from-pink-500 to-rose-600",
    glowColor: "rgba(244, 63, 94, 0.4)",
    sections: [
      {
        id: "devops-sys",
        title: "Systems & Git Foundations",
        nodes: [
          {
            id: "devops-linux",
            title: "Linux & Terminal Basics",
            difficulty: "Beginner",
            duration: "2 Weeks",
            description: "Learn to navigate the Linux operating system. Master terminal commands, bash shell scripting, file system hierarchy, permissions (chmod/chown), networking checks (ssh, ping, curl), and package managers.",
            resources: [
              { type: "video", title: "Linux for Beginners Course", url: "https://www.youtube.com/watch?v=wBp0Rb-ZJak" },
              { type: "article", title: "Linux Command Line Cheat Sheet", url: "https://cheatography.com/davechild/cheat-sheets/linux-command-line/" }
            ]
          },
          {
            id: "devops-git",
            title: "Collaborative Git Pipelines",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Master git flows. Learn branching conventions (GitFlow), git rebase, tag management, cherry-picking, pull request review mechanisms, and configuring basic webhooks.",
            resources: [
              { type: "video", title: "Advanced Git Tutorial", url: "https://www.youtube.com/watch?v=qsTthZi23VE" },
              { type: "article", title: "Atlassian Advanced Git Tutorial", url: "https://www.atlassian.com/git/tutorials" }
            ]
          }
        ]
      },
      {
        id: "devops-ci-containers",
        title: "CI/CD & Containerization",
        nodes: [
          {
            id: "devops-cicd",
            title: "CI/CD Pipelines",
            difficulty: "Intermediate",
            duration: "3 Weeks",
            description: "Automate code testing and deployment cycles. Design CI/CD workflows using GitHub Actions or GitLab CI. Build automation templates, specify secret keys, set up self-hosted runners, and deploy directly to cloud destinations.",
            resources: [
              { type: "video", title: "GitHub Actions Tutorial - CI/CD DevOps", url: "https://www.youtube.com/watch?v=R8_veQiYUr0" },
              { type: "video", title: "DevOps Bootcamp - Mumshad Mannambeth", url: "https://www.udemy.com/course/decodingdevops/" },
              { type: "documentation", title: "Official GitHub Actions Workflow Docs", url: "https://docs.github.com/en/actions" }
            ]
          },
          {
            id: "devops-docker",
            title: "Docker Containers",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Containerize static and dynamic code. Master Dockerfiles, build optimization, layered caching, Docker Volumes for data persistence, multi-stage builds, and multi-container coordination using Docker Compose.",
            resources: [
              { type: "video", title: "Docker Tutorial for Beginners (Programming with Mosh)", url: "https://www.youtube.com/watch?v=pTFZFxd4hOI" },
              { type: "documentation", title: "Official Docker Reference Docs", url: "https://docs.docker.com/" }
            ]
          }
        ]
      },
      {
        id: "devops-orch",
        title: "Orchestration & Operations",
        nodes: [
          {
            id: "devops-kubernetes",
            title: "Kubernetes (K8s)",
            difficulty: "Advanced",
            duration: "4 Weeks",
            description: "Coordinate enterprise workloads in clusters. Learn Pods, Deployments, Services, Ingress Controllers, ConfigMaps, Secrets, persistent volumes, scaling, and rolling upgrade configurations.",
            resources: [
              { type: "video", title: "Kubernetes Course for Beginners (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=X48VuDVv0do" },
              { type: "documentation", title: "Official Kubernetes Interactive Guide", url: "https://kubernetes.io/docs/home/" }
            ]
          },
          {
            id: "devops-monitoring",
            title: "Monitoring & Logging",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Maintain absolute reliability in high-traffic applications. Learn Prometheus for metrics gathering, Grafana for interactive performance dashboards, and Elasticsearch/Logstash/Kibana (ELK Stack) or AWS CloudWatch for distributed logs tracking.",
            resources: [
              { type: "video", title: "Prometheus & Grafana Setup Tutorial", url: "https://www.youtube.com/watch?v=9TJx7QTr3yo" },
              { type: "article", title: "Datadog Site Reliability Engineering (SRE) Best Practices", url: "https://www.datadoghq.com/blog/sre-best-practices/" }
            ]
          }
        ]
      }
    ]
  },
  python: {
    id: "python",
    title: "Python Developer",
    icon: "Code",
    description: "Master Python from fundamentals to advanced topics including automation, data science, and web development.",
    difficulty: "Beginner",
    estimatedTime: "3-4 Months",
    color: "from-yellow-400 to-blue-500",
    glowColor: "rgba(250, 204, 21, 0.4)",
    sections: [
      {
        id: "python-basics",
        title: "Python Fundamentals",
        nodes: [
          {
            id: "py-syntax",
            title: "Python Syntax & Data Types",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Learn Python's clean syntax, variables, primitive data types (int, float, str, bool), type conversion, input/output, and basic operators. Understand how Python's dynamic typing and indentation-based structure differs from other languages.",
            resources: [
              { type: "video", title: "Python for Beginners - Full Course", url: "https://www.youtube.com/watch?v=rfscVS0vtbw" },
              { type: "video", title: "100 Days of Code - Python Pro Bootcamp - Dr. Angela Yu", url: "https://www.udemy.com/course/100-days-of-code/" },
              { type: "video", title: "The Python Bible - Andrei Neagoie", url: "https://www.udemy.com/course/python-complete-bible/" },
              { type: "documentation", title: "Official Python 3 Tutorial", url: "https://docs.python.org/3/tutorial/" }
            ]
          },
          {
            id: "py-control",
            title: "Control Flow & Functions",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Master conditional statements (if/elif/else), loops (for, while), list comprehensions, and functions including parameters, return values, scope, lambda functions, and decorators.",
            resources: [
              { type: "video", title: "Python Functions and Control Flow", url: "https://www.youtube.com/watch?v=Nsb3QZzBx24" },
              { type: "article", title: "Real Python Control Flow Guide", url: "https://realpython.com/python-conditional-statements/" }
            ]
          }
        ]
      },
      {
        id: "python-intermediate",
        title: "Intermediate Python",
        nodes: [
          {
            id: "py-dsa",
            title: "Data Structures & Modules",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Master Python's built-in data structures: lists, tuples, sets, dictionaries, and collections module. Learn to organize code with modules, packages, and understand import mechanisms and namespace management.",
            resources: [
              { type: "video", title: "Python Data Structures Tutorial", url: "https://www.youtube.com/watch?v=8DvywoWv6fI" },
              { type: "article", title: "GeeksforGeeks Python Data Structures", url: "https://www.geeksforgeeks.org/python-data-structures/" }
            ]
          },
          {
            id: "py-oop",
            title: "OOP & Error Handling",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Understand Python's class system, inheritance, polymorphism, encapsulation, magic methods (dunder methods), decorators, context managers, and exception handling with try/except/finally blocks.",
            resources: [
              { type: "video", title: "Python OOP Tutorial - Classes and Objects", url: "https://www.youtube.com/watch?v=Ej_02ICOIgs" },
              { type: "article", title: "Real Python OOP in Python Guide", url: "https://realpython.com/python3-object-oriented-programming/" }
            ]
          }
        ]
      },
      {
        id: "python-advanced",
        title: "Advanced Python & Specializations",
        nodes: [
          {
            id: "py-frameworks",
            title: "Web Frameworks & APIs",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Build web applications with Django or FastAPI. Learn MVC architecture, ORM, RESTful API design, authentication, middleware, and deployment strategies for Python web services.",
            resources: [
              { type: "video", title: "Django For Beginners - Full Course", url: "https://www.youtube.com/watch?v=F5mRW0jo-U4" },
              { type: "article", title: "FastAPI Official Documentation", url: "https://fastapi.tiangolo.com/" }
            ]
          },
          {
            id: "py-data-science",
            title: "Data Science & Automation",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Explore NumPy, Pandas, Matplotlib for data analysis and visualization. Learn scripting for automation, file I/O, web scraping with BeautifulSoup, and task scheduling with cron/APScheduler.",
            resources: [
              { type: "video", title: "Python Data Science Handbook", url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI" },
              { type: "article", title: "Pandas Documentation & Cookbook", url: "https://pandas.pydata.org/docs/" }
            ]
          }
        ]
      }
    ]
  },
  backend: {
    id: "backend",
    title: "Backend Developer",
    icon: "Terminal",
    description: "Build scalable server-side applications, RESTful APIs, databases, and authentication systems.",
    difficulty: "Intermediate",
    estimatedTime: "4-5 Months",
    color: "from-green-400 to-emerald-600",
    glowColor: "rgba(52, 211, 153, 0.4)",
    sections: [
      {
        id: "be-basics",
        title: "Server-Side Foundations",
        nodes: [
          {
            id: "be-http",
            title: "HTTP & Networking Basics",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Understand the HTTP protocol: methods (GET, POST, PUT, DELETE), status codes, headers, cookies, sessions, and how the request-response cycle works. Learn about DNS, TCP/IP, and RESTful architecture principles.",
            resources: [
              { type: "video", title: "HTTP Crash Course & REST API Basics", url: "https://www.youtube.com/watch?v=iYM2zFP3Zn0" },
              { type: "article", title: "MDN HTTP Documentation", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" }
            ]
          },
          {
            id: "be-node",
            title: "Node.js & Express",
            difficulty: "Intermediate",
            duration: "3 Weeks",
            description: "Build server-side JavaScript with Node.js. Master the event loop, non-blocking I/O, file system module, npm, and Express.js framework for building RESTful APIs with routing, middleware, and error handling.",
            resources: [
              { type: "video", title: "Node.js and Express.js Full Course", url: "https://www.youtube.com/watch?v=Oe421EPjeBE" },
              { type: "documentation", title: "Express.js Official Guide", url: "https://expressjs.com/" }
            ]
          }
        ]
      },
      {
        id: "be-database",
        title: "Databases & ORM",
        nodes: [
          {
            id: "be-sql",
            title: "SQL & Relational Databases",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Master SQL for PostgreSQL/MySQL: CRUD operations, JOINs, subqueries, indexing, transactions, ACID properties, and database normalization. Understand schema design and migration strategies.",
            resources: [
              { type: "video", title: "SQL Tutorial for Beginners (Mosh)", url: "https://www.youtube.com/watch?v=7S_tz1z_5bA" },
              { type: "article", title: "PostgreSQL Official Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" }
            ]
          },
          {
            id: "be-orm",
            title: "ORM & NoSQL Databases",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Use Prisma or TypeORM for type-safe database access. Understand MongoDB document model, Mongoose ODM, aggregation pipelines, and when to choose SQL vs NoSQL for different application needs.",
            resources: [
              { type: "video", title: "MongoDB & Mongoose Tutorial", url: "https://www.youtube.com/watch?v=DcFd8q7kMlY" },
              { type: "article", title: "Prisma ORM Documentation", url: "https://www.prisma.io/docs" }
            ]
          }
        ]
      },
      {
        id: "be-advanced",
        title: "Advanced Backend Concepts",
        nodes: [
          {
            id: "be-auth",
            title: "Authentication & Security",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Implement JWT and OAuth2 authentication, bcrypt password hashing, role-based access control (RBAC), rate limiting, CORS, CSRF protection, HTTPS/SSL, and common security best practices.",
            resources: [
              { type: "video", title: "JWT Authentication Tutorial - Node.js", url: "https://www.youtube.com/watch?v=mbsmsi7x3jc" },
              { type: "article", title: "OAuth 2.0 Simplified Guide", url: "https://aaronparecki.com/oauth-2-simplified/" }
            ]
          },
          {
            id: "be-deploy",
            title: "Deployment & DevOps Integration",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Deploy backend services to AWS EC2, Elastic Beanstalk, or Railway. Configure environment variables, CI/CD pipelines with GitHub Actions, containerization with Docker, and monitoring with PM2 or CloudWatch.",
            resources: [
              { type: "video", title: "Deploy Node.js App to AWS EC2", url: "https://www.youtube.com/watch?v=o4dL2gFgSCs" },
              { type: "article", title: "Dockerizing Node.js Applications", url: "https://nodejs.org/en/docs/guides/nodejs-docker-webapp/" }
            ]
          }
        ]
      }
    ]
  },
  "system-design": {
    id: "system-design",
    title: "System Design",
    icon: "Layers",
    description: "Design scalable, fault-tolerant distributed systems and prepare for technical architecture interviews.",
    difficulty: "Advanced",
    estimatedTime: "3-4 Months",
    color: "from-red-400 to-pink-600",
    glowColor: "rgba(244, 63, 94, 0.4)",
    sections: [
      {
        id: "sd-foundations",
        title: "Foundations",
        nodes: [
          {
            id: "sd-basics",
            title: "Design Fundamentals & Constraints",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Learn the fundamentals of system design: vertical vs horizontal scaling, CAP theorem, consistency models (strong, eventual), ACID vs BASE, and how to gather and estimate system requirements (QPS, storage, bandwidth).",
            resources: [
              { type: "video", title: "System Design Fundamentals - Gaurav Sen", url: "https://www.youtube.com/watch?v=Y-GlMjHEoX8" },
              { type: "video", title: "Grokking System Design - DesignGurus", url: "https://www.designgurus.io/course/grokking-the-system-design-interview" },
              { type: "article", title: "System Design Primer (GitHub)", url: "https://github.com/donnemartin/system-design-primer" }
            ]
          },
          {
            id: "sd-loadbalancers",
            title: "Load Balancers & Proxies",
            difficulty: "Intermediate",
            duration: "1 Week",
            description: "Understand load balancing algorithms (round-robin, least connections, IP hash), reverse proxies, forward proxies, CDN integration, and how NGINX or HAProxy distribute traffic across server clusters.",
            resources: [
              { type: "video", title: "Load Balancers Explained", url: "https://www.youtube.com/watch?v=K0Ta65OqQkE" },
              { type: "article", title: "NGINX Load Balancing Guide", url: "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/" }
            ]
          }
        ]
      },
      {
        id: "sd-storage",
        title: "Storage & Caching",
        nodes: [
          {
            id: "sd-caching",
            title: "Caching Strategies (Redis, CDN)",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Master caching patterns: cache-aside, write-through, write-behind, and cache invalidation strategies. Learn Redis for in-memory caching, CDN caching with CloudFront/Cloudflare, and TTL management.",
            resources: [
              { type: "video", title: "Caching Strategies - System Design", url: "https://www.youtube.com/watch?v=U3RkDLKnSfk" },
              { type: "article", title: "Redis Official Documentation - Caching Patterns", url: "https://redis.io/docs/manual/patterns/" }
            ]
          },
          {
            id: "sd-databases",
            title: "Database Design & Sharding",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Design database schemas at scale. Learn database indexing strategies, master-slave replication, read replicas, database sharding (horizontal/vertical), partition keys, and handling distributed transactions.",
            resources: [
              { type: "video", title: "Database Sharding Explained", url: "https://www.youtube.com/watch?v=5faZjqu4B0E" },
              { type: "article", title: "Designing Data-Intensive Applications - Summary", url: "https://dataintensive.net/" }
            ]
          }
        ]
      },
      {
        id: "sd-architecture",
        title: "Architecture Patterns",
        nodes: [
          {
            id: "sd-microservices",
            title: "Microservices & Message Queues",
            difficulty: "Advanced",
            duration: "3 Weeks",
            description: "Architect microservices with service discovery, API gateways, inter-service communication (REST, gRPC, message queues). Learn Apache Kafka/RabbitMQ for event-driven architecture, and handle distributed tracing.",
            resources: [
              { type: "video", title: "Microservices Architecture - Full Course", url: "https://www.youtube.com/watch?v=k03hMEiG-lM" },
              { type: "article", title: "Microsoft Microservices Architecture Guide", url: "https://learn.microsoft.com/en-us/dotnet/architecture/microservices/" }
            ]
          },
          {
            id: "sd-case-studies",
            title: "Real-World Case Studies",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Walk through designing YouTube, Twitter, URL shortener, WhatsApp, and Uber. Practice back-of-the-envelope calculations, draw architecture diagrams, and articulate trade-offs between different design choices.",
            resources: [
              { type: "video", title: "System Design Interview - Design YouTube", url: "https://www.youtube.com/watch?v=PMakBcy82DA" },
              { type: "article", title: "System Design Interview Questions Compilation", url: "https://github.com/checkcheckzz/system-design-interview" }
            ]
          }
        ]
      }
    ]
  },
  mobile: {
    id: "mobile",
    title: "Mobile Developer",
    icon: "Smartphone",
    description: "Build cross-platform and native mobile applications with modern frameworks and best practices.",
    difficulty: "Intermediate",
    estimatedTime: "4-5 Months",
    color: "from-blue-400 to-violet-600",
    glowColor: "rgba(99, 102, 241, 0.4)",
    sections: [
      {
        id: "mobile-basics",
        title: "Mobile Development Foundations",
        nodes: [
          {
            id: "mobile-js-ts",
            title: "JavaScript & TypeScript Refresher",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Brush up on modern JavaScript (ES6+) and TypeScript fundamentals essential for React Native. Understand types, interfaces, generics, async/await, and module systems used in mobile development.",
            resources: [
              { type: "video", title: "TypeScript Course for Beginners", url: "https://www.youtube.com/watch?v=30LWjhZzg50" },
              { type: "article", title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" }
            ]
          },
          {
            id: "mobile-rn-basics",
            title: "React Native Essentials",
            difficulty: "Intermediate",
            duration: "3 Weeks",
            description: "Build mobile apps with React Native. Master components, View/Text/SafeAreaView, StyleSheet, Flexbox layout, FlatList, navigation (React Navigation), and platform-specific code patterns for iOS and Android.",
            resources: [
              { type: "video", title: "React Native Crash Course 2024", url: "https://www.youtube.com/watch?v=ZBCUegTZF7M" },
              { type: "documentation", title: "React Native Official Docs", url: "https://reactnative.dev/docs/getting-started" }
            ]
          }
        ]
      },
      {
        id: "mobile-intermediate",
        title: "State Management & APIs",
        nodes: [
          {
            id: "mobile-state",
            title: "State Management (Redux, Zustand)",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Manage complex app state with Redux Toolkit or Zustand. Understand actions, reducers, selectors, middleware, and asynchronous thunks. Learn when to use local vs global state for optimal performance.",
            resources: [
              { type: "video", title: "Redux Toolkit Tutorial", url: "https://www.youtube.com/watch?v=bbkBuqC1rU4" },
              { type: "article", title: "Zustand State Management Guide", url: "https://docs.pmnd.rs/zustand/getting-started/introduction" }
            ]
          },
          {
            id: "mobile-api",
            title: "APIs & Real-Time Data",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Connect mobile apps to backend services. Implement REST API integration with Axios/Fetch, WebSocket for real-time features, offline-first with NetInfo, and secure token storage with expo-secure-store.",
            resources: [
              { type: "video", title: "React Native API Integration Guide", url: "https://www.youtube.com/watch?v=LAzCHG8MIOs" },
              { type: "article", title: "React Native Networking Docs", url: "https://reactnative.dev/docs/network" }
            ]
          }
        ]
      },
      {
        id: "mobile-advanced",
        title: "Production & Deployment",
        nodes: [
          {
            id: "mobile-push",
            title: "Push Notifications & Native Modules",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Implement push notifications with Firebase Cloud Messaging (FCM) for Android and APNs for iOS. Access native device features (camera, GPS, biometrics) through Expo modules and native bridging.",
            resources: [
              { type: "video", title: "React Native Push Notifications Guide", url: "https://www.youtube.com/watch?v=6uOP7DwMFk0" },
              { type: "article", title: "Expo Native Modules Documentation", url: "https://docs.expo.dev/modules/overview/" }
            ]
          },
          {
            id: "mobile-deploy",
            title: "App Store Deployment & CI/CD",
            difficulty: "Advanced",
            duration: "2 Weeks",
            description: "Prepare apps for production: code signing, app icons, splash screens, OTA updates with EAS Update. Deploy to Google Play Store and Apple App Store with automated CI/CD pipelines using GitHub Actions and EAS Build.",
            resources: [
              { type: "video", title: "React Native App Deployment - EAS Build", url: "https://www.youtube.com/watch?v=mV1R2Cb2tS4" },
              { type: "article", title: "React Native Testing & CI/CD Guide", url: "https://reactnative.dev/docs/testing-overview" }
            ]
          }
        ]
      }
    ]
  },
  dsa: {
    id: "dsa",
    title: "Data Structures & Algos",
    icon: "Network",
    description: "Develop strong problem-solving skills, analyze complexities, and master core interview patterns.",
    difficulty: "Advanced",
    estimatedTime: "4-5 Months",
    color: "from-purple-500 to-fuchsia-600",
    glowColor: "rgba(168, 85, 247, 0.4)",
    sections: [
      {
        id: "dsa-intro",
        title: "Computational Complexity",
        nodes: [
          {
            id: "dsa-complexity",
            title: "Big O Complexity Analysis",
            difficulty: "Beginner",
            duration: "1 Week",
            description: "Understand the mathematical foundations of performance check algorithms. Master Time Complexity (O(1), O(log n), O(n), O(n log n), O(n^2)), Space Complexity, and auxiliary memory usage in code runtime.",
            resources: [
              { type: "video", title: "Big O Notation Tutorial - Time and Space Complexity", url: "https://www.youtube.com/watch?v=V6mKVRU1evU" },
              { type: "article", title: "FreeCodeCamp Guide to Big O Analysis", url: "https://www.freecodecamp.org/news/big-o-notation-why-it-matters-and-why-it-doesnt-1674cfa8d53c/" }
            ]
          }
        ]
      },
      {
        id: "dsa-structures",
        title: "Basic Data Structures",
        nodes: [
          {
            id: "dsa-arrays",
            title: "Arrays & Hashing",
            difficulty: "Beginner",
            duration: "2 Weeks",
            description: "Learn memory properties of Arrays. Master standard coding interview techniques: Two Pointers, Sliding Window, prefix sums, and utilizing HashTables / HashMaps for constant O(1) time lookups and frequency counting.",
            resources: [
              { type: "video", title: "NeetCode Roadmap - Arrays and Hashing Patterns", url: "https://www.youtube.com/watch?v=W8eA85F2k4M" },
              { type: "article", title: "LeetCode Blind 75 List & Explanations", url: "https://techinterviewhandbook.org/best-practice-questions/" }
            ]
          },
          {
            id: "dsa-lists",
            title: "Linked Lists",
            difficulty: "Intermediate",
            duration: "2 Weeks",
            description: "Understand non-contiguous node linking in memory. Master Singly Linked Lists, Doubly Linked Lists, node deletion, reversing a linked list, cycle detection (Floyd's Tortoise and Hare), and merging lists.",
            resources: [
              { type: "video", title: "Linked List Interview Questions Explained", url: "https://www.youtube.com/watch?v=Fj1yfT7VvAo" },
              { type: "article", title: "Visualgo Interactive Linked Lists Simulator", url: "https://visualgo.net/en/list" }
            ]
          }
        ]
      },
      {
        id: "dsa-advanced",
        title: "Trees, Graphs & Dynamic Programming",
        nodes: [
          {
            id: "dsa-trees",
            title: "Trees & Graphs",
            difficulty: "Advanced",
            duration: "4 Weeks",
            description: "Master hierarchical relationships and nodes network tracking. Learn Binary Trees, Binary Search Trees (BST), Breadth-First Search (BFS), Depth-First Search (DFS), Dijkstra's Shortest Path, and detecting cycles in graphs.",
            resources: [
              { type: "video", title: "Tree & Graph Traversals Algorithms Crash Course", url: "https://www.youtube.com/watch?v=t0Cq6tVMRBA" },
              { type: "article", title: "GeeksforGeeks Graph Data Structure Guide", url: "https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/" }
            ]
          },
          {
            id: "dsa-dp",
            title: "Dynamic Programming",
            difficulty: "Advanced",
            duration: "4 Weeks",
            description: "Solve complex problems by breaking them into overlapping subproblems. Master recursion + memoization (Top-down) vs tabulation (Bottom-up), standard DP patterns like 0/1 Knapsack, Coin Change, and Longest Common Subsequence.",
            resources: [
              { type: "video", title: "Dynamic Programming Tutorial for Beginners (FreeCodeCamp)", url: "https://www.youtube.com/watch?v=oBt53YbR9K0" },
              { type: "article", title: "LeetCode Patterns for Dynamic Programming", url: "https://leetcode.com/discuss/general-discussion/458695/dynamic-programming-patterns" }
            ]
          }
        ]
      }
    ]
  },
  go: {
    id: "go", title: "Go (Golang) Developer", icon: "Code",
    description: "Build fast, concurrent backend services and CLI tools with Go's simple yet powerful design.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-sky-500 to-blue-700", glowColor: "rgba(14, 165, 233, 0.4)",
    sections: [
      { id: "go-basics", title: "Go Fundamentals", nodes: [
         { id: "go-syntax", title: "Go Syntax & Types", difficulty: "Beginner", duration: "1 Week", description: "Learn Go's clean syntax, static typing, packages, variables, control flow, and the unique defer/panic/recover pattern that makes error handling in Go distinctive.", resources: [
          { type: "video", title: "Go Tutorial for Beginners", url: "https://www.youtube.com/watch?v=YS4e9qoBaU" },
          { type: "video", title: "Go: The Complete Developer's Guide - Stephen Grider", url: "https://www.udemy.com/course/go-the-complete-developers-guide/" },
          { type: "article", title: "Go by Example", url: "https://gobyexample.com/" }
        ]},
        { id: "go-concurrency", title: "Concurrency (Goroutines & Channels)", difficulty: "Advanced", duration: "2 Weeks", description: "Master Go's concurrency model with goroutines, channels (buffered/unbuffered), select statements, mutexes, wait groups, and the CSP (Communicating Sequential Processes) paradigm.", resources: [
          { type: "video", title: "Go Concurrency Explained", url: "https://www.youtube.com/watch?v=V-0ifUKCkBI" },
          { type: "video", title: "Concurrent Programming in Go", url: "https://www.udemy.com/course/multithreading-in-go-language/" },
          { type: "article", title: "Official Go Concurrency Docs", url: "https://go.dev/doc/effective_go#concurrency" }
        ]}
      ]},
      { id: "go-web", title: "Web & Systems", nodes: [
        { id: "go-http", title: "HTTP Servers & REST APIs", difficulty: "Intermediate", duration: "2 Weeks", description: "Build web servers with net/http, gorilla/mux, or chi router. Create RESTful APIs, middleware chains, JSON handling, and template rendering for server-side applications.", resources: [
          { type: "video", title: "Building REST APIs in Go", url: "https://www.youtube.com/watch?v=h0sFqZQhF0s" },
          { type: "article", title: "Go Web Examples", url: "https://gowebexamples.com/" }
        ]},
        { id: "go-cli", title: "CLI Tools & Testing", difficulty: "Intermediate", duration: "1 Week", description: "Build command-line tools with cobra/viper, understand Go testing (table-driven tests, benchmarks, coverage), and learn profiling with pprof.", resources: [
          { type: "video", title: "Go CLI Apps with Cobra", url: "https://www.youtube.com/watch?v=W5b64DXeP0o" },
          { type: "article", title: "Go Testing Guide", url: "https://go.dev/doc/code#Testing" }
        ]}
      ]}
    ]
  },
  rust: {
    id: "rust", title: "Rust Systems Programmer", icon: "Terminal",
    description: "Write safe, blazingly fast systems software with Rust's ownership model and zero-cost abstractions.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-orange-600 to-red-700", glowColor: "rgba(234, 88, 12, 0.4)",
    sections: [
      { id: "rust-basics", title: "Ownership & Core", nodes: [
        { id: "rust-ownership", title: "Ownership, Borrowing & Lifetimes", difficulty: "Advanced", duration: "3 Weeks", description: "Master Rust's unique ownership system: moves vs copies, borrowing rules, reference lifetimes, lifetime elision, and how the borrow checker guarantees memory safety without a garbage collector.", resources: [
          { type: "video", title: "Rust Ownership Explained", url: "https://www.youtube.com/watch?v=VFIISmDkYPs" },
          { type: "documentation", title: "The Rust Book - Ownership", url: "https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html" }
        ]},
        { id: "rust-types", title: "Types, Traits & Generics", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand Rust's type system: structs, enums, pattern matching, traits, generics, trait objects, impl blocks, and derived traits for custom behavior.", resources: [
          { type: "video", title: "Rust Traits and Generics", url: "https://www.youtube.com/watch?v=bnnacleqg6k" },
          { type: "article", title: "Rust by Example - Traits", url: "https://doc.rust-lang.org/stable/rust-by-example/trait.html" }
        ]}
      ]},
      { id: "rust-advanced", title: "Advanced Rust", nodes: [
        { id: "rust-unsafe", title: "Unsafe Rust & FFI", difficulty: "Advanced", duration: "3 Weeks", description: "Learn unsafe Rust for low-level systems programming: raw pointers, unsafe functions, FFI with C libraries, and building safe abstractions around unsafe code.", resources: [
          { type: "video", title: "Unsafe Rust Deep Dive", url: "https://www.youtube.com/watch?v=0Q3sFk_cF1E" },
          { type: "article", title: "Rustonomicon - The Dark Arts of Rust", url: "https://doc.rust-lang.org/nomicon/" }
        ]},
        { id: "rust-async", title: "Async Rust & Web Frameworks", difficulty: "Advanced", duration: "2 Weeks", description: "Build async applications with tokio/async-std, understand futures, async/await, and build web services with Actix-web or Axum frameworks.", resources: [
          { type: "video", title: "Async Rust in Practice", url: "https://www.youtube.com/watch?v=ThvQCy6B4Y0" },
          { type: "documentation", title: "Tokio Async Runtime Docs", url: "https://tokio.rs/tokio/tutorial" }
        ]}
      ]}
    ]
  },
  cpp: {
    id: "cpp", title: "C/C++ Developer", icon: "Terminal",
    description: "Master systems programming, memory management, and high-performance computing with C and C++.",
    difficulty: "Advanced", estimatedTime: "5-7 Months",
    color: "from-blue-600 to-indigo-800", glowColor: "rgba(37, 99, 235, 0.4)",
    sections: [
      { id: "c-basics", title: "C Fundamentals", nodes: [
        { id: "c-syntax", title: "C Syntax & Pointers", difficulty: "Intermediate", duration: "3 Weeks", description: "Master C syntax, memory layout, pointers, pointer arithmetic, arrays, strings, structs, dynamic memory allocation (malloc/calloc/free), and function pointers.", resources: [
          { type: "video", title: "C Programming Full Course", url: "https://www.youtube.com/watch?v=8PopR3x-VXw" },
          { type: "article", title: "Learn-C.org Interactive Tutorial", url: "https://www.learn-c.org/" }
        ]},
        { id: "c-memory", title: "Memory Management & Data Structures", difficulty: "Advanced", duration: "3 Weeks", description: "Implement custom data structures in C: linked lists, hash tables, trees. Understand stack vs heap allocation, memory leaks, valgrind, and manual memory management patterns.", resources: [
          { type: "video", title: "Memory Management in C", url: "https://www.youtube.com/watch?v=qGJZx7MEtKM" },
          { type: "article", title: "Beej's Guide to C Programming", url: "https://beej.us/guide/bgc/" }
        ]}
      ]},
      { id: "cpp-oop", title: "C++ & OOP", nodes: [
        { id: "cpp-basics", title: "C++ Classes & OOP", difficulty: "Intermediate", duration: "3 Weeks", description: "Transition from C to C++: classes, inheritance, polymorphism, virtual functions, RAII, rule of five, operator overloading, templates, and the STL (Standard Template Library).", resources: [
          { type: "video", title: "C++ Full Course for Beginners", url: "https://www.youtube.com/watch?v=8jLOx1hD3_o" },
          { type: "documentation", title: "cplusplus.com Reference", url: "https://cplusplus.com/doc/tutorial/" }
        ]},
        { id: "cpp-modern", title: "Modern C++ (11/17/20)", difficulty: "Advanced", duration: "3 Weeks", description: "Modern C++ features: smart pointers (unique_ptr, shared_ptr), lambdas, move semantics, perfect forwarding, constexpr, concepts, ranges, and coroutines in C++20.", resources: [
          { type: "video", title: "Modern C++ Features Explained", url: "https://www.youtube.com/watch?v=UABeGFGayYI" },
          { type: "article", title: "C++ Core Guidelines", url: "https://isocpp.github.io/CppCoreGuidelines/" }
        ]}
      ]}
    ]
  },
  typescript: {
    id: "typescript", title: "TypeScript Developer", icon: "Code",
    description: "Write type-safe JavaScript with TypeScript's advanced type system and modern tooling.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-blue-500 to-indigo-600", glowColor: "rgba(59, 130, 246, 0.4)",
    sections: [
      { id: "ts-basics", title: "Type System Core", nodes: [
        { id: "ts-types", title: "Types, Interfaces & Generics", difficulty: "Beginner", duration: "2 Weeks", description: "Learn TypeScript's type system: primitive types, interfaces, type aliases, union/intersection types, generics, type inference, and the difference between types and interfaces.", resources: [
          { type: "video", title: "TypeScript Handbook - Full Course", url: "https://www.youtube.com/watch?v=30LWjhZzg50" },
          { type: "documentation", title: "TypeScript Official Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" }
        ]},
        { id: "ts-advanced", title: "Advanced Types & Utility Types", difficulty: "Intermediate", duration: "2 Weeks", description: "Master advanced TypeScript: conditional types, mapped types, template literal types, satisfies operator, branded types, and built-in utility types (Partial, Pick, Omit, Record, etc.).", resources: [
          { type: "video", title: "Advanced TypeScript Types", url: "https://www.youtube.com/watch?v=ZkLgqsT2T7Q" },
          { type: "article", title: "TypeScript Utility Types Guide", url: "https://www.typescriptlang.org/docs/handbook/utility-types.html" }
        ]}
      ]},
      { id: "ts-projects", title: "Real-World TypeScript", nodes: [
        { id: "ts-config", title: "Project Setup & Tooling", difficulty: "Beginner", duration: "1 Week", description: "Configure TypeScript projects: tsconfig.json options, strict mode, module resolution, path aliases, ESLint integration, and building type declaration files for libraries.", resources: [
          { type: "video", title: "TypeScript Project Setup Guide", url: "https://www.youtube.com/watch?v=62xqJzEhb5E" },
          { type: "article", title: "TypeScript tsconfig Reference", url: "https://www.typescriptlang.org/tsconfig" }
        ]},
        { id: "ts-ecosystem", title: "TypeScript with React, Node & Express", difficulty: "Intermediate", duration: "2 Weeks", description: "Use TypeScript with React (props typing, hooks, context), Node.js/Express APIs, and database ORMs like Prisma with full type safety across the entire stack.", resources: [
          { type: "video", title: "TypeScript with React", url: "https://www.youtube.com/watch?v=TPACABQTH0M" },
          { type: "article", title: "React TypeScript Cheatsheet", url: "https://react-typescript-cheatsheet.netlify.app/" }
        ]}
      ]}
    ]
  },
  kubernetes: {
    id: "kubernetes", title: "Kubernetes Admin", icon: "Layers",
    description: "Orchestrate containerized workloads with Kubernetes for production-grade deployments.",
    difficulty: "Advanced", estimatedTime: "4-5 Months",
    color: "from-blue-400 to-cyan-600", glowColor: "rgba(59, 130, 246, 0.4)",
    sections: [
      { id: "k8s-basics", title: "Kubernetes Fundamentals", nodes: [
         { id: "k8s-concepts", title: "Pods, Deployments & Services", difficulty: "Intermediate", duration: "2 Weeks", description: "Master core K8s primitives: Pods (the smallest deployable unit), Deployments (declarative updates), Services (networking abstractions), Namespaces, and labels/selectors for organization.", resources: [
          { type: "video", title: "Kubernetes Tutorial for Beginners (Nana)", url: "https://www.youtube.com/watch?v=X48VuDVv0do" },
          { type: "video", title: "Certified Kubernetes Administrator (CKA) - Mumshad Mannambeth", url: "https://www.udemy.com/course/certified-kubernetes-administrator-with-practice-tests/" },
          { type: "documentation", title: "Kubernetes Official Docs - Concepts", url: "https://kubernetes.io/docs/concepts/" }
        ]},
        { id: "k8s-config", title: "ConfigMaps, Secrets & Storage", difficulty: "Intermediate", duration: "1 Week", description: "Manage configuration with ConfigMaps and Secrets. Understand persistent volumes (PV/PVC), storage classes, StatefulSets for stateful applications, and Helm charts for packaging.", resources: [
          { type: "video", title: "Kubernetes ConfigMaps & Secrets", url: "https://www.youtube.com/watch?v=ykN_EyANbqE" },
          { type: "article", title: "Helm Package Manager Guide", url: "https://helm.sh/docs/intro/quickstart/" }
        ]}
      ]},
      { id: "k8s-ops", title: "Operations & Scaling", nodes: [
        { id: "k8s-networking", title: "Ingress, DNS & Service Mesh", difficulty: "Advanced", duration: "2 Weeks", description: "Configure Ingress controllers (NGINX, Traefik), DNS with CoreDNS, Network Policies, and service meshes (Istio, Linkerd) for advanced traffic management, mTLS, and observability.", resources: [
          { type: "video", title: "Kubernetes Ingress Explained", url: "https://www.youtube.com/watch?v=80FCUY8mH4A" },
          { type: "article", title: "Istio Service Mesh Guide", url: "https://istio.io/latest/docs/concepts/what-is-istio/" }
        ]},
        { id: "k8s-monitoring", title: "Monitoring, Autoscaling & CI/CD", difficulty: "Advanced", duration: "2 Weeks", description: "Monitor clusters with Prometheus/Grafana, set up Horizontal Pod Autoscaler (HPA) and Cluster Autoscaler, and implement GitOps workflows with ArgoCD for continuous deployment.", resources: [
          { type: "video", title: "Kubernetes Monitoring with Prometheus", url: "https://www.youtube.com/watch?v=h4Sl21AKiDg" },
          { type: "article", title: "ArgoCD GitOps Tutorial", url: "https://argo-cd.readthedocs.io/en/stable/getting_started/" }
        ]}
      ]}
    ]
  },
  docker: {
    id: "docker", title: "Docker & Containers", icon: "Terminal",
    description: "Containerize applications, optimize images, and orchestrate multi-service environments.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-blue-400 to-sky-600", glowColor: "rgba(59, 130, 246, 0.4)",
    sections: [
      { id: "docker-basics", title: "Container Fundamentals", nodes: [
         { id: "docker-core", title: "Dockerfiles & Image Building", difficulty: "Beginner", duration: "1 Week", description: "Write Dockerfiles: FROM, RUN, COPY, ADD, CMD, ENTRYPOINT. Understand layer caching, multi-stage builds for smaller images, and best practices for production-ready Dockerfiles.", resources: [
          { type: "video", title: "Docker Tutorial for Beginners (Mosh)", url: "https://www.youtube.com/watch?v=pTFZFxd4hOI" },
          { type: "video", title: "Docker Mastery - Bret Fisher", url: "https://www.udemy.com/course/docker-mastery/" },
          { type: "documentation", title: "Dockerfile Best Practices", url: "https://docs.docker.com/develop/develop-images/dockerfile_best-practices/" }
        ]},
        { id: "docker-compose", title: "Docker Compose & Networking", difficulty: "Intermediate", duration: "1 Week", description: "Orchestrate multi-container apps with Docker Compose: service definitions, networks, volumes, environment variables, healthchecks, and dependency management between containers.", resources: [
          { type: "video", title: "Docker Compose in Practice", url: "https://www.youtube.com/watch?v=HG6y4Z2R-fI" },
          { type: "article", title: "Official Compose File Reference", url: "https://docs.docker.com/compose/compose-file/" }
        ]}
      ]},
      { id: "docker-advanced", title: "Advanced Container Ops", nodes: [
        { id: "docker-registry", title: "Registries, Security & CI/CD", difficulty: "Intermediate", duration: "2 Weeks", description: "Push/pull images from registries (Docker Hub, ECR, GCR), scan images for vulnerabilities, implement container security best practices, and integrate Docker into GitHub Actions CI/CD pipelines.", resources: [
          { type: "video", title: "Docker Security Best Practices", url: "https://www.youtube.com/watch?v=O2ysw3d0sB0" },
          { type: "article", title: "Docker in CI/CD Guide", url: "https://docs.docker.com/ci-cd/" }
        ]},
        { id: "docker-orch", title: "Docker Swarm & Production Deploy", difficulty: "Advanced", duration: "1 Week", description: "Explore Docker Swarm for clustering, understand rolling updates, secrets management in Swarm, and options for running containers in production (ECS, EKS, AKS, GKE).", resources: [
          { type: "video", title: "Docker Swarm Tutorial", url: "https://www.youtube.com/watch?v=TVLUDwIM0NQ" },
          { type: "article", title: "Deploy Docker to AWS ECS", url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/docker-basics.html" }
        ]}
      ]}
    ]
  },
  linux: {
    id: "linux", title: "Linux Administration", icon: "Terminal",
    description: "Administer Linux systems, automate tasks with shell scripting, and manage servers.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-yellow-500 to-amber-700", glowColor: "rgba(245, 158, 11, 0.4)",
    sections: [
      { id: "linux-basics", title: "Linux Fundamentals", nodes: [
        { id: "linux-cli", title: "Command Line & File System", difficulty: "Beginner", duration: "2 Weeks", description: "Navigate the Linux filesystem, master essential commands (ls, cd, grep, find, sed, awk), understand file permissions (chmod/chown), process management (ps, top, kill), and piping/redirection.", resources: [
          { type: "video", title: "Linux Command Line Full Course", url: "https://www.youtube.com/watch?v=wBp0Rb-ZJak" },
          { type: "article", title: "Linux Command Line Cheat Sheet", url: "https://cheatography.com/davechild/cheat-sheets/linux-command-line/" }
        ]},
        { id: "linux-shell", title: "Bash Scripting & Automation", difficulty: "Intermediate", duration: "2 Weeks", description: "Write robust bash scripts: variables, conditionals, loops, functions, error handling, cron jobs for scheduling, and automating routine system administration tasks.", resources: [
          { type: "video", title: "Bash Scripting Full Course", url: "https://www.youtube.com/watch?v=2733cRPudvI" },
          { type: "article", title: "Advanced Bash-Scripting Guide", url: "https://tldp.org/LDP/abs/html/" }
        ]}
      ]},
      { id: "linux-admin", title: "System Administration", nodes: [
        { id: "linux-services", title: "Services, Logging & Networking", difficulty: "Intermediate", duration: "2 Weeks", description: "Manage systemd services, journald logging, configure network interfaces, firewalls (iptables/ufw), DNS resolution, SSH keys, and troubleshoot connectivity with netstat, ss, tcpdump.", resources: [
          { type: "video", title: "Linux System Administration Guide", url: "https://www.youtube.com/watch?v=2H9gq6bJ3j4" },
          { type: "article", title: "DigitalOcean Linux Basics", url: "https://www.digitalocean.com/community/tutorials/linux-basics" }
        ]},
        { id: "linux-security", title: "Security, Containers & Cloud", difficulty: "Advanced", duration: "2 Weeks", description: "Harden Linux systems, manage users/groups, configure sudoers, implement SELinux/AppArmor, work with Linux containers (LXC), and manage cloud VMs (AWS EC2, DigitalOcean droplets).", resources: [
          { type: "video", title: "Linux Security Best Practices", url: "https://www.youtube.com/watch?v=Ww2E0qSXdY0" },
          { type: "article", title: "Linux Hardening Guide", url: "https://www.cyberciti.biz/tips/linux-security.html" }
        ]}
      ]}
    ]
  },
  sql: {
    id: "sql", title: "SQL & Databases", icon: "Server",
    description: "Design relational databases, write optimized queries, and manage data at scale.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-blue-400 to-cyan-600", glowColor: "rgba(6, 182, 212, 0.4)",
    sections: [
      { id: "sql-core", title: "Core SQL", nodes: [
        { id: "sql-queries", title: "Queries, Joins & Aggregations", difficulty: "Beginner", duration: "2 Weeks", description: "Master SELECT statements, WHERE filtering, JOINs (INNER, LEFT, RIGHT, FULL), GROUP BY, HAVING, aggregate functions (COUNT, SUM, AVG), subqueries, CTEs, and window functions.", resources: [
          { type: "video", title: "SQL Full Course (Mosh)", url: "https://www.youtube.com/watch?v=7S_tz1z_5bA" },
          { type: "video", title: "The Ultimate MySQL Bootcamp - Colt Steele", url: "https://www.udemy.com/course/the-ultimate-mysql-bootcamp-go-from-sql-beginner-to-expert/" },
          { type: "article", title: "PostgreSQL Official Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html" }
        ]},
        { id: "sql-design", title: "Schema Design & Normalization", difficulty: "Intermediate", duration: "2 Weeks", description: "Design efficient database schemas: normalization (1NF, 2NF, 3NF), entity-relationship diagrams, primary/foreign keys, indexes, constraints, and migration strategies.", resources: [
          { type: "video", title: "Database Design Course", url: "https://www.youtube.com/watch?v=ztHopE5Wnpc" },
          { type: "article", title: "Database Normalization Explained", url: "https://www.guru99.com/database-normalization.html" }
        ]}
      ]},
      { id: "sql-advanced", title: "Advanced Database Topics", nodes: [
        { id: "sql-perf", title: "Performance Tuning & Indexing", difficulty: "Advanced", duration: "2 Weeks", description: "Analyze query performance with EXPLAIN ANALYZE, create effective B-tree/hash/GIN indexes, understand query planner decisions, optimize slow queries, and use connection pooling (PgBouncer).", resources: [
          { type: "video", title: "PostgreSQL Performance Tuning", url: "https://www.youtube.com/watch?v=p0FzDx88-ZI" },
          { type: "article", title: "Use The Index, Luke", url: "https://use-the-index-luke.com/" }
        ]},
        { id: "sql-transactions", title: "Transactions, Locking & Replication", difficulty: "Advanced", duration: "2 Weeks", description: "Manage concurrent access with transactions, isolation levels, locks, deadlocks. Set up streaming replication, read replicas, backup/restore strategies, and high availability configurations.", resources: [
          { type: "video", title: "PostgreSQL Replication Guide", url: "https://www.youtube.com/watch?v=0N3ef1sG6QM" },
          { type: "article", title: "PostgreSQL High Availability", url: "https://www.postgresql.org/docs/current/high-availability.html" }
        ]}
      ]}
    ]
  },
  nodejs: {
    id: "nodejs", title: "Node.js Deep Dive", icon: "Terminal",
    description: "Master Node.js runtime, event loop, streams, and build production-grade server applications.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-green-500 to-lime-600", glowColor: "rgba(34, 197, 94, 0.4)",
    sections: [
      { id: "node-core", title: "Runtime & Architecture", nodes: [
         { id: "node-event", title: "Event Loop & Async Patterns", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand the Node.js event loop (phases, timers, microtasks), async patterns (callbacks, Promises, async/await), EventEmitter, and the difference between process.nextTick and setImmediate.", resources: [
          { type: "video", title: "Node.js Event Loop Explained", url: "https://www.youtube.com/watch?v=PNa9OMajw9w" },
          { type: "video", title: "NodeJS - The Complete Guide - Maximilian Schwarzmüller", url: "https://www.udemy.com/course/nodejs-the-complete-guide/" },
          { type: "article", title: "Node.js Event Loop Guide", url: "https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/" }
        ]},
        { id: "node-streams", title: "Streams, Buffers & File System", difficulty: "Advanced", duration: "2 Weeks", description: "Master Node.js streams (readable, writable, transform, duplex), pipe chains, buffers for binary data, file system operations (fs module), and handling large files efficiently.", resources: [
          { type: "video", title: "Node.js Streams Tutorial", url: "https://www.youtube.com/watch?v=GlybFFpD5bE" },
          { type: "video", title: "Microservices with Node.js and Docker - Stephen Grider", url: "https://www.udemy.com/course/microservices-with-node-js-and-docker/" },
          { type: "article", title: "Node.js Streams Handbook", url: "https://nodejs.org/en/docs/guides/backpressuring-in-streams/" }
        ]}
      ]},
      { id: "node-prod", title: "Production Node.js", nodes: [
        { id: "node-express", title: "Express & API Patterns", difficulty: "Intermediate", duration: "2 Weeks", description: "Build production APIs with Express: routing, middleware, error handling, input validation (Joi/Zod), rate limiting, file uploads, and API versioning strategies.", resources: [
          { type: "video", title: "Express.js Full Course", url: "https://www.youtube.com/watch?v=Oe421EPjeBE" },
          { type: "article", title: "Express Production Best Practices", url: "https://expressjs.com/en/advanced/best-practice-performance.html" }
        ]},
        { id: "node-scale", title: "Scaling, Clustering & Workers", difficulty: "Advanced", duration: "2 Weeks", description: "Scale Node.js applications: cluster module for multi-core, worker threads for CPU-intensive tasks, PM2 process manager, load balancing, and building microservices with Nest.js or Fastify.", resources: [
          { type: "video", title: "Scaling Node.js Applications", url: "https://www.youtube.com/watch?v=M2wB3QhkG4M" },
          { type: "article", title: "PM2 Process Manager Guide", url: "https://pm2.keymetrics.io/docs/usage/pm2-doc-single-page/" }
        ]}
      ]}
    ]
  },
  graphql: {
    id: "graphql", title: "GraphQL Developer", icon: "Code",
    description: "Design flexible, efficient APIs with GraphQL query language and modern tooling.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-pink-500 to-purple-600", glowColor: "rgba(217, 70, 239, 0.4)",
    sections: [
      { id: "gql-basics", title: "GraphQL Fundamentals", nodes: [
        { id: "gql-schema", title: "Schema, Types & Queries", difficulty: "Beginner", duration: "1 Week", description: "Design GraphQL schemas: types, fields, arguments, query/mutation/subscription types, non-null modifiers, lists, enums, interfaces, and union types for flexible data modeling.", resources: [
          { type: "video", title: "GraphQL Crash Course", url: "https://www.youtube.com/watch?v=ZQL7tL2S0oQ" },
          { type: "documentation", title: "GraphQL Official Specification", url: "https://spec.graphql.org/" }
        ]},
        { id: "gql-resolvers", title: "Resolvers, Mutations & Subscriptions", difficulty: "Intermediate", duration: "2 Weeks", description: "Implement resolvers, data loaders for N+1 problem, mutation design patterns, real-time subscriptions via WebSocket, input types, and pagination (cursor-based vs offset-based).", resources: [
          { type: "video", title: "GraphQL Resolvers and Mutations", url: "https://www.youtube.com/watch?v=Y0lDGjwRYKw" },
          { type: "article", title: "Apollo GraphQL Server Docs", url: "https://www.apollographql.com/docs/apollo-server/" }
        ]}
      ]},
      { id: "gql-advanced", title: "Advanced GraphQL", nodes: [
        { id: "gql-auth", title: "Auth, Federation & Security", difficulty: "Advanced", duration: "2 Weeks", description: "Implement authentication directives, field-level authorization, rate limiting, query depth limiting, persisted queries. Learn Apollo Federation for microservice GraphQL gateways.", resources: [
          { type: "video", title: "GraphQL Security Best Practices", url: "https://www.youtube.com/watch?v=Uq1wMDsXIfQ" },
          { type: "article", title: "Apollo Federation Docs", url: "https://www.apollographql.com/docs/federation/" }
        ]},
        { id: "gql-tools", title: "Tooling & Client Integration", difficulty: "Intermediate", duration: "1 Week", description: "Use GraphQL Playground/GraphiQL IDE, integrate with React via Apollo Client or Relay, cache normalization, optimistic updates, and code generation (GraphQL Code Generator).", resources: [
          { type: "video", title: "Apollo Client with React", url: "https://www.youtube.com/watch?v=6qyR30M9eJE" },
          { type: "article", title: "GraphQL Code Generator Docs", url: "https://the-guild.dev/graphql/codegen" }
        ]}
      ]}
    ]
  },
  machinelearning: {
    id: "machinelearning", title: "Machine Learning", icon: "Zap",
    description: "Build intelligent systems with supervised, unsupervised, and reinforcement learning algorithms.",
    difficulty: "Advanced", estimatedTime: "5-7 Months",
    color: "from-purple-500 to-pink-600", glowColor: "rgba(168, 85, 247, 0.4)",
    sections: [
      { id: "ml-basics", title: "ML Foundations", nodes: [
        { id: "ml-math", title: "Math for ML (Linear Algebra, Calculus)", difficulty: "Intermediate", duration: "3 Weeks", description: "Refresh essential mathematics: linear algebra (vectors, matrices, eigenvalues), calculus (gradients, chain rule), probability (Bayes theorem, distributions), and statistics (mean, variance, hypothesis testing).", resources: [
          { type: "video", title: "Mathematics for Machine Learning", url: "https://www.youtube.com/watch?v=WU0e1I7pN9Y" },
          { type: "article", title: "DeepLearning.AI Math Refresher", url: "https://www.deeplearning.ai/resources/" }
        ]},
        { id: "ml-supervised", title: "Supervised Learning (Regression & Classification)", difficulty: "Intermediate", duration: "3 Weeks", description: "Implement supervised algorithms: linear/logistic regression, decision trees, random forests, SVM, k-NN. Learn train/test split, cross-validation, bias-variance tradeoff, and feature engineering.", resources: [
          { type: "video", title: "Machine Learning Course (Andrew Ng)", url: "https://www.youtube.com/watch?v=jGwO_UgCF0I" },
          { type: "video", title: "Machine Learning A-Z - Kirill Eremenko", url: "https://www.udemy.com/course/machinelearning/" },
          { type: "article", title: "Scikit-Learn Supervised Learning Guide", url: "https://scikit-learn.org/stable/supervised_learning.html" }
        ]},
        { id: "ml-unsupervised", title: "Unsupervised Learning & Dimensionality Reduction", difficulty: "Advanced", duration: "2 Weeks", description: "Learn clustering algorithms (k-means, DBSCAN, hierarchical), PCA for dimensionality reduction, t-SNE for visualization, anomaly detection, and association rule mining.", resources: [
          { type: "video", title: "Unsupervised Learning Explained", url: "https://www.youtube.com/watch?v=JnnaDNNb380" },
          { type: "video", title: "Data Science and Machine Learning Bootcamp - Frank Kane", url: "https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/" },
          { type: "article", title: "Scikit-Learn Unsupervised Learning", url: "https://scikit-learn.org/stable/unsupervised_learning.html" }
        ]},
        { id: "ml-nn", title: "Neural Networks & Deep Learning", difficulty: "Advanced", duration: "4 Weeks", description: "Build neural networks with TensorFlow/PyTorch: perceptrons, activation functions, backpropagation, CNNs for images, RNNs/LSTMs for sequences, transfer learning, and training on GPUs.", resources: [
          { type: "video", title: "Deep Learning Specialization (Andrew Ng)", url: "https://www.youtube.com/watch?v=CS4cs9xVecg" },
          { type: "video", title: "Complete Guide to TensorFlow - Jose Portilla", url: "https://www.udemy.com/course/complete-guide-to-tensorflow-for-deep-learning-with-python/" },
          { type: "article", title: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/" }
        ]}
      ]},
      { id: "ml-advanced", title: "Advanced ML & Deep Learning", nodes: [
        { id: "ml-unsupervised", title: "Unsupervised Learning & Dimensionality Reduction", difficulty: "Advanced", duration: "2 Weeks", description: "Learn clustering algorithms (k-means, DBSCAN, hierarchical), PCA for dimensionality reduction, t-SNE for visualization, anomaly detection, and association rule mining.", resources: [
          { type: "video", title: "Unsupervised Learning Explained", url: "https://www.youtube.com/watch?v=JnnaDNNb380" },
          { type: "article", title: "Scikit-Learn Unsupervised Learning", url: "https://scikit-learn.org/stable/unsupervised_learning.html" }
        ]},
        { id: "ml-nn", title: "Neural Networks & Deep Learning", difficulty: "Advanced", duration: "4 Weeks", description: "Build neural networks with TensorFlow/PyTorch: perceptrons, activation functions, backpropagation, CNNs for images, RNNs/LSTMs for sequences, transfer learning, and training on GPUs.", resources: [
          { type: "video", title: "Deep Learning Specialization (Andrew Ng)", url: "https://www.youtube.com/watch?v=CS4cs9xVecg" },
          { type: "article", title: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials/" }
        ]}
      ]}
    ]
  },
  datascience: {
    id: "datascience", title: "Data Science", icon: "BarChart",
    description: "Extract insights from data using statistical analysis, visualization, and scientific computing.",
    difficulty: "Intermediate", estimatedTime: "4-5 Months",
    color: "from-green-400 to-teal-600", glowColor: "rgba(52, 211, 153, 0.4)",
    sections: [
      { id: "ds-tools", title: "Core Tools & Analysis", nodes: [
        { id: "ds-pandas", title: "Pandas, NumPy & Data Wrangling", difficulty: "Beginner", duration: "2 Weeks", description: "Manipulate data with Pandas DataFrames, NumPy arrays, handle missing data, merge/join datasets, groupby operations, pivot tables, and efficient vectorized operations.", resources: [
          { type: "video", title: "Python Data Analysis with Pandas", url: "https://www.youtube.com/watch?v=vmEHCJofslg" },
          { type: "documentation", title: "Pandas User Guide", url: "https://pandas.pydata.org/docs/user_guide/index.html" }
        ]},
        { id: "ds-viz", title: "Data Visualization (Matplotlib, Seaborn, Plotly)", difficulty: "Beginner", duration: "2 Weeks", description: "Create compelling visualizations: line/bar/scatter plots, histograms, heatmaps, box plots, interactive dashboards with Plotly, and storytelling with data.", resources: [
          { type: "video", title: "Python Data Visualization Full Course", url: "https://www.youtube.com/watch?v=MP0E0dIbpbY" },
          { type: "article", title: "Seaborn Tutorial", url: "https://seaborn.pydata.org/tutorial.html" }
        ]}
      ]},
      { id: "ds-advanced", title: "Statistics & Big Data", nodes: [
        { id: "ds-statistics", title: "Statistical Analysis & A/B Testing", difficulty: "Intermediate", duration: "2 Weeks", description: "Apply statistical methods: hypothesis testing, p-values, confidence intervals, ANOVA, chi-square tests, correlation analysis, and designing A/B experiments for product decisions.", resources: [
          { type: "video", title: "Statistics for Data Science", url: "https://www.youtube.com/watch?v=xxpc-HPKN28" },
          { type: "article", title: "StatsModels Documentation", url: "https://www.statsmodels.org/stable/index.html" }
        ]},
        { id: "ds-bigdata", title: "Big Data Tools (Spark, SQL at Scale)", difficulty: "Advanced", duration: "3 Weeks", description: "Process large datasets with PySpark, Spark SQL, understand RDDs/DataFrames, distributed computing concepts, and work with cloud data warehouses (BigQuery, Redshift, Snowflake).", resources: [
          { type: "video", title: "PySpark Full Course", url: "https://www.youtube.com/watch?v=_C8kdS1O7kM" },
          { type: "article", title: "Apache Spark Quickstart", url: "https://spark.apache.org/docs/latest/quick-start.html" }
        ]}
      ]}
    ]
  },
  aiengineering: {
    id: "aiengineering", title: "AI Engineering & LLMs", icon: "Zap",
    description: "Build production AI systems with LLMs, vector databases, and agent architectures.",
    difficulty: "Advanced", estimatedTime: "4-5 Months",
    color: "from-violet-500 to-fuchsia-600", glowColor: "rgba(139, 92, 246, 0.4)",
    sections: [
      { id: "ai-basics", title: "LLM Fundamentals", nodes: [
        { id: "ai-prompt", title: "Prompt Engineering & RAG", difficulty: "Intermediate", duration: "2 Weeks", description: "Master prompt engineering techniques (chain-of-thought, few-shot, structured outputs), implement Retrieval-Augmented Generation (RAG) with vector databases (Pinecone, Weaviate, Chroma), and understand embedding models.", resources: [
          { type: "video", title: "Prompt Engineering Guide", url: "https://www.youtube.com/watch?v=e-7R0MxAt70" },
          { type: "article", title: "RAG Architecture Guide", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/" }
        ]},
        { id: "ai-langchain", title: "LangChain & Agent Frameworks", difficulty: "Advanced", duration: "3 Weeks", description: "Build LLM applications with LangChain: chains, agents, tools, memory, document loaders, and streaming. Implement autonomous agents with ReAct pattern and multi-agent orchestration.", resources: [
          { type: "video", title: "LangChain Full Course", url: "https://www.youtube.com/watch?v=nE2skSRWTTs" },
          { type: "documentation", title: "LangChain Official Docs", url: "https://python.langchain.com/docs/get_started/introduction" }
        ]}
      ]},
      { id: "ai-prod", title: "Production AI", nodes: [
        { id: "ai-llmops", title: "LLM Ops & Fine-Tuning", difficulty: "Advanced", duration: "3 Weeks", description: "Fine-tune open-source LLMs (Llama, Mistral) with LoRA/QLoRA, deploy models with vLLM or TGI, implement guardrails, monitor token usage/cost, and evaluate LLM outputs with structured metrics.", resources: [
          { type: "video", title: "Fine-tuning LLMs with LoRA", url: "https://www.youtube.com/watch?v=YV1Hp8pB6Eo" },
          { type: "article", title: "Hugging Face PEFT Guide", url: "https://huggingface.co/docs/peft/en/index" }
        ]},
        { id: "ai-ethics", title: "AI Safety, Ethics & Alignment", difficulty: "Intermediate", duration: "1 Week", description: "Understand AI alignment challenges, bias detection and mitigation, content filtering, red-teaming, responsible AI practices, and emerging regulations around generative AI.", resources: [
          { type: "video", title: "AI Safety Explained", url: "https://www.youtube.com/watch?v=hJ3UqNzC9A0" },
          { type: "article", title: "Responsible AI Practices", url: "https://ai.google/responsibilities/responsible-ai-practices/" }
        ]}
      ]}
    ]
  },
  cybersecurity: {
    id: "cybersecurity", title: "Cybersecurity Analyst", icon: "Shield",
    description: "Protect systems, networks, and data through security analysis, ethical hacking, and defense.",
    difficulty: "Advanced", estimatedTime: "5-7 Months",
    color: "from-red-600 to-red-900", glowColor: "rgba(220, 38, 38, 0.4)",
    sections: [
      { id: "sec-basics", title: "Security Foundations", nodes: [
        { id: "sec-networks", title: "Network Security & Cryptography", difficulty: "Intermediate", duration: "3 Weeks", description: "Understand network security: firewalls, IDS/IPS, VPNs, TLS/SSL, encryption algorithms (AES, RSA), hashing (SHA), digital signatures, PKI infrastructure, and common network attack vectors.", resources: [
          { type: "video", title: "Network Security Full Course", url: "https://www.youtube.com/watch?v=6bCzUJH3y6Y" },
          { type: "article", title: "OWASP Network Security Guide", url: "https://owasp.org/www-community/net-security" }
        ]},
        { id: "sec-web", title: "Web Security & OWASP Top 10", difficulty: "Intermediate", duration: "2 Weeks", description: "Master web application security: OWASP Top 10 (XSS, SQLi, CSRF, SSRF), secure authentication, CSRF tokens, CSP headers, input sanitization, and secure session management.", resources: [
          { type: "video", title: "OWASP Top 10 Explained", url: "https://www.youtube.com/watch?v=4c6TP7EHuBw" },
          { type: "documentation", title: "OWASP Top 10 - 2021", url: "https://owasp.org/Top10/" }
        ]}
      ]},
      { id: "sec-advanced", title: "Advanced Security", nodes: [
        { id: "sec-ethical", title: "Ethical Hacking & Penetration Testing", difficulty: "Advanced", duration: "4 Weeks", description: "Learn ethical hacking methodology: reconnaissance (nmap, OSINT), vulnerability scanning (Nessus, OpenVAS), exploitation (Metasploit, Burp Suite), privilege escalation, and reporting.", resources: [
          { type: "video", title: "Ethical Hacking Full Course", url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE" },
          { type: "article", title: "Hack The Box Academy", url: "https://www.hackthebox.com/academy" }
        ]},
        { id: "sec-cloud", title: "Cloud Security & Compliance", difficulty: "Advanced", duration: "2 Weeks", description: "Secure cloud infrastructure: IAM policies, security groups, encryption at rest/transit, SIEM tools (Splunk, ELK), compliance frameworks (SOC2, HIPAA, GDPR), and incident response planning.", resources: [
          { type: "video", title: "AWS Security Full Course", url: "https://www.youtube.com/watch?v=K4p9iCknB5g" },
          { type: "article", title: "AWS Well-Architected - Security Pillar", url: "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html" }
        ]}
      ]}
    ]
  },
  blockchain: {
    id: "blockchain", title: "Blockchain Developer", icon: "Layers",
    description: "Build decentralized applications, smart contracts, and understand distributed ledger technology.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-yellow-400 to-orange-600", glowColor: "rgba(251, 191, 36, 0.4)",
    sections: [
      { id: "bc-basics", title: "Blockchain Fundamentals", nodes: [
        { id: "bc-concepts", title: "Distributed Ledger & Consensus", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand blockchain fundamentals: distributed ledgers, consensus mechanisms (PoW, PoS, DPoS), Merkle trees, hashing, digital signatures, mining, and the Byzantine Generals Problem.", resources: [
          { type: "video", title: "Blockchain Explained (Simply)", url: "https://www.youtube.com/watch?v=SSo_EIwHSd4" },
          { type: "article", title: "Blockchain Basics (IBM)", url: "https://www.ibm.com/topics/blockchain" }
        ]},
        { id: "bc-ethereum", title: "Ethereum & Smart Contracts", difficulty: "Intermediate", duration: "3 Weeks", description: "Explore Ethereum: accounts, transactions, gas, EVM architecture, and write smart contracts in Solidity. Understand ERC20/ERC721 token standards and DeFi building blocks.", resources: [
          { type: "video", title: "Solidity & Ethereum Tutorial", url: "https://www.youtube.com/watch?v/p3Cvj0B3yac" },
          { type: "documentation", title: "Solidity Official Docs", url: "https://docs.soliditylang.org/" }
        ]}
      ]},
      { id: "bc-advanced", title: "DApps & DeFi", nodes: [
        { id: "bc-dapps", title: "DApp Development & Web3", difficulty: "Advanced", duration: "3 Weeks", description: "Build full-stack DApps: Hardhat/Truffle for development, Ethers.js/Web3.js for interaction, MetaMask integration, IPFS for decentralized storage, and The Graph for subgraph indexing.", resources: [
          { type: "video", title: "Full Stack dApp Tutorial", url: "https://www.youtube.com/watch?v=8uQz1nTwwRc" },
          { type: "article", title: "Hardhat Development Guide", url: "https://hardhat.org/docs" }
        ]},
        { id: "bc-security", title: "Smart Contract Security & Auditing", difficulty: "Advanced", duration: "2 Weeks", description: "Audit smart contracts for vulnerabilities: reentrancy, oracle manipulation, flash loan attacks, front-running. Use Slither, Mythril for static analysis, and follow OpenZeppelin security patterns.", resources: [
          { type: "video", title: "Smart Contract Security Course", url: "https://www.youtube.com/watch?v=0aJfCug1U8M" },
          { type: "article", title: "OpenZeppelin Security Audit Guide", url: "https://blog.openzeppelin.com/security-audits/" }
        ]}
      ]}
    ]
  },
  gamedev: {
    id: "gamedev", title: "Game Developer", icon: "Zap",
    description: "Create interactive games using Unity, Unreal Engine, and game development fundamentals.",
    difficulty: "Advanced", estimatedTime: "6-9 Months",
    color: "from-pink-500 to-rose-700", glowColor: "rgba(236, 72, 153, 0.4)",
    sections: [
      { id: "game-basics", title: "Game Development Core", nodes: [
        { id: "game-math", title: "Game Math & Physics", difficulty: "Intermediate", duration: "3 Weeks", description: "Apply math and physics for games: vectors, matrices, quaternions, collision detection (AABB, sphere), rigid body dynamics, raycasting, and understanding game loops with fixed timestep physics.", resources: [
          { type: "video", title: "Game Math Fundamentals", url: "https://www.youtube.com/watch?v=eI0H7TzY3Vg" },
          { type: "article", title: "Linear Algebra for Game Developers", url: "https://gamemath.com/" }
        ]},
        { id: "game-unity", title: "Unity Engine & C# Scripting", difficulty: "Intermediate", duration: "4 Weeks", description: "Build games with Unity: scene setup, GameObjects, components, prefabs, physics, UI system, animations, coroutines, and C# scripting for gameplay logic and interactions.", resources: [
          { type: "video", title: "Unity Complete Beginner Course", url: "https://www.youtube.com/watch?v=AmGSEHe7q3c" },
          { type: "documentation", title: "Unity Scripting API Reference", url: "https://docs.unity3d.com/ScriptReference/" }
        ]}
      ]},
      { id: "game-advanced", title: "Advanced Game Development", nodes: [
        { id: "game-graphics", title: "Graphics, Shaders & Optimization", difficulty: "Advanced", duration: "4 Weeks", description: "Understand rendering pipelines, write HLSL/ShaderLab shaders, optimize draw calls with batching, LODs, occlusion culling, and profile performance for smooth frame rates across platforms.", resources: [
          { type: "video", title: "Unity Shader Graph Tutorial", url: "https://www.youtube.com/watch?v=kvhT5RqAqjI" },
          { type: "article", title: "LearnOpenGL - Graphics Fundamentals", url: "https://learnopengl.com/" }
        ]},
        { id: "game-multiplayer", title: "Multiplayer & Networking", difficulty: "Advanced", duration: "3 Weeks", description: "Implement multiplayer: authoritative server vs client-authoritative, Netcode for GameObjects, prediction, lag compensation, matchmaking, and deploying dedicated game servers.", resources: [
          { type: "video", title: "Unity Multiplayer Networking Guide", url: "https://www.youtube.com/watch?v=9eN01Y5MdyI" },
          { type: "article", title: "Unity Netcode Documentation", url: "https://docs-multiplayer.unity3d.com/netcode/current/about/" }
        ]}
      ]}
    ]
  },
  dotnet: {
    id: "dotnet", title: ".NET / C# Developer", icon: "Code",
    description: "Build enterprise applications, web APIs, and cloud-native services with .NET ecosystem.",
    difficulty: "Intermediate", estimatedTime: "4-5 Months",
    color: "from-purple-500 to-indigo-700", glowColor: "rgba(139, 92, 246, 0.4)",
    sections: [
      { id: "dotnet-basics", title: "C# & .NET Core", nodes: [
        { id: "dotnet-csharp", title: "C# Language & OOP", difficulty: "Beginner", duration: "3 Weeks", description: "Master C#: types, LINQ, async/await, delegates, events, properties, generics, extension methods, and the powerful OOP features including interfaces, abstract classes, and dependency injection.", resources: [
          { type: "video", title: "C# Full Course for Beginners", url: "https://www.youtube.com/watch?v=wxznTygnRfQ" },
          { type: "documentation", title: "C# Official Documentation", url: "https://learn.microsoft.com/en-us/dotnet/csharp/" }
        ]},
        { id: "dotnet-asp", title: "ASP.NET Core & Web APIs", difficulty: "Intermediate", duration: "3 Weeks", description: "Build REST APIs with ASP.NET Core: controllers, minimal APIs, middleware, EF Core for data access, authentication with JWT, logging, configuration, and OpenAPI/Swagger documentation.", resources: [
          { type: "video", title: "ASP.NET Core Full Course", url: "https://www.youtube.com/watch?v=Pi46L7UYP1I" },
          { type: "article", title: "ASP.NET Core Documentation", url: "https://learn.microsoft.com/en-us/aspnet/core/" }
        ]}
      ]},
      { id: "dotnet-advanced", title: "Enterprise .NET", nodes: [
        { id: "dotnet-ef", title: "Entity Framework & Dapper", difficulty: "Intermediate", duration: "2 Weeks", description: "Access databases with EF Core (code-first, migrations, eager/lazy loading) and Dapper for high-performance queries. Understand repository pattern, unit of work, and database transactions.", resources: [
          { type: "video", title: "Entity Framework Core Tutorial", url: "https://www.youtube.com/watch?v=J0JjrVZxI3Q" },
          { type: "article", title: "Dapper ORM Guide", url: "https://www.learndapper.com/" }
        ]},
        { id: "dotnet-cloud", title: "Cloud, Microservices & Blazor", difficulty: "Advanced", duration: "3 Weeks", description: "Deploy .NET apps to Azure/AWS, build microservices with gRPC, message queues (Azure Service Bus, RabbitMQ), and create interactive web UIs with Blazor Server/WASM.", resources: [
          { type: "video", title: ".NET Microservices Course", url: "https://www.youtube.com/watch?v=DgVjEo4OQZ0" },
          { type: "article", title: "Blazor Getting Started", url: "https://blazor.net/" }
        ]}
      ]}
    ]
  },
  reactdeep: {
    id: "reactdeep", title: "React Advanced", icon: "Code",
    description: "Deep-dive into React internals, performance optimization, and advanced patterns.",
    difficulty: "Advanced", estimatedTime: "3-4 Months",
    color: "from-cyan-400 to-blue-600", glowColor: "rgba(34, 211, 238, 0.4)",
    sections: [
      { id: "react-perf", title: "Performance & Rendering", nodes: [
        { id: "react-rendering", title: "Rendering, Reconciliation & Fiber", difficulty: "Advanced", duration: "3 Weeks", description: "Understand React's rendering engine: Virtual DOM, reconciliation algorithm, Fiber architecture, render phase vs commit phase, batching, and how React schedules updates efficiently.", resources: [
          { type: "video", title: "React Fiber Deep Dive", url: "https://www.youtube.com/watch?v=ZCuYPiUIONs" },
          { type: "article", title: "React Reconciliation Guide", url: "https://react.dev/learn/render-and-commit" }
        ]},
        { id: "react-performance", title: "Performance Patterns (memo, useMemo, selective hydration)", difficulty: "Advanced", duration: "2 Weeks", description: "Optimize React apps: React.memo, useMemo, useCallback, code splitting with Suspense, virtualization (react-window), selective hydration in React Server Components, and profiling with React DevTools.", resources: [
          { type: "video", title: "React Performance Optimization", url: "https://www.youtube.com/watch?v=5f7Ql0IH2uY" },
          { type: "article", title: "React Performance (Official)", url: "https://react.dev/learn/render-and-commit#performance-optimization" }
        ]}
      ]},
      { id: "react-patterns", title: "Advanced Patterns & State", nodes: [
        { id: "react-state", title: "State Management Patterns", difficulty: "Advanced", duration: "2 Weeks", description: "Master complex state: useReducer for logic, Context + useReducer, Zustand/Jotai for atomic state, XState for state machines, and server state management with TanStack Query (React Query).", resources: [
          { type: "video", title: "React State Management in 2024", url: "https://www.youtube.com/watch?v=ZmVhA9GM2TE" },
          { type: "article", title: "TanStack Query Docs", url: "https://tanstack.com/query/latest" }
        ]},
        { id: "react-ssr", title: "Server Components, RSC & Next.js", difficulty: "Advanced", duration: "3 Weeks", description: "Build full-stack React with Next.js App Router: Server Components, client components, server actions, streaming SSR, ISR, middleware, route handlers, and deployment to Vercel.", resources: [
          { type: "video", title: "Next.js 14 Full Course", url: "https://www.youtube.com/watch?v=Y6KDk5iKrYE" },
          { type: "documentation", title: "Next.js Official Docs", url: "https://nextjs.org/docs" }
        ]}
      ]}
    ]
  },
  testing: {
    id: "testing", title: "Software Testing & QA", icon: "Shield",
    description: "Ensure software quality through automated testing, CI/CD integration, and QA methodologies.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-emerald-400 to-green-600", glowColor: "rgba(52, 211, 153, 0.4)",
    sections: [
      { id: "test-basics", title: "Testing Fundamentals", nodes: [
        { id: "test-types", title: "Types of Testing & Test Design", difficulty: "Beginner", duration: "1 Week", description: "Understand testing levels: unit, integration, e2e, smoke, regression. Learn test design techniques: equivalence partitioning, boundary value analysis, and writing comprehensive test plans.", resources: [
          { type: "video", title: "Software Testing Full Course", url: "https://www.youtube.com/watch?v=0EsPziRG42c" },
          { type: "article", title: "ISTQB Testing Fundamentals", url: "https://www.istqb.org/" }
        ]},
        { id: "test-unit", title: "Unit Testing & TDD", difficulty: "Intermediate", duration: "2 Weeks", description: "Write unit tests with Jest/Vitest, pytest, or JUnit. Master TDD (red-green-refactor), mocking/stubbing, code coverage, parameterized tests, and testing async code.", resources: [
          { type: "video", title: "Test-Driven Development Full Course", url: "https://www.youtube.com/watch?v=Jv2uxzhPFl4" },
          { type: "article", title: "Jest Testing Guide", url: "https://jestjs.io/docs/getting-started" }
        ]}
      ]},
      { id: "test-advanced", title: "Advanced Testing & CI/CD", nodes: [
        { id: "test-e2e", title: "E2E Testing & Visual Regression", difficulty: "Intermediate", duration: "2 Weeks", description: "Automate browser testing with Playwright/Cypress, implement visual regression testing (Percy, Chromatic), test API endpoints, and set up continuous testing in CI/CD pipelines.", resources: [
          { type: "video", title: "Playwright E2E Testing Tutorial", url: "https://www.youtube.com/watch?v=Fh1JN2Hn6XY" },
          { type: "article", title: "Cypress Documentation", url: "https://docs.cypress.io/" }
        ]},
        { id: "test-perf", title: "Performance Testing & Security Testing", difficulty: "Advanced", duration: "2 Weeks", description: "Load test with k6/Artillery, measure response times, throughput. Perform OWASP ZAP security scanning, dependency vulnerability scanning (Snyk, Dependabot), and chaos engineering basics.", resources: [
          { type: "video", title: "Performance Testing with k6", url: "https://www.youtube.com/watch?v=K3U2s8ULq4E" },
          { type: "article", title: "OWASP ZAP User Guide", url: "https://www.zaproxy.org/docs/" }
        ]}
      ]}
    ]
  },
  softwaredesign: {
    id: "softwaredesign", title: "Software Design & Architecture", icon: "Layers",
    description: "Design maintainable, scalable software systems with proven architectural patterns.",
    difficulty: "Advanced", estimatedTime: "3-5 Months",
    color: "from-violet-500 to-purple-700", glowColor: "rgba(139, 92, 246, 0.4)",
    sections: [
      { id: "sd-core", title: "Design Principles & Patterns", nodes: [
        { id: "sd-solid", title: "SOLID Principles & Clean Code", difficulty: "Intermediate", duration: "2 Weeks", description: "Master SOLID principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) and clean code practices: naming, functions, comments, error handling.", resources: [
          { type: "video", title: "SOLID Principles Explained", url: "https://www.youtube.com/watch?v=pTB30aGFtFE" },
          { type: "article", title: "Clean Code Summary", url: "https://gist.github.com/wojteklu/73c6914cc446146b8b533c0988cf20d2" }
        ]},
        { id: "sd-patterns", title: "Design Patterns (Gang of Four)", difficulty: "Intermediate", duration: "3 Weeks", description: "Implement GoF design patterns: creational (Singleton, Factory, Builder), structural (Adapter, Decorator, Facade, Proxy), and behavioral (Observer, Strategy, Command, Template Method).", resources: [
          { type: "video", title: "Design Patterns Full Course", url: "https://www.youtube.com/watch?v=tv-_1er1mWI" },
          { type: "article", title: "Refactoring Guru - Design Patterns", url: "https://refactoring.guru/design-patterns" }
        ]}
      ]},
      { id: "sd-arch", title: "Architecture & Methodology", nodes: [
        { id: "sd-architectures", title: "Architecture Styles (Layered, Hexagonal, CQRS)", difficulty: "Advanced", duration: "3 Weeks", description: "Apply architecture patterns: layered/n-tier, hexagonal (ports and adapters), CQRS/Event Sourcing, event-driven architecture, and clean architecture. Understand trade-offs and when to use each.", resources: [
          { type: "video", title: "Software Architecture Full Course", url: "https://www.youtube.com/watch?v=u8SY9sH4n0A" },
          { type: "article", title: "The Clean Architecture (Uncle Bob)", url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html" }
        ]},
        { id: "sd-agile", title: "Agile, Refactoring & Technical Debt", difficulty: "Intermediate", duration: "2 Weeks", description: "Work effectively in Agile/Scrum teams, identify code smells and refactor systematically, manage technical debt, conduct code reviews, and write meaningful documentation as code.", resources: [
          { type: "video", title: "Agile & Scrum Full Course", url: "https://www.youtube.com/watch?v=Z9QbYZh1YXY" },
          { type: "article", title: "Martin Fowler - Refactoring", url: "https://refactoring.com/catalog/" }
        ]}
      ]}
    ]
  },
  kotlin: {
    id: "kotlin", title: "Kotlin Developer", icon: "Code",
    description: "Build modern Android apps and multiplatform applications with Kotlin's expressive syntax.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-purple-400 to-indigo-600", glowColor: "rgba(139, 92, 246, 0.4)",
    sections: [
      { id: "kotlin-basics", title: "Kotlin Core", nodes: [
        { id: "kt-syntax", title: "Kotlin Syntax & Null Safety", difficulty: "Beginner", duration: "2 Weeks", description: "Learn Kotlin's concise syntax, nullable types, smart casts, extension functions, data classes, sealed classes, and coroutines for async programming.", resources: [
          { type: "video", title: "Kotlin Full Course", url: "https://www.youtube.com/watch?v=F9UC9DY-vIU" },
          { type: "documentation", title: "Kotlin Official Docs", url: "https://kotlinlang.org/docs/home.html" }
        ]},
        { id: "kt-android", title: "Android & Multiplatform", difficulty: "Intermediate", duration: "3 Weeks", description: "Build Android apps with Jetpack Compose, MVVM architecture, Room database, Retrofit networking, and Kotlin Multiplatform for sharing code across platforms.", resources: [
          { type: "video", title: "Android Kotlin Full Course", url: "https://www.youtube.com/watch?v=BBWyXo-3JGQ" },
          { type: "article", title: "Jetpack Compose Docs", url: "https://developer.android.com/jetpack/compose" }
        ]}
      ]}
    ]
  },
  swift: {
    id: "swift", title: "Swift / iOS Developer", icon: "Code",
    description: "Create beautiful iOS, iPadOS, and macOS applications with Swift and SwiftUI.",
    difficulty: "Intermediate", estimatedTime: "4-5 Months",
    color: "from-orange-400 to-red-600", glowColor: "rgba(255, 107, 0, 0.4)",
    sections: [
      { id: "swift-basics", title: "Swift Fundamentals", nodes: [
        { id: "sw-syntax", title: "Swift Syntax & iOS Basics", difficulty: "Beginner", duration: "2 Weeks", description: "Master Swift: optionals, closures, protocols, generics, error handling, and async/await. Understand the iOS lifecycle, Xcode IDE, and Simulator workflow.", resources: [
          { type: "video", title: "Swift Programming Full Course", url: "https://www.youtube.com/watch?v=Ulp1Kimblg0" },
          { type: "documentation", title: "Swift Official Docs", url: "https://docs.swift.org/swift-book/" }
        ]},
        { id: "swift-ui", title: "SwiftUI & App Architecture", difficulty: "Intermediate", duration: "3 Weeks", description: "Declarative UI with SwiftUI: views, modifiers, state management, navigation, Combine framework, CoreData persistence, and integrating UIKit views.", resources: [
          { type: "video", title: "SwiftUI Full Course", url: "https://www.youtube.com/watch?v=HXoVSr1NBsA" },
          { type: "article", title: "Apple SwiftUI Tutorials", url: "https://developer.apple.com/tutorials/swiftui" }
        ]}
      ]}
    ]
  },
  flutter: {
    id: "flutter", title: "Flutter Developer", icon: "Smartphone",
    description: "Cross-platform mobile apps with Flutter's widget-based UI and Dart language.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-blue-400 to-cyan-600", glowColor: "rgba(59, 130, 246, 0.4)",
    sections: [
      { id: "flutter-basics", title: "Dart & Flutter Core", nodes: [
        { id: "fl-dart", title: "Dart Language Essentials", difficulty: "Beginner", duration: "1 Week", description: "Learn Dart: sound null safety, async/await, streams, collections, records, patterns, and the widget tree architecture that powers Flutter's composable UI.", resources: [
          { type: "video", title: "Dart Programming Tutorial", url: "https://www.youtube.com/watch?v=Ej_Pcr4uC2Q" },
          { type: "documentation", title: "Dart Language Tour", url: "https://dart.dev/guides/language/language-tour" }
        ]},
        { id: "fl-widgets", title: "Flutter Widgets & State Management", difficulty: "Intermediate", duration: "3 Weeks", description: "Build Flutter UIs with Material/Cupertino widgets, state management (Provider, Riverpod, Bloc), navigation, animations, and platform channels for native features.", resources: [
          { type: "video", title: "Flutter Full Course", url: "https://www.youtube.com/watch?v=1ukSR1GRtMU" },
          { type: "documentation", title: "Flutter Widget Catalog", url: "https://docs.flutter.dev/ui/widgets" }
        ]}
      ]}
    ]
  },
  elixir: {
    id: "elixir", title: "Elixir / Phoenix Developer", icon: "Terminal",
    description: "Build fault-tolerant, concurrent applications with Elixir's actor model and Phoenix web framework.",
    difficulty: "Advanced", estimatedTime: "3-5 Months",
    color: "from-purple-500 to-pink-600", glowColor: "rgba(147, 51, 234, 0.4)",
    sections: [
      { id: "elixir-basics", title: "Elixir & OTP", nodes: [
        { id: "ex-syntax", title: "Elixir Syntax & Functional Programming", difficulty: "Intermediate", duration: "2 Weeks", description: "Master Elixir: immutability, pattern matching, pipe operator, recursion, protocols, and the BEAM VM architecture that enables massive concurrency with minimal overhead.", resources: [
          { type: "video", title: "Elixir Programming Full Course", url: "https://www.youtube.com/watch?v=pBNOavRoNL0" },
          { type: "documentation", title: "Elixir Getting Started", url: "https://elixir-lang.org/getting-started/introduction.html" }
        ]},
        { id: "ex-otp", title: "OTP, Phoenix & LiveView", difficulty: "Advanced", duration: "3 Weeks", description: "Build GenServers, supervisors, and applications with OTP. Create real-time web apps with Phoenix and LiveView for server-rendered interactive experiences without JavaScript.", resources: [
          { type: "video", title: "Phoenix Framework Full Course", url: "https://www.youtube.com/watch?v=SI9zI5kMqhA" },
          { type: "article", title: "Phoenix LiveView Guide", url: "https://hexdocs.pm/phoenix_live_view/Phoenix.LiveView.html" }
        ]}
      ]}
    ]
  },
  computernetworks: {
    id: "computernetworks", title: "Computer Networks", icon: "Server",
    description: "Understand how data flows across the internet, from physical layers to application protocols.",
    difficulty: "Intermediate", estimatedTime: "3-4 Months",
    color: "from-blue-500 to-teal-600", glowColor: "rgba(59, 130, 246, 0.4)",
    sections: [
      { id: "net-core", title: "Networking Fundamentals", nodes: [
        { id: "net-layers", title: "OSI & TCP/IP Models", difficulty: "Beginner", duration: "2 Weeks", description: "Understand the 7-layer OSI model and 4-layer TCP/IP model: physical, data link, network, transport, session, presentation, application layers and how protocols map to each.", resources: [
          { type: "video", title: "Computer Networking Full Course", url: "https://www.youtube.com/watch?v=qiQR5rTSshw" },
          { type: "article", title: "Khan Academy - Computer Networks", url: "https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:the-internet" }
        ]},
        { id: "net-protocols", title: "Protocols (HTTP, TCP, UDP, DNS)", difficulty: "Intermediate", duration: "2 Weeks", description: "Deep-dive into key protocols: HTTP/2, HTTP/3, TCP handshake/flow control, UDP for real-time apps, DNS resolution, DHCP, ARP, and subnetting with CIDR notation.", resources: [
          { type: "video", title: "HTTP, TCP, UDP Explained", url: "https://www.youtube.com/watch?v=JkK2Rg3MEeI" },
          { type: "article", title: "Cloudflare - How DNS Works", url: "https://www.cloudflare.com/learning/dns/what-is-dns/" }
        ]}
      ]}
    ]
  },
  operating: {
    id: "operating", title: "Operating Systems", icon: "Terminal",
    description: "Master OS concepts: process scheduling, memory management, file systems, and synchronization.",
    difficulty: "Advanced", estimatedTime: "3-4 Months",
    color: "from-yellow-500 to-orange-700", glowColor: "rgba(245, 158, 11, 0.4)",
    sections: [
      { id: "os-core", title: "OS Core Concepts", nodes: [
        { id: "os-process", title: "Processes, Threads & Scheduling", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand process vs thread, PCB, context switching, scheduling algorithms (FCFS, SJF, Round Robin, MLFQ), and the difference between kernel-level and user-level threads.", resources: [
          { type: "video", title: "Operating Systems Full Course (Neso Academy)", url: "https://www.youtube.com/watch?v=vBURTt97EkA&list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O" },
          { type: "article", title: "OSTEP - Operating Systems: Three Easy Pieces", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/" }
        ]},
        { id: "os-memory", title: "Memory Management & File Systems", difficulty: "Advanced", duration: "3 Weeks", description: "Master paging, segmentation, virtual memory, TLB, page replacement algorithms, and file system design: inodes, FAT, ext4, NTFS, disk scheduling, and I/O management.", resources: [
          { type: "video", title: "Memory Management in OS", url: "https://www.youtube.com/watch?v=9GDX-IyZ_C8" },
          { type: "article", title: "Linux File System Explained", url: "https://www.kernel.org/doc/html/latest/filesystems/" }
        ]}
      ]}
    ]
  },
  compiler: {
    id: "compiler", title: "Compiler Design", icon: "Terminal",
    description: "Build compilers and interpreters: lexing, parsing, semantic analysis, and code generation.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-red-500 to-rose-700", glowColor: "rgba(239, 68, 68, 0.4)",
    sections: [
      { id: "comp-front", title: "Frontend", nodes: [
        { id: "comp-lex", title: "Lexing, Parsing & AST", difficulty: "Advanced", duration: "3 Weeks", description: "Build a compiler frontend: lexical analysis with regex/DFAs, top-down vs bottom-up parsing (recursive descent, LR), and constructing Abstract Syntax Trees (AST) for program representation.", resources: [
          { type: "video", title: "Compiler Design Full Course", url: "https://www.youtube.com/watch?v=Qkwj65l_1iI" },
          { type: "article", title: "Crafting Interpreters (Online Book)", url: "https://craftinginterpreters.com/" }
        ]},
        { id: "comp-sem", title: "Semantic Analysis & Code Gen", difficulty: "Advanced", duration: "3 Weeks", description: "Implement semantic analysis: symbol tables, type checking, scope resolution. Learn intermediate representations (IR), optimization passes, and code generation for target architectures x86/ARM.", resources: [
          { type: "video", title: "LLVM IR and Code Generation", url: "https://www.youtube.com/watch?v=m8eLb7rKCxM" },
          { type: "article", title: "LLVM Language Reference Manual", url: "https://llvm.org/docs/LangRef.html" }
        ]}
      ]}
    ]
  },
  computerarchitecture: {
    id: "computerarchitecture", title: "Computer Architecture", icon: "Cpu",
    description: "Understand CPU design, pipelining, memory hierarchy, and parallel processing.",
    difficulty: "Advanced", estimatedTime: "3-4 Months",
    color: "from-green-500 to-emerald-700", glowColor: "rgba(34, 197, 94, 0.4)",
    sections: [
      { id: "arch-core", title: "CPU & Memory", nodes: [
        { id: "arch-cpu", title: "CPU Design & Pipelining", difficulty: "Advanced", duration: "3 Weeks", description: "Study CPU microarchitecture: datapath and control units, RISC vs CISC, single-cycle vs multi-cycle, pipelining stages (IF, ID, EX, MEM, WB), hazards (structural, data, control) and forwarding.", resources: [
          { type: "video", title: "Computer Architecture Full Course", url: "https://www.youtube.com/watch?v=zLPkFMj6BQs" },
          { type: "article", title: "Patterson & Hennessy - Computer Architecture", url: "https://www.elsevier.com/books/computer-organization-and-design/patterson/978-0-12-820109-3" }
        ]},
        { id: "arch-memory", title: "Memory Hierarchy & Parallelism", difficulty: "Advanced", duration: "2 Weeks", description: "Master cache design (associativity, replacement policies), virtual memory, TLB, multi-core processors, SIMD/MIMD, cache coherence (MESI protocol), and memory consistency models.", resources: [
          { type: "video", title: "Cache Memory Explained", url: "https://www.youtube.com/watch?v=6j4W3dgQQOo" },
          { type: "article", title: "What Every Programmer Should Know About Memory", url: "https://people.freebsd.org/~lstewart/articles/cpumemory.pdf" }
        ]}
      ]}
    ]
  },
  api: {
    id: "api", title: "API Design & Architecture", icon: "Layers",
    description: "Design robust, versioned, and well-documented APIs following industry best practices.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-teal-400 to-cyan-600", glowColor: "rgba(52, 211, 153, 0.4)",
    sections: [
      { id: "api-basics", title: "REST & GraphQL Design", nodes: [
        { id: "api-rest", title: "RESTful API Design", difficulty: "Beginner", duration: "2 Weeks", description: "Design REST APIs: resource naming, HTTP methods, status codes, pagination, filtering, HATEOAS, versioning strategies, and OpenAPI/Swagger documentation for developer portals.", resources: [
          { type: "video", title: "REST API Design Best Practices", url: "https://www.youtube.com/watch?v=7YcW25PHnAA" },
          { type: "article", title: "Microsoft REST API Guidelines", url: "https://github.com/microsoft/api-guidelines" }
        ]},
        { id: "api-gateway", title: "API Gateways, Rate Limiting & Security", difficulty: "Intermediate", duration: "2 Weeks", description: "Implement API gateways (Kong, AWS API Gateway), rate limiting (token bucket, sliding window), API keys vs OAuth, CORS, request validation, and monitoring API performance metrics.", resources: [
          { type: "video", title: "API Gateway Explained", url: "https://www.youtube.com/watch?v=6ULyxuHKfI8" },
          { type: "article", title: "Kong API Gateway Docs", url: "https://docs.konghq.com/gateway/" }
        ]}
      ]}
    ]
  },
  scala: {
    id: "scala", title: "Scala Developer", icon: "Code",
    description: "Build scalable, type-safe applications using Scala's hybrid OOP/functional paradigm on the JVM.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-red-400 to-amber-700", glowColor: "rgba(239, 68, 68, 0.4)",
    sections: [
      { id: "scala-basics", title: "Scala Core & Functional", nodes: [
        { id: "sc-syntax", title: "Scala Syntax & Type System", difficulty: "Intermediate", duration: "2 Weeks", description: "Master Scala: case classes, pattern matching, implicits, variance, type classes, macros, and the powerful type system with generics and advanced type-level programming.", resources: [
          { type: "video", title: "Scala Programming Full Course", url: "https://www.youtube.com/watch?v=CwUAmE0JvN0" },
          { type: "documentation", title: "Scala Tour", url: "https://docs.scala-lang.org/tour/tour-of-scala.html" }
        ]},
        { id: "sc-ecosystem", title: "Akka, ZIO & Play Framework", difficulty: "Advanced", duration: "3 Weeks", description: "Build reactive systems with Akka actors and streams, pure functional programs with ZIO, and web apps with Play Framework for type-safe, concurrent applications.", resources: [
          { type: "video", title: "Akka Actors in Scala", url: "https://www.youtube.com/watch?v=lC_dU7ge6YM" },
          { type: "documentation", title: "ZIO Official Docs", url: "https://zio.dev/" }
        ]}
      ]}
    ]
  },
  rlang: {
    id: "rlang", title: "R Programming", icon: "BarChart",
    description: "Statistical computing and data visualization with R's rich ecosystem of packages.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-blue-400 to-indigo-700", glowColor: "rgba(99, 102, 241, 0.4)",
    sections: [
      { id: "r-basics", title: "R Fundamentals", nodes: [
        { id: "r-syntax", title: "R Syntax & Data Manipulation", difficulty: "Beginner", duration: "2 Weeks", description: "Learn R: vectors, data frames, factors, lists, dplyr/tidyverse for data wrangling, ggplot2 for visualization, and R Markdown for reproducible reports.", resources: [
          { type: "video", title: "R Programming Full Course", url: "https://www.youtube.com/watch?v=_V8eKsto3Ug" },
          { type: "article", title: "R for Data Science (Wickham)", url: "https://r4ds.hadley.nz/" }
        ]},
        { id: "r-stats", title: "Statistical Analysis & Shiny", difficulty: "Intermediate", duration: "2 Weeks", description: "Perform statistical tests, regression analysis, time series forecasting, and build interactive web dashboards with Shiny for data-driven decision making.", resources: [
          { type: "video", title: "Shiny App Development", url: "https://www.youtube.com/watch?v=WJ6vL2cQhNc" },
          { type: "documentation", title: "Shiny Official Docs", url: "https://shiny.posit.co/" }
        ]}
      ]}
    ]
  },
  messaging: {
    id: "messaging", title: "Message Queues & Streaming", icon: "Layers",
    description: "Build event-driven systems with message brokers and stream processing platforms.",
    difficulty: "Advanced", estimatedTime: "3-4 Months",
    color: "from-orange-400 to-red-600", glowColor: "rgba(249, 115, 22, 0.4)",
    sections: [
      { id: "mq-basics", title: "Core Concepts & Brokers", nodes: [
        { id: "mq-concepts", title: "Message Queuing Patterns", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand messaging patterns: point-to-point, pub/sub, competing consumers, dead letter queues, message ordering, idempotency, and exactly-once vs at-least-once semantics.", resources: [
          { type: "video", title: "Message Queues Explained", url: "https://www.youtube.com/watch?v=oUJbuFMyBDk" },
          { type: "article", title: "RabbitMQ vs Kafka Comparison", url: "https://www.instaclustr.com/blog/rabbitmq-vs-kafka/" }
        ]},
         { id: "mq-tech", title: "RabbitMQ, Kafka & Redis Streams", difficulty: "Advanced", duration: "3 Weeks", description: "Deploy and manage RabbitMQ (exchanges, queues, bindings), Apache Kafka (topics, partitions, consumer groups), and Redis Streams for real-time data pipelines.", resources: [
          { type: "video", title: "Apache Kafka Full Course", url: "https://www.youtube.com/watch?v=3JQoec3RoGM" },
          { type: "video", title: "Apache Kafka Series - Stéphane Maarek", url: "https://www.udemy.com/course/apache-kafka/" },
          { type: "documentation", title: "RabbitMQ Tutorials", url: "https://www.rabbitmq.com/tutorials" }
        ]}
      ]}
    ]
  },
  webassembly: {
    id: "webassembly", title: "WebAssembly (WASM)", icon: "Terminal",
    description: "Run near-native code in the browser with WebAssembly for high-performance web apps.",
    difficulty: "Advanced", estimatedTime: "2-3 Months",
    color: "from-purple-400 to-pink-600", glowColor: "rgba(168, 85, 247, 0.4)",
    sections: [
      { id: "wasm-basics", title: "WASM Fundamentals", nodes: [
        { id: "wasm-concepts", title: "WebAssembly Module & Runtime", difficulty: "Intermediate", duration: "2 Weeks", description: "Understand WASM: linear memory, table, imports/exports, stack machine, text format (.wat), binary format (.wasm), and how the browser runtime executes WASM modules safely.", resources: [
          { type: "video", title: "WebAssembly Full Course", url: "https://www.youtube.com/watch?v=1lP5aHVoNGs" },
          { type: "article", title: "MDN - WebAssembly Concepts", url: "https://developer.mozilla.org/en-US/docs/WebAssembly/Concepts" }
        ]},
        { id: "wasm-wasi", title: "Rust WASM, Emscripten & WASI", difficulty: "Advanced", duration: "2 Weeks", description: "Compile Rust/C/C++ to WASM with wasm-pack and Emscripten, interop with JavaScript, use WASI for server-side WASM, and build high-performance web applications.", resources: [
          { type: "video", title: "Rust to WebAssembly Tutorial", url: "https://www.youtube.com/watch?v=5T5QImP2HnQ" },
          { type: "article", title: "WASM by Example", url: "https://wasmbyexample.dev/" }
        ]}
      ]}
    ]
  },
  embedded: {
    id: "embedded", title: "Embedded Systems", icon: "Cpu",
    description: "Develop firmware and software for microcontrollers and resource-constrained devices.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-green-500 to-teal-700", glowColor: "rgba(34, 197, 94, 0.4)",
    sections: [
      { id: "emb-basics", title: "Hardware & Firmware", nodes: [
        { id: "emb-c", title: "C/Assembly & Microcontrollers", difficulty: "Advanced", duration: "3 Weeks", description: "Write low-level embedded C and ARM assembly, understand GPIO, interrupts, timers, ADC, PWM on microcontrollers (STM32, ESP32, AVR), and read hardware datasheets and schematics.", resources: [
          { type: "video", title: "Embedded C Full Course", url: "https://www.youtube.com/watch?v=0mH7yS2cn3o" },
          { type: "article", title: "Bare-Metal STM32 Programming", url: "https://vivonomicon.com/tag/stm32/" }
        ]},
        { id: "emb-rtos", title: "RTOS, Communication & IoT", difficulty: "Advanced", duration: "3 Weeks", description: "Use FreeRTOS for task scheduling, semaphores, queues. Implement I2C, SPI, UART communication protocols. Build IoT devices with MQTT, BLE, Wi-Fi and over-the-air firmware updates.", resources: [
          { type: "video", title: "FreeRTOS Tutorial", url: "https://www.youtube.com/watch?v=F3y1Kx9KjUI" },
          { type: "article", title: "Mastering the FreeRTOS Kernel", url: "https://www.freertos.org/Documentation/RTOS_book.html" }
        ]}
      ]}
    ]
  },
  unreal: {
    id: "unreal", title: "Unreal Engine Game Dev", icon: "Zap",
    description: "Build AAA-quality games and experiences with Unreal Engine 5 using Blueprints and C++.",
    difficulty: "Advanced", estimatedTime: "6-9 Months",
    color: "from-cyan-400 to-blue-700", glowColor: "rgba(34, 211, 238, 0.4)",
    sections: [
      { id: "unreal-basics", title: "Unreal Fundamentals", nodes: [
        { id: "ure-blueprints", title: "Blueprints & C++ in Unreal", difficulty: "Intermediate", duration: "3 Weeks", description: "Master Unreal Engine: Blueprint visual scripting, C++ integration, gameplay classes (AActor, ACharacter, UGameInstance), UProperty/UFunction reflection system, and the engine's component-actor architecture.", resources: [
          { type: "video", title: "Unreal Engine 5 Full Course", url: "https://www.youtube.com/watch?v=oP3c6RcCJXs" },
          { type: "documentation", title: "Unreal Engine 5 Documentation", url: "https://docs.unrealengine.com/5.0/" }
        ]},
        { id: "ure-rendering", title: "Rendering, Physics & Networking", difficulty: "Advanced", duration: "3 Weeks", description: "Work with UE5 rendering (Nanite, Lumen, Niagara VFX), Chaos physics engine, animation Blueprints, AI behavior trees, and replicate gameplay across clients with dedicated servers.", resources: [
          { type: "video", title: "UE5 Rendering & Nanoite Explained", url: "https://www.youtube.com/watch?v=WUJ3ov2ELiM" },
          { type: "article", title: "Unreal Engine Networking Guide", url: "https://docs.unrealengine.com/5.0/en-US/networking-overview/" }
        ]}
      ]}
    ]
  },
  uxdesign: {
    id: "uxdesign", title: "UX / Product Design", icon: "BookOpen",
    description: "Design intuitive, user-centered digital products with modern UX research and prototyping tools.",
    difficulty: "Beginner", estimatedTime: "2-3 Months",
    color: "from-rose-400 to-pink-600", glowColor: "rgba(244, 63, 94, 0.4)",
    sections: [
      { id: "ux-basics", title: "UX Research & Design", nodes: [
        { id: "ux-research", title: "User Research & Information Architecture", difficulty: "Beginner", duration: "2 Weeks", description: "Conduct user interviews, surveys, competitive analysis, create personas, journey maps, and organize content with card sorting and sitemaps for intuitive navigation.", resources: [
          { type: "video", title: "UX Design Full Course", url: "https://www.youtube.com/watch?v=-OfoDkSlsDQ" },
          { type: "article", title: "NN Group - UX Research Methods", url: "https://www.nngroup.com/articles/which-ux-research-methods/" }
        ]},
        { id: "ux-prototype", title: "Wireframing, Prototyping & Testing", difficulty: "Beginner", duration: "2 Weeks", description: "Create wireframes and interactive prototypes in Figma, conduct A/B testing and usability tests, analyze heatmaps, and iterate on designs using qualitative and quantitative feedback.", resources: [
          { type: "video", title: "Figma Full Course 2025", url: "https://www.youtube.com/watch?v=HZuk6Wkx_Eg" },
          { type: "article", title: "Laws of UX", url: "https://lawsofux.com/" }
        ]}
      ]}
    ]
  },
  productmanagement: {
    id: "productmanagement", title: "Product Management", icon: "Sparkles",
    description: "Lead product strategy, define roadmaps, and drive cross-functional teams to deliver impactful products.",
    difficulty: "Beginner", estimatedTime: "2-3 Months",
    color: "from-violet-400 to-purple-600", glowColor: "rgba(139, 92, 246, 0.4)",
    sections: [
      { id: "pm-basics", title: "Strategy & Execution", nodes: [
        { id: "pm-strategy", title: "Product Strategy & Roadmapping", difficulty: "Beginner", duration: "2 Weeks", description: "Define product vision, write OKRs and KPIs, prioritize features with RICE/ICE frameworks, create product roadmaps, and communicate strategy to stakeholders and engineering teams.", resources: [
          { type: "video", title: "Product Management Full Course", url: "https://www.youtube.com/watch?v=EKx0R6PcK18" },
          { type: "article", title: "SVPG - Product Strategy", url: "https://www.svpg.com/product-strategy/" }
        ]},
        { id: "pm-delivery", title: "Delivery, Analytics & Growth", difficulty: "Intermediate", duration: "2 Weeks", description: "Run sprint ceremonies, write PRDs and user stories, analyze product metrics (engagement, retention, funnel analysis), conduct A/B experiments, and drive growth through activation loops.", resources: [
          { type: "video", title: "Product Analytics & Growth", url: "https://www.youtube.com/watch?v=IkFhU5Zg2f0" },
          { type: "article", title: "Intercom on Product Management", url: "https://www.intercom.com/resources/books/intercom-on-product-management" }
        ]}
      ]}
    ]
  },
  powershell: {
    id: "powershell", title: "Shell Scripting & Automation", icon: "Terminal",
    description: "Automate infrastructure, deployments, and system administration with shell scripts across Linux and Windows.",
    difficulty: "Beginner", estimatedTime: "1-2 Months",
    color: "from-green-400 to-teal-600", glowColor: "rgba(52, 211, 153, 0.4)",
    sections: [
      { id: "ps-basics", title: "Shell Fundamentals", nodes: [
        { id: "ps-bash", title: "Bash & PowerShell Core", difficulty: "Beginner", duration: "2 Weeks", description: "Master shell scripting: bash/zsh on Linux, PowerShell on Windows. Learn variables, control flow, functions, error handling, pipelines, redirections, and regex for text processing.", resources: [
          { type: "video", title: "Bash Scripting Full Course", url: "https://www.youtube.com/watch?v=e7BufAVwDiM" },
          { type: "article", title: "PowerShell Documentation", url: "https://learn.microsoft.com/en-us/powershell/" }
        ]},
        { id: "ps-adv", title: "Automation & Configuration Management", difficulty: "Intermediate", duration: "2 Weeks", description: "Write idempotent automation scripts, manage services/users/files, parse JSON/CSV/YAML, use cron/scheduled tasks, and configuration management with Ansible playbooks.", resources: [
          { type: "video", title: "Ansible Full Course", url: "https://www.youtube.com/watch?v=RbNYM2zgN4I" },
          { type: "article", title: "Ansible Best Practices", url: "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_best_practices.html" }
        ]}
      ]}
    ]
  },
  wordpress: {
    id: "wordpress", title: "WordPress / CMS Developer", icon: "BookOpen",
    description: "Build custom themes, plugins, and headless CMS solutions with the world's most popular CMS.",
    difficulty: "Beginner", estimatedTime: "2-3 Months",
    color: "from-blue-400 to-indigo-600", glowColor: "rgba(79, 70, 229, 0.4)",
    sections: [
      { id: "wp-basics", title: "WordPress Core", nodes: [
        { id: "wp-themes", title: "Themes, Plugins & Custom Post Types", difficulty: "Beginner", duration: "2 Weeks", description: "Develop custom WordPress themes with PHP, create plugins with hooks (actions/filters), register custom post types and taxonomies, and use the REST API for headless CMS architectures.", resources: [
          { type: "video", title: "WordPress Development Full Course", url: "https://www.youtube.com/watch?v=7UqL2BO2Z1w" },
          { type: "article", title: "WordPress Plugin Developer Handbook", url: "https://developer.wordpress.org/plugins/" }
        ]},
        { id: "wp-headless", title: "Headless WordPress & Gutenberg", difficulty: "Intermediate", duration: "2 Weeks", description: "Build headless WordPress with Next.js/Gatsby, create custom Gutenberg blocks with React, optimize performance with caching, and implement advanced SEO and e-commerce with WooCommerce.", resources: [
          { type: "video", title: "Headless WordPress with Next.js", url: "https://www.youtube.com/watch?v=SH6QhS9wj2g" },
          { type: "article", title: "WPGraphQL Documentation", url: "https://www.wpgraphql.com/docs/introduction/" }
        ]}
      ]}
    ]
  },
  lowcode: {
    id: "lowcode", title: "Low Code / No Code Development", icon: "Zap",
    description: "Rapidly build applications with low-code platforms and automation tools.",
    difficulty: "Beginner", estimatedTime: "1-2 Months",
    color: "from-pink-400 to-rose-600", glowColor: "rgba(244, 63, 94, 0.4)",
    sections: [
      { id: "lc-basics", title: "Platforms & Automation", nodes: [
        { id: "lc-platforms", title: "Visual Development Platforms", difficulty: "Beginner", duration: "2 Weeks", description: "Build web apps with Bubble and Retool, create databases with Airtable, automate workflows with Zapier/Make, and deploy internal tools with visual drag-and-drop interfaces.", resources: [
          { type: "video", title: "Bubble Full Course", url: "https://www.youtube.com/watch?v=EKU1CCtqy2Y" },
          { type: "article", title: "Retool Documentation", url: "https://docs.retool.com/" }
        ]},
        { id: "lc-automation", title: "Workflow Automation & Integration", difficulty: "Beginner", duration: "1 Week", description: "Design automated workflows connecting SaaS tools, integrate APIs without code using webhooks, build chatbots with no-code platforms, and deploy data pipelines for business analytics.", resources: [
          { type: "video", title: "Zapier Automation Tutorial", url: "https://www.youtube.com/watch?v=0T8B2nxFMqY" },
          { type: "article", title: "Make (Integromat) Help Center", url: "https://www.make.com/en/help" }
        ]}
      ]}
    ]
  },
  sre: {
    id: "sre", title: "Site Reliability Engineering", icon: "Shield",
    description: "Apply software engineering principles to operations and infrastructure for reliable systems.",
    difficulty: "Advanced", estimatedTime: "4-6 Months",
    color: "from-cyan-400 to-blue-600", glowColor: "rgba(34, 211, 238, 0.4)",
    sections: [
      { id: "sre-basics", title: "Reliability Foundations", nodes: [
        { id: "sre-principles", title: "SRE Principles & SLIs/SLOs/SLAs", difficulty: "Advanced", duration: "2 Weeks", description: "Implement Google SRE principles: define Service Level Indicators (SLIs), Objectives (SLOs), and Agreements (SLAs). Manage error budgets, toil reduction, and incident response processes.", resources: [
          { type: "video", title: "SRE Full Course", url: "https://www.youtube.com/watch?v=c-w9uToEWtQ" },
          { type: "article", title: "Google SRE Book", url: "https://sre.google/sre-book/table-of-contents/" }
        ]},
        { id: "sre-practices", title: "Observability, Capacity & Chaos Engineering", difficulty: "Advanced", duration: "3 Weeks", description: "Build observability with metrics, logs, and traces (OpenTelemetry, Prometheus, Grafana). Capacity planning, load testing, and chaos engineering with LitmusChaos/Gremlin for resilience testing.", resources: [
          { type: "video", title: "Observability with OpenTelemetry", url: "https://www.youtube.com/watch?v=Mseo2JMdSCw" },
          { type: "article", title: "Principles of Chaos Engineering", url: "https://principlesofchaos.org/" }
        ]}
      ]}
    ]
  },
  matlab: {
    id: "matlab", title: "MATLAB / Simulink", icon: "BarChart",
    description: "Numerical computing, simulation, and model-based design for engineering and scientific applications.",
    difficulty: "Intermediate", estimatedTime: "2-3 Months",
    color: "from-yellow-400 to-orange-600", glowColor: "rgba(251, 191, 36, 0.4)",
    sections: [
      { id: "mat-basics", title: "MATLAB Programming", nodes: [
        { id: "mat-num", title: "MATLAB Core & Numerical Methods", difficulty: "Beginner", duration: "2 Weeks", description: "Learn MATLAB: arrays, matrix operations, plotting, script/function files, symbolic math, optimization, and solving differential equations for scientific computing workflows.", resources: [
          { type: "video", title: "MATLAB Full Course", url: "https://www.youtube.com/watch?v=G68JmH6T2iM" },
          { type: "documentation", title: "MATLAB Documentation", url: "https://www.mathworks.com/help/matlab/" }
        ]},
        { id: "mat-simulink", title: "Simulink & Model-Based Design", difficulty: "Intermediate", duration: "2 Weeks", description: "Model dynamic systems with Simulink block diagrams, stateflow for state machines, code generation for embedded targets, and simulation of control systems and signal processing.", resources: [
          { type: "video", title: "Simulink Basics Tutorial", url: "https://www.youtube.com/watch?v=6L4kQTrFscQ" },
          { type: "article", title: "MathWorks - Simulink Getting Started", url: "https://www.mathworks.com/help/simulink/getting-started-with-simulink.html" }
        ]}
      ]}
    ]
  }
};
