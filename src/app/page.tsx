"use client";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-black/40 backdrop-blur-md">
        <h1 className="text-2xl font-bold">📚 Study Project</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:text-yellow-300">Home</a>
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="flex flex-col md:flex-row items-center justify-center p-10">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-extrabold">Welcome to Study Zone</h2>
          <p className="text-lg">
            Learn, explore and grow your knowledge with books, online courses and study groups.
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/s1.jpg" alt="Study" width={400} height={300} className="rounded-2xl shadow-lg"/>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="flex flex-col md:flex-row items-center justify-center p-10 bg-black/30">
        <div className="md:w-1/2 flex justify-center">
          <Image src="/s2.jpg" alt="About Study" width={400} height={300} className="rounded-2xl shadow-lg"/>
        </div>
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold">About Us</h2>
          <p>
            Our study hub is designed for students and learners to stay motivated and achieve their goals.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="flex flex-col md:flex-row items-center justify-center p-10">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-3xl font-bold">Contact Us</h2>
          <p>
            Have questions or need guidance? Reach out and let’s learn together!
          </p>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <Image src="/s3.jpg" alt="Contact" width={400} height={300} className="rounded-2xl shadow-lg"/>
        </div>
      </section>
    </main>
  );
}
