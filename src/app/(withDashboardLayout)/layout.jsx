// import DashboardNavbar from '@/components/Shared/DashboardNavbar';
import DashboardNavbar from '@/components/Shared/DashboardNavbar';
import Sidebar from '@/components/Sidebar/DashboardSidebar';
import React from 'react';

const layout = ({children}) => {
  return (
    <div className="z-10 min-h-screen">
      <div className="flex h-screen overflow-hidden">
        <Sidebar></Sidebar>
        <div className="flex flex-col w-full">
          <DashboardNavbar></DashboardNavbar>
          <div className="flex-1 p-6 space-y-6 overflow-y-auto h-screen">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default layout;