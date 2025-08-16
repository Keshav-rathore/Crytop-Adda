import Logo from '../assets/logo.png';
import user from '../assets/user-icon.png';
import notification from '../assets/notification-bell.png';
import searchIcon from '../assets/search-icon.png';

function Header() {
  return (
    <header className="flex items-center justify-between border border-gray-300 bg-white rounded-md px-6 py-3 m-4 max-w-screen  mx-auto shadow-sm">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <img className="w-10 h-10" src={Logo} alt="Web logo" />
        <p className="text-lg font-semibold text-gray-800">Crypto Adda</p>
      </div>

      {/* Search + Icons */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-gray-100">
          <img src={searchIcon} alt="Search icon" className="w-5 h-5 opacity-70" />
          <input
            type="text"
            name="search"
            placeholder="Search"
            className="bg-transparent outline-none text-sm placeholder-gray-500"
          />
        </div>

        {/* Theme Button */}
        <button className="px-4 py-2 bg-slate-400 rounded-md hover:bg-gray-200 transition" title="Toggle theme">
          Light
        </button>

        {/* Notification Icon */}
        <button className="p-2 rounded-full hover:bg-gray-200 transition" title="Notifications">
          <img className="w-6 h-6" src={notification} alt="Notification bell" />
        </button>

        {/* User Icon */}
        <button className="p-2 rounded-full hover:bg-gray-200 transition" title="Profile">
          <img className="w-6 h-6" src={user} alt="User icon" />
        </button>
      </div>
    </header>
  );
}

export default Header;
