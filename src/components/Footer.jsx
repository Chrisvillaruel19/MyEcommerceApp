function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-12">
      <p>&copy; {new Date().getFullYear()} MyShop. All rights reserved.</p>
      <p className="text-sm mt-1">Built with React + Tailwind</p>
    </footer>
  );
}

export default Footer;
