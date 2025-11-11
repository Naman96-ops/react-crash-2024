const Footer = () => {
  return (
    <footer className="bg-indigo-700 text-white py-6 mt-10">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} React Jobs. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;