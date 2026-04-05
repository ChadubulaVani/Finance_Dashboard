const Footer = () => {
  return (
    <footer className="mt-10 border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
      <p>
        © {new Date().getFullYear()} Finance Dashboard • Built with React & Tailwind CSS
      </p>
      <p className="mt-1">
        Designed for learning and demonstration purposes
      </p>
    </footer>
  );
};

export default Footer;