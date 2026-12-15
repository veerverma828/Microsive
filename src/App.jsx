import { projects, tools } from './data.js'

const Arrow = () => (
  <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
  </svg>
)

function Question({ id, n, title, children }) {
  const label = `q${n}-title`
  return (
    <section id={id} className="q" aria-labelledby={label}>
      <div className="q-side">
        <p className="q-index">Question {String(n).padStart(2, '0')} <span>/ 04</span></p>
        <h2 id={label}>{title}</h2>
      </div>
      <div className="q-body ans">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>

      <header className="top">
        <a className="wordmark" href="#top" aria-label="Veer Verma, back to top">Veer Verma</a>
        <nav aria-label="Sections">
          <a href="#a1">Intro</a>
          <a href="#a2">Work</a>
          <a href="#a3">AI</a>
          <a href="#a4">More</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div>
              <div className="eyebrow"><i />Reply to “Your Microsive application: next step”</div>
              <h1 id="hero-title">
                Hello Microsive,
                <br />
                here are my <em>answers</em>.
              </h1>
              <p className="hero-sub">
                You asked four questions about my background, my work, how I use AI, and anything else worth
                knowing. Each one is answered below, in the same order.
              </p>
              <div className="btns">
                <a className="btn p" href="#a1">Start with question 1</a>
                <a className="btn s" href="#a2">Jump to my projects</a>
              </div>
            </div>
            <aside className="glance">
              <div className="glance-title">At a glance</div>
              <dl>
                <div><dt>Name</dt><dd>Veer Verma</dd></div>
                <div><dt>Education</dt><dd>B.Tech CSE (Data Science), MIET</dd></div>
                <div><dt>Main project</dt><dd>Querywise, an AI research agent with RAG</dd></div>
                <div><dt>Favourite AI tool</dt><dd>Claude Code</dd></div>
                <div><dt>Preferred role</dt><dd className="pink">AI Full-Stack Developer</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        <div id="content" className="sheet">
          <Question
            id="a1"
            n={1}
            title="A short introduction: who you are, your current role, and your total years of experience."
          >
            <p>
              Hi, my name is <strong>Veer Verma</strong>. I completed my B.Tech in Computer Science and Engineering with a
              specialization in Data Science from MIET.
            </p>
            <p>
              I enjoy developing full-stack web applications and exploring new technologies, especially AI. I
              also know how to use AI tools effectively to improve my productivity. Recently, I've started
              learning more about Generative AI and how to integrate it into full-stack applications to expand
              my skills.
            </p>
            <p>
              My background is in <strong>Full Stack Development</strong>, and I've had the opportunity to gain experience
              working with companies like Chetu and LTIMindtree. I have around 1+ year of total experience, and
              currently, I'm looking for a new opportunity where I can contribute and grow my skills.
            </p>
          </Question>

          <Question
            id="a2"
            n={2}
            title="Your recent work: the two or three projects you are most proud of, your own contribution to each, and a link for each (live app, GitHub or portfolio). If a project is under NDA, please tell us which part was yours."
          >
            <p>
              I have built several personal projects that I'm quite proud of, and I keep improving them as I
              learn new technologies. These are my personal projects, where I handled everything from UI/UX
              design to development and functionality.
            </p>
            <div className="projects">
              {projects.map((p, i) => (
                <article className="proj" key={p.title}>
                  <div className="pn">PROJECT {String(i + 1).padStart(2, '0')}{i === 0 ? ' · MAIN PROJECT' : ''}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.extra && <p>{p.extra}</p>}
                  <p className="gh-line">
                    GitHub:{' '}
                    <a className="link" href={p.link} target="_blank" rel="noopener noreferrer">
                      {p.link}
                    </a>
                  </p>
                </article>
              ))}
            </div>
            <p>
              Overall, I was involved in the complete development of these projects, from UI/UX design to
              implementing the functionality, while also using AI tools to improve my workflow and learn new
              technologies along the way.
            </p>
          </Question>

          <Question
            id="a3"
            n={3}
            title="How you use AI in your work today: the tools and plan you use, your approximate monthly usage, and one real problem you faced and how you resolved it."
          >
            <p>
              I use AI tools extensively in my day to day development work to improve my productivity. I use
              them for developing websites, debugging issues, learning new concepts, researching technologies
              and understanding which tools would be best for a particular project. AI has become a regular
              part of my workflow.
            </p>
            <p>
              I use various tools like Claude Code, Google Antigravity, Codex and Windsurf, which is now Devin.
              Among these, Claude Code is my favourite, and my preferred model is Sonnet 5.5. I use its Pro
              plan.
            </p>
            <ul className="tools" aria-label="AI tools I use">
              {tools.map((t) => (
                <li key={t.name} className={t.fav ? 'fav' : ''}>{t.name}</li>
              ))}
            </ul>
            <p>
              In terms of monthly usage, I use AI almost every day and quite heavily. Since I have a paid
              subscription, I try to make the best use of my available limits. My usage resets every Friday, so
              I plan my work accordingly and sometimes switch to a more capable model for demanding tasks to
              get better results.
            </p>
            <p>
              Although I don't really find using AI challenging because I genuinely enjoy it, initially I
              struggled with exhausting my usage limits too quickly. So, I learned to use AI more efficiently by
              exploring skills like Caveman to reduce context window usage. I also sometimes use GPT to refine
              my prompts before giving them to Claude, whenever needed. This helps me communicate my
              requirements more clearly and get better results while saving usage.
            </p>
          </Question>

          <Question
            id="a4"
            n={4}
            title="Any other information you would like us to consider, including which of these roles you prefer."
          >
            <p>
              I just want to say that I'm genuinely very interested in this opportunity, and I would really
              love to be a part of your team.
            </p>
            <p>
              I believe that beyond years of experience, what matters is whether a person can understand the
              work, take responsibility and actually get things done. I see my ability to learn, adapt and
              deliver as one of my biggest strengths. I also believe that using AI tools is an advantage in
              today's development environment, not a disadvantage, as long as you know how to use them
              effectively and take responsibility for the output.
            </p>
            <p>
              I would really appreciate an opportunity to prove my abilities. You can give me any task, and
              I'll put my best effort into delivering a high quality result. I'm comfortable using AI tools as
              part of my workflow, but I also understand the work behind the output and take ownership of what
              I deliver.
            </p>
            <p>
              Regarding the roles, I'm flexible with both, but my preference would be an <strong>AI Full Stack</strong> role
              because I'm particularly interested in AI and feel confident about my skills in this area. Full
              stack development also gives me broader exposure to different areas of development, which would
              help me learn more and expand my skills. However, I'm also comfortable with the Frontend role.
            </p>
            <div className="pref">
              <div className="on">Preferred: AI Full-Stack Developer</div>
              <div>Also comfortable: Front-end Developer</div>
            </div>
            <p>
              I'm a quick learner, highly adaptable and someone who can work independently without needing
              constant guidance. I like exploring things, finding solutions and taking initiative whenever
              something needs to get done.
            </p>
            <p>
              I'm genuinely excited about this opportunity, and I look forward to becoming a part of the
              Microsive team, contributing my skills and giving my very best from day one.
            </p>
          </Question>
        </div>
      </main>

      <footer className="foot">
        <div className="foot-inner">
          <div>
            <p className="foot-title">Thanks for reading.</p>
            <p className="foot-sub">Happy to take on any task you would like to give me.</p>
          </div>
          <a className="pill big" href="https://veerverma828.github.io/" target="_blank" rel="noopener noreferrer">
            My Portfolio <Arrow />
          </a>
        </div>
        <p className="legal">
          A personal page by Veer Verma. Its look is inspired by microsive.com; it is not made by or affiliated
          with Microsive.
        </p>
      </footer>
    </>
  )
}
