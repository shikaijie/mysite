import Link from "next/link";

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Python", "PostgreSQL", "MongoDB"] },
  { category: "Tools", items: ["Git", "Docker", "AWS", "Vercel"] },
];

const projects = [
  {
    title: "电商平台",
    description: "基于 Next.js 构建的现代化电商网站，包含产品展示、购物车和支付功能",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    link: "#",
  },
  {
    title: "任务管理应用",
    description: "实时协作的任务管理工具，支持多人同时编辑和项目管理",
    tags: ["React", "Socket.io", "MongoDB"],
    link: "#",
  },
  {
    title: "个人博客",
    description: "使用 Next.js 开发的静态博客，支持 Markdown 写作和 SEO 优化",
    tags: ["Next.js", "MDX", "Vercel"],
    link: "#",
  },
];

const socialLinks = [
  { name: "GitHub", url: "https://github.com", icon: "⌨️" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
  { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
  { name: "Email", url: "mailto:hello@example.com", icon: "✉️" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Portfolio
          </Link>
          <nav className="flex gap-6">
            <Link href="#about" className="text-sm hover:text-muted-foreground transition-colors">
              关于
            </Link>
            <Link href="#skills" className="text-sm hover:text-muted-foreground transition-colors">
              技能
            </Link>
            <Link href="#projects" className="text-sm hover:text-muted-foreground transition-colors">
              项目
            </Link>
            <Link href="#contact" className="text-sm hover:text-muted-foreground transition-colors">
              联系
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-16">
        <div className="max-w-3xl text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-gray-200 to-gray-400 dark:from-gray-700 dark:to-gray-900 mb-8" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            你好，我是石凯杰
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            全栈开发工程师，专注于构建现代化的 Web 应用
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="#projects"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              查看项目
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors"
            >
              联系我
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">关于我</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4 text-muted-foreground">
              <p>
                我是一名热爱技术的全栈开发工程师，拥有多年的 Web 开发经验。
                我喜欢用代码创造有价值的产品，让复杂的技术变得简单易用。
              </p>
              <p>
                我的技术栈涵盖前端和后端开发，熟悉现代 Web 技术栈，
                包括 React、Next.js、Node.js 等。始终保持学习的态度，
               关注新技术的发展。
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold mb-4">教育背景</h3>
              <div className="p-4 rounded-lg bg-card">
                <p className="font-medium">计算机科学与技术</p>
                <p className="text-sm text-muted-foreground">某知名大学 | 2016 - 2020</p>
              </div>
              <h3 className="text-xl font-semibold mb-4 mt-8">工作经历</h3>
              <div className="p-4 rounded-lg bg-card">
                <p className="font-medium">高级前端工程师</p>
                <p className="text-sm text-muted-foreground">某科技公司 | 2020 - 至今</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">技能专长</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skill) => (
              <div key={skill.category} className="p-6 rounded-lg bg-background border border-border">
                <h3 className="text-xl font-semibold mb-4">{skill.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">精选项目</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                className="group p-6 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-card border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">联系我</h2>
          <p className="text-muted-foreground mb-8">
            有任何问题或合作意向，欢迎通过以下方式联系我
          </p>
          <div className="flex justify-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border hover:border-primary hover:text-primary transition-colors"
              >
                <span className="text-2xl">{link.icon}</span>
                <span className="text-sm">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} 石凯杰. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
