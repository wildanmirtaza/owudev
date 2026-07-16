import Footer from '../Components/Footer/Footer';
import About from '../Components/Home/About';
import Navbar from '../Components/Navbar/Navbar';
import gambar from '../assets/images/rakev2.jpeg';
import gambar2 from '../assets/images/ito.jpeg';
import gambar3 from '../assets/images/idan.png';
import gambar4 from '../assets/images/suares.jpeg';
import gambar5 from '../assets/images/emil.jpeg';
import gambar6 from '../assets/images/bagasreswara.png';

import { FaInstagram, FaWhatsapp, FaGithub } from 'react-icons/fa';
import { useEffect } from 'react';
import Chat from '../Components/Chat/Chat';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <div className="hero d py-24 mb-12 text-center">
        <h1 className=" text-5xl font-bold pt-10">About Us</h1>
      </div>
      <About />
      <Chat />
      <Footer />
    </>
  );
};

export default AboutPage;
