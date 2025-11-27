import React from "react";
import { motion } from "framer-motion";
import { Users, Briefcase, Target, HeartHandshake } from "lucide-react";

const About = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* Header Section */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          About <span className="text-blue-200">MyWakil.com</span>
        </motion.h1>
        <p className="max-w-2xl mx-auto text-blue-100 text-lg">
          Connecting clients with trusted lawyers to make legal help accessible, transparent, and easy.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-semibold text-blue-700">Our Mission</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              At <span className="font-semibold text-blue-600">MyWakil.com</span>, 
              our mission is to simplify the process of finding reliable legal experts. 
              We aim to bridge the gap between clients and lawyers by offering a platform 
              that promotes trust, transparency, and convenience.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Whether you’re seeking legal consultation or professional representation, 
              MyWakil.com ensures that you get the right expert for your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-blue-50 py-16 px-6 md:px-16">
        <h2 className="text-3xl font-semibold text-center text-blue-700 mb-10">
          Our Core Values
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Users size={36} className="text-blue-600 mb-4" />,
              title: "Community First",
              desc: "Building a trusted network of lawyers and clients.",
            },
            {
              icon: <Briefcase size={36} className="text-blue-600 mb-4" />,
              title: "Professionalism",
              desc: "Delivering reliable, verified, and ethical services.",
            },
            {
              icon: <Target size={36} className="text-blue-600 mb-4" />,
              title: "Transparency",
              desc: "Clear communication and honest representation.",
            },
            {
              icon: <HeartHandshake size={36} className="text-blue-600 mb-4" />,
              title: "Trust",
              desc: "Building lasting relationships through integrity.",
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center">{value.icon}</div>
              <h3 className="text-xl font-semibold text-blue-700 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-6 md:px-16 text-center">
        <h2 className="text-3xl font-semibold text-blue-700 mb-10">Meet Our Team</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
          {[
            { name: "Anish Kumar", role: "Founder & Developer" },
            { name: "Amol Bisen", role: "Legal Advisor" },
          ].map((member, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 rounded-2xl shadow-md p-6 hover:shadow-xl transition"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-lg font-semibold text-blue-700">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-blue-600 text-white py-12 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Ready to Find Your Trusted Lawyer?
        </h2>
        <p className="mb-6 text-blue-100">
          Explore verified lawyers, schedule consultations, and get legal help today.
        </p>
        <a
          href="/"
          className="bg-white text-blue-700 font-semibold py-3 px-6 rounded-full shadow hover:bg-blue-100 transition"
        >
          Get Started
        </a>
      </section>
    </div>
  );
};

export default About;
