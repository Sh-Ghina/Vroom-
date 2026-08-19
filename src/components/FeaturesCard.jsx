const FeatureCard = ({ icon: Icon, title, description, iconColor, bgColor}) => {
  return (
    <div className="rounded-2xl bg-cream dark:bg-blue p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      
      <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${bgColor}`}>
        <Icon className={`text-2xl ${iconColor}`} />
      </div>

      <h3 className="mb-3 text-2xl font-semibold text-blue dark:text-cream">
        {title}
      </h3>

      <p className="leading-8 text-gray-500 ">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;