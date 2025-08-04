// Services Component (Services.js)
import { FaCarAlt, FaShieldAlt, FaMapMarkerAlt, FaHeadset, FaCheckCircle } from 'react-icons/fa';
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../assets/motion.js";

const Services = () => {
  const services = [
    {
      icon: <FaCarAlt className="text-3xl" />,
      title: "Diverse Fleet",
      description: "Choose from our extensive collection of luxury sedans, SUVs, electric vehicles, and sports cars",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: "Premium Protection",
      description: "Comprehensive coverage options including collision damage waiver and 24/7 roadside assistance",
      color: "from-purple-500 to-indigo-400"
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl" />,
      title: "Convenient Locations",
      description: "Pickup and drop-off at major airports, city centers, and business districts nationwide",
      color: "from-amber-500 to-yellow-400"
    },
    {
      icon: <FaHeadset className="text-3xl" />,
      title: "24/7 Support",
      description: "Dedicated customer service team available around the clock for any assistance",
      color: "from-emerald-500 to-teal-400"
    }
  ];

  const features = [
    { value: "100%", label: "Verified Vehicles" },
    { value: "24/7", label: "Roadside Assistance" },
    { value: "500+", label: "Pickup Locations" },
    { value: "5★", label: "Customer Rating" }
  ];

  const benefits = [
    "No hidden fees",
    "Flexible cancellation",
    "Free mileage options",
    "Premium cleaning standards",
    "Child seat availability",
    "Contactless pickup"
  ];

  return (
    <motion.section
      id="services"
      className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12 md:mb-16"
          variants={fadeIn}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">Premium Services</span>
          </motion.h2>
          <motion.p 
            className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Experience unparalleled convenience and peace of mind with our comprehensive rental solutions
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
              variants={fadeIn}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative z-10 p-6 md:p-8">
                <div className={`w-14 h-14 md:w-16 md:h-16 mb-4 md:mb-6 rounded-lg md:rounded-xl flex items-center justify-center bg-gradient-to-br ${service.color} text-white`}>
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 group-hover:text-gray-100 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Why Choose Us */}
        <motion.div 
          className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl md:rounded-3xl p-8 md:p-10 text-white overflow-hidden"
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="relative z-10">
            <div className="max-w-2xl mx-auto text-center mb-8 md:mb-12">
              <motion.h3 
                className="text-2xl md:text-3xl font-bold mb-3 md:mb-4"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                Why Choose SpeedyRentals?
              </motion.h3>
              <motion.p 
                className="text-blue-200"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                We go beyond just car rentals to deliver exceptional experiences
              </motion.p>
            </div>

            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="text-center p-4 md:p-6 bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
                  variants={fadeIn}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="text-3xl md:text-5xl font-bold text-cyan-400 mb-2 md:mb-3">{feature.value}</div>
                  <p className="text-sm md:text-base text-blue-100 font-medium">{feature.label}</p>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/20">
              <motion.h4 
                className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-center"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                Additional Benefits
              </motion.h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center"
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <FaCheckCircle className="text-cyan-400 mr-2 md:mr-3 flex-shrink-0" />
                    <span className="text-sm md:text-base text-blue-100">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-16 -right-16 w-48 h-48 md:-top-20 md:-right-20 md:w-64 md:h-64 rounded-full bg-blue-800/30 blur-xl md:blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 md:-bottom-20 md:-left-20 md:w-64 md:h-64 rounded-full bg-indigo-800/30 blur-xl md:blur-3xl" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;