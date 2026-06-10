type ProjectCardProps = {
  category: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  image: string;
  imageLeft: boolean;
};

function ProjectCard({
  category,
  title,
  subtitle,
  description,
  tags,
  image,
  imageLeft,
}: ProjectCardProps) {
  return (
    <article
      className="
        border-2 border-[#2e5bff]
        bg-[#0c0f10]/60
        overflow-hidden
        shadow-[4px_4px_0px_0px_rgba(46,91,255,0.4)]
      "
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div
          className={`
            relative min-h-[280px] lg:min-h-[360px] overflow-hidden bg-[#111415]
            ${imageLeft ? "lg:order-1" : "lg:order-2"}
          `}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f10]/40 to-transparent" />
        </div>

        <div
          className={`
            p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-5
            ${imageLeft ? "lg:order-2" : "lg:order-1"}
          `}
        >
          <span
            className="
              font-['JetBrains_Mono']
              text-[10px]
              uppercase
              tracking-[0.25em]
              text-[#baf600]
            "
          >
            {category}
          </span>

          <h2
            className="
              font-['Playfair_Display']
              text-[32px]
              md:text-[40px]
              font-bold
              leading-tight
              text-[#b8c3ff]
            "
          >
            {title}
            {subtitle && (
              <>
                <br />
                <span className="text-[26px] md:text-[32px] font-normal italic text-white/90">
                  {subtitle}
                </span>
              </>
            )}
          </h2>

          <p
            className="
              font-['JetBrains_Mono']
              text-sm
              text-[#c4c5d9]
              leading-7
              max-w-md
            "
          >
            {description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="
                  px-4 py-2
                  bg-[#baf600]
                  text-[#151f00]
                  font-['JetBrains_Mono']
                  text-[10px]
                  uppercase
                  tracking-[0.1em]
                  font-bold
                "
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
