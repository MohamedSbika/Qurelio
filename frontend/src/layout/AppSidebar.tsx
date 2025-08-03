// src/components/AppSidebar.tsx
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  GridIcon,
  HorizontaLDots,
  ListIcon,
  PieChartIcon, // Used for Reports
  UserCircleIcon,
} from '../icons';
import { useSidebar } from '../context/SidebarContext';
import { FileBox, FileQuestionIcon } from 'lucide-react';
import querlio from '../assets/querlio.png';

type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

// --- MASTER LIST of all possible navigation items ---
const allNavItems: NavItem[] = [
  {
    icon: <GridIcon />,
    name: 'Dashboard',
    path: '/home' },
  
  {
    icon: <CalenderIcon />,
    name: 'Calendar',
    path: '/calendar',
  },
  // Added "Reports" as per your requirement for Quality Manager
  {
    icon: <PieChartIcon />,
    name: 'Documentation',
    path: '/files',
  },
  {
    icon: <UserCircleIcon />,
    name: 'User Profile',
    path: '/profile',
  },
  {
    name: 'Compliance',
    icon: <ListIcon />,
    subItems: [{ name: 'Compliance Dashboard', path: '/pages/ComplianceDashboard', pro: false }],
  },
  {
    name: 'Standards',
    icon: <ListIcon />,
    subItems: [
      { name: 'ISO 42001', path: '/standards/684ee351d85e7bfe9b8c84fd', pro: false },
      { name: 'ISO 27001', path: '/standards/680b8e06cb9cc3bc77dca73e', pro: false },
      { name: 'ISO 13485', path: '/standards/684ee5ead85e7bfe9b8c8505', pro: false },
      { name: 'ISO 9001', path: '/standards/684ee4afd85e7bfe9b8c8500', pro: false },
    ],
  },
  {
    name: 'User Management',
    icon: <UserCircleIcon />,
    path: '/admin/users',
  },
  {
    name: 'Standards Management',
    icon: <BoxCubeIcon />,
    path: '/admin/standards',
  },
  {
    name: 'Chapters Management',
    icon: <BoxCubeIcon />,
    path: '/admin/chapters',
  },

  {
    name: 'Articles Management',
    icon: <FileBox />,
    path: '/admin/articles',
  },

  {
    name: 'Questions Management',
    icon: <FileQuestionIcon />,
    path: '/admin/questions',
  },
  
];

// --- ROLE-BASED PERMISSIONS MAPPING ---
// Maps a role to a list of allowed menu item 'name' properties.
const rolePermissions: { [key: string]: string[] } = {
  admin: [
    'Dashboard', 'Calendar', 'User Profile', 'Compliance', 'Standards', 'Documentation', 'User Management', 'Standards Management',
     'Chapters Management','Articles Management','Questions Management'
  ],
  'quality-manager': ['Calendar', 'Reports', 'Standards', 'Compliance', 'User Profile'],
  auditor: ['Standards', 'User Profile'],
  employee: ['Standards', 'User Profile'],
};


