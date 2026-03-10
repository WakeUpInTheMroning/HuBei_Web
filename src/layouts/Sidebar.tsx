import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  ChevronRight, 
  FileInput, 
  FileText, 
  FileCheck, 
  FileBarChart,
  LayoutDashboard,
  Menu
} from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { clsx } from 'clsx';

interface MenuItem {
  title: string;
  icon: React.ReactNode;
  path?: string;
  children?: MenuItem[];
}

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, setSidebarCollapsed } = useApp();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['data-entry', 'report-gen']);

  const toggleMenu = (key: string) => {
    if (expandedMenus.includes(key)) {
      setExpandedMenus(expandedMenus.filter(k => k !== key));
    } else {
      setExpandedMenus([...expandedMenus, key]);
    }
  };

  const menuItems: MenuItem[] = [
    {
      title: '首页',
      icon: <LayoutDashboard size={20} />,
      path: '/'
    },
    {
      title: '资料录入',
      icon: <FileInput size={20} />,
      children: [
        {
          title: '尽调报告录入',
          icon: <FileText size={18} />,
          path: '/due-diligence-input'
        },
        {
          title: '立项报告录入',
          icon: <FileCheck size={18} />,
          path: '/project-approval-input'
        }
      ]
    },
    {
      title: '报告生成',
      icon: <FileBarChart size={20} />,
      children: [
        {
          title: '尽调报告生成',
          icon: <FileText size={18} />,
          path: '/report-generation'
        }
      ]
    }
  ];

  return (
    <aside 
      className={clsx(
        "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col h-[calc(100vh-64px)]",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-end p-2 border-b border-gray-100">
        <button 
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-1.5 hover:bg-gray-100 rounded-md text-gray-500"
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuItems.map((item, index) => {
            // Unique key for menu expansion state
            const menuKey = item.children ? (item.title === '资料录入' ? 'data-entry' : 'report-gen') : item.path || index.toString();
            const isExpanded = expandedMenus.includes(menuKey);
            const hasChildren = item.children && item.children.length > 0;
            
            // Check if any child is active
            const isChildActive = hasChildren && item.children?.some(child => child.path === location.pathname);

            if (hasChildren) {
              return (
                <li key={index}>
                  <button
                    onClick={() => !sidebarCollapsed && toggleMenu(menuKey)}
                    className={clsx(
                      "w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      isChildActive ? "text-blue-900 bg-blue-50" : "text-gray-700 hover:bg-gray-50",
                      sidebarCollapsed && "justify-center px-0"
                    )}
                    title={sidebarCollapsed ? item.title : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isChildActive ? "text-blue-700" : "text-gray-500"}>{item.icon}</span>
                      {!sidebarCollapsed && <span>{item.title}</span>}
                    </div>
                    {!sidebarCollapsed && (
                      <span className="text-gray-400">
                        {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </span>
                    )}
                  </button>
                  
                  {/* Submenu */}
                  {!sidebarCollapsed && isExpanded && (
                    <ul className="mt-1 ml-4 space-y-1 pl-4 border-l border-gray-100">
                      {item.children?.map((child, childIndex) => (
                        <li key={childIndex}>
                          <NavLink
                            to={child.path!}
                            className={({ isActive }) => clsx(
                              "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors block",
                              isActive 
                                ? "bg-blue-100 text-blue-900 font-medium" 
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                          >
                            <span className={location.pathname === child.path ? "text-blue-700" : "text-gray-400"}>
                              {child.icon}
                            </span>
                            <span>{child.title}</span>
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={index}>
                <NavLink
                  to={item.path!}
                  className={({ isActive }) => clsx(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors block",
                    isActive 
                      ? "bg-blue-100 text-blue-900" 
                      : "text-gray-700 hover:bg-gray-50",
                    sidebarCollapsed && "justify-center px-0"
                  )}
                  title={sidebarCollapsed ? item.title : undefined}
                >
                  <span className={location.pathname === item.path ? "text-blue-700" : "text-gray-500"}>
                    {item.icon}
                  </span>
                  {!sidebarCollapsed && <span>{item.title}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
      
      {!sidebarCollapsed && (
        <div className="p-4 text-xs text-gray-400 text-center border-t border-gray-100">
          &copy; 2026 湖北金控
        </div>
      )}
    </aside>
  );
};
