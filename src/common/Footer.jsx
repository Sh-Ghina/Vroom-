const Footer = () => {
  return (
    <footer className="bg-[#11193d] py-8 text-white">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 lg:flex-row">

        {/* Logo */}

        <div>
          <h3 className="text-2xl font-bold">
            Vroom
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Elevating Syrian mobility through technology.
          </p>
        </div>

        {/* Links */}

        <ul className="flex flex-wrap gap-8 text-slate-300">

          <li>
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-white">
              Contact Us
            </a>
          </li>

        </ul>

        {/* Copyright */}

        <p className="text-sm text-slate-400">
          © 2024 Vroom. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;