import React from 'react';

const EducationAchievements = () => {
  return (
    <section className="py-16 px-4 bg-[#F5F3E7] text-[#1E1E1E]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Achievements</h2>
          <div className="w-24 h-1 bg-[#B6CEB4] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#8FAF89] mb-6">Education</h3>
            
            {/* MCA */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-medium">Master of Computer Applications</h4>
                <span className="bg-[#F7F4EA] text-[#8FAF89] px-3 py-1 rounded-full text-sm font-medium">2023 - Present</span>
              </div>
              <p className="text-[#8FAF89] font-medium mb-2">Lovely Professional University</p>
              <p className="text-gray-600">Polishing technical and soft skills in advanced computing concepts</p>
            </div>

            {/* BCA */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-medium">Bachelor of Computer Applications</h4>
                <span className="bg-[#F7F4EA] text-[#8FAF89] px-3 py-1 rounded-full text-sm font-medium">Graduated</span>
              </div>
              <p className="text-[#8FAF89] font-medium mb-2">Sant Gadage Baba University, Amravati</p>
              <p className="text-gray-600 mb-3">Learned fundamentals of programming in C, C++, and Java</p>
            </div>

            {/* 12th Grade */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-medium">12th Grade</h4>
                <span className="bg-[#F7F4EA] text-[#8FAF89] px-3 py-1 rounded-full text-sm font-medium">82%</span>
              </div>
              <p className="text-gray-600">Higher Secondary Education</p>
            </div>

            {/* 10th Grade */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-xl font-medium">10th Grade</h4>
                <span className="bg-[#F7F4EA] text-[#8FAF89] px-3 py-1 rounded-full text-sm font-medium">85%</span>
              </div>
              <p className="text-gray-600">Secondary School Education</p>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#8FAF89] mb-6">Achievements</h3>
            
            {/* VITMEE Achievement */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[#E6B8B8] rounded-full flex items-center justify-center mr-4">
                  <span className="text-[#1E1E1E] font-bold text-lg">514</span>
                </div>
                <div>
                  <h4 className="text-xl font-medium">AIR 514 in VITMEE</h4>
                  <p className="text-[#8FAF89] text-sm">VIT Master's Entrance Examination</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                Secured All India Rank 514 in the highly competitive VIT Master's Entrance Examination, 
                demonstrating exceptional problem-solving and technical aptitude.
              </p>
            <a
            href="/scoreCard.png"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-pastel-dark text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:bg-pastel transition-all duration-300"
          >
            View Scorecard
          </a>
            </div>

            {/* Skills Highlight */}
            <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-sm border border-[#F8F9F8]">
              <h4 className="text-xl font-medium mb-4">Technical Foundation</h4>
              <div className="flex flex-wrap gap-2">
                {['Data Structures', 'Algorithms', 'MERN Stack', 'C Programming', 'C++', 'Java', 'Problem Solving'].map((skill) => (
                  <span 
                    key={skill}
                    className="bg-[#F7F4EA] text-[#8FAF89] px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Future Goals */}
            <div className="bg-[#F8F9F8] rounded-lg p-6 border border-[#B6CEB4]">
              <h4 className="text-xl font-medium mb-3 text-[#8FAF89]">Continuous Learning</h4>
              <p className="text-gray-600">
                Currently enhancing full-stack development skills while building scalable applications 
                with clean code and elegant user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationAchievements;