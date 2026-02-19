import { motion } from 'framer-motion';
import { GraduationCap, Users, Clock, Award, CheckCircle, ArrowRight } from 'lucide-react';
import AnimatedSection from '../../components/UI/AnimatedSection';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Badge from '../../components/UI/Badge';

const SchoolPrograms = () => {
  const ageGroups = [
    {
      age: '6-8 Years',
      title: 'Junior Explorers',
      description: 'Introduction to robotics through play-based learning and simple mechanisms.',
      duration: '6 Months',
      sessions: '24',
      features: ['Basic Concepts', 'Visual Programming', 'Team Projects'],
    },
    {
      age: '9-12 Years',
      title: 'Young Innovators',
      description: 'Block-based programming, sensor integration, and creative problem-solving.',
      duration: '9 Months',
      sessions: '36',
      features: ['Block Programming', 'Sensor Integration', 'Competitions'],
    },
    {
      age: '13-15 Years',
      title: 'Tech Masters',
      description: 'Text-based coding, advanced robotics, and engineering principles.',
      duration: '12 Months',
      sessions: '48',
      features: ['C/C++ Programming', 'Advanced Sensors', 'Project Based'],
    },
    {
      age: '16-18 Years',
      title: 'Future Engineers',
      description: 'AI integration, IoT connectivity, and industry-standard practices.',
      duration: '12 Months',
      sessions: '48',
      features: ['AI & Machine Learning', 'IoT Integration', 'Industry Projects'],
    },
  ];

  const benefits = [
    'Hands-on project-based learning',
    'Industry-certified instructors',
    'Complete robotics kits provided',
    'Regular progress assessments',
    'Competition opportunities',
    'Certificate upon completion',
    'Parent-teacher meetings',
    'Online learning resources',
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fadeUp">
              <Badge variant="primary" className="mb-6 bg-primary-500/20 border border-primary-500/50 text-primary-300">
                🎓 School Programs
              </Badge>
              <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-6">
                Inspiring Young Minds Through <span className="text-gradient bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Robotics</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Age-appropriate curriculum designed to build strong STEM foundations 
                and ignite passion for technology from ages 6 to 18.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-primary-600">
                Enroll Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Age Groups */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-4">
              Programs by <span className="text-gradient">Age Group</span>
            </h2>
            <p className="text-xl text-dark-600 max-w-3xl mx-auto">
              Tailored learning paths that grow with your child's development
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ageGroups.map((program, index) => (
              <AnimatedSection
                key={index}
                animation="fadeUp"
                delay={index * 0.1}
              >
                <Card className="h-full">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <Badge variant="primary">{program.age}</Badge>
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-heading font-bold text-dark-900 mb-3">
                      {program.title}
                    </h3>

                    <p className="text-dark-600 mb-6">
                      {program.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center text-sm text-dark-600">
                        <Clock className="w-4 h-4 mr-2 text-primary-500" />
                        {program.duration}
                      </div>
                      <div className="flex items-center text-sm text-dark-600">
                        <Users className="w-4 h-4 mr-2 text-primary-500" />
                        {program.sessions} Sessions
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                      {program.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-dark-700">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Button fullWidth>
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideLeft">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark-900 mb-6">
                Why Choose Our <span className="text-gradient">School Programs?</span>
              </h2>
              <p className="text-xl text-dark-600 mb-8">
                We provide comprehensive robotics education that prepares students 
                for the technology-driven future while making learning fun and engaging.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start"
                  >
                    <CheckCircle className="w-5 h-5 mr-3 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-dark-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <Card className="bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="p-8">
                  <Award className="w-16 h-16 text-primary-600 mb-6" />
                  <h3 className="text-2xl font-heading font-bold text-dark-900 mb-4">
                    Certification & Recognition
                  </h3>
                  <p className="text-dark-600 mb-6">
                    Students receive industry-recognized certificates upon completion, 
                    showcasing their skills and achievements in robotics and programming.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-center text-dark-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      Official completion certificate
                    </li>
                    <li className="flex items-center text-dark-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      Skill assessment report
                    </li>
                    <li className="flex items-center text-dark-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      Portfolio of projects
                    </li>
                    <li className="flex items-center text-dark-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                      Competition participation badges
                    </li>
                  </ul>
                </div>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary">
        <div className="container-custom">
          <AnimatedSection animation="scaleIn" className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Enroll your child today and watch them become tomorrow's innovators
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary-600">
                Enroll Now
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default SchoolPrograms;
