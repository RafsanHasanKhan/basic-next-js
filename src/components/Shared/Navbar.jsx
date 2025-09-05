import Link from 'next/link';
import MobileMenu from './MobileMenu';

const menuItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  {
    name: 'Services',
    subMenu: [
      { name: 'Web Development', path: '/services/web-development' },
      { name: 'App Development', path: '/services/app-development' },
      { name: 'SEO', path: '/services/seo' },
    ],
  },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-4 flex items-center justify-between relative">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">MyLogo</Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
          {menuItems.map((item, index) =>
            !item.subMenu ? (
              <li key={index}>
                <Link
                  href={item.path}
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  {item.name}
                </Link>
              </li>
            ) : (
              <li key={index} className="relative group">
                <button className="flex items-center gap-1 px-4 py-2 hover:bg-gray-700 rounded">
                  {item.name} ▾
                </button>
                <ul className="absolute left-0 top-10 bg-gray-800 rounded shadow-md w-48 hidden group-hover:flex flex-col">
                  {item.subMenu.map((sub, subIndex) => (
                    <li key={subIndex}>
                      <Link
                        href={sub.path}
                        className="block px-4 py-2 hover:bg-gray-600"
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          )}
        </ul>

        {/* Mobile Menu Drawer */}
        <MobileMenu menuItems={menuItems} />
      </div>
    </nav>
  );
};

export default Navbar;
