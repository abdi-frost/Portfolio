const ExperienceCard = ({ title, subTitle, description, icon }) => {
  return (
    <div className="flex flex-col gap-3 group cursor-pointer transition-all duration-300">
      {/* Header */}
      <div className="flex items-center gap-4">
        <span className="w-12 h-12 rounded-full bg-black border border-blue-600 flex items-center justify-center">
          <span className="text-2xl">{icon}</span>
        </span>

        <div>
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-base tracking-wide text-gray-400">{subTitle}</p>
        </div>
      </div>

      {/* Description - takes NO SPACE until hover */}
      <p
        className="
          text-gray-300 text-sm pl-16 leading-relaxed
          
          overflow-hidden max-h-0
          opacity-0 translate-y-2

          group-hover:max-h-[200px]   /* expands smoothly */
          group-hover:opacity-100
          group-hover:translate-y-0

          transition-all duration-500 ease-out
        "
      >
        {description}
      </p>
    </div>
  );
};

export default ExperienceCard;
