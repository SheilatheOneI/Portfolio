import React from "react";

const Activities: React.FC = () => {
  const activitiesData = [
    {
      year: "2023",
      title: "Technical Support Certification",
      description:
        "Completed IBM's Technical Support certification through Coursera, enhancing IT support and troubleshooting skills.",
    },
    {
      year: "2023",
      title: "Digital Content Creation",
      description:
        "Created and managed digital content including photography and video editing for various university projects and personal portfolio.",
    },
    {
      year: "2021",
      title: "Digital Literacy Certification",
      description:
        "Earned Information and Digital Literacy certification from The University of Sydney, strengthening foundation in digital technologies.",
    },
  ];

  return (
    <section className="py-20 bg-cream-primary relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-dark-primary mb-4">
            Activities
          </h2>
        </div>

        {/* Activities List */}
        <div className="space-y-12">
          {activitiesData.map((activity, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-start gap-8"
            >
              {/* Year Badge */}
              <div className="bg-orange-primary text-white px-8 py-4 rounded-lg font-bold text-xl min-w-[120px] text-center">
                {activity.year}
              </div>

              {/* Activity Info */}
              <div className="flex-1">
                <h3 className="text-dark-primary text-2xl font-bold mb-4">
                  {activity.title}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {activity.description}
                </p>
              </div>

              {/* Decorative Element */}
              <div className="text-orange-primary text-3xl">✦</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
