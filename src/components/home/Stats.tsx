import { stats } from '@/data/mockData';
import { FaTrophy, FaUsers, FaUniversity, FaClock } from 'react-icons/fa';

export default function Stats() {
  const statsData = [
    {
      icon: FaClock,
      value: `${stats.yearsOfExperience}+`,
      label: 'Años de Experiencia',
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      icon: FaUsers,
      value: `${stats.studentsEnrolled.toLocaleString()}+`,
      label: 'Estudiantes Preparados',
      color: 'text-accent-600',
      bgColor: 'bg-accent-100',
    },
    {
      icon: FaTrophy,
      value: `${stats.successRate}%`,
      label: 'Tasa de Ingreso',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: FaUniversity,
      value: `${stats.universities}+`,
      label: 'Universidades',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.bgColor} rounded-2xl mb-4`}>
                <stat.icon className={`text-2xl ${stat.color}`} />
              </div>
              <div className={`font-heading font-bold text-4xl ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
