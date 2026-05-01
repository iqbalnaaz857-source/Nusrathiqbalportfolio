import { Mail, Phone, Briefcase, Palette, Code, TrendingUp, Layers, Camera, Target } from 'lucide-react';

function App() {
  const skills = [
    { name: 'Digital Marketing', icon: TrendingUp, color: 'from-blue-500 to-cyan-500' },
    { name: 'Graphic Design', icon: Palette, color: 'from-pink-500 to-rose-500' },
    { name: 'UI/UX Design', icon: Layers, color: 'from-emerald-500 to-teal-500' },
    { name: 'Illustration', icon: Camera, color: 'from-amber-500 to-orange-500' },
    { name: 'Web Development', icon: Code, color: 'from-blue-600 to-sky-500' },
    { name: 'Ads Management', icon: Target, color: 'from-red-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Nusrath
          </h1>
          <a
            href="#contact"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-block mb-6 px-4 py-2 bg-blue-50 rounded-full text-blue-600 font-medium text-sm">
              Creative Professional & Digital Strategist
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent leading-tight">
              Hi, I'm Nusrath
            </h2>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              A passionate learner and creative professional specializing in digital marketing, design, and development.
              I blend business acumen with digital creativity to deliver impactful results.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <div className="px-6 py-3 bg-white rounded-full shadow-md border border-slate-200 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <span className="text-slate-700 font-medium">ADM at Zephyr Technologie</span>
            </div>
            <div className="px-6 py-3 bg-white rounded-full shadow-md border border-slate-200 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              <span className="text-slate-700 font-medium">BBA Graduate</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-4 text-slate-800">
            Skills & Expertise
          </h3>
          <p className="text-center text-slate-600 mb-12 text-lg">
            Combining creativity with strategy across multiple disciplines
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-white to-slate-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-transparent hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="w-7 h-7 text-white" />
                </div>
                <h4 className="text-xl font-semibold text-slate-800 mb-2">{skill.name}</h4>
                <div className="h-1 w-12 bg-gradient-to-r from-slate-300 to-slate-200 rounded-full group-hover:w-full transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-800">
            About Me
          </h3>
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-slate-200">
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Currently pursuing my course in <span className="font-semibold text-slate-900">ADM at Zephyr Technologie</span>,
              I bring a strong academic foundation with a <span className="font-semibold text-slate-900">Bachelor of Business Administration (BBA)</span> degree.
              My journey reflects a unique balance of business knowledge and technical artistry.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              I specialize in crafting impactful designs, managing campaigns that drive measurable results, and developing
              user-friendly digital experiences. My approach combines creativity with strategic thinking, ensuring every
              project is both visually stunning and performance-driven.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              Whether designing sleek interfaces, managing advertising strategies, or developing websites, I bring
              <span className="font-semibold text-slate-900"> dedication and innovation</span> to every opportunity.
              I thrive on transforming ideas into reality through the perfect blend of art and analytics.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Let's Work Together
          </h3>
          <p className="text-xl text-slate-300 mb-12">
            Open to collaborations, projects, and exciting opportunities
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6">
            <a
              href="mailto:iqbalnaaz857@gmail.com"
              className="group flex items-center gap-3 px-8 py-4 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              <Mail className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-sm text-slate-500 font-medium">Email</div>
                <div className="text-slate-800 font-semibold">iqbalnaaz857@gmail.com</div>
              </div>
            </a>

            <a
              href="tel:8431145475"
              className="group flex items-center gap-3 px-8 py-4 bg-white rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              <Phone className="w-6 h-6 text-emerald-600 group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <div className="text-sm text-slate-500 font-medium">Phone</div>
                <div className="text-slate-800 font-semibold">8431145475</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 bg-slate-950 text-center">
        <p className="text-slate-400">
          © 2024 Nusrath. Designed with passion and creativity.
        </p>
      </footer>
    </div>
  );
}

export default App;
