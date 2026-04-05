const InsightCard = ({ title, value, description }) => {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md hover:-translate-y-1 sm:p-6">
      <p className="text-sm font-medium text-gray-500">{title}</p>

      <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
        {value}
      </h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
    </div>
  );
};

export default InsightCard;
