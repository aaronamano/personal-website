import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section aria-label="Projects">
      <div className="space-y-8">
        {projects.map((project) => (
          <article key={project.url}>
            <h3 className="text-md font-medium text-primary">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline underline-offset-4"
              >
                {project.title}
              </a>
            </h3>
            <p className="mt-2 text-sm text-secondary leading-relaxed">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