const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const location = useLocation();
  
  // State for the filtered, visible menu items
  const [visibleNavItems, setVisibleNavItems] = useState<NavItem[]>([]);

  const [openSubmenu, setOpenSubmenu] = useState<{ type: 'main'; index: number } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => location.pathname === path,
    [location.pathname],
  );

  // This effect runs on component mount and whenever the location changes.
  // It reads the role and filters the navigation items accordingly.
  useEffect(() => {
    const userRole = localStorage.getItem('role');

    // Get the list of allowed item names for the current role.
    // Fallback to an empty array if the role is not found or not defined in permissions.
    const allowedItemNames = rolePermissions[userRole || ''] || [];

    // Function to filter a list of items based on allowed names
    const filterItems = (items: NavItem[], allowedNames: string[]): NavItem[] => {
      return items.filter(item => allowedNames.includes(item.name));
    };

    // Set the state with the filtered items
    setVisibleNavItems(filterItems(allNavItems, allowedItemNames));

  }, [location]); // Re-run this logic every time the user navigates to a new page

  useEffect(() => {
    let submenuMatched = false;
    // Only check 'main' menu items
    const items = visibleNavItems;
    items.forEach((nav, index) => {
      if (nav.subItems) {
        nav.subItems.forEach((subItem) => {
          if (isActive(subItem.path)) {
            setOpenSubmenu({ type: 'main', index });
            submenuMatched = true;
          }
        });
      }
    });

    if (!submenuMatched) {
      setOpenSubmenu(null);
    }
  }, [location, isActive, visibleNavItems]); // Remove visibleOthersItems from dependency

  useEffect(() => {
    if (openSubmenu !== null) {
      const key = `${openSubmenu.type}-${openSubmenu.index}`;
      if (subMenuRefs.current[key]) {
        setSubMenuHeight((prevHeights) => ({
          ...prevHeights,
          [key]: subMenuRefs.current[key]?.scrollHeight || 0,
        }));
      }
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, menuType: 'main') => {
    setOpenSubmenu((prevOpenSubmenu) => {
      if (
        prevOpenSubmenu &&
        prevOpenSubmenu.type === menuType &&
        prevOpenSubmenu.index === index
      ) {
        return null;
      }
      return { type: menuType, index };
    });
  };

  const renderMenuItems = (items: NavItem[], menuType: 'main') => (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => {
        return (
          <li key={nav.name}>
            {nav.subItems ? (
              <button
                onClick={() => handleSubmenuToggle(index, menuType)}
                className={`menu-item group ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? 'menu-item-active'
                    : 'menu-item-inactive'
                } cursor-pointer ${
                  !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start'
                }`}
              >
                <span
                  className={`menu-item-icon-size ${
                    openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? 'menu-item-icon-active'
                      : 'menu-item-icon-inactive'
                  }`}
                >
                  {nav.icon}
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
                {(isExpanded || isHovered || isMobileOpen) && (
                  <ChevronDownIcon
                    className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                      openSubmenu?.type === menuType && openSubmenu?.index === index
                        ? 'rotate-180 text-brand-500'
                        : ''
                    }`}
                  />
                )}
              </button>
            ) : (
              nav.path && (
                <Link
                  to={nav.path}
                  className={`menu-item group ${
                    isActive(nav.path) ? 'menu-item-active' : 'menu-item-inactive'
                  }`}
                >
                  <span
                    className={`menu-item-icon-size ${
                      isActive(nav.path) ? 'menu-item-icon-active' : 'menu-item-icon-inactive'
                    }`}
                  >
                    {nav.icon}
                  </span>
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <span className="menu-item-text">{nav.name}</span>
                  )}
                </Link>
              )
            )}
            {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
              <div
                ref={(el) => {
                  subMenuRefs.current[`${menuType}-${index}`] = el;
                }}
                className="overflow-hidden transition-all duration-300"
                style={{
                  height:
                    openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? `${subMenuHeight[`${menuType}-${index}`]}px`
                      : '0px',
                }}
              >
                <ul className="mt-2 space-y-1 ml-9">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        to={subItem.path}
                        className={`menu-dropdown-item ${
                          isActive(subItem.path)
                            ? 'menu-dropdown-item-active'
                            : 'menu-dropdown-item-inactive'
                        }`}
                      >
                        {subItem.name}
                        {/* Badges logic remains the same */}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
       // ... (rest of the component's JSX is unchanged)
       className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 
        ${
          isExpanded || isMobileOpen ? 'w-[290px]' : isHovered ? 'w-[290px]' : 'w-[90px]'
        }
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ... (Logo part is unchanged) ... */}
      <div
        className="py-15 flex justify-center items-center h-[70px]"
      >
        <Link to="/home">
          {isExpanded || isHovered || isMobileOpen ? (
            <img
              src={querlio}
              alt="querlio"
              width={160}
              height={40}
              className="mx-auto"
            />
          ) : (
            <img
              src={querlio}
              alt="querlio"
              width={70}
              height={70}
              className="mx-auto"
            />
          )}
        </Link>
      </div>

      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${
                  !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start'
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  'Menu'
                ) : (
                  <HorizontaLDots className="size-6" />
                )}
              </h2>
              {/* Use the new state variables for rendering */}
              {renderMenuItems(visibleNavItems, 'main')}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;