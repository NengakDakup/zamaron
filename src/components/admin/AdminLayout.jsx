import { useLocation } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

export default function AdminLayout({ children }) {
    const location = useLocation();

    // Dynamically determine the active tab based on the current URL
    const getActiveTab = () => {
        const path = location.pathname;
        if (path.includes('/user')) return 'Users';
        if (path.includes('/courses')) return 'Courses';
        if (path.includes('/audit-logs')) return 'Audit Logs';
        if (path.includes('/apis')) return 'API Config';
        if (path.includes('/financials')) return 'Financials';
        if (path.includes('/support-message')) return 'Support';
        return 'Dashboard';
    };

    return (
        <div className="bg-[#10131a] text-[#e1e2eb] h-screen w-full font-['Geist'] relative flex overflow-hidden [background-image:radial-gradient(circle_at_2px_2px,rgba(0,219,233,0.05)_1px,transparent_0)] [background-size:32px_32px]">

            {/* Reusable Sidebar Component */}
            <AdminSidebar activeTab={getActiveTab()} />

            {/* CONTENT AREA */}
            <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
                {children}
            </div>
        </div>
    )
}
