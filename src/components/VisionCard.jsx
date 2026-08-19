const VisionCard = ({
  icon: Icon,
  title,
  description,
  iconBg,
  iconColor,
}) => {
  return (
    <div className="rounded-2xl bg-cream dark:bg-blue p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div
        className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cream dark:bg-blue ${iconBg}`}
      >
        <Icon className={`text-2xl ${iconColor}`} />
      </div>

      <h3 className="mb-4 text-xl font-semibold text-blue dark:text-cream">
        {title}
      </h3>

      <p className="leading-8 text-gray-500 dark:text-cream">
        {description}
      </p>
    </div>
  );
};

export default VisionCard;