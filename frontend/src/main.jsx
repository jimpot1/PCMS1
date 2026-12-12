import React, { Suspense, useMemo, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import {
  Activity,
  AlertTriangle,
  Archive,
  ArrowRight,
  Bell,
  Building2,
  Camera,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Download,
  Eye,
  EyeOff,
  FileBarChart2,
  Filter,
  Gauge,
  HelpCircle,
  History,
  LayoutDashboard,
  LogOut,
  LockKeyhole,
  Mail,
  Menu,
  Package,
  PackageCheck,
  PackageOpen,
  Pencil,
  Printer,
  QrCode,
  Barcode,
  RotateCcw,
  RefreshCw,
  Search,
  Settings,
  Shield,
  ShoppingCart,
  Sparkles,
  Timer,
  Trash2,
  Truck,
  Upload,
  UserCheck,
  UserX,
  Users,
  Wrench,
  X,
} from "lucide-react";
import RequesterLayout from "./components/RequesterLayout.jsx";
import RequesterStatCard from "./components/RequesterStatCard.jsx";
import RequestEditModal from "./components/RequestEditModal.jsx";
import RequesterQuickActionCard from "./components/QuickActionCard.jsx";
import RequesterRequestForm from "./components/RequesterRequestForm.jsx";
import RequesterItemTable from "./components/RequesterItemTable.jsx";
import RequesterNotificationPanel from "./components/NotificationPanel.jsx";
import { exportElementToPdf } from "./utils/pdfExport.js";
import DepartmentHeadLayout from "./components/DepartmentHeadLayout.jsx";
import DepartmentHeadHeader from "./components/DepartmentHeadHeader.jsx";
import UserNotificationsPage from "./components/UserNotificationsPage.jsx";
import DonationReviewQueue from "./components/DonationReviewQueue.jsx";
import PurchaseWorkflowMonitor from "./components/PurchaseWorkflowMonitor.jsx";
import PurchaseRequestDetails from "./components/PurchaseRequestDetails.jsx";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import StaffLayout from "./components/StaffLayout.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AccountSettings from "./pages/AccountSettings.jsx";
import PresidentLayout from "./components/PresidentLayout.jsx";
import OicLayout from "./components/OicLayout.jsx";
import DepartmentHeadStatCard from "./components/DepartmentHeadStatCard.jsx";
import ApprovalQueueTable from "./components/ApprovalQueueTable.jsx";
import RequestReviewDrawer from "./components/RequestReviewDrawer.jsx";
import DecisionPanel from "./components/DecisionPanel.jsx";
import QuickActionCard from "./components/QuickActionCard.jsx";
import DepartmentAnalytics from "./components/DepartmentAnalytics.jsx";
import RecentActivity from "./components/RecentActivity.jsx";
import NotificationPanel from "./components/NotificationPanel.jsx";
import RecommendingApproverLayout from "./components/RecommendingApproverLayout.jsx";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  auditItems,
  departments as mockDepartments,
  maintenance,
  purchaseRequests,
  roleMatrix,
  supplies,
  transfers,
} from "./data/mockData.js";
import "./styles.css";
import "./styles-staff.css";
import { normalizeSupplyUnit, SUPPLY_UNIT_OPTIONS } from "./constants/supplyUnits.js";
import {
  clearPcmsAuthState,
  signInWithEmail,
  signOut,
  getCurrentSession,
  onAuthStateChange,
  getCurrentUserProfile,
  getStoredUser,
  verifyOtp,
  resendOtp,
} from "./services/auth.js";
import { ROLES, hasPermission } from "./services/roles.js";
import { pcmsApi, assetQrCodeUrl } from "./services/api.js";
import useLiveSync from "./hooks/useLiveSync.js";
import { getPasswordRequirements, validateStrongPassword } from "./utils/passwordRules.js";
import jsQR from "jsqr";
import { TableSkeleton, ListSkeleton } from "./components/TableSkeleton.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import SuccessModal from "./components/SuccessModal.jsx";
import { applyAuthenticatedTheme, getSavedTheme } from "./services/theme.js";

const ForwardedClinicRequests = React.lazy(() => import("./components/ForwardedClinicRequests.jsx"));
const OsasSupplyIncidentQueue = React.lazy(() => import("./components/OsasSupplyIncidentQueue.jsx"));

const PPMODashboard = React.lazy(() => import("./pages/PPMO/Dashboard.jsx"));
const ApprovedReleaseQueue = React.lazy(() => import("./pages/PPMO/ApprovedReleaseQueue.jsx"));
const GatePassPreparation = React.lazy(() => import("./pages/PPMO/GatePassPreparation.jsx"));
const ReleaseReceiptPreparation = React.lazy(() => import("./pages/PPMO/ReleaseReceiptPreparation.jsx"));
const ReceiveDeliveries = React.lazy(() => import("./pages/PPMO/ReceiveDeliveries.jsx"));
const WalkInRequest = React.lazy(() => import("./pages/PPMO/WalkInRequest.jsx"));
const StockVerification = React.lazy(() => import("./pages/PPMO/StockVerification.jsx"));
const PPMOFeaturePage = React.lazy(() => import("./pages/PPMO/FeaturePage.jsx"));
const PurchaseOrderDocuments = React.lazy(() => import("./pages/PPMO/PurchaseOrderDocuments.jsx"));

const DeptDashboardPage = React.lazy(() => import("./pages/DepartmentHead/Dashboard.jsx"));
const DeptPending = React.lazy(() => import("./pages/DepartmentHead/PendingApprovals.jsx"));
const DeptQueue = React.lazy(() => import("./pages/DepartmentHead/ApprovalQueue.jsx"));
const DeptHistory = React.lazy(() => import("./pages/DepartmentHead/ApprovalHistory.jsx"));
const DeptAnalytics = React.lazy(() => import("./pages/DepartmentHead/DepartmentAnalytics.jsx"));
const DeptNotifications = React.lazy(() => import("./pages/DepartmentHead/Notifications.jsx"));

const PresDashboard = React.lazy(() => import("./pages/President/Dashboard.jsx"));
const PresPurchaseApprovals = React.lazy(() => import("./pages/President/PurchaseApprovals.jsx"));
const PresHistory = React.lazy(() => import("./pages/President/ApprovalHistory.jsx"));
const PresAnalytics = React.lazy(() => import("./pages/President/Analytics.jsx"));
const PresNotifications = React.lazy(() => import("./pages/President/Notifications.jsx"));

const RecommendingApproverDashboard = React.lazy(() => import("./pages/RecommendingApprover/Dashboard.jsx"));
const RecommendingApproverReviewQueue = React.lazy(() => import("./pages/RecommendingApprover/ReviewQueuePage.jsx"));
const RecommendingApproverPlaceholder = React.lazy(() => import("./pages/RecommendingApprover/PlaceholderPage.jsx"));
const PendingReviews = React.lazy(() => import("./pages/RecommendingApprover/PendingReviews.jsx"));
const ConditionalApprovals = React.lazy(() => import("./pages/RecommendingApprover/ConditionalApprovals.jsx"));
const InformationRequests = React.lazy(() => import("./pages/RecommendingApprover/InformationRequests.jsx"));
const ReviewHistory = React.lazy(() => import("./pages/RecommendingApprover/ReviewHistory.jsx"));
const ValidationAnomalies = React.lazy(() => import("./pages/RecommendingApprover/ValidationAnomalies.jsx"));
const AuditTrail = React.lazy(() => import("./pages/RecommendingApprover/AuditTrail.jsx"));
const ReviewRequest = React.lazy(() => import("./pages/RecommendingApprover/ReviewRequest.jsx"));

const OicDashboard = React.lazy(() => import("./pages/OIC/Dashboard.jsx"));
const OicApprovals = React.lazy(() => import("./pages/OIC/Approvals.jsx"));
const OicReports = React.lazy(() => import("./pages/OIC/Reports.jsx"));
const OicNotifications = React.lazy(() => import("./pages/OIC/Notifications.jsx"));

const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
const LAST_ACTIVITY_KEY = "pcms_last_activity";

const sidebarSections = [
  {
    id: "overview",
    title: "Dashboard",
    icon: LayoutDashboard,
    items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    id: "asset-management",
    title: "Asset Management",
    icon: Package,
    items: [
      { id: "assets", label: "Asset Registry", icon: Archive },
      { id: "ocr", label: "OCR Asset Tagging", icon: Camera },
    ],
  },
  {
    id: "property-issuance",
    title: "Property Issuance",
    icon: UserCheck,
    items: [
      { id: "assignments", label: "Asset Assignment", icon: UserCheck },
      { id: "transfers", label: "Asset Transfer", icon: Truck },
      { id: "returns", label: "Asset Return", icon: PackageCheck },
    ],
  },
  {
    id: "inventory",
    title: "Inventory",
    icon: PackageOpen,
    items: [
      { id: "supplies", label: "Supplies Inventory", icon: Archive },
      { id: "departments", label: "Department", icon: Building2 },
    ],
  },
  {
    id: "maintenance",
    title: "Maintenance",
    icon: Wrench,
    items: [
      { id: "maintenance", label: "Preventive Maintenance", icon: Wrench },
      { id: "damage", label: "Damage Report", icon: AlertTriangle },
    ],
  },
  {
    id: "procurement-audit",
    title: "Procurement & Audit",
    icon: ClipboardCheck,
    items: [
      { id: "purchases", label: "Purchase Workflow", icon: ShoppingCart },
      { id: "gatepass", label: "Gate Pass", icon: QrCode },
      { id: "audit", label: "Audit Dashboard", icon: ClipboardCheck },
    ],
  },
  {
    id: "ai-features",
    title: "AI & Reports",
    icon: Sparkles,
    items: [
      { id: "ocr", label: "OCR Asset Tagging", icon: Camera },
      { id: "monitoring", label: "Inventory Monitoring", icon: Gauge },
      { id: "reports", label: "Report & Analytics", icon: FileBarChart2 },
    ],
  },
  {
    id: "administration",
    title: "Administration",
    icon: Settings,
    items: [
      { id: "users", label: "User Management", icon: Users },
      { id: "notifications", label: "Notification", icon: Bell },
      { id: "settings", label: "System Settings", icon: Settings },
      { id: "activity", label: "Activity Logs", icon: History },
    ],
  },
];

const sidebarItems = sidebarSections.flatMap((section) => section.items);

const formatCurrency = (value) => `PHP ${value.toLocaleString()}`;

const resolveActivePageFromPath = (pathname) => {
  const segments = pathname.split("/").filter(Boolean);
  const tailSegment = segments[segments.length - 1] || "dashboard";
  const pathToPage = {
    dashboard: "dashboard",
    ppmo: "dashboard",
    assets: "assets",
    assignments: "assignments",
    transfers: "transfers",
    returns: "returns",
    supplies: "supplies",
    departments: "departments",
    maintenance: "maintenance",
    damage: "damage",
    purchases: "purchases",
    gatepass: "gatepass",
    audit: "audit",
    ocr: "ocr",
    monitoring: "monitoring",
    reports: "reports",
    users: "users",
    notifications: "notifications",
    settings: "settings",
    activity: "activity",
    profile: "dashboard",
    "account-settings": "dashboard",
    "approved-release-queue": "purchases",
    "receive-deliveries": "purchases",
    "walk-in-request": "purchases",
    "review-queue": "dashboard",
    "pending-reviews": "dashboard",
    "conditional-approvals": "dashboard",
    "information-requests": "dashboard",
    "review-history": "dashboard",
    "validation-anomalies": "dashboard",
    "audit-trail": "dashboard",
  };

  return pathToPage[tailSegment] || "dashboard";
};

const getPagePathForRole = (pageId, role) => {
  if (role === "President / CEO" || role === "President" || role === "CEO") {
    const paths = {
      dashboard: "/president/dashboard",
      approvals: "/president/approvals",
      history: "/president/history",
      analytics: "/president/analytics",
      notifications: "/president/notifications",
    };
    return paths[pageId] || "/president/dashboard";
  }

  if (role === "Department Head") {
    const paths = {
      dashboard: "/department-head/dashboard",
      pending: "/department-head/pending",
      queue: "/department-head/queue",
      history: "/department-head/history",
      analytics: "/department-head/analytics",
      notifications: "/department-head/notifications",
    };
    return paths[pageId] || "/department-head/dashboard";
  }

  if (role === "OIC" || role === "Property Custodian") {
    const paths = {
      dashboard: "/oic/dashboard",
      approvals: "/oic/approvals",
      reports: "/oic/reports",
      monitoring: "/oic/monitoring",
      audit: "/oic/audit",
      notifications: "/oic/notifications",
    };
    return paths[pageId] || "/oic/dashboard";
  }

  if (role === "PPMO Staff") {
    const paths = {
      dashboard: "/ppmo/dashboard",
      assets: "/ppmo/assets",
      ocr: "/ppmo/ocr",
      assignments: "/ppmo/assignments",
      transfers: "/ppmo/transfers",
      returns: "/ppmo/returns",
      supplies: "/ppmo/supplies",
      departments: "/ppmo/departments",
      maintenance: "/ppmo/maintenance",
      damage: "/ppmo/damage",
      purchases: "/ppmo/purchases",
      gatepass: "/ppmo/gatepass",
      audit: "/ppmo/audit",
      monitoring: "/ppmo/monitoring",
      reports: "/ppmo/reports",
      notifications: "/ppmo/notifications",
      users: "/ppmo/users",
      activity: "/ppmo/activity",
      settings: "/ppmo/settings",
    };
    return paths[pageId] || "/ppmo/dashboard";
  }

  if (role === ROLES.RECOMMENDING_APPROVER) {
    const paths = {
      dashboard: "/recommending-approver/dashboard",
      "review-queue": "/recommending-approver/review-queue",
      "conditional-approvals": "/recommending-approver/conditional-approvals",
      "information-requests": "/recommending-approver/information-requests",
      "review-history": "/recommending-approver/review-history",
      "validation-anomalies": "/recommending-approver/validation-anomalies",
      "audit-trail": "/recommending-approver/audit-trail",
      notifications: "/recommending-approver/notifications",
    };
    return paths[pageId] || "/recommending-approver/dashboard";
  }

  if (role === ROLES.SYSTEM_ADMIN) {
    return "/";
  }

  if (role === "Requester") {
    return "/requester";
  }

  return "/";
};

const getDashboardPathForRole = (role) => {
  if (role === "President / CEO" || role === "President" || role === "CEO") return "/president/dashboard";
  if (role === "Department Head") return "/department-head/dashboard";
  if (role === "OIC" || role === "Property Custodian") return "/oic/dashboard";
  if (role === "PPMO Staff") return "/ppmo/dashboard";
  if (role === ROLES.RECOMMENDING_APPROVER) return "/recommending-approver/dashboard";
  if (role === "Requester") return "/requester";
  if (role === ROLES.SYSTEM_ADMIN) return "/";
  return "/";
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, setTheme] = useState(() => getSavedTheme());

  useEffect(() => {
    const handleThemeChange = (event) => setTheme(event.detail?.theme || getSavedTheme());
    window.addEventListener('pcms:theme-changed', handleThemeChange);
    return () => window.removeEventListener('pcms:theme-changed', handleThemeChange);
  }, []);

  useEffect(() => {
    const handleDeactivatedAccount = (event) => {
      setAuthError(
        event.detail?.message ||
          "Your account has been deactivated. Please contact your system administrator.",
      );
      setIsAuthenticated(false);
      setCurrentUser(null);
    };
    window.addEventListener("pcms:account-deactivated", handleDeactivatedAccount);
    return () =>
      window.removeEventListener(
        "pcms:account-deactivated",
        handleDeactivatedAccount,
      );
  }, []);

  useEffect(() => {
    applyAuthenticatedTheme(isAuthenticated ? theme : 'light');
  }, [isAuthenticated, theme]);
  const [activePage, setActivePage] = useState(() => {
    const hrefPath = window.location.pathname;
    const urlPage = resolveActivePageFromPath(hrefPath);
    const storedPage = localStorage.getItem("pcms_active_page");

    if (hrefPath !== "/" && urlPage !== "dashboard") {
      return urlPage;
    }

    return storedPage || urlPage;
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => localStorage.getItem("pcms_sidebar_collapsed") === "1",
  );
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 981px)").matches,
  );

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 981px)");
    const handleChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  const effectiveSidebarCollapsed = sidebarCollapsed && isDesktop;
  const [authError, setAuthError] = useState(null);
  const [otpPending, setOtpPending] = useState(null);
  const [rememberLogin, setRememberLogin] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [unresolvedAnomalyCount, setUnresolvedAnomalyCount] = useState(0);
  const [queueCounts, setQueueCounts] = useState({ assignments: 0, maintenance: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState({
    assets: [],
    departments: [],
  });
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [notifData, setNotifData] = useState({ data: [], unread_count: 0 });
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const searchInputRef = useRef(null);
  const searchDebounceRef = useRef(null);
  const notifRef = useRef(null);
  const notifButtonRef = useRef(null);
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);
  const current =
    sidebarItems.find((item) => item.id === activePage) || sidebarItems[0];
  const page = useMemo(
    () => renderPage(activePage, setActivePage, currentUser),
    [activePage, currentUser],
  );

  useLiveSync(
    async () => {
      const response = await pcmsApi.notifications();
      setNotifData(response?.data || []);
    },
    { enabled: isAuthenticated && currentUser?.role === ROLES.SYSTEM_ADMIN },
  );

  const canRefreshAnomalies =
    isAuthenticated && currentUser && hasPermission(currentUser.role, "canViewReports");
  useLiveSync(
    async () => {
      if (!canRefreshAnomalies) {
        setUnresolvedAnomalyCount(0);
        return;
      }
      const summary = await pcmsApi.fetchAnomalySummary();
      setUnresolvedAnomalyCount(Math.max(0, Number(summary?.open_unresolved || 0)));
    },
    { enabled: !!canRefreshAnomalies && currentUser?.role === ROLES.SYSTEM_ADMIN },
  );

  const refreshQueueCounts = async () => {
    if (!isAuthenticated || !currentUser) {
      setQueueCounts({ assignments: 0, maintenance: 0 });
      return;
    }
    const [assignmentResult, maintenanceResult] = await Promise.allSettled([
      pcmsApi.assetAssignmentQueue(),
      pcmsApi.fetchMaintenancePredictions(),
    ]);
    setQueueCounts({
      assignments: assignmentResult.status === "fulfilled" && Array.isArray(assignmentResult.value) ? assignmentResult.value.length : 0,
      maintenance: maintenanceResult.status === "fulfilled" && Array.isArray(maintenanceResult.value) ? maintenanceResult.value.length : 0,
    });
  };
  useLiveSync(refreshQueueCounts, {
    enabled: isAuthenticated && currentUser?.role === ROLES.SYSTEM_ADMIN,
  });

  useEffect(() => {
    if (!isAuthenticated || currentUser?.role !== ROLES.SYSTEM_ADMIN) return undefined;
    const refreshAnomalyBadge = async () => {
      if (!canRefreshAnomalies) return;
      try {
        const summary = await pcmsApi.fetchAnomalySummary();
        setUnresolvedAnomalyCount(Math.max(0, Number(summary?.open_unresolved || 0)));
      } catch {
        // Keep the last known badge count when monitoring is unavailable.
      }
    };
    window.addEventListener("pcms:dataChanged", refreshQueueCounts);
    window.addEventListener("pcms:anomaly-data-changed", refreshAnomalyBadge);
    return () => {
      window.removeEventListener("pcms:dataChanged", refreshQueueCounts);
      window.removeEventListener("pcms:anomaly-data-changed", refreshAnomalyBadge);
    };
  }, [isAuthenticated, currentUser?.role, canRefreshAnomalies]);

  useEffect(() => {
    localStorage.setItem("pcms_active_page", activePage);
  }, [activePage]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setShowSearchResults(false);
        setShowNotifDropdown(false);
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        notifRef.current &&
        !notifRef.current.contains(e.target) &&
        notifButtonRef.current &&
        !notifButtonRef.current.contains(e.target)
      ) {
        setShowNotifDropdown(false);
      }
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target) &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(e.target)
      ) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    clearTimeout(searchDebounceRef.current);
    if (!searchQuery.trim()) {
      setSearchResults({ assets: [], departments: [] });
      return;
    }
    searchDebounceRef.current = setTimeout(async () => {
      try {
        const [assets, departments] = await Promise.all([
          pcmsApi.assets({ search: searchQuery, limit: 5 }),
          pcmsApi.departments().catch(() => []),
        ]);
        const query = searchQuery.trim().toLowerCase();
        setSearchResults({
          assets: assets || [],
          departments: (departments || [])
            .filter(
              (d) =>
                (d.name || "").toLowerCase().includes(query) ||
                (d.code || "").toLowerCase().includes(query),
            )
            .slice(0, 5),
        });
      } catch {
        setSearchResults({ assets: [], departments: [] });
      }
    }, 300);
    return () => clearTimeout(searchDebounceRef.current);
  }, [searchQuery]);

  const goToSearchResult = (pageId) => {
    setActivePage(pageId);
    setShowSearchResults(false);
    setSearchQuery("");
  };

  const handleAdminNotificationClick = async (notification) => {
    if (
      notification &&
      !notification.read &&
      notification.source &&
      notification.id
    ) {
      try {
        await pcmsApi.markNotificationRead(
          notification.source,
          notification.id,
        );
        setNotifData((previous) => ({
          ...previous,
          data: (previous.data || []).map((item) =>
            item.id === notification.id && item.source === notification.source
              ? { ...item, read: true }
              : item,
          ),
          unread_count: Math.max(0, (previous.unread_count || 0) - 1),
        }));
      } catch {
        // keep navigation responsive even if read state update fails
      }
    }

    setShowNotifDropdown(false);

    if (notification?.anomaly_id || notification?.url?.includes("anomaly=")) {
      const anomalyId =
        notification.anomaly_id ||
        new URL(notification.url, window.location.origin).searchParams.get(
          "anomaly",
        );
      window.history.pushState({}, "", `/?anomaly=${anomalyId}`);
      setActivePage("monitoring");
      return;
    }

    if (notification?.url) {
      const destination = new URL(notification.url, window.location.origin);
      const page = destination.searchParams.get("page");
      const pageByPath = {
        "/ppmo/supplies": "supplies",
        "/ppmo/maintenance": "maintenance",
        "/ppmo/audit": "audit",
        "/ppmo/ocr": "ocr",
        "/ppmo/approved-release-queue": "approved-release-queue",
        "/ppmo/purchases": "purchases",
      };
      const targetPage = page || pageByPath[destination.pathname];
      if (targetPage) {
        setActivePage(targetPage);
        return;
      }
    }

    setActivePage("notifications");
  };

  useEffect(() => {
    async function loadUserProfile(sessionUser) {
      if (!sessionUser) {
        setCurrentUser(null);
        return;
      }

      setCurrentUser(sessionUser);
    }

    async function initAuth() {
      const cachedUser = getStoredUser();
      if (cachedUser) {
        setCurrentUser(cachedUser);
        setIsAuthenticated(true);
        setIsLoadingAuth(false);
      }

      try {
        const session = await getCurrentSession();
        setIsAuthenticated(!!session);
        await loadUserProfile(session);
      } catch (error) {
        if (cachedUser) {
          setAuthError(null);
          setIsAuthenticated(true);
          setCurrentUser(cachedUser);
        } else {
          setAuthError(null);
          setIsAuthenticated(false);
          setCurrentUser(null);
        }
      } finally {
        setIsLoadingAuth(false);
      }
    }
    initAuth();
    // Note: persistCurrentUser() (called by signInWithEmail/signOut/getCurrentSession)
    // already stores the fresh, correct user before firing this event, so we just
    // read that instead of re-fetching /api/auth/me here. Re-fetching on every
    // event caused a race right after login: the login response would set the
    // user, then this listener's own /me re-check could still fail/lag and
    // immediately flip the app back to "logged out".
    const unsubscribe = onAuthStateChange(() => {
      const sessionUser = getStoredUser();
      setIsAuthenticated(!!sessionUser);
      setCurrentUser(sessionUser);
    });
    return unsubscribe;
  }, []);

  useLiveSync(async () => {
    const sessionUser = await getCurrentUserProfile();
    if (sessionUser) {
      setCurrentUser(sessionUser);
      setIsAuthenticated(true);
    }
  }, { enabled: isAuthenticated, intervalMs: 30000 });

  const handleLogin = async ({ email, password, remember }) => {
    setAuthError(null);
    setIsSigningIn(true);
    const { data, error } = await signInWithEmail(email, password, remember);
    setIsSigningIn(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (data?.requires_otp) {
      setRememberLogin(remember);
      setOtpPending({
        id: data.user?.id,
        email: data.user?.email || data.masked_email,
        masked_email: data.masked_email || data.user?.email,
        full_name: data.user?.full_name || '',
        role: data.user?.role || 'User',
        expires_in_seconds: data.expires_in_seconds || 300,
        resend_cooldown_seconds: data.resend_cooldown_seconds || 60,
      });
      return;
    }

    const profile = data?.user || null;
    setOtpPending(null);
    setCurrentUser(profile);
    setIsAuthenticated(!!profile);
    setActivePage("dashboard");
    window.history.replaceState({}, "", getDashboardPathForRole(profile?.role));
  };

  const handleOtpVerify = async ({ userId, otp, remember }) => {
    setAuthError(null);
    const { data, error } = await verifyOtp(userId, otp, remember ?? rememberLogin);

    if (error) {
      setAuthError(error.message);
      return;
    }

    setOtpPending(null);
    setCurrentUser(data?.user || null);
    setIsAuthenticated(!!(data?.user));
    setActivePage("dashboard");
    window.history.replaceState({}, "", getDashboardPathForRole(data?.user?.role));
  };

  const handleOtpResend = async ({ userId }) => {
    setAuthError(null);
    const { data, error } = await resendOtp(userId);

    if (error) {
      setAuthError(error.message);
      return;
    }

    setOtpPending((current) => ({
      ...(current || {}),
      masked_email: data?.masked_email || current?.masked_email,
      expires_in_seconds: data?.expires_in_seconds || current?.expires_in_seconds || 300,
      resend_cooldown_seconds: data?.resend_cooldown_seconds || current?.resend_cooldown_seconds || 60,
    }));
  };

  const handleLogout = async () => {
    localStorage.removeItem("pcms_active_page");
    await signOut();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActivePage("dashboard");
  };

  useEffect(() => {
    if (!isAuthenticated) return undefined;

    let lastActivityAt = Number(localStorage.getItem(LAST_ACTIVITY_KEY));
    if (!Number.isFinite(lastActivityAt) || lastActivityAt <= 0) {
      lastActivityAt = Date.now();
      localStorage.setItem(LAST_ACTIVITY_KEY, String(lastActivityAt));
    }

    let timeoutId;
    let lastSavedActivityAt = lastActivityAt;
    let logoutStarted = false;

    const logoutForInactivity = async () => {
      if (logoutStarted) return;
      logoutStarted = true;

      setAuthError("You were logged out after 30 minutes of inactivity.");
      setIsAuthenticated(false);
      setCurrentUser(null);
      setActivePage("dashboard");
      localStorage.removeItem("pcms_active_page");

      try {
        await signOut();
      } catch (error) {
        setAuthError(
          `You were logged out after 30 minutes of inactivity. ${error.message || "The server session could not be cleared."}`,
        );
      }
    };

    const checkIdleTimeout = () => {
      window.clearTimeout(timeoutId);
      const remainingMs = IDLE_TIMEOUT_MS - (Date.now() - lastActivityAt);

      if (remainingMs <= 0) {
        void logoutForInactivity();
        return;
      }

      timeoutId = window.setTimeout(checkIdleTimeout, remainingMs);
    };

    const handleActivity = () => {
      lastActivityAt = Date.now();
      checkIdleTimeout();

      if (lastActivityAt - lastSavedActivityAt >= 1000) {
        lastSavedActivityAt = lastActivityAt;
        localStorage.setItem(LAST_ACTIVITY_KEY, String(lastActivityAt));
      }
    };

    const handleStorage = (event) => {
      if (event.key !== LAST_ACTIVITY_KEY) return;

      if (event.newValue === null) {
        clearPcmsAuthState();
        return;
      }

      const sharedActivityAt = Number(event.newValue);
      if (Number.isFinite(sharedActivityAt) && sharedActivityAt > lastActivityAt) {
        lastActivityAt = sharedActivityAt;
        lastSavedActivityAt = sharedActivityAt;
        checkIdleTimeout();
      }
    };

    const activityEvents = ["pointerdown", "keydown", "mousemove", "scroll", "touchstart"];
    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity, { passive: true });
    });
    window.addEventListener("storage", handleStorage);
    document.addEventListener("visibilitychange", checkIdleTimeout);
    window.addEventListener("focus", checkIdleTimeout);
    checkIdleTimeout();

    return () => {
      window.clearTimeout(timeoutId);
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
      window.removeEventListener("storage", handleStorage);
      document.removeEventListener("visibilitychange", checkIdleTimeout);
      window.removeEventListener("focus", checkIdleTimeout);
    };
  }, [isAuthenticated]);

  const requestLogout = () => {
    setShowLogoutConfirm(true);
  };

  const closeLogoutConfirm = () => {
    setShowLogoutConfirm(false);
  };

  const handleConfirmLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await handleLogout();
      setShowLogoutConfirm(false);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleSelectPage = (pageId) => {
    setActivePage(pageId);

    const nextPath = getPagePathForRole(pageId, role);
    if (nextPath && nextPath !== window.location.pathname) {
      window.history.pushState({}, "", nextPath);
    }
  };

  const toggleSidebarCollapsed = () => {
    setSidebarCollapsed((current) => {
      const next = !current;
      localStorage.setItem("pcms_sidebar_collapsed", next ? "1" : "0");
      return next;
    });
  };

  if (isLoadingAuth) {
    return (
      <div className="login-wrapper">
        <div className="auth-loading-card" role="status" aria-live="polite">
          <span className="auth-loading-spinner" aria-hidden="true" />
          <span className="auth-loading-copy">
            <strong>Loading authentication</strong>
            <small>Checking your session securely…</small>
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated && otpPending) {
    return (
      <OtpVerificationPage
        user={otpPending}
        authError={authError}
        remember={rememberLogin}
        onVerify={handleOtpVerify}
        onResend={handleOtpResend}
        onBack={() => {
          setOtpPending(null);
          setAuthError(null);
        }}
      />
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLogin={handleLogin}
        authError={authError}
        isSigningIn={isSigningIn}
      />
    );
  }

  const role = currentUser?.role;
  const isPresident = role === "President / CEO" || role === "President" || role === "CEO";
  const isDepartmentHead = role === "Department Head";
  const isRequester = role === "Requester";
  const isPpmoStaff = role === "PPMO Staff";
  const isOic = role === "OIC" || role === "Property Custodian";
  const isRecommendingApprover = role === ROLES.RECOMMENDING_APPROVER;
  const isSystemAdmin = role === ROLES.SYSTEM_ADMIN;
  const defaultRedirect = isPresident
    ? "/president/dashboard"
    : isDepartmentHead
      ? "/department-head/dashboard"
      : isRequester
        ? "/requester"
        : isOic
          ? "/oic/dashboard"
          : isRecommendingApprover
            ? "/recommending-approver/dashboard"
            : isPpmoStaff
              ? "/ppmo"
              : isSystemAdmin
                ? "/"
                : "/";

  const adminShell = (
    <div
      className={`sms-app ${effectiveSidebarCollapsed ? "sidebar-collapsed" : ""}`}
    >
      <aside
        className={`sidebar ${effectiveSidebarCollapsed ? "collapsed" : ""} ${sidebarOpen ? "open" : ""}`}
      >
        <div className="brand">
          <div className="brand-icon">
            <Package size={20} />
          </div>
          <div>
            <strong>PCMS Admin</strong>
            <span>System Administrator</span>
          </div>
        </div>
        <div className="sidebar-nav">
          {sidebarSections.map((section) => (
            <div className="sidebar-section" key={section.id}>
              <div className="nav-section-label">{section.title}</div>
              <div className="nav-items">
                {section.items.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    className={`nav-link ${activePage === item.id ? "active" : ""} ${item.id === "monitoring" && unresolvedAnomalyCount > 0 ? "has-anomaly" : ""} ${["assignments", "maintenance"].includes(item.id) && queueCounts[item.id] > 0 ? "has-queue" : ""}`}
                    data-label={item.label}
                    onClick={() => handleSelectPage(item.id)}
                  >
                    <span className="nav-link-icon">
                      <item.icon size={18} />
                    </span>
                    <span className="nav-link-label">{item.label}</span>
                    {['assignments', 'maintenance'].includes(item.id) && queueCounts[item.id] > 0 && (
                      <span className="nav-count-badge" aria-label={`${queueCounts[item.id]} items in ${item.label}`}>
                        {queueCounts[item.id] > 99 ? "99+" : queueCounts[item.id]}
                      </span>
                    )}
                    {item.id === "monitoring" && unresolvedAnomalyCount > 0 && (
                      <span className="nav-anomaly-badge" aria-label={`${unresolvedAnomalyCount} unresolved anomalies`}>
                        {unresolvedAnomalyCount > 99 ? "99+" : unresolvedAnomalyCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        
      </aside>
      {sidebarOpen && !isDesktop && (
        <button
          className="overlay"
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}
      <div className="main">
        <div className="topbar">
          <div className="topbar-left">
            <button
              className={`menu-button ${effectiveSidebarCollapsed ? "active" : ""}`}
              type="button"
              onClick={() =>
                isDesktop
                  ? toggleSidebarCollapsed()
                  : setSidebarOpen((current) => !current)
              }
            >
              <Menu size={20} />
            </button>
            <div>
              <strong>{current.label}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <div className="action" style={{ position: "relative" }}>
              <button
                ref={notifButtonRef}
                className="icon-button"
                type="button"
                aria-haspopup="true"
                aria-expanded={showNotifDropdown}
                onClick={() =>
                  setShowNotifDropdown((current) => {
                    const next = !current;
                    if (next) setShowProfileMenu(false);
                    return next;
                  })
                }
              >
                <Bell size={18} />
              </button>
              {showNotifDropdown && (
                <div ref={notifRef} className="dropdown notification-dropdown">
                  <div className="dropdown-header">Notifications</div>
                  <div className="dropdown-body">
                    {((notifData && notifData.data) || []).length === 0 ? (
                      <div className="dropdown-empty">No new notifications</div>
                    ) : (
                      ((notifData && notifData.data) || [])
                        .slice(0, 6)
                        .map((n, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className={`notification-item ${n.read ? "read" : "unread"}`}
                            onClick={() => handleAdminNotificationClick(n)}
                          >
                            <div className="notification-title">
                              {n.title || n.message || "Notification"}
                            </div>
                            {n.message && (
                              <div className="notification-message">
                                {n.message}
                              </div>
                            )}
                          </button>
                        ))
                    )}
                  </div>
                  <div className="dropdown-footer">
                    <button
                      className="link-button"
                      type="button"
                      onClick={() => {
                        setShowNotifDropdown(false);
                        setActivePage("notifications");
                      }}
                    >
                      View all notifications
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="action" style={{ position: "relative" }}>
              <button
                ref={profileButtonRef}
                className="profile-button"
                type="button"
                aria-haspopup="true"
                aria-expanded={showProfileMenu}
                onClick={() =>
                  setShowProfileMenu((current) => {
                    const next = !current;
                    if (next) setShowNotifDropdown(false);
                    return next;
                  })
                }
              >
                <div className="avatar">
                  {(
                    currentUser?.first_name?.[0] ||
                    currentUser?.email?.[0] ||
                    "U"
                  ).toUpperCase()}
                </div>
                <div className="profile-text">
                  <div className="profile-name">
                    {currentUser?.first_name || currentUser?.email || "User"}
                  </div>
                  <div className="profile-role">{currentUser?.role}</div>
                </div>
                <svg
                  className="profile-chevron"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 7.5L10 12L14.5 7.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {showProfileMenu && (
                <div ref={profileMenuRef} className="dropdown profile-dropdown">
                  <div className="dropdown-list">
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        setActivePage("profile");
                        window.location.href = "/profile";
                      }}
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        setActivePage("settings");
                        window.location.href = "/account-settings";
                      }}
                    >
                      Account Settings
                    </button>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        setActivePage("activity");
                      }}
                    >
                      Activity Log
                    </button>
                    <ThemeToggle />
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setShowProfileMenu(false);
                        setActivePage("settings");
                      }}
                    >
                      System Preferences
                    </button>
                  </div>
                  <div className="dropdown-footer">
                    <button
                      className="link-button"
                      type="button"
                      onClick={() => {
                        setShowProfileMenu(false);
                        setShowLogoutConfirm(true);
                      }}
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Removed duplicate logout button - logout is available inside profile dropdown */}
          </div>
        </div>
        <div className="content">{page}</div>
      </div>
    </div>
  );

  return (
    <>
      {showLogoutConfirm && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeLogoutConfirm}
        >
          <div
            className="modal-card confirm-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Logout</h3>
              <button
                className="icon-button"
                type="button"
                onClick={closeLogoutConfirm}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="confirm-dialog-body">
              <p>Are you sure you want to logout?</p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeLogoutConfirm}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button danger"
                  onClick={handleConfirmLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? "Logging out..." : "Log Out"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Suspense fallback={<div className="auth-loading-card" role="status" aria-live="polite"><strong>Loading module</strong><small>Preparing this PCMS section…</small></div>}>
        <BrowserRouter>
          <Routes>
          {isPresident && (
            <Route
              path="/president/*"
              element={
                <PresidentLayout
                  currentUser={currentUser}
                  onLogout={requestLogout}
                />
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<PresDashboard />} />
              <Route path="approvals" element={<PresPurchaseApprovals />} />
              <Route path="history" element={<PresHistory />} />
              <Route path="analytics" element={<PresAnalytics />} />
              <Route
                path="notifications"
                element={
                  <UserNotificationsPage
                    title="Notifications"
                    subtitle="President notifications and approval alerts."
                  />
                }
              />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>
          )}

          {/* Global profile and account routes */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/account-settings" element={<AccountSettings />} />

          {isDepartmentHead && (
            <Route
              path="/department-head/*"
              element={
                <DepartmentHeadLayout
                  currentUser={currentUser}
                  onLogout={handleLogout}
                />
              }
            >
              <Route index element={<DeptDashboardPage />} />
              <Route path="dashboard" element={<DeptDashboardPage />} />
              <Route path="pending" element={<DeptPending />} />
              <Route path="pending-approvals" element={<DeptPending />} />
              <Route path="queue" element={<DeptQueue />} />
              <Route path="history" element={<DeptHistory />} />
              <Route path="analytics" element={<DeptAnalytics />} />
              <Route path="notifications" element={<DeptNotifications />} />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>
          )}

          {isOic && (
            <Route
              path="/oic/*"
              element={
                <OicLayout currentUser={currentUser} onLogout={handleLogout} />
              }
            >
              <Route index element={<OicDashboard />} />
              <Route path="dashboard" element={<OicDashboard />} />
              <Route path="release-queue" element={<OicDashboard />} />
              <Route path="approvals" element={<OicApprovals />} />
              <Route path="reports" element={<OicReports />} />
              <Route
                path="monitoring"
                element={<MonitoringPage currentUser={currentUser} />}
              />
              <Route
                path="assets"
                element={currentUser?.role === "Property Custodian"
                  ? <AssetRegistry currentUser={currentUser} />
                  : <Navigate to="dashboard" replace />}
              />
              <Route path="supplies" element={<SuppliesPage currentUser={currentUser} />} />
              <Route path="osas-incidents" element={<OsasSupplyIncidentQueue />} />
              <Route path="clinic-forwards" element={<ForwardedClinicRequests />} />
              <Route path="audit" element={<AuditPage currentUser={currentUser} />} />
              <Route
                path="notifications"
                element={
                  <UserNotificationsPage
                    title="Notifications"
                    subtitle="Custodian notifications and operational alerts."
                  />
                }
              />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>
          )}

          {isPpmoStaff && (
            <Route
              path="/ppmo/*"
              element={
                <StaffLayout
                  currentUser={currentUser}
                  onLogout={handleLogout}
                />
              }
            >
              <Route index element={<PPMODashboard />} />
              <Route path="dashboard" element={<PPMODashboard />} />
              <Route
                path="assets"
                element={<AssetRegistry currentUser={currentUser} />}
              />
              <Route path="ocr" element={<OcrPage />} />
              <Route path="assignments" element={<EnhancedAssignmentsPage />} />
              <Route path="transfers" element={<TransferPage />} />
              <Route path="returns" element={<AssetReturnPage />} />
              <Route path="supplies" element={<SuppliesPage currentUser={currentUser} />} />
              <Route path="clinic-forwards" element={<ForwardedClinicRequests />} />
              <Route
                path="departments"
                element={<DepartmentsPage currentUser={currentUser} />}
              />
              <Route
                path="monitoring"
                element={<MonitoringPage currentUser={currentUser} />}
              />
              <Route path="maintenance" element={<MaintenancePage currentUser={currentUser} />} />
              <Route path="damage" element={<DamagePage />} />
              <Route path="purchases" element={<PurchasePage currentUser={currentUser} />} />
              <Route path="gatepass" element={<GatePassPage />} />
              <Route path="audit" element={<AuditPage currentUser={currentUser} />} />
              <Route path="walk-in-request" element={<WalkInRequest />} />
              <Route
                path="approved-release-queue"
                element={<ApprovedReleaseQueue />}
              />
              <Route
                path="receive-deliveries"
                element={<ReceiveDeliveries />}
              />
              <Route
                path="receiving-history"
                element={
                  <PPMOFeaturePage
                    title="Receiving History"
                    caption="View historical receiving records and transactions"
                  />
                }
              />
              <Route
                path="stock-counting"
                element={
                  <PPMOFeaturePage
                    title="Stock Counting"
                    caption="Conduct physical inventory counts"
                  />
                }
              />
              <Route
                path="stock-verification"
                element={<StockVerification />}
              />
              <Route
                path="inventory-encoding"
                element={
                  <PPMOFeaturePage
                    title="Inventory Encoding"
                    caption="Encode inventory data into the system"
                  />
                }
              />
              <Route
                path="returned-assets"
                element={
                  <PPMOFeaturePage
                    title="Returned Assets"
                    caption="Process and manage returned items"
                  />
                }
              />
              <Route
                path="damaged-assets"
                element={
                  <PPMOFeaturePage
                    title="Damaged Assets"
                    caption="Report and track damaged property items"
                  />
                }
              />
              <Route
                path="gate-pass-preparation"
                element={<GatePassPreparation />}
              />
              <Route
                path="release-receipt-preparation"
                element={<ReleaseReceiptPreparation />}
              />
              <Route
                path="purchase-order-documents"
                element={<PurchaseOrderDocuments />}
              />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="activity" element={<ActivityPage />} />
              <Route
                path="print-center"
                element={
                  <PPMOFeaturePage
                    title="Print Center"
                    caption="Print documents and reports"
                  />
                }
              />
              <Route
                path="qr-scanner"
                element={
                  <PPMOFeaturePage
                    title="QR Code Scanner"
                    caption="Scan QR codes for asset verification"
                  />
                }
              />
              <Route
                path="barcode-scanner"
                element={
                  <PPMOFeaturePage
                    title="Barcode Scanner"
                    caption="Scan barcodes for inventory operations"
                  />
                }
              />
              <Route
                path="reports/daily-operations"
                element={
                  <PPMOFeaturePage
                    title="Daily Operations Report"
                    caption="View daily operations summary and metrics"
                  />
                }
              />
              <Route
                path="reports/release-history"
                element={
                  <PPMOFeaturePage
                    title="Release History Report"
                    caption="Review historical release transactions"
                  />
                }
              />
              <Route
                path="reports/receiving-history"
                element={<PPMODashboard />}
              />
              <Route
                path="notifications"
                element={
                  <UserNotificationsPage
                    title="Notifications"
                    subtitle="PPMO notifications and workflow updates."
                  />
                }
              />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>
          )}

          {isRecommendingApprover && (
            <Route
              path="/recommending-approver/*"
              element={
                <RecommendingApproverLayout
                  currentUser={currentUser}
                  onLogout={handleLogout}
                />
              }
            >
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route
                path="dashboard"
                element={<RecommendingApproverDashboard />}
              />
              <Route
                path="review-queue"
                element={<RecommendingApproverReviewQueue />}
              />
              <Route path="review/:requestId" element={<ReviewRequest />} />
              <Route
                path="pending-reviews"
                element={
                  <Navigate to="/recommending-approver/review-queue" replace />
                }
              />
              <Route
                path="conditional-approvals"
                element={<ConditionalApprovals />}
              />
              <Route
                path="information-requests"
                element={<InformationRequests />}
              />
              <Route path="review-history" element={<ReviewHistory />} />
              <Route
                path="validation-anomalies"
                element={<ValidationAnomalies />}
              />
              <Route path="audit-trail" element={<AuditTrail />} />
              <Route
                path="notifications"
                element={
                  <UserNotificationsPage
                    title="Notifications"
                    subtitle="Recommendation review notifications."
                  />
                }
              />
              <Route path="*" element={<Navigate to="dashboard" replace />} />
            </Route>
          )}

          {isRequester && (
            <Route
              path="/requester/*"
              element={
                <RequesterDashboard
                  currentUser={currentUser}
                  onLogout={handleLogout}
                />
              }
            >
              <Route index element={<RequesterDashboard currentUser={currentUser} onLogout={handleLogout} />} />
              <Route
                path="notifications"
                element={
                  <UserNotificationsPage
                    title="Notifications"
                    subtitle="Your notifications and workflow updates."
                  />
                }
              />
              <Route path="*" element={<Navigate to="/requester" replace />} />
            </Route>
          )}

          {isSystemAdmin && <Route path="/*" element={adminShell} />}

          <Route
            path="*"
            element={
              isRequester ? (
                <RequesterDashboard
                  currentUser={currentUser}
                  onLogout={handleLogout}
                />
              ) : isOic ? (
                <Navigate to="/oic/dashboard" replace />
              ) : isPpmoStaff ? (
                <Navigate to="/ppmo" replace />
              ) : isRecommendingApprover ? (
                <Navigate to="/recommending-approver/dashboard" replace />
              ) : isSystemAdmin ? (
                adminShell
              ) : (
                <Navigate to={defaultRedirect} replace />
              )
            }
          />
        </Routes>
      </BrowserRouter>
      </Suspense>
    </>
  );
}

function LoginPage({ onLogin, authError, isSigningIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({ email, password, remember: false });
  };

  return (
    <main className="login-wrapper">
      <div className="login-card">
        <section className="left-panel">
          <div>
            <div className="logo">
              <div className="brand-icon">
                <Building2 size={30} />
              </div>
              <div>
                <h2>PCMS</h2>
                <p>Property Custodian Management</p>
              </div>
            </div>

            <h1 className="login-title">
              Manage. Monitor. Maintain with Confidence.
            </h1>
            <p className="login-subtitle">
              A centralized system to manage properties, custodians, requests,
              maintenance, and assets efficiently.
            </p>
          </div>
        </section>

        <section className="right-panel">
          <div className="login-form-container">
            <div className="logo">
              <div className="brand-icon">
                <Building2 size={30} />
              </div>
              <div>
                <h2>PCMS</h2>
              </div>
            </div>

            <h1 className="login-title">Welcome Back!</h1>
            <p className="login-subtitle">
              Sign in to continue to your account
            </p>

            <form onSubmit={handleSubmit}>
              {authError && <div className="login-error">{authError}</div>}
              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="input-group password-group">
                <label>Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className={`password-toggle ${showPassword ? "active" : ""}`}
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <button
                  type="button"
                  className="forgot-password"
                  onClick={() =>
                    setForgotPasswordMessage(
                      "Please contact your system administrator to reset your password.",
                    )
                  }
                >
                  Forgot Password?
                </button>
              </div>
              {forgotPasswordMessage && (
                <div className="login-help" role="status">
                  {forgotPasswordMessage}
                </div>
              )}

              <button
                className="login-btn"
                type="submit"
                disabled={isSigningIn}
              >
                {isSigningIn ? "Signing In..." : "Sign In"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

function OtpVerificationPage({ user, authError, remember, onVerify, onResend, onBack }) {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(user?.expires_in_seconds || 300);
  const [resendCooldown, setResendCooldown] = useState(user?.resend_cooldown_seconds || 60);
  const inputRefs = useRef([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setResendCooldown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;
  const canResend = resendCooldown === 0;

  const updateOtpDigit = (index, value) => {
    const sanitized = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...otp];
    nextDigits[index] = sanitized;
    setOtp(nextDigits);

    if (sanitized && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (event.key === 'Backspace' && otp[index]) {
      const nextDigits = [...otp];
      nextDigits[index] = '';
      setOtp(nextDigits);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;

    const nextDigits = Array(6).fill('');
    pasted.split('').forEach((digit, index) => {
      if (index < 6) nextDigits[index] = digit;
    });
    setOtp(nextDigits);
    const lastFilledIndex = Math.min(pasted.length, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      return;
    }

    setIsVerifying(true);
    await onVerify({ userId: user.id, otp: code, remember });
    setIsVerifying(false);
  };

  const handleResend = async () => {
    if (!canResend) return;
    setIsResending(true);
    await onResend({ userId: user.id });
    setIsResending(false);
    setOtp(Array(6).fill(''));
    setResendCooldown(user?.resend_cooldown_seconds || 60);
  };

  return (
    <main className="login-wrapper otp-page">
      <div className="otp-card">
        <div className="otp-header">
          <div className="otp-brand">
            <div className="brand-icon">
              <Building2 size={22} />
            </div>
            <span>PCMS</span>
          </div>
        </div>

        <div className="otp-panel">
          <div className="otp-badge">
            <Shield size={14} />
            Security Check
          </div>
          <h1>Verify Your Account</h1>
          <p>
            A verification code was sent to <strong>{user?.masked_email || user?.email || 'your email'}</strong>.
          </p>

          <form onSubmit={handleSubmit} className="otp-form">
            {authError && <div className="login-error">{authError}</div>}

            <div className="otp-inputs" onPaste={handlePaste}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => updateOtpDigit(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  className="otp-digit"
                  aria-label={`OTP digit ${index + 1}`}
                />
              ))}
            </div>

            <div className="otp-meta">
              <div className="otp-timer">
                <Timer size={15} />
                <span>
                  {minutes}:{String(seconds).padStart(2, '0')}
                </span>
              </div>
              <button type="button" className="link-button otp-change-account" onClick={onBack}>
                Change account
              </button>
            </div>

            <button type="submit" className="login-btn otp-submit-btn" disabled={isVerifying || otp.join('').length !== 6}>
              {isVerifying ? 'Verifying...' : 'Verify OTP'}
            </button>

            <div className="otp-actions">
              <button
                type="button"
                className="secondary-button otp-resend-button"
                onClick={handleResend}
                disabled={isResending || !canResend}
              >
                {isResending ? 'Sending...' : canResend ? 'Resend OTP' : `Resend in ${resendCooldown}s`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

function RoleDashboardShell({
  title,
  subtitle,
  currentUser,
  onLogout,
  children,
}) {
  return (
    <main className="role-dashboard">
      <header className="role-topbar">
        <div>
          <span className="breadcrumb">PCMS / {currentUser?.role}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <div className="role-user">
          <div className="avatar">
            {(
              currentUser?.first_name?.[0] ||
              currentUser?.email?.[0] ||
              "U"
            ).toUpperCase()}
          </div>
          <div>
            <strong>
              {currentUser?.first_name} {currentUser?.last_name}
            </strong>
            <span>{currentUser?.department || currentUser?.role}</span>
          </div>
          <button className="secondary-button" type="button" onClick={onLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>
      {children}
    </main>
  );
}

function RequesterDashboard({ currentUser, onLogout }) {
  const [activeAction, setActiveAction] = useState(() => {
    const storedAction = localStorage.getItem("pcms_requester_active_action");
    return storedAction || "dashboard";
  });
  const [summary, setSummary] = useState(null);
  const [summaryError, setSummaryError] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const closeRequesterLogoutConfirm = () => setShowLogoutConfirm(false);

  const handleRequesterLogoutRequest = () => {
    setShowLogoutConfirm(true);
  };

  const handleConfirmRequesterLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await onLogout();
      setShowLogoutConfirm(false);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const actions = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "submit", label: "Submit Request", icon: Upload },
    { id: "status", label: "Request Status", icon: ClipboardList },
    { id: "receive", label: "Receive Items", icon: PackageCheck },
    { id: "history", label: "Request History", icon: History },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "assets", label: "My Assigned Assets", icon: Package },
    { id: "downloads", label: "Download Documents", icon: Download },
  ];

  const loadSummary = async () => {
    try {
      setSummary(await pcmsApi.requesterDashboard());
      setSummaryError(null);
    } catch (err) {
      setSummaryError(err.message);
    }
  };

  useEffect(() => {
    localStorage.setItem("pcms_requester_active_action", activeAction);
  }, [activeAction]);

  useEffect(() => {
    loadSummary();
  }, []);

  useLiveSync(loadSummary);

  const stats = summary?.stats || {};
  const quickActions = [
    {
      id: "submit",
      label: "Submit Request",
      description: "Create a new property or supply request",
      icon: Upload,
    },
    {
      id: "status",
      label: "View Status",
      description: "Track approval workflow",
      icon: ClipboardList,
    },
    {
      id: "receive",
      label: "Receive Items",
      description: "Confirm released items",
      icon: PackageCheck,
    },
    {
      id: "history",
      label: "Request History",
      description: "Review previous requests",
      icon: History,
    },
    {
      id: "downloads",
      label: "Download Documents",
      description: "Access approved documents",
      icon: Download,
    },
    {
      id: "notifications",
      label: "Notifications",
      description: "View system updates",
      icon: Bell,
    },
  ];

  const renderContent = () => {
    if (activeAction === "submit") {
      return (
        <RequesterRequestForm
          currentUser={currentUser}
          onSubmitted={loadSummary}
          summary={summary}
        />
      );
    }
    if (activeAction === "status") {
      return <RequesterStatus records={summary?.history || []} />;
    }
    if (activeAction === "receive") {
      return (
        <RequesterReceiveItems
          onChanged={loadSummary}
          initialItems={summary?.receivable_items || []}
        />
      );
    }
    if (activeAction === "history") {
      return <RequesterHistory records={summary?.history || []} />;
    }
    if (activeAction === "notifications") {
      return <NotificationPanel notifications={summary?.notifications || []} />;
    }
    if (activeAction === "assets") {
      return (
        <RequesterAssignedAssets
          assignments={summary?.assigned_assets || []}
          onChanged={loadSummary}
        />
      );
    }
    if (activeAction === "downloads") {
      return <RequesterDownloads />;
    }

    return (
      <>
        <section className="requester-hero-card">
          <div>
            <p className="requester-eyebrow">Welcome back</p>
            <h2>Welcome back, Requester!</h2>
            <p>
              Track your requests, approvals, released items, and assigned
              properties.
            </p>
          </div>
          <button
            className="requester-submit-btn"
            type="button"
            onClick={() => setActiveAction("submit")}
          >
            <Upload size={16} /> Submit Request
          </button>
        </section>

        {summaryError && (
          <div className="requester-alert error">{summaryError}</div>
        )}

        <section className="requester-stats-grid">
          <RequesterStatCard
            icon={ClipboardList}
            label="Pending Requests"
            value={stats.pending_requests || 0}
            description="Awaiting review"
          />
          <RequesterStatCard
            icon={CheckCircle2}
            label="Approved Requests"
            value={stats.approved || 0}
            description="Confirmed approvals"
          />
          <RequesterStatCard
            icon={X}
            label="Rejected Requests"
            value={stats.rejected || 0}
            description="Needs revision"
          />
          <RequesterStatCard
            icon={PackageCheck}
            label="Completed Requests"
            value={stats.completed || 0}
            description="Finished workflow"
          />
          <RequesterStatCard
            icon={Archive}
            label="Waiting Release"
            value={stats.items_waiting_for_release || 0}
            description="Ready for dispatch"
          />
          <RequesterStatCard
            icon={PackageOpen}
            label="Returned Items"
            value={stats.returned || 0}
            description="Returned to custody"
          />
        </section>

        <section className="requester-panel-card">
          <div className="requester-panel-header">
            <div>
              <h3>Quick Actions</h3>
              <p>Jump into the most common requester tasks.</p>
            </div>
          </div>
          <div className="requester-actions-grid">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <QuickActionCard
                  key={action.id}
                  icon={Icon}
                  title={action.label}
                  description={action.description}
                  onClick={() => setActiveAction(action.id)}
                />
              );
            })}
          </div>
        </section>
      </>
    );
  };

  return (
    <>
      {showLogoutConfirm && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={closeRequesterLogoutConfirm}
        >
          <div
            className="modal-card confirm-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Logout</h3>
              <button
                className="icon-button"
                type="button"
                onClick={closeRequesterLogoutConfirm}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="confirm-dialog-body">
              <p>Are you sure you want to logout?</p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeRequesterLogoutConfirm}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button danger"
                  onClick={handleConfirmRequesterLogout}
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? "Logging out..." : "Log Out"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <RequesterLayout
        currentUser={currentUser}
        onLogout={handleRequesterLogoutRequest}
        activeView={activeAction}
        onNavigate={setActiveAction}
        title={
          activeAction === "dashboard"
            ? "Dashboard"
            : actions.find((action) => action.id === activeAction)?.label ||
              "Requester"
        }
        subtitle={
          activeAction === "dashboard"
            ? "Monitor your requests, approvals, and releases in one place."
            : "Manage your requester workflow safely."
        }
      >
        {renderContent()}
      </RequesterLayout>
    </>
  );
}

// RequesterSubmitRequest component removed in favor of the new RequesterRequestForm component.

function RequesterStatus({ records: initialRecords = [] }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadRecords() {
      try {
        const [purchaseRequestsData, gatePassesData, transfersData] =
          await Promise.all([
            pcmsApi.requesterPurchaseRequests(),
            pcmsApi.requesterGatePasses(),
            pcmsApi.requesterTransfers(),
          ]);

        setRecords([
          ...purchaseRequestsData.map((item) => ({
            id: `purchase-${item.id}`,
            document_type: "Purchase Request",
            reference_no: item.request_number,
            status: item.status,
            current_approver:
              item.workflow?.next_approver?.name ||
              item.workflow?.next_approver_role ||
              item.current_stage,
            last_updated: item.updated_at || item.created_at,
            request: item,
          })),
          ...gatePassesData.map((item) => ({
            id: `gate-${item.id}`,
            document_type: "Gate Pass",
            reference_no: item.gate_pass_number,
            status: item.status,
            current_approver: item.purpose,
          })),
          ...transfersData.map((item) => ({
            id: `transfer-${item.id}`,
            document_type: "Transfer",
            reference_no: item.transfer_number,
            status: item.status,
            current_approver: item.reason,
          })),
        ]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadRecords();
  }, []);

  return (
    <RequesterTable
      title="My Requests"
      records={records}
      loading={loading}
      error={error}
      onView
      allowAdminDelete={false}
    />
  );
}

function RequesterReceiveItems({ onChanged, initialItems = [] }) {
  const [items, setItems] = useState(initialItems);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const loadItems = async () => {
    try {
      if (items.length === 0) setLoading(true);
      setItems(await pcmsApi.requesterGatePasses({ deliverable: true }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  useLiveSync(async () => {
    setItems(await pcmsApi.requesterGatePasses({ deliverable: true }));
  });

  const confirmReceipt = async (id) => {
    if (processingId) return;
    const receiving_signature = window.prompt(
      "Receiving signature / typed name:",
    );
    if (!receiving_signature) return;
    try {
      setProcessingId(id);
      setError(null);
      await pcmsApi.requesterConfirmReceipt(id, {
        receiving_signature,
        condition_after: "good",
      });
      setSuccess("Receipt confirmed.");
      await loadItems();
      onChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <section className="panel role-panel">
      <PanelHeader
        title="Receive Items"
        subtitle="Approved gate passes ready for receipt confirmation."
      />
      <SuccessModal message={success} />
      {error && <div className="form-message error">{error}</div>}
      {loading ? (
        <div className="loading-card">Loading receivable items...</div>
      ) : (
        <div className="approval-list">
          {items.map((item) => (
            <article className="approval-card" key={item.id}>
              <div>
                <strong>{item.gate_pass_number}</strong>
                <p>
                  {item.asset?.name || "Asset"} / {item.purpose}
                </p>
                <span className="status success">{item.status}</span>
              </div>
              <button
                className="primary-button"
                type="button"
                disabled={processingId === item.id}
                onClick={() => confirmReceipt(item.id)}
              >
                <CheckCircle2 size={16} /> {processingId === item.id ? "Confirming…" : "Confirm Receipt"}
              </button>
            </article>
          ))}
          {items.length === 0 && (
            <p className="empty-state">
              No approved items are ready for receipt.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function RequesterTable({
  title,
  records,
  loading,
  error,
  onView,
  allowAdminDelete = false,
}) {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    pcmsApi
      .departments()
      .then(setDepartments)
      .catch(() => {});
  }, []);

  const canModify = (record) =>
    record.request &&
    !["released", "cancelled"].includes(record.request.status);
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    try {
      await pcmsApi.deletePurchaseRequest(deleteTarget.id);
      setDeleteTarget(null);
      window.location.reload();
    } catch (err) {
      window.alert(err.message || "Unable to delete request.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <section className="panel role-panel">
      <PanelHeader
        title={title}
        subtitle="Only records submitted by the logged-in requester are shown."
      />
      {error && <div className="form-message error">{error}</div>}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Reference</th>
              <th>Status</th>
              <th>Current Approver / Step</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="table-loading-row">
                  Loading records...
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr key={record.id}>
                  <td>{record.document_type || record.type}</td>
                  <td>
                    <strong>{record.reference_no || record.ref}</strong>
                  </td>
                  <td>
                    <span
                      className={`status ${record.status === "approved" || record.status === "returned" ? "success" : record.status === "rejected" ? "danger" : "warning"}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td>
                    {record.current_approver || record.stage || "Pending"}
                  </td>
                  <td>
                    {record.last_updated
                      ? new Date(record.last_updated).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <div className="requester-row-actions">
                      {record.request && (
                        <button
                          className="requester-action-icon-button"
                          type="button"
                          title="View details"
                          aria-label={`View details for ${record.reference_no}`}
                          onClick={() => setSelectedRequest(record.request)}
                        >
                          <Eye size={15} />
                        </button>
                      )}
                      {canModify(record) && (
                        <button
                          className="requester-action-icon-button"
                          type="button"
                          title="Edit request"
                          aria-label={`Edit ${record.reference_no}`}
                          onClick={() => setEditTarget(record.request)}
                        >
                          <Pencil size={15} />
                        </button>
                      )}
                      {allowAdminDelete && canModify(record) && (
                        <button
                          className="requester-action-icon-button destructive"
                          type="button"
                          title="Delete request"
                          aria-label={`Delete ${record.reference_no}`}
                          onClick={() => setDeleteTarget(record.request)}
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
            {!loading && records.length === 0 && (
              <tr>
                <td colSpan="6">No requester submissions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {onView && (
        <PurchaseRequestDetails
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
      {editTarget && (
        <RequestEditModal
          request={editTarget}
          departments={departments}
          onClose={() => setEditTarget(null)}
          onSaved={() => window.location.reload()}
        />
      )}
      {deleteTarget && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="requester-delete-title"
        >
          <div className="confirm-dialog">
            <h3 id="requester-delete-title">Delete request?</h3>
            <p>
              Delete <strong>{deleteTarget.request_number}</strong>?
            </p>
            <div className="modal-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button
                className="danger-button"
                type="button"
                onClick={confirmDelete}
                disabled={actionLoading}
              >
                <Trash2 size={15} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function DepartmentHeadDashboard({ currentUser, onLogout }) {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [activeView, setActiveView] = useState(() => {
    const storedView = localStorage.getItem("pcms_departmenthead_active_view");
    return storedView || "dashboard";
  });

  useEffect(() => {
    localStorage.setItem("pcms_departmenthead_active_view", activeView);
  }, [activeView]);

  const loadQueue = async () => {
    try {
      if (queue.length === 0) setLoading(true);
      const data = await pcmsApi.departmentHeadApprovalQueue();
      setQueue([
        ...data.purchaseRequests.map((item) => ({
          ...item,
          type: "purchase",
          label: "Purchase Request",
          ref: item.request_number,
          detail: `Amount PHP ${Number(item.total_amount || 0).toLocaleString()}`,
        })),
        ...data.gatePasses.map((item) => ({
          ...item,
          type: "gate_pass",
          label: "Gate Pass",
          ref: item.gate_pass_number,
          detail: item.purpose,
        })),
        ...data.transfers.map((item) => ({
          ...item,
          type: "transfer",
          label: "Transfer",
          ref: item.transfer_number,
          detail: item.reason || "Department transfer",
        })),
      ]);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const decide = async (item, decision, note = "") => {
    try {
      setError(null);
      if (decision === "reject") {
        const reason =
          note ||
          window.prompt(
            "Enter rejection reason",
            "Rejected by Department Head",
          );
        if (!reason) {
          setError("A rejection reason is required.");
          return;
        }
        const response = await pcmsApi.departmentHeadReject(
          item.type,
          item.id,
          reason,
        );
        const workflow = response?.workflow;
        setMessage(
          workflow?.message || response?.message || "Request rejected.",
        );
        await loadQueue();
        setSelectedItem(null);
        return;
      }

      const response = await pcmsApi.departmentHeadApprove(item.type, item.id);
      const workflow = response?.workflow;
      setMessage(
        workflow?.message || response?.message || "Approval recorded.",
      );
      await loadQueue();
      setSelectedItem(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const quickActions = [
    {
      id: "pending",
      label: "Review Next Request",
      description: "Open next pending approval",
      icon: ClipboardCheck,
    },
    {
      id: "queue",
      label: "Pending Queue",
      description: "View all waiting requests",
      icon: Layers,
    },
    {
      id: "history",
      label: "Approval History",
      description: "Review previous decisions",
      icon: History,
    },
    {
      id: "analytics",
      label: "Department Analytics",
      description: "View department performance",
      icon: FileBarChart2,
    },
  ];

  const stats = [
    {
      label: "Pending Approvals",
      value: queue.length || 0,
      description: "Waiting for review",
      icon: ClipboardList,
    },
    {
      label: "Approved Today",
      value: "12",
      description: "Approved requests today",
      icon: CheckCircle2,
    },
    {
      label: "Rejected Requests",
      value: "4",
      description: "Rejected this month",
      icon: X,
    },
    {
      label: "Returned for Revision",
      value: "3",
      description: "Awaiting requester updates",
      icon: RotateCcw,
    },
    {
      label: "Average Review Time",
      value: "2.4h",
      description: "Average processing duration",
      icon: Timer,
    },
    {
      label: "Department Queue",
      value: queue.length || 0,
      description: "Total active requests",
      icon: Layers,
    },
  ];

  return (
    <DepartmentHeadLayout
      currentUser={currentUser}
      onLogout={onLogout}
      activeView={activeView}
      onNavigate={setActiveView}
      title={activeView === "dashboard" ? "Dashboard" : "Approval Management"}
      subtitle={
        activeView === "dashboard"
          ? "Review department approvals with a focused approval workspace."
          : "Manage your approval queue safely."
      }
    >
      <SuccessModal message={message} />
      {error && <div className="department-alert error">{error}</div>}

      {activeView === "dashboard" ? (
        <>
          <section className="department-hero-card">
            <div>
              <p className="department-eyebrow">Welcome back</p>
              <h2>Welcome back, Department Head!</h2>
              <p>
                Review procurement and department requests awaiting your
                approval.
              </p>
            </div>
            <div className="department-hero-actions">
              <button
                className="department-submit-btn"
                type="button"
                onClick={() => setActiveView("pending")}
              >
                <ClipboardCheck size={16} /> Review Approvals
              </button>
              <button
                className="department-secondary-btn"
                type="button"
                onClick={() => setActiveView("history")}
              >
                <History size={16} /> Approval History
              </button>
            </div>
          </section>

          <section className="department-stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <DepartmentHeadStatCard
                  key={stat.label}
                  icon={Icon}
                  label={stat.label}
                  value={stat.value}
                  description={stat.description}
                />
              );
            })}
          </section>

          <section className="department-panel-card">
            <div className="department-panel-header">
              <div>
                <h3>Pending Approval Queue</h3>
                <p>Review the latest requests awaiting your decision.</p>
              </div>
            </div>
            {loading ? (
              <div className="department-empty-state">
                Loading approval queue...
              </div>
            ) : (
              <ApprovalQueueTable
                queue={queue}
                onReview={setSelectedItem}
                onApprove={(item) => setSelectedItem(item)}
              />
            )}
          </section>

          <section className="department-grid-two">
            <QuickActionCard
              icon={ClipboardCheck}
              title="Quick Actions"
              description="Jump into the queue and recent approvals"
              onClick={() => setActiveView("pending")}
            />
            <DepartmentAnalytics />
          </section>

          <section className="department-grid-two">
            <RecentActivity />
            <NotificationPanel
              notifications={[
                {
                  title: "New approval requests",
                  message: "2 new requests pending review",
                },
                {
                  title: "Urgent request",
                  message: "One request needs immediate attention",
                },
              ]}
            />
          </section>
        </>
      ) : (
        <>
          <section className="department-panel-card">
            <div className="department-panel-header">
              <div>
                <h3>Pending Approval Queue</h3>
                <p>Review the latest requests awaiting your decision.</p>
              </div>
            </div>
            {loading ? (
              <div className="department-empty-state">
                Loading approval queue...
              </div>
            ) : (
              <ApprovalQueueTable
                queue={queue}
                onReview={setSelectedItem}
                onApprove={(item) => setSelectedItem(item)}
              />
            )}
          </section>
          {selectedItem && (
            <div className="department-review-layout">
              <RequestReviewDrawer
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
              />
              <DecisionPanel
                selectedItem={selectedItem}
                onApprove={(item, note) => decide(item, "approve", note)}
                onReject={(item, note) => decide(item, "reject", note)}
                onRequestMoreInfo={(item, note) => {
                  setMessage("Request for more information sent to requester.");
                  setSelectedItem(null);
                }}
              />
            </div>
          )}
        </>
      )}
    </DepartmentHeadLayout>
  );
}

function renderPage(page, onNavigate, currentUser) {
  const pages = {
    dashboard: <Dashboard onNavigate={onNavigate} />,
    assets: <AssetRegistry currentUser={currentUser} />,
    departments: <DepartmentsPage currentUser={currentUser} />,
    assignments: <EnhancedAssignmentsPage />,
    transfers: <TransferPage />,
    returns: <AssetReturnPage />,
    maintenance: <MaintenancePage currentUser={currentUser} />,
    damage: <DamagePage />,
    supplies: <SuppliesPage currentUser={currentUser} />,
    purchases: <PurchasePage currentUser={currentUser} />,
    gatepass: <GatePassPage />,
    audit: <AuditPage currentUser={currentUser} />,
    ocr: <OcrPage />,
    monitoring: <MonitoringPage currentUser={currentUser} />,
    reports: <ReportsPage />,
    notifications: <NotificationsPage onNavigate={onNavigate} />,
    users: <UsersPage />,
    activity: <ActivityPage />,
    settings: <SettingsPage />,
  };
  return pages[page] || pages.dashboard;
}

function Dashboard({ onNavigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    pcmsApi
      .dashboard()
      .then((response) => {
        if (mounted) setData(response);
      })
      .catch((err) => {
        if (mounted) setError(err?.message || "Unable to load dashboard data.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useLiveSync(async () => {
    const response = await pcmsApi.dashboard();
    setData(response);
    setError(null);
  });

  const m = data?.metrics || {};
  const monthlyData = data?.monthly_analytics || [];
  const statusData = data?.status_breakdown || [];
  const activities = data?.recent_activities || [];
  const anomalyPreview = data?.anomaly_preview || [];

  const metrics = [
    {
      label: "Total Assets",
      value: (m.total_assets ?? 0).toLocaleString(),
      change: `+${m.total_assets_this_month ?? 0} this month`,
      icon: Package,
      tone: "blue",
    },
    {
      label: "Available Assets",
      value: (m.available_assets ?? 0).toLocaleString(),
      change: m.total_assets
        ? `${Math.round((m.available_assets / m.total_assets) * 100)}% of inventory`
        : "No assets yet",
      icon: PackageOpen,
      tone: "green",
    },
    {
      label: "Assigned Assets",
      value: (m.assigned_assets ?? 0).toLocaleString(),
      change: `+${m.assigned_this_month ?? 0} assignments`,
      icon: UserCheck,
      tone: "purple",
    },
    {
      label: "Pending Requests",
      value: (m.pending_requests ?? 0).toLocaleString(),
      change: "Needs review",
      icon: ClipboardList,
      tone: "orange",
    },
    {
      label: "Damaged Assets",
      value: (m.damaged_assets ?? 0).toLocaleString(),
      change: `${m.damaged_reports_pending ?? 0} reports pending`,
      icon: AlertTriangle,
      tone: "red",
    },
    {
      label: "Upcoming Audits",
      value: (m.upcoming_audits ?? 0).toLocaleString(),
      change: m.next_audit_area
        ? `Next: ${m.next_audit_area}`
        : "None scheduled",
      icon: ClipboardCheck,
      tone: "teal",
    },
  ];

  return (
    <>
      <div className="page-heading">
        <div>
          <h2>
            Welcome back, Admin! <span className="wave">PCMS</span>
          </h2>
          <p>
            Manage assets, supplies, procurement, audits, OCR tagging, and AI
            inventory alerts.
          </p>
        </div>
        <div className="heading-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => onNavigate?.("assets")}
          >
            <Package size={16} /> Register Asset
          </button>
        </div>
      </div>

      {error && <div className="form-message error">{error}</div>}

      <section className="metric-grid">
        {loading ? (
          <div className="loading-card">Loading dashboard…</div>
        ) : (
          metrics.map((metric) => <StatCard key={metric.label} {...metric} />)
        )}
      </section>

      <section className="dashboard-grid">
        <div className="panel chart-panel wide">
          <PanelHeader
            title="Monthly Analytics"
            subtitle="Asset registrations, repairs, and anomaly flags"
            action="View Report"
            onAction={() => onNavigate?.("reports")}
          />
          <ResponsiveContainer width="100%" height={290}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="assetGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E5E7EB" strokeDasharray="4 4" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="assets"
                stroke="#2563EB"
                fill="url(#assetGradient)"
                strokeWidth={3}
              />
              <Area
                type="monotone"
                dataKey="repairs"
                stroke="#F59E0B"
                fill="#FEF3C7"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="anomalies"
                stroke="#EF4444"
                fill="#FEE2E2"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <PanelHeader
            title="Asset Status"
            subtitle="Real-time inventory distribution"
            action="View All"
            onAction={() => onNavigate?.("assets")}
          />
          {statusData.length === 0 ? (
            <p className="small-text">No assets registered yet.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={290}>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={95}
                    paddingAngle={4}
                  >
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="legend-list">
                {statusData.map((item) => (
                  <span key={item.name}>
                    <i style={{ background: item.color }} />
                    {item.name}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="dashboard-grid lower">
        <div className="panel">
          <PanelHeader
            title="Quick Actions"
            subtitle="Frequent PPMO workflows"
          />
          <div className="quick-grid">
            {[
              ["OCR Tag Asset", Camera, "ocr"],
              ["Create Transfer", Truck, "transfers"],
              ["Stock In Supplies", Archive, "supplies"],
              ["Generate Gate Pass", QrCode, "gatepass"],
              ["Schedule Audit", ClipboardCheck, "audit"],
              ["Export Report", Download, "reports"],
            ].map(([label, Icon, pageId]) => (
              <button
                className="quick-action"
                key={label}
                type="button"
                onClick={() => onNavigate?.(pageId)}
              >
                <Icon size={20} />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="panel">
          <PanelHeader
            title="Recent Activity"
            subtitle="Latest property office updates"
            action="View All Activities"
            onAction={() => onNavigate?.("activity")}
          />
          <div className="activity-list">
            {activities.length === 0 ? (
              <p className="small-text">No activity recorded yet.</p>
            ) : (
              activities.map((activity, index) => (
                <div key={index}>
                  <span className="activity-dot" />
                  <p>{activity.text}</p>
                  <time>{formatRelativeTime(activity.time)}</time>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="panel">
          <PanelHeader
            title="AI Inventory Alerts"
            subtitle="Anomaly-based monitoring"
            action="Open Monitoring"
            onAction={() => onNavigate?.("monitoring")}
          />
          <div className="alert-list">
            {anomalyPreview.length === 0 ? (
              <p className="small-text">No open anomalies.</p>
            ) : (
              anomalyPreview.map((flag) => (
                <AnomalyCard key={flag.id} flag={flag} compact />
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function exportRowsToCsv(filename, rows, columns) {
  const escape = (value) => {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };

  const header = columns.map((column) => escape(column.label)).join(",");
  const lines = rows.map((row) =>
    columns.map((column) => escape(column.value(row))).join(","),
  );
  const csv = [header, ...lines].join("\r\n");

  const blob = new Blob([String.fromCharCode(0xfeff) + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function formatRelativeTime(dateString) {
  if (!dateString) return "";
  // Backend timestamps are stored and sent in UTC (config/app.php timezone
  // is 'UTC') but arrive as plain "Y-m-d H:i:s" with no zone marker. Without
  // an explicit UTC hint, the browser assumes the string is already in the
  // user's local time, which silently shifts every timestamp by the user's
  // UTC offset (e.g. 8 hours early for UTC+8). Appending 'Z' (after
  // swapping the space for 'T') tells Date() to parse it as UTC instead.
  const hasTimezone = /Z$|[+-]\d{2}:?\d{2}$/.test(dateString);
  const isoString = dateString.replace(" ", "T");
  const then = new Date(hasTimezone ? isoString : `${isoString}Z`);
  if (Number.isNaN(then.getTime())) return dateString;

  const diffSeconds = Math.floor((Date.now() - then.getTime()) / 1000);
  if (diffSeconds < 60) return "Just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60)
    return `${diffMinutes} min${diffMinutes === 1 ? "" : "s"} ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24)
    return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return then.toLocaleDateString();
}

const NOTIFICATION_TYPE_META = {
  approval: { icon: ClipboardList, tone: "blue" },
  anomaly: { icon: Sparkles, tone: "red" },
  maintenance: { icon: Wrench, tone: "orange" },
  predicted_maintenance: { icon: Wrench, tone: "purple" },
  low_stock: { icon: AlertTriangle, tone: "red" },
  audit: { icon: ClipboardCheck, tone: "green" },
  ocr: { icon: Camera, tone: "teal" },
};

function notificationMeta(type) {
  return NOTIFICATION_TYPE_META[type] || { icon: Bell, tone: "blue" };
}

function formatDepartment(dept) {
  if (!dept) return null;
  if (typeof dept === "string") return dept;
  if (typeof dept === "object")
    return dept.name || dept.code || String(dept.id || "");
  return String(dept);
}

function formatAssignmentUser(user) {
  if (!user) return "";
  const name = [user.first_name, user.middle_name, user.last_name]
    .filter(Boolean)
    .join(" ");
  const label = name || user.full_name || user.email || user.id;
  const detail = [user.employee_id, user.department]
    .filter(Boolean)
    .join(" - ");
  return detail ? `${label} (${detail})` : label;
}

function toDateInputValue(value) {
  if (!value) return "";
  return String(value).slice(0, 10);
}

function formatAssetDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value).slice(0, 10)
    : date.toLocaleDateString();
}

function formatAssetDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function assetToFormValues(asset = {}) {
  return {
    property_number: asset.property_number || "",
    serial_number: asset.serial_number || "",
    brand: asset.brand || "",
    model: asset.model || "",
    name: asset.name || "",
    description: asset.description || "",
    category_id: asset.category_id || "",
    department_id: asset.department_id || "",
    location: asset.location || "",
    purchase_date: toDateInputValue(asset.purchase_date),
    purchase_cost: asset.purchase_cost ?? "",
    quantity: String(asset.quantity ?? 1),
    warranty_until: toDateInputValue(asset.warranty_until),
    condition: asset.condition || "good",
    status: asset.status || "available",
  };
}

function buildAssetPayload(values) {
  const quantity = Number(values.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Quantity must be a whole number of at least 1.");
  }

  const purchaseCost =
    values.purchase_cost === "" || values.purchase_cost === null
      ? null
      : Number(values.purchase_cost);
  if (
    purchaseCost !== null &&
    (Number.isNaN(purchaseCost) || purchaseCost < 0)
  ) {
    throw new Error("Purchase Cost cannot be negative.");
  }

  const departmentId = values.department_id
    ? Number(values.department_id)
    : null;
  if (
    values.department_id &&
    (Number.isNaN(departmentId) || departmentId <= 0)
  ) {
    throw new Error(
      "Department ID must be a valid numeric department identifier or left blank.",
    );
  }

  const categoryId = values.category_id ? Number(values.category_id) : null;
  if (values.category_id && (Number.isNaN(categoryId) || categoryId <= 0)) {
    throw new Error(
      "Category ID must be a valid numeric category identifier or left blank.",
    );
  }

  return {
    ...values,
    category_id: categoryId,
    department_id: departmentId,
    purchase_cost: purchaseCost,
    quantity,
    purchase_date: values.purchase_date || null,
    warranty_until: values.warranty_until || null,
  };
}

function AssetRegistry({ currentUser }) {
  const [assetsData, setAssetsData] = useState([]);
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);
  const [isRefreshingAssets, setIsRefreshingAssets] = useState(false);
  const [assetError, setAssetError] = useState(null);
  const [qrActionError, setQrActionError] = useState(null);
  const [qrActionLoading, setQrActionLoading] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [activityFilter, setActivityFilter] = useState("all");
  const [departments, setDepartments] = useState([]);
  const [departmentLoadError, setDepartmentLoadError] = useState(null);
  const [isLoadingDepartments, setIsLoadingDepartments] = useState(true);
  const [showRegisterDialog, setShowRegisterDialog] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState(null);
  const [registerSuccess, setRegisterSuccess] = useState(null);
  const [actionModal, setActionModal] = useState({ type: null, asset: null });
  const [actionLoading, setActionLoading] = useState(false);
  const [actionSubmitting, setActionSubmitting] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);
  const [editValues, setEditValues] = useState(null);
  const [unitQrModal, setUnitQrModal] = useState({ asset: null, units: [], loading: false, error: null, action: "print" });
  const canManageAssets = hasPermission(currentUser?.role, "canManageAssets");
  const canDeleteRecords = currentUser?.role === ROLES.SYSTEM_ADMIN;
  const [registerValues, setRegisterValues] = useState({
    serial_number: "",
    brand: "",
    model: "",
    name: "",
    description: "",
    department_id: "",
    location: "",
    purchase_date: "",
    purchase_cost: "",
    quantity: "1",
    warranty_until: "",
    condition: "good",
    status: "available",
  });

  useLiveSync(async () => {
    const [assets, departmentList] = await Promise.all([
      pcmsApi.assets({ limit: 200, search: searchText || "" }),
      pcmsApi.departments(),
    ]);
    setAssetsData(assets || []);
    setDepartments(departmentList || []);
  }, { enabled: !showRegisterDialog && !actionModal.type });

  // Load departments once
  useEffect(() => {
    let mounted = true;
    async function loadDepartments() {
      setDepartmentLoadError(null);
      setIsLoadingDepartments(true);
      try {
        const departmentList = await pcmsApi.departments();
        if (!mounted) return;
        setDepartments(departmentList || []);
      } catch (error) {
        if (!mounted) return;
        setDepartmentLoadError(
          error?.message || "Unable to load departments from Supabase.",
        );
      } finally {
        if (!mounted) return;
        setIsLoadingDepartments(false);
      }
    }

    loadDepartments();
    return () => {
      mounted = false;
    };
  }, []);

  // Load assets and support server-side search (debounced)
  const assetsSearchTimer = useRef(null);
  const assetsHaveLoadedRef = useRef(false);
  useEffect(() => {
    let mounted = true;
    setAssetError(null);
    if (assetsHaveLoadedRef.current) setIsRefreshingAssets(true);
    else setIsLoadingAssets(true);

    const load = async (search) => {
      try {
        const assets = await pcmsApi.assets({ limit: 200, search });
        if (!mounted) return;
        setAssetsData(assets || []);
        assetsHaveLoadedRef.current = true;
      } catch (error) {
        if (!mounted) return;
        setAssetError(error?.message || "Unable to load assets.");
      } finally {
        if (!mounted) return;
        setIsLoadingAssets(false);
        setIsRefreshingAssets(false);
      }
    };

    clearTimeout(assetsSearchTimer.current);
    assetsSearchTimer.current = setTimeout(() => load(searchText || ""), 300);

    return () => {
      mounted = false;
      clearTimeout(assetsSearchTimer.current);
    };
  }, [searchText]);

  const filteredAssets = assetsData.filter((asset) => {
    const query = searchText.toLowerCase();
    const matchesSearch = (
      asset.name?.toLowerCase().includes(query) ||
      asset.property_number?.toLowerCase().includes(query) ||
      asset.serial_number?.toLowerCase().includes(query) ||
      asset.location?.toLowerCase().includes(query) ||
      asset.status?.toLowerCase().includes(query) ||
      asset.condition?.toLowerCase().includes(query)
    );

    const isAssigned = Number(asset.active_assignments_count || 0) > 0 || asset.status === "assigned";
    const isReported = Number(asset.active_damage_reports_count || 0) > 0;
    const isInMaintenance = Number(asset.active_maintenance_records_count || 0) > 0 || asset.status === "maintenance";
    const matchesActivity = activityFilter === "all"
      || (activityFilter === "assigned" && isAssigned)
      || (activityFilter === "reported" && isReported)
      || (activityFilter === "maintenance" && isInMaintenance)
      || (activityFilter === "clear" && !isAssigned && !isReported && !isInMaintenance);

    return matchesSearch && matchesActivity;
  });

  const totalValue = assetsData.reduce(
    (sum, asset) => sum + Number(asset.purchase_cost || 0),
    0,
  );
  const qrTaggedCount = assetsData.filter((asset) => asset.qr_code_path).length;
  const warrantyActiveCount = assetsData.filter(
    (asset) =>
      asset.warranty_until && new Date(asset.warranty_until) >= new Date(),
  ).length;
  const needsEncodingCount = assetsData.filter(
    (asset) => !asset.property_number,
  ).length;

  const openRegisterDialog = () => {
    setRegisterError(null);
    setRegisterSuccess(null);
    setShowRegisterDialog(true);
  };

  const closeRegisterDialog = () => {
    setShowRegisterDialog(false);
    setRegisterLoading(false);
  };

  const closeActionModal = () => {
    if (actionSubmitting) return;
    setActionModal({ type: null, asset: null });
    setEditValues(null);
    setActionError(null);
    setActionLoading(false);
  };

  const openUnitQrModal = async (asset, action = "print") => {
    setUnitQrModal({ asset, units: [], loading: true, error: null, action });
    try {
      const units = await pcmsApi.assetUnits(asset.id);
      setUnitQrModal({ asset, units, loading: false, error: null, action });
    } catch (error) {
      setUnitQrModal({
        asset,
        units: [],
        loading: false,
        error: error?.message || "Unable to load physical units.",
        action,
      });
    }
  };

  const printAllUnitLabels = async (asset) => {
    setQrActionError(null);
    const printWindow = window.open("", "_blank", "width=900,height=760");
    if (!printWindow) {
      setQrActionError("Allow pop-ups to print physical unit QR labels.");
      return;
    }

    setQrActionLoading({ assetId: asset.id, action: "print" });
    printWindow.document.write("<title>Preparing physical unit labels…</title><p>Loading physical unit labels…</p>");
    try {
      const units = await pcmsApi.assetUnits(asset.id);
      if (!units.length) {
        throw new Error("No physical units are registered for this asset.");
      }
      printPhysicalUnitQrLabels(asset, units, printWindow);
    } catch (error) {
      printWindow.close();
      setQrActionError(error?.message || "Unable to print physical unit QR labels.");
    } finally {
      setQrActionLoading(null);
    }
  };

  const updateRegisterField = (field, value) =>
    setRegisterValues((current) => ({ ...current, [field]: value }));
  const updateEditField = (field, value) =>
    setEditValues((current) => ({ ...current, [field]: value }));

  const parseNullableDepartmentId = (value) => {
    const parsed = Number(value);
    if (!value || Number.isNaN(parsed) || parsed <= 0) {
      return null;
    }
    return parsed;
  };
  const findDepartmentById = (departmentId) =>
    departments.find(
      (department) => Number(department.id) === Number(departmentId),
    ) || null;
  const mergeUpdatedAsset = (currentAsset, updatedAsset) => {
    const nextAsset = { ...currentAsset, ...updatedAsset };
    const hasDepartmentId =
      nextAsset.department_id !== null &&
      nextAsset.department_id !== undefined &&
      nextAsset.department_id !== "";

    return {
      ...nextAsset,
      department:
        updatedAsset.department ||
        (hasDepartmentId ? findDepartmentById(nextAsset.department_id) : null),
      category: updatedAsset.category || currentAsset.category || null,
    };
  };

  const openViewAsset = async (asset) => {
    setActionModal({ type: "view", asset });
    setActionError(null);
    setActionLoading(true);
    try {
      const fullAsset = await pcmsApi.asset(asset.id);
      setActionModal({ type: "view", asset: fullAsset });
    } catch (error) {
      setActionError(error?.message || "Unable to load asset details.");
    } finally {
      setActionLoading(false);
    }
  };

  const openEditAsset = async (asset) => {
    if (!canManageAssets) return;
    setActionModal({ type: "edit", asset });
    setActionError(null);
    setActionLoading(true);
    try {
      const fullAsset = await pcmsApi.asset(asset.id);
      setActionModal({ type: "edit", asset: fullAsset });
      setEditValues(assetToFormValues(fullAsset));
    } catch (error) {
      setActionError(error?.message || "Unable to load asset for editing.");
      setEditValues(assetToFormValues(asset));
    } finally {
      setActionLoading(false);
    }
  };

  const openDeleteAsset = (asset) => {
    if (!canManageAssets) return;
    setActionModal({ type: "delete", asset });
    setActionError(null);
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();
    if (!actionModal.asset || !editValues) return;
    setActionError(null);
    setActionSuccess(null);
    setActionSubmitting(true);

    try {
      const payload = buildAssetPayload(editValues);
      const updatedAsset = await pcmsApi.updateAsset(
        actionModal.asset.id,
        payload,
      );
      setAssetsData((current) =>
        current.map((asset) =>
          asset.id === updatedAsset.id
            ? mergeUpdatedAsset(asset, updatedAsset)
            : asset,
        ),
      );
      setActionSuccess("Asset updated successfully.");
      setActionModal({ type: null, asset: null });
      setEditValues(null);
    } catch (error) {
      setActionError(error?.message || "Failed to update asset.");
    } finally {
      setActionSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!actionModal.asset) return;
    setActionError(null);
    setActionSuccess(null);
    setActionSubmitting(true);

    try {
      await pcmsApi.deleteAsset(actionModal.asset.id);
      setAssetsData((current) =>
        current.filter((asset) => asset.id !== actionModal.asset.id),
      );
      setActionSuccess("Asset deleted successfully.");
      setActionModal({ type: null, asset: null });
    } catch (error) {
      setActionError(error?.message || "Failed to delete asset.");
    } finally {
      setActionSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setRegisterError(null);
    setRegisterSuccess(null);
    setRegisterLoading(true);

    try {
      const departmentId = parseNullableDepartmentId(
        registerValues.department_id,
      );
      if (registerValues.department_id && departmentId === null) {
        throw new Error(
          "Department ID must be a valid numeric department identifier or left blank.",
        );
      }
      const quantity = Number(registerValues.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a whole number of at least 1.");
      }

      const payload = {
        ...registerValues,
        department_id: departmentId,
        purchase_cost: registerValues.purchase_cost
          ? Number(registerValues.purchase_cost)
          : null,
        quantity,
        purchase_date: registerValues.purchase_date || null,
        warranty_until: registerValues.warranty_until || null,
      };

      const created = await pcmsApi.createAsset(payload);
      setAssetsData((current) => [created, ...current]);
      setIsRefreshingAssets(true);
      try {
        const refreshedAssets = await pcmsApi.assets({
          limit: 200,
          search: searchText || "",
        });
        setAssetsData(refreshedAssets || []);
        assetsHaveLoadedRef.current = true;
      } catch (refreshError) {
        setAssetError(
          `Asset registered, but the list could not be refreshed: ${refreshError?.message || "Please refresh the page."}`,
        );
      } finally {
        setIsRefreshingAssets(false);
      }
      setRegisterSuccess(`Asset registered successfully. Property Number: ${created.property_number}`);
      setRegisterValues({
        serial_number: "",
        brand: "",
        model: "",
        name: "",
        description: "",
        department_id: "",
        location: "",
        purchase_date: "",
        purchase_cost: "",
        quantity: "1",
        warranty_until: "",
        condition: "good",
        status: "available",
      });
      setTimeout(() => closeRegisterDialog(), 700);
    } catch (error) {
      setRegisterError(error?.message || "Failed to register the asset.");
    } finally {
      setRegisterLoading(false);
    }
  };

  return (
    <ModulePage
      title="Asset Registry"
      subtitle="Register, track, export, and maintain the full property lifecycle."
      primary="Register Asset"
      icon={Package}
      onPrimary={openRegisterDialog}
      stats={[
        ["Total Value", formatCurrency(totalValue), FileBarChart2],
        ["QR Tagged", `${qrTaggedCount}`, QrCode],
        ["Warranty Active", `${warrantyActiveCount}`, CheckCircle2],
        ["Needs Encoding", `${needsEncodingCount}`, AlertTriangle],
      ]}
    >
      <DonationReviewQueue type="asset" />
      <DataToolbar searchText={searchText} onSearchChange={setSearchText} />
      <div className="data-toolbar" style={{ marginTop: -4 }}>
        <label>
          <span className="small-text">Activity filter</span>
          <select
            className="filter-select"
            value={activityFilter}
            onChange={(event) => setActivityFilter(event.target.value)}
          >
            <option value="all">All assets</option>
            <option value="assigned">Assigned</option>
            <option value="reported">Reported damage</option>
            <option value="maintenance">In maintenance</option>
            <option value="clear">No active activity</option>
          </select>
        </label>
      </div>
      {actionError && <div className="alert danger">{actionError}</div>}
      {isRefreshingAssets && (
        <div className="inline-refresh-status" role="status" aria-live="polite">
          <RefreshCw size={14} className="spin" /> Updating assets…
        </div>
      )}
      {qrActionError && <div className="alert danger" role="alert">{qrActionError}</div>}
      <SuccessModal message={actionSuccess} />
      <AssetTable
        assets={filteredAssets}
        loading={isLoadingAssets}
        error={assetError}
        canManageAssets={canManageAssets}
        canDeleteRecords={canDeleteRecords}
        onView={openViewAsset}
        onEdit={openEditAsset}
        onDelete={openDeleteAsset}
        onPrintUnits={openUnitQrModal}
        onPrintAllUnits={printAllUnitLabels}
        onDownloadAllUnits={(asset) => openUnitQrModal(asset, "download")}
        qrActionLoading={qrActionLoading}
        disabled={actionSubmitting || actionLoading}
      />

      {unitQrModal.asset && (
        <PhysicalUnitQrModal
          asset={unitQrModal.asset}
          units={unitQrModal.units}
          loading={unitQrModal.loading}
          error={unitQrModal.error}
          action={unitQrModal.action}
          onDownloadSelected={(units) => downloadPhysicalUnitQrLabels(unitQrModal.asset, units)}
          onClose={() => setUnitQrModal({ asset: null, units: [], loading: false, error: null, action: "print" })}
        />
      )}

      {showRegisterDialog && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card asset-register-modal">
            <div className="modal-header">
              <h3>Register New Asset</h3>
              <button
                className="icon-button"
                onClick={closeRegisterDialog}
                aria-label="Close"
              >
                {" "}
                <X size={18} />{" "}
              </button>
            </div>
            <form className="register-form" onSubmit={handleRegisterSubmit}>
              <div className="form-grid">
                <label>
                  Asset Name
                  <input
                    value={registerValues.name}
                    onChange={(event) =>
                      updateRegisterField("name", event.target.value)
                    }
                    required
                  />
                </label>
                <label>
                  Property Number
                  <input value="Auto-generated" readOnly disabled />
                </label>
                <label>
                  Serial Number
                  <input
                    value={registerValues.serial_number}
                    onChange={(event) =>
                      updateRegisterField("serial_number", event.target.value)
                    }
                  />
                </label>
                <label>
                  Brand
                  <input
                    value={registerValues.brand}
                    onChange={(event) =>
                      updateRegisterField("brand", event.target.value)
                    }
                  />
                </label>
                <label>
                  Model
                  <input
                    value={registerValues.model}
                    onChange={(event) =>
                      updateRegisterField("model", event.target.value)
                    }
                  />
                </label>
                <label>
                  Department
                  <select
                    value={registerValues.department_id}
                    onChange={(event) =>
                      updateRegisterField("department_id", event.target.value)
                    }
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                  {departmentLoadError && (
                    <div className="alert warning">{departmentLoadError}</div>
                  )}
                </label>
                <label>
                  Location
                  <input
                    value={registerValues.location}
                    onChange={(event) =>
                      updateRegisterField("location", event.target.value)
                    }
                  />
                </label>
                <label>
                  Purchase Cost
                  <input
                    value={registerValues.purchase_cost}
                    onChange={(event) =>
                      updateRegisterField("purchase_cost", event.target.value)
                    }
                    type="number"
                    min="0"
                    step="0.01"
                  />
                </label>
                <label>
                  Quantity
                  <input
                    value={registerValues.quantity}
                    onChange={(event) =>
                      updateRegisterField("quantity", event.target.value)
                    }
                    type="number"
                    required
                    min="1"
                    step="1"
                    placeholder="Enter quantity"
                  />
                </label>
                <label>
                  Purchase Date
                  <input
                    value={registerValues.purchase_date}
                    onChange={(event) =>
                      updateRegisterField("purchase_date", event.target.value)
                    }
                    type="date"
                  />
                </label>
                <label>
                  Warranty Until
                  <input
                    value={registerValues.warranty_until}
                    onChange={(event) =>
                      updateRegisterField("warranty_until", event.target.value)
                    }
                    type="date"
                  />
                </label>
                <label>
                  Condition
                  <select
                    value={registerValues.condition}
                    onChange={(event) =>
                      updateRegisterField("condition", event.target.value)
                    }
                  >
                    <option value="good">Good</option>
                    <option value="needs_repair">Needs Repair</option>
                    <option value="damaged">Damaged</option>
                    <option value="under_inspection">Under Inspection</option>
                  </select>
                </label>
                <label>
                  Status
                  <select
                    value={registerValues.status}
                    onChange={(event) =>
                      updateRegisterField("status", event.target.value)
                    }
                  >
                    <option value="available">Available</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="damaged">Damaged</option>
                    <option value="assigned">Assigned</option>
                  </select>
                </label>
              </div>
              <label className="full-width">
                Description
                <textarea
                  value={registerValues.description}
                  onChange={(event) =>
                    updateRegisterField("description", event.target.value)
                  }
                  rows={3}
                />
              </label>
              {registerError && (
                <div className="alert danger">{registerError}</div>
              )}
              <SuccessModal message={registerSuccess} />
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeRegisterDialog}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={registerLoading}
                >
                  {registerLoading ? (
                    <>
                      <RefreshCw size={16} className="spin" /> Registering…
                    </>
                  ) : (
                    "Register Asset"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {actionModal.type === "view" && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card asset-detail-modal view-asset-modal">
            <div className="modal-header">
              <div className="asset-view-heading">
                <span className="asset-view-icon"><Package size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Asset Registry</p>
                  <h3>Asset details</h3>
                  <p className="modal-subtitle">Identity, physical units, incidents, and maintenance history.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={closeActionModal} aria-label="Close asset details">
                <X size={18} />
              </button>
            </div>
            <div className="asset-detail-body">
              {actionLoading ? (
                <div className="loading-card">Loading asset details...</div>
              ) : (
                <AssetDetailGrid asset={actionModal.asset} />
              )}
              {actionError && <div className="alert danger">{actionError}</div>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeActionModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {actionModal.type === "edit" && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card asset-detail-modal asset-register-modal">
            <div className="modal-header">
              <h3>Edit Asset</h3>
              <button
                className="icon-button"
                onClick={closeActionModal}
                aria-label="Close"
                disabled={actionSubmitting}
              >
                <X size={18} />
              </button>
            </div>
            {actionLoading || !editValues ? (
              <div className="asset-detail-body">
                <div className="loading-card">Loading asset form...</div>
              </div>
            ) : (
              <form className="register-form" onSubmit={handleEditSubmit}>
                <AssetEditFields
                  values={editValues}
                  departments={departments}
                  onChange={updateEditField}
                />
                {actionError && (
                  <div className="alert danger">{actionError}</div>
                )}
                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={closeActionModal}
                    disabled={actionSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="primary-button"
                    disabled={actionSubmitting}
                  >
                    {actionSubmitting ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {actionModal.type === "delete" && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card confirm-dialog">
            <div className="modal-header">
              <h3>Delete Asset</h3>
              <button
                className="icon-button"
                onClick={closeActionModal}
                aria-label="Close"
                disabled={actionSubmitting}
              >
                <X size={18} />
              </button>
            </div>
            <div className="confirm-dialog-body">
              <p>Are you sure you want to delete this asset?</p>
              <div className="delete-summary">
                <span>Asset Name</span>
                <strong>{actionModal.asset?.name || "Unnamed asset"}</strong>
                <span>Property Number</span>
                <strong>{actionModal.asset?.property_number || "—"}</strong>
              </div>
              <p>This action cannot be undone.</p>
              {actionError && <div className="alert danger">{actionError}</div>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeActionModal}
                  disabled={actionSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button danger"
                  onClick={handleDeleteConfirm}
                  disabled={actionSubmitting}
                >
                  {actionSubmitting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function DepartmentsPage({ currentUser }) {
  const canDeleteDepartment = currentUser?.role === ROLES.SYSTEM_ADMIN;
  const [departmentRows, setDepartmentRows] = useState([]);
  const [isLoadingDepartmentsPage, setIsLoadingDepartmentsPage] =
    useState(true);
  const [departmentError, setDepartmentError] = useState(null);
  const [newDepartment, setNewDepartment] = useState({
    code: "",
    name: "",
    location: "",
  });
  const [showDepartmentForm, setShowDepartmentForm] = useState(false);
  const [isSavingDepartment, setIsSavingDepartment] = useState(false);
  const [departmentSuccess, setDepartmentSuccess] = useState(null);
  const [departmentFormMode, setDepartmentFormMode] = useState("add");
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);
  const [isDeletingDepartment, setIsDeletingDepartment] = useState(false);

  useEffect(() => {
    async function loadDepartments() {
      setDepartmentError(null);
      setIsLoadingDepartmentsPage(true);
      try {
        const departmentList = await pcmsApi.departments();
        setDepartmentRows(departmentList || []);
      } catch (error) {
        setDepartmentError(error?.message || "Unable to load departments.");
      } finally {
        setIsLoadingDepartmentsPage(false);
      }
    }

    loadDepartments();
  }, []);

  useLiveSync(async () => {
    const departmentList = await pcmsApi.departments();
    setDepartmentRows(departmentList || []);
  }, { enabled: !showDepartmentForm });

  const handleDepartmentChange = (field, value) => {
    setNewDepartment((current) => ({ ...current, [field]: value }));
  };

  const closeDepartmentForm = () => {
    if (isSavingDepartment) return;
    setShowDepartmentForm(false);
    setDepartmentError(null);
    setEditingDepartment(null);
    setDepartmentFormMode("add");
    setNewDepartment({ code: "", name: "", location: "" });
  };

  const openAddDepartment = () => {
    setDepartmentError(null);
    setEditingDepartment(null);
    setDepartmentFormMode("add");
    setNewDepartment({ code: "", name: "", location: "" });
    setShowDepartmentForm(true);
  };

  const openEditDepartment = (department) => {
    setDepartmentError(null);
    setEditingDepartment(department);
    setDepartmentFormMode("edit");
    setNewDepartment({
      code: department.code || "",
      name: department.name || "",
      location: department.location || "",
    });
    setShowDepartmentForm(true);
  };

  const handleAddDepartment = async (event) => {
    event.preventDefault();
    setDepartmentError(null);
    setDepartmentSuccess(null);
    setIsSavingDepartment(true);

    try {
      if (departmentFormMode === "edit" && editingDepartment) {
        const updated = await pcmsApi.updateDepartment(
          editingDepartment.id,
          newDepartment,
        );
        setDepartmentRows((current) =>
          current.map((department) =>
            department.id === updated.id ? updated : department,
          ),
        );
        setDepartmentSuccess("Department updated successfully.");
      } else {
        const created = await pcmsApi.createDepartment(newDepartment);
        setDepartmentRows((current) => [created, ...current]);
        setDepartmentSuccess("Department added successfully.");
      }
      setShowDepartmentForm(false);
      setEditingDepartment(null);
      setDepartmentFormMode("add");
    } catch (error) {
      setDepartmentError(error?.message || "Failed to save department.");
    } finally {
      setIsSavingDepartment(false);
    }
  };

  const handleDeleteDepartment = async () => {
    if (!departmentToDelete) return;
    setDepartmentError(null);
    setIsDeletingDepartment(true);

    try {
      await pcmsApi.deleteDepartment(departmentToDelete.id);
      setDepartmentRows((current) =>
        current.map((department) =>
          department.id === departmentToDelete.id
            ? { ...department, is_active: false }
            : department,
        ),
      );
      setDepartmentSuccess("Department deactivated successfully.");
      setDepartmentToDelete(null);
    } catch (error) {
      setDepartmentError(error?.message || "Failed to deactivate department.");
    } finally {
      setIsDeletingDepartment(false);
    }
  };

  return (
    <ModulePage
      title="Departments"
      subtitle="Department custodians, locations, and asset accountability."
      primary="Add Department"
      icon={Building2}
      onPrimary={() => {
        openAddDepartment();
      }}
    >
      <SuccessModal message={departmentSuccess} />
      {departmentToDelete && (
        <div className="modal-overlay departments-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card confirm-dialog">
            <div className="modal-header">
              <h3>Delete Department</h3>
              <button
                className="icon-button"
                type="button"
                onClick={() => setDepartmentToDelete(null)}
                aria-label="Close delete confirmation"
                disabled={isDeletingDepartment}
              >
                <X size={18} />
              </button>
            </div>
            <div className="confirm-dialog-body">
              <p>
                Deactivate <strong>{departmentToDelete.name}</strong>? It will
                remain in records but will no longer be active.
              </p>
              {departmentError && (
                <div className="alert danger">{departmentError}</div>
              )}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setDepartmentToDelete(null)}
                  disabled={isDeletingDepartment}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button danger"
                  onClick={handleDeleteDepartment}
                  disabled={isDeletingDepartment}
                >
                  {isDeletingDepartment ? "Deleting…" : "Delete Department"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showDepartmentForm && (
        <div
          className="modal-overlay departments-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-department-title"
          onClick={closeDepartmentForm}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h3 id="new-department-title">
                {departmentFormMode === "edit"
                  ? "Edit Department"
                  : "New Department"}
              </h3>
              <button
                className="icon-button"
                type="button"
                onClick={closeDepartmentForm}
                aria-label="Close new department form"
                disabled={isSavingDepartment}
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleAddDepartment}>
              <div className="form-grid">
                <label>
                  Department Code
                  <input
                    value={newDepartment.code}
                    onChange={(event) =>
                      handleDepartmentChange("code", event.target.value)
                    }
                    required
                  />
                </label>
                <label>
                  Department Name
                  <input
                    value={newDepartment.name}
                    onChange={(event) =>
                      handleDepartmentChange("name", event.target.value)
                    }
                    required
                  />
                </label>
                <label>
                  Location
                  <input
                    value={newDepartment.location}
                    onChange={(event) =>
                      handleDepartmentChange("location", event.target.value)
                    }
                  />
                </label>
              </div>
              {departmentError && (
                <div className="alert danger">{departmentError}</div>
              )}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeDepartmentForm}
                  disabled={isSavingDepartment}
                >
                  <X size={16} /> Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={isSavingDepartment}
                >
                  {isSavingDepartment
                    ? "Saving…"
                    : departmentFormMode === "edit"
                      ? "Save Changes"
                      : "Add Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-card departments-table">
        {isLoadingDepartmentsPage ? (
          <div className="loading-card">Loading departments…</div>
        ) : departmentError ? (
          <div className="alert danger">{departmentError}</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Department</th>
                <th>Code</th>
                <th>Location</th>
                <th>Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departmentRows.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <span>{item.location}</span>
                  </td>
                  <td>{item.code}</td>
                  <td>{item.location || "-"}</td>
                  <td>
                    <span
                      className={`status ${item.is_active ? "success" : "warning"}`}
                    >
                      {item.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="inline-actions">
                      <button
                        type="button"
                        className="icon-button"
                        onClick={() => openEditDepartment(item)}
                        aria-label={`Edit ${item.name}`}
                        title="Edit department"
                      >
                        <Pencil size={16} />
                      </button>
                      {canDeleteDepartment && (
                        <button
                          type="button"
                          className="icon-button danger-action"
                          onClick={() => {
                            setDepartmentError(null);
                            setDepartmentToDelete(item);
                          }}
                          aria-label={`Delete ${item.name}`}
                          title="Delete department"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </ModulePage>
  );
}

function WorkflowPage({ title, icon: Icon, items, statusLabel, onPrimary }) {
  return (
    <ModulePage
      title={title}
      subtitle="Role-guarded workflow with approvals, audit trail, and notifications."
      primary="Create Request"
      icon={Icon}
      onPrimary={onPrimary}
    >
      <div className="workflow-board">
        {["Draft", "Department Head", "PPMO Review", "Approved"].map(
          (stage, index) => (
            <div className="workflow-column" key={stage}>
              <h3>{stage}</h3>
              {items.slice(index, index + 3).map((asset) => (
                <div className="workflow-card" key={`${stage}-${asset.id}`}>
                  <strong>{asset.name}</strong>
                  <p>
                    {asset.id} ·{" "}
                    {formatDepartment(asset.department) ||
                      asset.from ||
                      "PPMO Office"}
                  </p>
                  <span
                    className={`status ${index === 3 ? "success" : "info"}`}
                  >
                    {index === 3 ? "Approved" : statusLabel}
                  </span>
                </div>
              ))}
            </div>
          ),
        )}
      </div>
    </ModulePage>
  );
}

function AssetReturnPage() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [returnAssignment, setReturnAssignment] = useState(null);
  const [returnSource, setReturnSource] = useState("inspect");
  const [returnValues, setReturnValues] = useState({
    condition_after: "good",
    notes: "",
    status: "ready_for_inventory",
    exception_type: "none",
  });
  const [returnChecklist, setReturnChecklist] = useState({
    barcode_verified: true,
    accessories_checked: false,
    condition_confirmed: true,
    receiver_confirmed: false,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [saving, setSaving] = useState(false);

  const formatAssignmentDate = (value) => {
    if (!value) return "N/A";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString();
  };

  const loadReturns = async () => {
    if (assignments.length === 0) setLoading(true);
    try {
      const records = await pcmsApi.assignments({ limit: 200 });
      setAssignments(records || []);
      setError(null);
    } catch (err) {
      setError(err?.message || "Unable to load asset return records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReturns();
  }, []);

  useLiveSync(async () => {
    const records = await pcmsApi.assignments({ limit: 200 });
    setAssignments(records || []);
  }, { enabled: !returnAssignment });

  const openReturn = (assignment, source = "inspect") => {
    setMessage(null);
    setError(null);
    setReturnValues({
      condition_after: "good",
      notes: "",
      status: "ready_for_inventory",
      exception_type: "none",
    });
    setReturnChecklist({
      barcode_verified: true,
      accessories_checked: false,
      condition_confirmed: true,
      receiver_confirmed: false,
    });
    setReturnAssignment(assignment);
    setReturnSource(source);
  };

  const active = assignments.filter((item) => ["active", "pending_acceptance"].includes(item.status));
  const returned = assignments.filter((item) => item.status === "returned");
  const dueSoon = assignments.filter((item) => {
    if (item.status !== "active" || !item.due_date) return false;
    const due = new Date(item.due_date);
    const now = new Date();
    const daysLeft = (due - now) / (1000 * 60 * 60 * 24);
    return daysLeft <= 7 && daysLeft >= 0;
  }).length;

  const toggleChecklist = (field) => {
    setReturnChecklist((current) => ({
      ...current,
      [field]: !current[field],
    }));
  };

  const filterAssignments = (items) => {
    const query = searchTerm.trim().toLowerCase();

    return items.filter((assignment) => {
      const matchesQuery =
        !query ||
        (assignment.asset?.name || `Asset #${assignment.asset_id}`)
          .toLowerCase()
          .includes(query) ||
        (assignment.asset?.property_number || "").toLowerCase().includes(query) ||
        employeeName(assignment).toLowerCase().includes(query);

      const matchesFilter =
        filterStatus === "all" ||
        (filterStatus === "due_soon" && dueSoon > 0 && assignment.due_date) ||
        (filterStatus === "pending" && assignment.status === "pending_acceptance") ||
        (filterStatus === "active" && assignment.status === "active");

      return matchesQuery && matchesFilter;
    });
  };

  const unitNumber = (assignment) => {
    const unit = assignment?.assetUnit || assignment?.asset_unit;
    return unit?.unit_code?.match(/-(\d{3})$/)?.[1] || "N/A";
  };

  const employeeName = (assignment) =>
    formatAssignmentUser(assignment?.assigned_to || assignment?.assignedTo || {});

  const handleStartReturn = () => {
    if (!active[0]) return;
    openReturn(active[0], "start");
  };

  const handleInspectReturn = (assignment) => {
    if (!assignment) return;
    openReturn(assignment, "inspect");
  };

  const submitReturn = async (event) => {
    event.preventDefault();
    if (!returnAssignment) return;

    const checklistSummary = Object.entries(returnChecklist)
      .filter(([_, value]) => value)
      .map(([key]) => key.replace(/_/g, " "))
      .join(", ");

    const detailedNotes = [
      returnValues.notes,
      returnValues.exception_type !== "none" ? `Exception type: ${returnValues.exception_type}` : "",
      returnValues.status !== "ready_for_inventory" ? `Return status: ${returnValues.status}` : "",
      checklistSummary ? `Inspection checks: ${checklistSummary}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    setSaving(true);
    setError(null);
    try {
      await pcmsApi.returnAssignment(
        returnAssignment.id,
        detailedNotes,
        returnValues.condition_after,
      );
      setReturnAssignment(null);
      setMessage("Asset returned successfully and inventory was updated.");
      await loadReturns();
    } catch (err) {
      setError(err?.message || "Unable to record the asset return.");
    } finally {
      setSaving(false);
    }
  };

  const visibleActive = filterAssignments(active);
  const visibleReturned = filterAssignments(returned).slice(0, 6);

  return (
    <ModulePage
      title="Asset Return"
      subtitle="Inspect assigned property, record its condition, and return it to available inventory."
      primary="Start Return"
      icon={PackageCheck}
      onPrimary={handleStartReturn}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={message} />

      <section className="metric-grid compact return-metrics">
        <StatCard label="Awaiting Return" value={active.length} change="Active assignments" icon={Timer} tone="orange" />
        <StatCard label="Due This Week" value={dueSoon} change="Items approaching due date" icon={CalendarClock} tone="amber" />
        <StatCard label="Returned" value={returned.length} change="Completed check-ins" icon={PackageCheck} tone="green" />
        <StatCard label="Total Records" value={assignments.length} change="Assignment history" icon={History} tone="blue" />
      </section>

      <section className="return-workflow return-workflow-polished">
        <div className="workflow-step">
          <span className="step-number">1</span>
          <div>
            <strong>Verify</strong>
            <small>Match the asset tag or QR code to the assigned property.</small>
          </div>
        </div>
        <div className="workflow-step">
          <span className="step-number">2</span>
          <div>
            <strong>Inspect</strong>
            <small>Check physical condition, accessories, and missing items.</small>
          </div>
        </div>
        <div className="workflow-step">
          <span className="step-number">3</span>
          <div>
            <strong>Accept</strong>
            <small>Finalize the return and restock the item to inventory.</small>
          </div>
        </div>
      </section>

      <section className="panel role-panel return-awaiting-panel">
        <div className="panel-header-inline">
          <PanelHeader title="Assets Awaiting Return" subtitle="Select an assignment to complete the inspection and check-in." />
          <div className="return-controls">
            <input
              type="search"
              className="search-box"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search asset or employee"
              aria-label="Search asset returns"
            />
            <select className="filter-select" value={filterStatus} onChange={(event) => setFilterStatus(event.target.value)}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="pending">Pending acceptance</option>
              <option value="due_soon">Due soon</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-card">Loading return records...</div>
        ) : visibleActive.length === 0 ? (
          <p className="empty-state">No active assets match the current return filter.</p>
        ) : (
          <div className="approval-list return-awaiting-list" role="region" aria-label="Assets awaiting return" tabIndex={0}>
            {visibleActive.map((assignment) => (
              <article className="approval-card return-awaiting-card" key={assignment.id}>
                <div>
                  <strong>{assignment.asset?.name || `Asset #${assignment.asset_id}`}</strong>
                  <p>
                    {assignment.asset?.property_number || "No property number"} · Physical Unit {unitNumber(assignment)}
                  </p>
                  <small>
                    {employeeName(assignment)} · Assigned {formatAssignmentDate(assignment.assigned_at)}
                  </small>
                </div>
                <button className="primary-button" type="button" onClick={() => handleInspectReturn(assignment)}>
                  <PackageCheck size={16} /> Inspect & Return
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="panel role-panel return-history-panel">
        <PanelHeader title="Return History" subtitle="Previously checked-in assets and their recorded condition." />
        {visibleReturned.length === 0 ? (
          <p className="empty-state">No completed returns yet.</p>
        ) : (
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Employee</th>
                  <th>Physical Unit</th>
                  <th>Returned</th>
                  <th>Condition</th>
                </tr>
              </thead>
              <tbody>
                {visibleReturned.map((assignment) => (
                  <tr key={assignment.id}>
                    <td>
                      <strong>{assignment.asset?.name || `Asset #${assignment.asset_id}`}</strong>
                      <span>{assignment.asset?.property_number || "N/A"}</span>
                    </td>
                    <td>{employeeName(assignment)}</td>
                    <td>{unitNumber(assignment)}</td>
                    <td>{formatAssignmentDate(assignment.returned_at)}</td>
                    <td>
                      <span className="status success">{assignment.condition_after || "good"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {returnAssignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card return-asset-modal">
            <div className="modal-header">
              <h3>{returnSource === "start" ? "Start Return Process" : "Inspect & Return Asset"}</h3>
              <button className="icon-button" type="button" onClick={() => setReturnAssignment(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="asset-description-card return-asset-summary">
              <div className="return-asset-row">
                <span>Asset</span>
                <strong>{returnAssignment.asset?.name || `Asset #${returnAssignment.asset_id}`}</strong>
              </div>
              <div className="return-asset-row">
                <span>Property No.</span>
                <strong>{returnAssignment.asset?.property_number || "N/A"}</strong>
              </div>
              <div className="return-asset-row">
                <span>Physical Unit</span>
                <strong>{unitNumber(returnAssignment)}</strong>
              </div>
              <div className="return-asset-row">
                <span>Assigned To</span>
                <strong>{employeeName(returnAssignment)}</strong>
              </div>
            </div>

            <form className="return-form" onSubmit={submitReturn}>
              <div className="return-form-content">
                <div className="return-field">
                  <label htmlFor="return-condition">Condition After Return</label>
                  <select
                    id="return-condition"
                    value={returnValues.condition_after}
                    onChange={(event) =>
                      setReturnValues((current) => ({
                        ...current,
                        condition_after: event.target.value,
                      }))
                    }
                  >
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="needs_repair">Needs Repair</option>
                    <option value="damaged">Damaged</option>
                  </select>
                </div>

                <div className="return-field">
                  <label htmlFor="return-status">Return Status</label>
                  <select
                    id="return-status"
                    value={returnValues.status}
                    onChange={(event) =>
                      setReturnValues((current) => ({
                        ...current,
                        status: event.target.value,
                      }))
                    }
                  >
                    <option value="ready_for_inventory">Ready for Inventory</option>
                    <option value="exception_review">Exception Review</option>
                    <option value="hold_for_repair">Hold for Repair</option>
                    <option value="pending">Pending Final Acceptance</option>
                  </select>
                </div>

                <div className="return-field">
                  <label htmlFor="return-exception">Exception Type</label>
                  <select
                    id="return-exception"
                    value={returnValues.exception_type}
                    onChange={(event) =>
                      setReturnValues((current) => ({
                        ...current,
                        exception_type: event.target.value,
                      }))
                    }
                  >
                    <option value="none">No exception</option>
                    <option value="damaged_asset">Damaged asset</option>
                    <option value="missing_accessories">Missing accessories</option>
                    <option value="lost_item">Lost item</option>
                    <option value="repair_required">Repair required</option>
                  </select>
                </div>

                <div className="inspection-checklist">
                  <label>Inspection Checklist</label>
                  <div className="checklist-grid">
                    {[
                      { key: "barcode_verified", label: "Asset tag scanned and matched" },
                      { key: "accessories_checked", label: "Accessories and serials checked" },
                      { key: "condition_confirmed", label: "Physical condition confirmed" },
                      { key: "receiver_confirmed", label: "Receiver confirmed handover" },
                    ].map((item) => (
                      <label key={item.key} className="check-item">
                        <input
                          type="checkbox"
                          checked={returnChecklist[item.key]}
                          onChange={() => toggleChecklist(item.key)}
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="return-field">
                  <label htmlFor="return-notes">Inspection Notes</label>
                  <textarea
                    id="return-notes"
                    rows={4}
                    value={returnValues.notes}
                    onChange={(event) =>
                      setReturnValues((current) => ({
                        ...current,
                        notes: event.target.value,
                      }))
                    }
                    placeholder="Record inspection findings, item condition, missing items, or other remarks."
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button className="secondary-button" type="button" onClick={() => setReturnAssignment(null)}>
                  Cancel
                </button>
                <button className="primary-button" type="submit" disabled={saving}>
                  {saving ? "Recording..." : "Confirm Return"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function EnhancedAssignmentsPage() {
  const makeEmptyForm = () => ({
    asset_id: "",
    asset_unit_id: "",
    asset_unit_ids: [],
    assigned_to: "",
    assignment_type: "permanent",
    assigned_at: new Date().toISOString().slice(0, 10),
    due_date: "",
    quantity: "1",
    purpose: "",
    condition_before: "good",
    photo: null,
    accept_now: false,
    remarks: "",
  });
  const [assignmentsData, setAssignmentsData] = useState([]);
  const [assetRequestQueue, setAssetRequestQueue] = useState([]);
  const [requestDepartments, setRequestDepartments] = useState([]);
  const [requestViewTarget, setRequestViewTarget] = useState(null);
  const [requestEditTarget, setRequestEditTarget] = useState(null);
  const [selectedAssetRequestId, setSelectedAssetRequestId] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [assetsList, setAssetsList] = useState([]);
  const [assetUnits, setAssetUnits] = useState([]);
  const [assetUnitsLoading, setAssetUnitsLoading] = useState(false);
  const [assetUnitsError, setAssetUnitsError] = useState("");
  const [assetUnitsRefreshKey, setAssetUnitsRefreshKey] = useState(0);
  const [usersList, setUsersList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshingQueue, setIsRefreshingQueue] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [createSuccess, setCreateSuccess] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [clearanceOpen, setClearanceOpen] = useState(false);
  const [clearanceUserId, setClearanceUserId] = useState("");
  const [clearanceData, setClearanceData] = useState(null);
  const [clearanceLoading, setClearanceLoading] = useState(false);
  const [clearanceError, setClearanceError] = useState(null);
  const [clearanceSuccess, setClearanceSuccess] = useState(null);
  const [clearanceNotes, setClearanceNotes] = useState("");
  const [detailsModal, setDetailsModal] = useState({
    open: false,
    assignment: null,
  });
  const [returnConfirmDialog, setReturnConfirmDialog] = useState({
    open: false,
    assignment: null,
    loading: false,
    error: null,
  });
  const [cancelConfirmDialog, setCancelConfirmDialog] = useState({
    open: false,
    assignment: null,
    loading: false,
    error: null,
  });
  const [acceptConfirmDialog, setAcceptConfirmDialog] = useState({
    open: false,
    assignment: null,
    loading: false,
    error: null,
  });
  const [printConfirmDialog, setPrintConfirmDialog] = useState({
    open: false,
    assignment: null,
  });
  const [returnDialog, setReturnDialog] = useState({
    open: false,
    assignment: null,
  });
  const [returnValues, setReturnValues] = useState({
    condition_after: "good",
    notes: "",
  });
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    assignment_type: "",
  });
  const [formValues, setFormValues] = useState(makeEmptyForm);
  const [selectedPhysicalUnitIds, setSelectedPhysicalUnitIds] = useState([]);
  const [physicalUnitSearch, setPhysicalUnitSearch] = useState("");
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const [employeeProfile, setEmployeeProfile] = useState(null);

  const assignableUsers = usersList.filter((user) => {
    const role = String(user.role || user.role_name || "")
      .trim()
      .toLowerCase()
      .replace(/[_-]+/g, " ");
    return ["requester", "department requester", "department head"].includes(role);
  });

  const formatAssignmentDate = (value) => {
    if (!value) return "N/A";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString();
  };

  const formatPhysicalUnitNumber = (assignment) => {
    const unit = assignment?.assetUnit || assignment?.asset_unit || {};
    const unitCode = unit.unit_code || "";
    const sequence = unitCode.match(/-(\d{3})$/)?.[1];
    return sequence || "N/A";
  };

  const getAssignmentUnit = (assignment) =>
    assignment?.assetUnit || assignment?.asset_unit || {};

  const loadAssignments = async (nextFilters = filters) => {
    const [assignments, dashboard, requests] = await Promise.allSettled([
      pcmsApi.assignments({ ...nextFilters, limit: 200 }),
      pcmsApi.assignmentDashboard(),
      pcmsApi.assetAssignmentQueue(),
    ]);
    if (assignments.status === "fulfilled")
      setAssignmentsData(assignments.value || []);
    if (dashboard.status === "fulfilled")
      setDashboardData(dashboard.value || null);
    if (requests.status === "fulfilled")
      setAssetRequestQueue(requests.value || []);
  };

  const refreshAssignmentModule = async () => {
    setIsRefreshingQueue(true);
    try {
      await Promise.all([loadAssignments(filters), loadAssets()]);
      setActionError(null);
    } catch (error) {
      setActionError(error?.message || "Unable to reload asset assignment data.");
    } finally {
      setIsRefreshingQueue(false);
    }
  };

  const loadAssets = async () => {
    const assets = await Promise.resolve(pcmsApi.assets({ limit: 200 }));
    setAssetsList(assets || []);
  };

  useLiveSync(async () => {
    await Promise.all([loadAssignments(filters), loadAssets()]);
  }, { enabled: !showCreateDialog && !selectedAssignment });

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const [assignments, dashboard, assets, users, requests, departments] =
          await Promise.allSettled([
            pcmsApi.assignments({ limit: 200 }),
            pcmsApi.assignmentDashboard(),
            pcmsApi.assets({ limit: 200 }),
            pcmsApi.assignmentUsers(),
            pcmsApi.assetAssignmentQueue(),
            pcmsApi.departments(),
          ]);

        if (assignments.status === "fulfilled")
          setAssignmentsData(assignments.value || []);
        if (dashboard.status === "fulfilled")
          setDashboardData(dashboard.value || null);
        if (assets.status === "fulfilled") setAssetsList(assets.value || []);
        if (users.status === "fulfilled") setUsersList(users.value || []);
        if (requests.status === "fulfilled") setAssetRequestQueue(requests.value || []);
        if (departments.status === "fulfilled") setRequestDepartments(departments.value || []);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const activeQuantityByAsset = useMemo(
    () =>
      assignmentsData.reduce((map, assignment) => {
        if (assignment.status === "active") {
          map[assignment.asset_id] =
            (map[assignment.asset_id] || 0) + Number(assignment.quantity || 1);
        }
        return map;
      }, {}),
    [assignmentsData],
  );
  const getAvailableQuantity = (asset) =>
    String(asset?.id) === String(formValues.asset_id) && assetUnits.length > 0
      ? assetUnits.filter((unit) => unit.status === "available").length
      : Math.max(
          0,
          Number(asset?.quantity || 1) -
            Number(activeQuantityByAsset[asset?.id] || 0),
        );
  const availableAssetUnits = useMemo(
    () => (assetUnits || []).filter((unit) => unit.status === "available"),
    [assetUnits],
  );
  const requestedQuantity = useMemo(
    () => Math.max(1, Number(formValues.quantity || 1)),
    [formValues.quantity],
  );
  const autoSelectedUnitIds = useMemo(() => {
    if (!formValues.asset_id || availableAssetUnits.length === 0) return [];
    return availableAssetUnits.slice(0, Math.max(0, requestedQuantity)).map((unit) => unit.id);
  }, [availableAssetUnits, formValues.asset_id, requestedQuantity]);
  const filteredPhysicalUnits = useMemo(() => {
    const query = physicalUnitSearch.trim().toLowerCase();
    if (!query) return availableAssetUnits;
    return availableAssetUnits.filter((unit) => {
      const searchSource = [
        unit.unit_code || "",
        unit.serial_number || "",
        String(unit.id || ""),
      ].join(" ").toLowerCase();
      return searchSource.includes(query);
    });
  }, [availableAssetUnits, physicalUnitSearch]);
  const selectedAsset = assetsList.find(
    (asset) => String(asset.id) === String(formValues.asset_id),
  );
  const hasInsufficientAvailableUnits = requestedQuantity > availableAssetUnits.length;
  const hasSelectionMismatch = selectedPhysicalUnitIds.length !== requestedQuantity;
  const shouldBlockAssignment = Boolean(formValues.asset_id) && (
    assetUnitsLoading ||
    Boolean(assetUnitsError) ||
    hasInsufficientAvailableUnits ||
    hasSelectionMismatch
  );
  const selectedUser = usersList.find(
    (user) => String(user.id) === String(formValues.assigned_to),
  );
  const stats = dashboardData || {
    total_assigned_assets: assignmentsData
      .filter((item) => item.status === "active")
      .reduce((sum, item) => sum + Number(item.quantity || 1), 0),
    available_assets: assetsList.filter((asset) => asset.status === "available")
      .length,
    pending_assignments: assignmentsData.filter(
      (item) => item.status === "pending_acceptance",
    ).length,
    returned_assets: assignmentsData.filter(
      (item) => item.status === "returned",
    ).length,
    assets_due_for_return: assignmentsData.filter(
      (item) =>
        item.status === "active" &&
        item.due_date &&
        new Date(item.due_date) <=
          new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    ).length,
    overdue_assignments: assignmentsData.filter(
      (item) =>
        item.status === "active" &&
        item.due_date &&
        new Date(item.due_date) < new Date(),
    ).length,
  };

  useEffect(() => {
    let ignore = false;
    if (!formValues.assigned_to) {
      setEmployeeProfile(null);
      return;
    }
    pcmsApi
      .employeeAssetProfile(formValues.assigned_to)
      .then((profile) => {
        if (!ignore) setEmployeeProfile(profile || null);
      })
      .catch(() => {
        if (!ignore) setEmployeeProfile(null);
      });
    return () => {
      ignore = true;
    };
  }, [formValues.assigned_to]);

  useEffect(() => {
    let ignore = false;
    if (!formValues.asset_id) {
      setAssetUnits([]);
      setSelectedPhysicalUnitIds([]);
      setAssetUnitsLoading(false);
      setAssetUnitsError("");
      return;
    }
    setAssetUnits([]);
    setAssetUnitsLoading(true);
    setAssetUnitsError("");
    pcmsApi.assetUnits(formValues.asset_id).then((units) => {
      if (!ignore) setAssetUnits(units || []);
    }).catch((error) => {
      if (!ignore) {
        setAssetUnits([]);
        setAssetUnitsError(error?.message || "Physical units could not be loaded. Please retry.");
      }
    }).finally(() => {
      if (!ignore) setAssetUnitsLoading(false);
    });
    return () => { ignore = true; };
  }, [formValues.asset_id, assetUnitsRefreshKey]);

  useEffect(() => {
    if (!formValues.asset_id) {
      setSelectedPhysicalUnitIds((currentSelection) => currentSelection.length === 0 ? currentSelection : []);
      return;
    }

    const eligibleIds = availableAssetUnits.map((unit) => unit.id);
    const validExisting = [...new Set(selectedPhysicalUnitIds.filter((id) => eligibleIds.includes(id)))];
    const requested = Math.max(1, Number(formValues.quantity || 1));
    if (selectedAssetRequestId) {
      const requestedSelection = validExisting.length > 0
        ? validExisting.slice(0, requested)
        : eligibleIds.slice(0, requested);
      setSelectedPhysicalUnitIds((currentSelection) => (
        currentSelection.length === requestedSelection.length &&
        currentSelection.every((id, index) => id === requestedSelection[index])
          ? currentSelection
          : requestedSelection
      ));
      return;
    }
    const nextSelection = [];

    for (const id of validExisting) {
      if (nextSelection.length < requested) nextSelection.push(id);
    }

    for (const id of eligibleIds) {
      if (!nextSelection.includes(id) && nextSelection.length < requested) nextSelection.push(id);
    }

    const normalizedSelection = nextSelection.slice(0, requested);
    setSelectedPhysicalUnitIds((currentSelection) => {
      const currentIds = [...new Set(currentSelection.filter((id) => eligibleIds.includes(id)))];
      const sameSelection =
        currentIds.length === normalizedSelection.length &&
        currentIds.every((id) => normalizedSelection.includes(id)) &&
        normalizedSelection.every((id) => currentIds.includes(id));
      return sameSelection ? currentSelection : normalizedSelection;
    });
  }, [availableAssetUnits, formValues.asset_id, formValues.quantity, selectedAssetRequestId, selectedPhysicalUnitIds]);

  const openCreateDialog = () => {
    setCreateError(null);
    setCreateSuccess(null);
    setFormValues(makeEmptyForm());
    setSelectedPhysicalUnitIds([]);
    setPhysicalUnitSearch("");
    setSelectedAssetRequestId(null);
    setAssetQuery("");
    setShowAssetSuggestions(false);
    setEmployeeProfile(null);
    setAssetUnits([]);
    setShowCreateDialog(true);
  };

  const processAssetRequest = (purchaseRequest) => {
    const lineItem = (purchaseRequest.line_items || [])[0] || {};
    const requestedAssetId = lineItem.source_id ?? lineItem.asset_id ?? "";
    const asset = assetsList.find((item) => String(item.id) === String(requestedAssetId));
    if (!requestedAssetId) {
      setActionError("This asset request is missing its linked Asset Registry record. Update the request before processing it.");
      return;
    }
    const requestedQuantity = Number(
      lineItem.approved_qty || lineItem.approved_quantity || lineItem.qty || lineItem.quantity || 1,
    );
    setActionError(null);
    setCreateError(null);
    setCreateSuccess(null);
    setSelectedAssetRequestId(purchaseRequest.id);
    setFormValues({
      ...makeEmptyForm(),
      asset_id: asset?.id ? String(asset.id) : String(requestedAssetId),
      assigned_to: purchaseRequest.requested_by || "",
      quantity: String(requestedQuantity),
      purpose: purchaseRequest.purpose || "",
    });
    setAssetQuery(asset ? `${asset.name} - ${asset.property_number || asset.asset_id || asset.id}` : lineItem.item || "");
    setSelectedPhysicalUnitIds([]);
    setPhysicalUnitSearch("");
    setShowAssetSuggestions(false);
    setEmployeeProfile(null);
    setAssetUnits([]);
    setAssetUnitsError("");
    setAssetUnitsLoading(true);
    setAssetUnitsRefreshKey((key) => key + 1);
    setShowCreateDialog(true);
  };

  const togglePhysicalUnitSelection = (unitId) => {
    if (!formValues.asset_id) return;
    const eligibleIds = availableAssetUnits.map((unit) => unit.id);
    const requested = Math.max(1, Number(formValues.quantity || 1));

    setSelectedPhysicalUnitIds((current) => {
      const validCurrent = [...new Set(current.filter((id) => eligibleIds.includes(id)))];
      if (validCurrent.includes(unitId)) {
        return validCurrent.filter((id) => id !== unitId);
      }
      if (validCurrent.length >= requested) return validCurrent;
      return [...validCurrent, unitId];
    });
  };

  const closeCreateDialog = () => {
    setShowCreateDialog(false);
    setCreateLoading(false);
    setSelectedAssetRequestId(null);
    setSelectedPhysicalUnitIds([]);
    setPhysicalUnitSearch("");
    setShowAssetSuggestions(false);
  };

  const updateField = (field, value) =>
    setFormValues((current) => ({ ...current, [field]: value }));

  const resolveSelectedAssetId = () => {
    if (formValues.asset_id) return formValues.asset_id;
    const exact = assetsList.find(
      (asset) =>
        asset.property_number === assetQuery ||
        String(asset.id) === String(assetQuery) ||
        `${asset.name} - ${asset.property_number || asset.asset_id}` ===
          assetQuery,
    );
    if (!exact) throw new Error("Please select an asset from the suggestions.");
    return exact.id;
  };

  const handleCreateSubmit = async (event) => {
    event.preventDefault();
    setCreateError(null);
    setCreateSuccess(null);
    setCreateLoading(true);
    try {
      const assetId = resolveSelectedAssetId();
      const selectedQuantity = Math.max(1, Number(formValues.quantity || 1));
      const normalizedSelectedUnitIds = [...new Set(
        selectedPhysicalUnitIds.filter((unitId) => availableAssetUnits.some((unit) => unit.id === unitId)),
      )];

      if (assetUnitsLoading) {
        setCreateError("Wait for the physical units to finish loading before creating the assignment.");
        return;
      }

      if (assetUnitsError) {
        setCreateError(assetUnitsError);
        return;
      }

      if (selectedAssetRequestId && assetUnits.length === 0) {
        setCreateError("No physical units are registered for this asset. Register its units before processing the request.");
        return;
      }

      if (selectedQuantity > availableAssetUnits.length) {
        setCreateError(`Only ${availableAssetUnits.length} of ${selectedQuantity} requested physical units are currently available.`);
        return;
      }

      if (normalizedSelectedUnitIds.length !== selectedQuantity) {
        setCreateError(`Please select exactly ${selectedQuantity} physical unit(s) for this assignment.`);
        return;
      }

      const created = await pcmsApi.createAssignment({
        ...formValues,
        purchase_request_id: selectedAssetRequestId,
        asset_id: Number(assetId) || assetId,
        asset_unit_id: normalizedSelectedUnitIds[0] || formValues.asset_unit_id || null,
        asset_unit_ids: normalizedSelectedUnitIds,
        physical_unit_ids: normalizedSelectedUnitIds,
        quantity: selectedQuantity,
        due_date: formValues.due_date || null,
        assigned_at: formValues.assigned_at || null,
        purpose: formValues.purpose || null,
        remarks: formValues.remarks || null,
      });
      setAssignmentsData((current) => [created, ...current]);
      setCreateSuccess(
        created.status === "active"
          ? "Assignment completed successfully."
          : "Assignment is waiting for employee acceptance.",
      );
      await Promise.all([loadAssignments(), loadAssets()]);
      setTimeout(() => closeCreateDialog(), 700);
    } catch (err) {
      setCreateError(err?.message || "Failed to create assignment.");
    } finally {
      setCreateLoading(false);
    }
  };

  const updateFilters = (field, value) => {
    const nextFilters = { ...filters, [field]: value };
    setFilters(nextFilters);
    loadAssignments(nextFilters).catch(() => {});
  };

  const handleViewAssignment = async (assignment) => {
    setSelectedAssignment({ ...assignment, _detailsLoading: true });
    try {
      const details = await pcmsApi.fetchAssignment(assignment.id);
      setSelectedAssignment({
        ...(details.assignment || assignment),
        _details: details,
        _detailsLoading: false,
      });
    } catch (err) {
      const message = err?.message || "Unable to load accountability details.";
      const isAuthError = /authoriz|unauthoriz|forbidden/i.test(message);
      setSelectedAssignment({
        ...assignment,
        _detailsLoading: false,
        _detailsError: isAuthError ? null : message,
      });
    }
  };

  const handleReturnClick = (assignment) => {
    setReturnConfirmDialog({
      open: true,
      assignment,
      loading: false,
      error: null,
    });
  };

  const handleConfirmReturn = async () => {
    const assignment = returnConfirmDialog.assignment;
    setReturnConfirmDialog((c) => ({ ...c, loading: true, error: null }));
    try {
      await pcmsApi.returnAssignment(assignment.id, "", "good");
      setReturnConfirmDialog({
        open: false,
        assignment: null,
        loading: false,
        error: null,
      });
      await Promise.all([loadAssignments(), loadAssets()]);
      setActionSuccess("Asset return recorded successfully.");
    } catch (err) {
      setReturnConfirmDialog((c) => ({
        ...c,
        loading: false,
        error: err?.message || "Unable to return asset.",
      }));
    }
  };

  const handleCancelClick = (assignment) => {
    setCancelConfirmDialog({
      open: true,
      assignment,
      loading: false,
      error: null,
    });
  };

  const handleConfirmCancel = async () => {
    const assignment = cancelConfirmDialog.assignment;
    setCancelConfirmDialog((c) => ({ ...c, loading: true, error: null }));
    try {
      await pcmsApi.cancelAssignment(
        assignment.id,
        "Cancelled from assignment dashboard.",
      );
      setCancelConfirmDialog({
        open: false,
        assignment: null,
        loading: false,
        error: null,
      });
      await Promise.all([loadAssignments(), loadAssets()]);
      setActionSuccess("Assignment cancelled successfully.");
    } catch (err) {
      setCancelConfirmDialog((c) => ({
        ...c,
        loading: false,
        error: err?.message || "Unable to cancel assignment.",
      }));
    }
  };

  const handleAcceptClick = (assignment) => {
    setAcceptConfirmDialog({
      open: true,
      assignment,
      loading: false,
      error: null,
    });
  };

  const handleConfirmAccept = async () => {
    const assignment = acceptConfirmDialog.assignment;
    setAcceptConfirmDialog((c) => ({ ...c, loading: true, error: null }));
    try {
      await pcmsApi.acceptAssignment(assignment.id);
      setAcceptConfirmDialog({
        open: false,
        assignment: null,
        loading: false,
        error: null,
      });
      await Promise.all([loadAssignments(), loadAssets()]);
      setActionSuccess("Assignment accepted successfully.");
    } catch (err) {
      setAcceptConfirmDialog((c) => ({
        ...c,
        loading: false,
        error: err?.message || "Unable to accept assignment.",
      }));
    }
  };

  const handlePrintClick = async (assignment) => {
    setPrintConfirmDialog({ open: true, assignment, loading: true });
    try {
      const details = await pcmsApi.fetchAssignment(assignment.id);
      setPrintConfirmDialog({
        open: true,
        assignment: {
          ...assignment,
          ...(details.assignment || {}),
          _details: details,
        },
        loading: false,
      });
    } catch {
      setPrintConfirmDialog({ open: true, assignment, loading: false });
    }
  };

  const handleConfirmPrint = (assignment) => {
    printAccountabilityForm(assignment);
    setPrintConfirmDialog({ open: false, assignment: null });
  };

  const runClearanceCheck = async (userId = clearanceUserId) => {
    if (!userId) return;
    setClearanceLoading(true);
    setClearanceError(null);
    setClearanceSuccess(null);
    try {
      const response = await pcmsApi.checkClearance(userId);
      setClearanceData(response?.data || null);
    } catch (err) {
      setClearanceError(err?.message || "Unable to verify clearance.");
    } finally {
      setClearanceLoading(false);
    }
  };

  const finalizeSelectedClearance = async (decision) => {
    if (!clearanceUserId || !clearanceData) return;
    setClearanceLoading(true);
    setClearanceError(null);
    setClearanceSuccess(null);
    try {
      const response = await pcmsApi.finalizeClearance(
        clearanceUserId,
        decision,
        clearanceNotes,
      );
      setClearanceData((current) => ({
        ...current,
        clearance: response?.data?.clearance || current.clearance,
      }));
      setClearanceSuccess(`Clearance ${decision} decision recorded.`);
      setClearanceNotes("");
    } catch (err) {
      setClearanceError(err?.message || "Unable to finalize clearance.");
    } finally {
      setClearanceLoading(false);
    }
  };

  const handleReturnSubmit = async (event) => {
    event.preventDefault();
    if (!returnDialog.assignment) return;
    setActionError(null);
    setActionSuccess(null);
    try {
      await pcmsApi.returnAssignment(
        returnDialog.assignment.id,
        returnValues.notes,
        returnValues.condition_after,
      );
      setReturnDialog({ open: false, assignment: null });
      setReturnValues({ condition_after: "good", notes: "" });
      await Promise.all([loadAssignments(), loadAssets()]);
      setActionSuccess("Asset return recorded.");
    } catch (err) {
      setActionError(err?.message || "Unable to return asset.");
    }
  };

  const printAccountabilityForm = (assignment) => {
    const asset = assignment.asset || {};
    const employee = assignment.assigned_to || assignment.assignedTo || {};
    const accountabilityForm = assignment._details?.accountability_form;
    const payload = accountabilityForm?.payload || {};
    const parNumber =
      accountabilityForm?.form_number || `Assignment #${assignment.id}`;
    const accountabilityStatement = payload.accountability_statement || "N/A";
    const printWindow = window.open("", "_blank", "width=720,height=860");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head><title>Accountability Form</title></head>
        <body style="font-family:Arial,sans-serif;padding:32px;color:#111827;">
          <h1 style="font-size:22px;margin:0 0 4px;">Asset Accountability Form</h1>
          <p style="margin:0 0 24px;color:#6b7280;">PAR No.: ${parNumber}</p>
          <h2 style="font-size:15px;">Employee Information</h2>
          <p>${employee.full_name || employee.email || assignment.assigned_to}</p>
          <p>${employee.employee_id || ""} ${employee.department ? "- " + employee.department : ""}</p>
          <h2 style="font-size:15px;margin-top:24px;">Asset Information</h2>
          <p><strong>${asset.name || "Asset"}</strong></p>
          <p>${asset.property_number || ""} ${asset.brand ? "- " + asset.brand : ""} ${asset.model || ""}</p>
          <p>Location: ${asset.location || "N/A"}</p>
          <p>Serial Number: ${payload.asset?.serial_number || asset.serial_number || "N/A"}</p>
          <p>Physical Unit No.: ${formatPhysicalUnitNumber(assignment)}</p>
          <p>Acquisition Cost: ${formatCurrency(payload.asset?.acquisition_cost || asset.purchase_cost || 0)}</p>
          <p>Quantity: ${assignment.quantity || 1}</p>
          <p>Assigned: ${formatAssignmentDate(assignment.assigned_at)}</p>
          <p>Expected Return: ${formatAssignmentDate(assignment.due_date)}</p>
          <p>Purpose: ${assignment.purpose || assignment.notes || "N/A"}</p>
          <h2 style="font-size:15px;margin-top:24px;">Accountability Statement</h2>
          <p>${accountabilityStatement}</p>
          <div style="display:flex;gap:80px;margin-top:72px;">
            <div style="border-top:1px solid #111827;padding-top:8px;width:240px;">Employee Signature</div>
            <div style="border-top:1px solid #111827;padding-top:8px;width:240px;">Property Custodian Signature</div>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const filteredAssets = assetsList
    .filter((asset) => {
      const query = assetQuery.trim().toLowerCase();
      if (!query) return true;
      return (
        (asset.name || "").toLowerCase().includes(query) ||
        (asset.property_number || "").toLowerCase().includes(query) ||
        String(asset.asset_id || asset.id)
          .toLowerCase()
          .includes(query)
      );
    })
    .slice(0, 10);

  return (
    <>
      <ModulePage
        className="asset-assignment-page"
        title="Asset Assignment"
        subtitle="Accountability, employee acceptance, return monitoring, and assignment history."
        primary="Create Assignment"
        icon={UserCheck}
        onPrimary={openCreateDialog}
        secondaryActions={
          <>
            <button
              type="button"
              className="secondary-button"
              onClick={() => setClearanceOpen((open) => !open)}
            >
              <ClipboardCheck size={16} /> Clearance
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                window.open(pcmsApi.assignmentExportUrl(), "_blank")
              }
            >
              <Download size={16} /> Export CSV
            </button>
          </>
        }
        stats={[
          ["Assigned Qty", `${stats.total_assigned_assets ?? 0}`, UserCheck],
          ["Available Assets", `${stats.available_assets ?? 0}`, PackageCheck],
          [
            "Pending Acceptance",
            `${stats.pending_assignments ?? 0}`,
            ClipboardList,
          ],
          ["Due Soon", `${stats.assets_due_for_return ?? 0}`, Bell],
          ["Returned Qty", `${stats.returned_assets ?? 0}`, PackageOpen],
          ["Overdue", `${stats.overdue_assignments ?? 0}`, AlertTriangle],
        ]}
      >
        <div className="panel asset-assignment-queue-panel" style={{ marginBottom: 20 }}>
          <div className="panel-header asset-assignment-queue-header">
            <div>
              <h3>ASSET REQUESTS FOR ASSIGNMENT</h3>
              <p>Approved asset requests ready for physical asset selection and accountability.</p>
            </div>
            <button
              type="button"
              className="secondary-button asset-assignment-refresh-button"
              onClick={refreshAssignmentModule}
              disabled={isRefreshingQueue}
              aria-label="Reload asset requests for assignment"
              title="Reload asset requests and assignment data"
            >
              <RefreshCw size={15} className={isRefreshingQueue ? "spin" : ""} />
              {isRefreshingQueue ? "Reloading..." : "Reload"}
            </button>
          </div>
          <div className="table-responsive">
            <table className="data-table asset-assignment-queue-table">
              <thead>
                <tr>
                  <th>Request No.</th>
                  <th>Requester</th>
                  <th>Department</th>
                  <th>Requested Asset</th>
                  <th>Quantity</th>
                  <th>Date Needed</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assetRequestQueue.length === 0 ? (
                  <tr><td colSpan="8" className="empty-state">No approved asset requests awaiting assignment</td></tr>
                ) : assetRequestQueue.map((purchaseRequest) => {
                  const lineItem = (purchaseRequest.line_items || [])[0] || {};
                  return (
                    <tr key={purchaseRequest.id}>
                      <td className="font-mono">{purchaseRequest.request_number}</td>
                      <td>{purchaseRequest.requester?.email || purchaseRequest.requested_by_name || purchaseRequest.walk_in_requester_name || "-"}</td>
                      <td>{purchaseRequest.department?.name || purchaseRequest.department_name || "-"}</td>
                      <td>{lineItem.item || lineItem.particular || "-"}</td>
                      <td>{lineItem.approved_qty || lineItem.approved_quantity || lineItem.qty || lineItem.quantity || 0}</td>
                      <td>{purchaseRequest.date_needed ? new Date(purchaseRequest.date_needed).toLocaleDateString() : "-"}</td>
                      <td><span className="badge badge-pending">{purchaseRequest.status}</span></td>
                      <td>
                        <div className="assignment-request-actions">
                          <button className="staff-action-button" type="button" title="View request" aria-label={`View ${purchaseRequest.request_number}`} onClick={() => setRequestViewTarget(purchaseRequest)}>
                            <Eye size={15} />
                          </button>
                          <button className="staff-action-button" type="button" title="Edit request" aria-label={`Edit ${purchaseRequest.request_number}`} onClick={() => setRequestEditTarget(purchaseRequest)}>
                            <Pencil size={15} />
                          </button>
                          <button className="staff-action-button primary" type="button" title="Process assignment" aria-label={`Process ${purchaseRequest.request_number}`} onClick={() => processAssetRequest(purchaseRequest)}>
                            <PackageCheck size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        {actionError && <div className="alert danger">{actionError}</div>}
        <SuccessModal message={actionSuccess} />
        {clearanceOpen && (
          <div
            className="modal-overlay clearance-modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clearance-verification-title"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setClearanceOpen(false);
            }}
          >
            <div className="modal-card clearance-modal-card">
              <div className="modal-header">
                <div>
                  <h3 id="clearance-verification-title">Clearance Verification</h3>
                  <p>Check assigned assets before recording a local final-clearance decision.</p>
                </div>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setClearanceOpen(false)}
                  aria-label="Close clearance verification"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="clearance-modal-body">
              <div className="form-grid">
              <label>
                Employee / Custodian
                <select
                  value={clearanceUserId}
                  onChange={(event) => {
                    setClearanceUserId(event.target.value);
                    setClearanceData(null);
                    setClearanceError(null);
                  }}
                >
                  <option value="">Select an employee...</option>
                  {usersList.map((user) => (
                    <option key={user.id} value={user.id}>
                      {formatAssignmentUser(user)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Finalization Notes
                <input
                  value={clearanceNotes}
                  onChange={(event) => setClearanceNotes(event.target.value)}
                  placeholder="Optional verification notes"
                />
              </label>
            </div>
            <div className="inline-actions" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="primary-button"
                onClick={() => runClearanceCheck()}
                disabled={!clearanceUserId || clearanceLoading}
              >
                <ClipboardCheck size={16} />{" "}
                {clearanceLoading ? "Checking..." : "Run Clearance Check"}
              </button>
            </div>
            {clearanceError && (
              <div className="alert danger" style={{ marginTop: 12 }}>
                {clearanceError}
              </div>
            )}
            <SuccessModal message={clearanceSuccess} />
            {clearanceData && (
              <div className="asset-description-card" style={{ marginTop: 16 }}>
                <div
                  className="inline-actions"
                  style={{ justifyContent: "space-between" }}
                >
                  <strong>
                    Clearance #{clearanceData.clearance?.id || "N/A"}
                  </strong>
                  <span
                    className={`status ${clearanceData.clearance?.status === "cleared" ? "success" : clearanceData.clearance?.status === "hold" ? "danger" : "warning"}`}
                  >
                    {clearanceData.clearance?.status || "pending"}
                  </span>
                </div>
                <p>
                  Active assignments: {clearanceData.assignments?.length || 0}
                </p>
                <p>
                  Missing / unreturned items:{" "}
                  {clearanceData.missing_items?.length || 0}
                </p>
                {(clearanceData.missing_items || []).map((item) => (
                  <p key={item.assignment_id}>
                    <strong>
                      {item.property_number || "No property number"}
                    </strong>{" "}
                    - {item.asset_name} - {item.message}
                  </p>
                ))}
                <div className="inline-actions" style={{ marginTop: 12 }}>
                  <button
                    type="button"
                    className="small-button success"
                    onClick={() => finalizeSelectedClearance("cleared")}
                    disabled={
                      clearanceLoading ||
                      (clearanceData.missing_items || []).length > 0
                    }
                  >
                    Finalize Cleared
                  </button>
                  <button
                    type="button"
                    className="small-button"
                    onClick={() => finalizeSelectedClearance("partial")}
                    disabled={clearanceLoading}
                  >
                    Finalize Partial
                  </button>
                  <button
                    type="button"
                    className="small-button danger-action"
                    onClick={() => finalizeSelectedClearance("hold")}
                    disabled={clearanceLoading}
                  >
                    Place on Hold
                  </button>
                </div>
              </div>
            )}
              </div>
            </div>
          </div>
        )}
        <div className="data-toolbar">
          <label>
            <Search size={16} />
            <input
              value={filters.search}
              onChange={(event) => updateFilters("search", event.target.value)}
              placeholder="Search assignments..."
            />
          </label>
          <select
            value={filters.status}
            onChange={(event) => updateFilters("status", event.target.value)}
          >
            <option value="">All Status</option>
            <option value="pending_acceptance">Pending Acceptance</option>
            <option value="active">Active</option>
            <option value="returned">Returned</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={filters.assignment_type}
            onChange={(event) =>
              updateFilters("assignment_type", event.target.value)
            }
          >
            <option value="">All Types</option>
            <option value="permanent">Permanent</option>
            <option value="temporary">Temporary</option>
            <option value="borrowed">Borrowed</option>
          </select>
        </div>
        <PanelHeader
          title="Assignment History"
          subtitle="Current and past asset assignments."
        />
        <div className="table-card assignment-history-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Employee</th>
                <th>Type</th>
                <th>Qty</th>
                <th>Physical Unit No.</th>
                <th>Dates</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <TableSkeleton columns={7} rows={5} />
              ) : assignmentsData.length === 0 ? (
                <tr>
                  <td colSpan="8">No assignments found.</td>
                </tr>
              ) : (
                assignmentsData.map((assignment) => {
                  const employee =
                    assignment.assigned_to || assignment.assignedTo || {};
                  const overdue =
                    assignment.status === "active" &&
                    assignment.due_date &&
                    new Date(assignment.due_date) < new Date();
                  return (
                    <tr key={assignment.id}>
                      <td>
                        <strong>
                          {assignment.asset?.name ||
                            `Asset #${assignment.asset_id}`}
                        </strong>
                        <span>
                          {assignment.asset?.property_number ||
                            assignment.asset?.asset_id ||
                            "No property number"}
                        </span>
                      </td>
                      <td>
                        <strong>{formatAssignmentUser(employee)}</strong>
                        <span>{employee.department || "No department"}</span>
                      </td>
                      <td>{assignment.assignment_type || "permanent"}</td>
                      <td>{assignment.quantity || 1}</td>
                      <td>
                        {formatPhysicalUnitNumber(assignment)}
                        {getAssignmentUnit(assignment).serial_number && (
                          <span>SN {getAssignmentUnit(assignment).serial_number}</span>
                        )}
                      </td>
                      <td>
                        <span>
                          {formatAssignmentDate(assignment.assigned_at)}
                        </span>
                        <span>
                          Due {formatAssignmentDate(assignment.due_date)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`status ${overdue ? "danger" : assignment.status === "returned" ? "success" : assignment.status === "pending_acceptance" ? "warning" : assignment.status === "cancelled" ? "danger" : "info"}`}
                        >
                          {overdue ? "overdue" : assignment.status}
                        </span>
                      </td>
                      <td>
                        <div className="inline-actions small">
                          <button
                            className="small-button assignment-icon-action"
                            type="button"
                            title="View assignment details"
                            aria-label={`View details for ${assignment.asset?.name || "asset assignment"}`}
                            onClick={() => handleViewAssignment(assignment)}
                          >
                            <Eye size={16} />
                          </button>
                          {assignment.status === "pending_acceptance" && (
                            <button
                              className="small-button assignment-icon-action"
                              type="button"
                              title="Accept assignment"
                              aria-label="Accept assignment"
                              onClick={() => handleAcceptClick(assignment)}
                            >
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                          {["active", "pending_acceptance"].includes(
                            assignment.status,
                          ) && (
                            <button
                              className="small-button assignment-icon-action"
                              type="button"
                              title="Return asset"
                              aria-label="Return asset"
                              onClick={() => handleReturnClick(assignment)}
                            >
                              <PackageCheck size={16} />
                            </button>
                          )}
                          {["active", "pending_acceptance"].includes(
                            assignment.status,
                          ) && (
                            <button
                              className="small-button assignment-icon-action"
                              type="button"
                              title="Cancel assignment"
                              aria-label="Cancel assignment"
                              onClick={() => handleCancelClick(assignment)}
                            >
                              <X size={16} />
                            </button>
                          )}
                          <button
                            className="small-button assignment-icon-action"
                            type="button"
                            title="Print accountability form"
                            aria-label="Print accountability form"
                            onClick={() => handlePrintClick(assignment)}
                          >
                            <Printer size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </ModulePage>

      {requestViewTarget && (
        <div className="modal-overlay" role="dialog" aria-modal="true" onClick={() => setRequestViewTarget(null)}>
          <div className="request-view-modal" onClick={(event) => event.stopPropagation()}>
            <div className="request-view-header">
              <div>
                <span className="request-view-eyebrow">Approved Asset Request</span>
                <h3>{requestViewTarget.request_number}</h3>
              </div>
              <button className="icon-button" type="button" aria-label="Close request details" onClick={() => setRequestViewTarget(null)}><X size={18} /></button>
            </div>
            <div className="request-view-grid">
              <div><span>Requester</span><strong>{requestViewTarget.requester?.email || requestViewTarget.requested_by_name || requestViewTarget.walk_in_requester_name || "-"}</strong></div>
              <div><span>Department</span><strong>{requestViewTarget.department?.name || requestViewTarget.department_name || "-"}</strong></div>
              <div><span>Date Needed</span><strong>{requestViewTarget.date_needed ? new Date(requestViewTarget.date_needed).toLocaleDateString() : "-"}</strong></div>
              <div><span>Status</span><strong className="request-view-status">{requestViewTarget.status}</strong></div>
            </div>
            <div className="request-view-item">
              <span>Requested Asset</span>
              <strong>{requestViewTarget.line_items?.[0]?.item || requestViewTarget.line_items?.[0]?.particular || "-"}</strong>
              <small>Quantity: {requestViewTarget.line_items?.[0]?.approved_qty || requestViewTarget.line_items?.[0]?.approved_quantity || requestViewTarget.line_items?.[0]?.qty || requestViewTarget.line_items?.[0]?.quantity || 0}</small>
            </div>
            {requestViewTarget.purpose && <div className="request-view-purpose"><span>Purpose</span><p>{requestViewTarget.purpose}</p></div>}
            <div className="request-view-footer">
              <button className="secondary-button" type="button" onClick={() => setRequestViewTarget(null)}>Close</button>
              <button className="primary-button" type="button" onClick={() => { setRequestEditTarget(requestViewTarget); setRequestViewTarget(null); }}><Pencil size={15} /> Edit Request</button>
            </div>
          </div>
        </div>
      )}

      {requestEditTarget && (
        <RequestEditModal
          request={requestEditTarget}
          departments={requestDepartments}
          onClose={() => setRequestEditTarget(null)}
          onSaved={async () => {
            await loadAssignments();
            setActionSuccess("Asset request updated successfully.");
          }}
        />
      )}

      {showCreateDialog && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card wide-modal">
            <div className="modal-header">
              <h3>{selectedAssetRequestId ? "Process Asset Assignment" : "Create Asset Assignment"}</h3>
              <button
                className="icon-button"
                onClick={closeCreateDialog}
                aria-label="Close"
              >
                {" "}
                <X size={18} />{" "}
              </button>
            </div>
            <form className="register-form" onSubmit={handleCreateSubmit}>
              <div className="form-grid">
                <label style={{ position: "relative" }}>
                  Asset
                  <input
                    value={assetQuery}
                    disabled={Boolean(selectedAssetRequestId)}
                    onChange={(event) => {
                      setAssetQuery(event.target.value);
                      setShowAssetSuggestions(true);
                      updateField("asset_id", "");
                    }}
                    onFocus={() => setShowAssetSuggestions(true)}
                    onBlur={() =>
                      setTimeout(() => setShowAssetSuggestions(false), 150)
                    }
                    placeholder="Type to search assets..."
                    required
                  />
                  {showAssetSuggestions && (
                    <ul
                      className="suggestions-list"
                      style={{
                        position: "absolute",
                        zIndex: 9999,
                        left: 0,
                        top: "calc(100% + 8px)",
                        width: "100%",
                        maxWidth: 560,
                        maxHeight: 220,
                        overflow: "auto",
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: 8,
                        padding: 0,
                        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                        listStyle: "none",
                        pointerEvents: "none",
                      }}
                    >
                      {filteredAssets.map((asset) => (
                        <li
                          key={asset.id}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid rgba(0,0,0,0.04)",
                            pointerEvents: "auto",
                          }}
                          onMouseDown={(event) => {
                            event.preventDefault();
                            updateField("asset_id", asset.id);
                            setAssetQuery(
                              `${asset.name} - ${asset.property_number || asset.asset_id}`,
                            );
                            setShowAssetSuggestions(false);
                          }}
                        >
                          <strong style={{ display: "block" }}>
                            {asset.name}
                          </strong>
                          <div style={{ fontSize: 12, color: "#666" }}>
                            {asset.property_number || asset.asset_id} -{" "}
                            {formatDepartment(asset.department) ||
                              asset.location ||
                              "PPMO"}{" "}
                            - Available {getAvailableQuantity(asset)}
                          </div>
                        </li>
                      ))}
                      {filteredAssets.length === 0 &&
                        assetQuery.trim() !== "" && (
                          <li
                            style={{
                              padding: "10px 14px",
                              color: "#666",
                              pointerEvents: "auto",
                            }}
                          >
                            No assets found.
                          </li>
                        )}
                    </ul>
                  )}
                </label>
                <label>
                  Assigned To
                  {usersList.length > 0 ? (
                    <select
                      value={formValues.assigned_to}
                      disabled={Boolean(selectedAssetRequestId)}
                      onChange={(event) =>
                        updateField("assigned_to", event.target.value)
                      }
                      required
                    >
                      <option value="">Select a user...</option>
                      {assignableUsers.length === 0 && (
                        <option value="" disabled>
                          No requester or department head available
                        </option>
                      )}
                      {assignableUsers.map((user) => (
                        <option key={user.id} value={user.id}>
                          {formatAssignmentUser(user)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      value={formValues.assigned_to}
                      disabled={Boolean(selectedAssetRequestId)}
                      onChange={(event) =>
                        updateField("assigned_to", event.target.value)
                      }
                      placeholder="Paste user UUID"
                      required
                    />
                  )}
                </label>
                <label>
                  Assignment Type
                  <select
                    value={formValues.assignment_type}
                    onChange={(event) =>
                      updateField("assignment_type", event.target.value)
                    }
                  >
                    <option value="permanent">Permanent</option>
                    <option value="temporary">Temporary / Borrowed</option>
                  </select>
                </label>
                <label>
                  Assignment Date
                  <input
                    type="date"
                    value={formValues.assigned_at}
                    onChange={(event) =>
                      updateField("assigned_at", event.target.value)
                    }
                  />
                </label>
                <label>
                  Expected Return Date
                  <input
                    type="date"
                    value={formValues.due_date}
                    onChange={(event) =>
                      updateField("due_date", event.target.value)
                    }
                  />
                </label>
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    max={selectedAsset ? getAvailableQuantity(selectedAsset) : undefined}
                    value={formValues.quantity}
                    readOnly={Boolean(selectedAssetRequestId)}
                    onChange={(event) => {
                      const numericValue = Math.max(1, Number(event.target.value || 1));
                      updateField("quantity", String(numericValue));
                    }}
                    required
                  />
                </label>
                {formValues.asset_id && (
                  <section className="full-width assignment-physical-units" aria-labelledby="assignment-physical-units-title">
                    <div className="assignment-physical-units-header">
                      <div>
                        <strong id="assignment-physical-units-title">Physical Units</strong>
                        <p>Choose the individual units to include in this assignment.</p>
                      </div>
                      <span className={`assignment-physical-units-count${hasSelectionMismatch ? " is-incomplete" : " is-complete"}`}>
                        {selectedPhysicalUnitIds.length} of {requestedQuantity} selected
                      </span>
                    </div>
                    {selectedAssetRequestId && (
                      <p className="assignment-physical-units-hint">
                        Select exactly {requestedQuantity} available unit(s) for this approved request.
                      </p>
                    )}
                    {assetUnitsLoading ? (
                      <p className="assignment-physical-units-message">Loading physical units...</p>
                    ) : assetUnitsError ? (
                      <div className="assignment-physical-units-error alert danger" role="alert">
                        <span>{assetUnitsError}</span>
                        <button type="button" className="secondary-button" onClick={() => setAssetUnitsRefreshKey((key) => key + 1)}>
                          Retry
                        </button>
                      </div>
                    ) : availableAssetUnits.length === 0 ? (
                      <p className="assignment-physical-units-message is-empty">
                        {assetUnits.length === 0
                          ? "No physical units are registered for this asset. Register its units in Asset Registry before assigning it."
                          : "No available physical units are currently available for this asset."}
                      </p>
                    ) : (
                      <>
                        <input
                          type="text"
                          className="assignment-physical-units-search"
                          value={physicalUnitSearch}
                          onChange={(event) => setPhysicalUnitSearch(event.target.value)}
                          placeholder="Search physical unit..."
                        />
                        <div className="assignment-physical-units-list">
                          {filteredPhysicalUnits.length === 0 ? (
                            <div className="assignment-physical-units-no-results">
                              No matching physical units.
                            </div>
                          ) : (
                            filteredPhysicalUnits.map((unit) => {
                              const isSelected = selectedPhysicalUnitIds.includes(unit.id);
                              return (
                                <label
                                  key={unit.id}
                                  className={`assignment-physical-unit${isSelected ? " is-selected" : ""}`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isSelected}
                                    onChange={() => togglePhysicalUnitSelection(unit.id)}
                                  />
                                  <div className="assignment-physical-unit-copy">
                                    <div className="assignment-physical-unit-code">
                                      {unit.unit_code || `Asset Unit ${unit.id}`}
                                    </div>
                                    <div className="assignment-physical-unit-meta">
                                      Asset ID: {unit.id} | Condition: {unit.condition || selectedAsset?.condition || "Good"} | Available
                                    </div>
                                  </div>
                                </label>
                              );
                            })
                          )}
                        </div>
                        <div className="assignment-physical-units-footer">
                          <button
                            type="button"
                            className="secondary-button"
                            disabled={Boolean(selectedAssetRequestId)}
                            onClick={() => setSelectedPhysicalUnitIds(availableAssetUnits.slice(0, requestedQuantity).map((unit) => unit.id))}
                          >
                            Auto-select available units
                          </button>
                          {hasInsufficientAvailableUnits ? (
                            <span className="assignment-physical-units-status is-error" role="status">
                              Only {availableAssetUnits.length} of {requestedQuantity} requested physical units are currently available.
                            </span>
                          ) : hasSelectionMismatch ? (
                            <span className="assignment-physical-units-status is-warning" role="status">
                              Select exactly {requestedQuantity} physical unit(s).
                            </span>
                          ) : (
                            <span className="assignment-physical-units-status is-ready" role="status">
                              Ready for assignment.
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </section>
                )}
                <label className="assignment-condition-field">
                  Condition Before Assignment
                  <select
                    value={formValues.condition_before}
                    onChange={(event) =>
                      updateField("condition_before", event.target.value)
                    }
                  >
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="needs_repair">Needs Repair</option>
                    <option value="damaged">Damaged</option>
                  </select>
                </label>
                <label>
                  Photo Before Assignment
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) =>
                      updateField("photo", event.target.files?.[0] || null)
                    }
                  />
                </label>
                <label className="full-width">
                  Purpose
                  <textarea
                    value={formValues.purpose}
                    onChange={(event) =>
                      updateField("purpose", event.target.value)
                    }
                    rows={2}
                  />
                </label>
                <label className="full-width">
                  Notes
                  <textarea
                    value={formValues.remarks}
                    onChange={(event) =>
                      updateField("remarks", event.target.value)
                    }
                    rows={3}
                  />
                </label>
              </div>
              {selectedAsset && (
                <div className="alert info">
                  <strong>{selectedAsset.name}</strong>
                  <p style={{ margin: "6px 0 0" }}>
                    Property No.{" "}
                    {selectedAsset.property_number || selectedAsset.asset_id} -
                    Brand {selectedAsset.brand || "N/A"} - Model{" "}
                    {selectedAsset.model || "N/A"} - Location{" "}
                    {selectedAsset.location || "N/A"} - Available{" "}
                    {getAvailableQuantity(selectedAsset)} of{" "}
                    {selectedAsset.quantity || 1}
                  </p>
                  <p style={{ margin: "6px 0 0" }}>
                    Category{" "}
                    {selectedAsset.category?.name ||
                      selectedAsset.category ||
                      "N/A"}{" "}
                    - QR{" "}
                    {selectedAsset.qr_code_path ? "Attached" : "Not generated"}{" "}
                    - Warranty{" "}
                    {formatAssignmentDate(selectedAsset.warranty_until)}
                  </p>
                  {Number(formValues.quantity || 1) === 1 && (
                    <p style={{ margin: "6px 0 0" }}>
                      Unit ID: {formValues.asset_unit_id || "Auto-selected on save"} - Unit Code: {assetUnits.find((unit) => String(unit.id) === String(formValues.asset_unit_id))?.unit_code || "N/A"}
                    </p>
                  )}
                  {selectedAsset.qr_code_path && (
                    <img
                      src={assetQrCodeUrl(selectedAsset.qr_code_path)}
                      alt="Asset QR code"
                      style={{
                        width: 74,
                        height: 74,
                        marginTop: 10,
                        objectFit: "contain",
                      }}
                    />
                  )}
                </div>
              )}
              {selectedAsset && Number(formValues.quantity || 1) > 1 && (
                <div className="panel" style={{ margin: "12px 0" }}>
                  <PanelHeader
                    title="Selected Physical Assets"
                    subtitle={
                      autoSelectedUnitIds.length >= Number(formValues.quantity || 1)
                        ? `Ready to reserve ${formValues.quantity} physical units.`
                        : `Only ${autoSelectedUnitIds.length} of ${formValues.quantity} requested assets are currently available.`
                    }
                  />
                  <div style={{ display: "grid", gap: 10, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                    {autoSelectedUnitIds.length > 0 ? (
                      availableAssetUnits
                        .filter((unit) => autoSelectedUnitIds.includes(unit.id))
                        .map((unit) => (
                          <div key={unit.id} style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 12, background: "#f8fafc" }}>
                            <div style={{ fontWeight: 700, marginBottom: 4 }}>Asset ID: {unit.id}</div>
                            <div>Property No.: {unit.property_number || selectedAsset.property_number || selectedAsset.asset_id}</div>
                            <div>Asset Name: {selectedAsset.name}</div>
                            <div>Serial No.: {unit.serial_number || "N/A"}</div>
                            <div>Condition: {unit.condition || selectedAsset.condition || "good"}</div>
                            <div>Availability: {unit.status}</div>
                          </div>
                        ))
                    ) : (
                      <p className="small-text">No available physical units match the requested quantity.</p>
                    )}
                  </div>
                </div>
              )}
              {selectedUser && (
                <div className="alert info">
                  <strong>{formatAssignmentUser(selectedUser)}</strong>
                  <p style={{ margin: "6px 0 0" }}>
                    Department {selectedUser.department || "N/A"} - Position{" "}
                    {selectedUser.position || selectedUser.role || "Employee"} -
                    Status {selectedUser.status || "active"}
                  </p>
                  {employeeProfile && (
                    <p style={{ margin: "6px 0 0" }}>
                      Active {employeeProfile.assigned_assets?.length || 0} -
                      Returned {employeeProfile.returned_assets?.length || 0} -
                      Overdue {employeeProfile.overdue_assets?.length || 0} -
                      Value {formatCurrency(employeeProfile.asset_value || 0)}
                    </p>
                  )}
                </div>
              )}
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={formValues.accept_now}
                  onChange={(event) =>
                    updateField("accept_now", event.target.checked)
                  }
                />
                Employee already accepted this assignment
              </label>
              {createError && <div className="alert danger">{createError}</div>}
              <SuccessModal message={createSuccess} />
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeCreateDialog}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={createLoading || assetUnitsLoading || shouldBlockAssignment}
                >
                  {createLoading ? "Creating..." : selectedAssetRequestId ? "Process Assignment" : "Create Assignment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedAssignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div
            className="modal-card wide-modal par-details-modal assignment-details-modal"
            style={{
              width: "min(1100px, calc(100vw - 32px))",
              maxWidth: "1100px",
              maxHeight: "calc(100vh - 32px)",
            }}
          >
            <div className="modal-header">
              <h3>Assignment Details</h3>
              <button
                className="icon-button"
                onClick={() => setSelectedAssignment(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body par-details-body assignment-details-body">
              {selectedAssignment._detailsLoading && (
                <div className="loading-card">
                  Loading assignment history...
                </div>
              )}
              {selectedAssignment._detailsError && (
                <div className="alert danger">
                  {selectedAssignment._detailsError}
                </div>
              )}
              <div className="par-details-grid assignment-details-layout">
                <div className="assignment-asset-overview">
                  <AssetDetailGrid asset={selectedAssignment.asset} />
                </div>
                <div className="asset-description-card assignment-detail-card">
                  <span className="asset-detail-label">Accountability</span>
                  <p>
                    Employee:{" "}
                    {formatAssignmentUser(
                      selectedAssignment.assigned_to ||
                        selectedAssignment.assignedTo ||
                        {},
                    )}
                  </p>
                  <p>Quantity: {selectedAssignment.quantity || 1}</p>
                  <p>
                    Physical Unit No.: {formatPhysicalUnitNumber(selectedAssignment)}
                  </p>
                  <p>
                    Purpose:{" "}
                    {selectedAssignment.purpose ||
                      selectedAssignment.notes ||
                      "-"}
                  </p>
                  <p>Status: {selectedAssignment.status}</p>
                  <p>
                    Assigned:{" "}
                    {formatAssignmentDate(selectedAssignment.assigned_at)} -
                    Expected Return:{" "}
                    {formatAssignmentDate(selectedAssignment.due_date)}
                  </p>
                  <p>
                    Condition Before:{" "}
                    {selectedAssignment.condition_before || "N/A"} - Condition
                    After: {selectedAssignment.condition_after || "N/A"}
                  </p>
                  {selectedAssignment.asset?.qr_code_path && (
                    <img
                      src={assetQrCodeUrl(
                        selectedAssignment.asset.qr_code_path,
                      )}
                      alt="Assignment QR code"
                      style={{
                        width: 84,
                        height: 84,
                        objectFit: "contain",
                        marginTop: 8,
                      }}
                    />
                  )}
                </div>
                {selectedAssignment.asset && (
                  <div className="asset-description-card assignment-detail-card assignment-qr-card">
                    <span className="asset-detail-label">QR Scan Details</span>
                    <p>
                      Property Number:{" "}
                      {selectedAssignment.asset.property_number ||
                        selectedAssignment.asset.asset_id ||
                        "N/A"}
                    </p>
                    <p>
                      Assigned Employee:{" "}
                      {formatAssignmentUser(
                        selectedAssignment.assigned_to ||
                          selectedAssignment.assignedTo ||
                          {},
                      )}
                    </p>
                    <p>
                      Department:{" "}
                      {(
                        selectedAssignment.assigned_to ||
                        selectedAssignment.assignedTo ||
                        {}
                      ).department || "N/A"}
                    </p>
                    <p>
                      Status: {selectedAssignment.status} - Warranty:{" "}
                      {formatAssignmentDate(
                        selectedAssignment.asset.warranty_until,
                      )}
                    </p>
                    <p>
                      Location: {selectedAssignment.asset.location || "N/A"}
                    </p>
                  </div>
                )}
              {selectedAssignment._details?.accountability_form && (
                <div className="asset-description-card assignment-detail-card assignment-accountability-form-card">
                  <span className="asset-detail-label">
                    Digital Accountability Form
                  </span>
                  <p>
                    PAR No:{" "}
                    {
                      selectedAssignment._details.accountability_form
                        .form_number
                    }
                  </p>
                  <p>
                    Generated:{" "}
                    {formatAssignmentDate(
                      selectedAssignment._details.accountability_form
                        .generated_at,
                    )}
                  </p>
                  <p>
                    Property No.:{" "}
                    {selectedAssignment._details.accountability_form.payload
                      ?.asset?.property_number ||
                      selectedAssignment.asset?.property_number ||
                      "N/A"}
                  </p>
                  <p>
                    Serial No.:{" "}
                    {selectedAssignment._details.accountability_form.payload
                      ?.asset?.serial_number ||
                      selectedAssignment.asset?.serial_number ||
                      "N/A"}
                  </p>
                  <p>
                    Acquisition Cost:{" "}
                    {formatCurrency(
                      selectedAssignment._details.accountability_form.payload
                        ?.asset?.acquisition_cost ||
                        selectedAssignment.asset?.purchase_cost ||
                        0,
                    )}
                  </p>
                  <p>
                    Accountability Statement:{" "}
                    {selectedAssignment._details.accountability_form.payload
                      ?.accountability_statement || "N/A"}
                  </p>
                  <p>
                    Employee Signature:{" "}
                    {selectedAssignment.employee_signature || "Pending"}
                  </p>
                  <p>
                    Property Custodian Signature:{" "}
                    {selectedAssignment.custodian_signature || "Pending"}
                  </p>
                </div>
              )}
              {(selectedAssignment._details?.history || []).length > 0 && (
                <div className="asset-description-card assignment-detail-card assignment-history-card">
                  <span className="asset-detail-label">Assignment History</span>
                  <div className="activity-list expanded">
                    {selectedAssignment._details.history.map((event) => (
                      <div key={event.id}>
                        <span className="activity-dot" />
                        <p>
                          {String(event.event_type || "updated").replaceAll(
                            "_",
                            " ",
                          )}
                        </p>
                        <time>{formatAssignmentDate(event.created_at)}</time>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              </div>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => printAccountabilityForm(selectedAssignment)}
              >
                <Printer size={16} /> Print Form
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() => setSelectedAssignment(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {returnDialog.open && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Return Asset</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setReturnDialog({ open: false, assignment: null })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleReturnSubmit}>
              <label>
                Condition After Return
                <select
                  value={returnValues.condition_after}
                  onChange={(event) =>
                    setReturnValues((current) => ({
                      ...current,
                      condition_after: event.target.value,
                    }))
                  }
                >
                  <option value="excellent">Excellent</option>
                  <option value="good">Good</option>
                  <option value="fair">Fair</option>
                  <option value="needs_repair">Needs Repair</option>
                  <option value="damaged">Damaged</option>
                </select>
              </label>
              <label>
                Inspection Notes
                <textarea
                  value={returnValues.notes}
                  onChange={(event) =>
                    setReturnValues((current) => ({
                      ...current,
                      notes: event.target.value,
                    }))
                  }
                  rows={3}
                />
              </label>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setReturnDialog({ open: false, assignment: null })
                  }
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  Record Return
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailsModal.open && detailsModal.assignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Asset Assignment Details</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setDetailsModal({ open: false, assignment: null })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <div className="asset-info-grid">
                <div className="asset-info-item">
                  <div className="asset-info-label">Asset</div>
                  <div className="asset-info-value">
                    {detailsModal.assignment.asset?.name ||
                      `Asset #${detailsModal.assignment.asset_id}`}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Property No.</div>
                  <div className="asset-info-value">
                    {detailsModal.assignment.asset?.property_number || "N/A"}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Employee</div>
                  <div className="asset-info-value">
                    {formatAssignmentUser(
                      detailsModal.assignment.assigned_to ||
                        detailsModal.assignment.assignedTo ||
                        {},
                    )}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Department</div>
                  <div className="asset-info-value">
                    {(
                      detailsModal.assignment.assigned_to ||
                      detailsModal.assignment.assignedTo ||
                      {}
                    ).department || "N/A"}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Quantity</div>
                  <div className="asset-info-value">
                    {detailsModal.assignment.quantity || 1}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Assignment Type</div>
                  <div className="asset-info-value">
                    {detailsModal.assignment.assignment_type || "N/A"}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Assigned Date</div>
                  <div className="asset-info-value">
                    {formatAssignmentDate(detailsModal.assignment.assigned_at)}
                  </div>
                </div>
                <div className="asset-info-item">
                  <div className="asset-info-label">Due Date</div>
                  <div className="asset-info-value">
                    {formatAssignmentDate(detailsModal.assignment.due_date)}
                  </div>
                </div>
                {detailsModal.assignment.accepted_at && (
                  <div className="asset-info-item">
                    <div className="asset-info-label">Accepted Date</div>
                    <div className="asset-info-value">
                      {formatAssignmentDate(
                        detailsModal.assignment.accepted_at,
                      )}
                    </div>
                  </div>
                )}
                {detailsModal.assignment.returned_at && (
                  <div className="asset-info-item">
                    <div className="asset-info-label">Returned Date</div>
                    <div className="asset-info-value">
                      {formatAssignmentDate(
                        detailsModal.assignment.returned_at,
                      )}
                    </div>
                  </div>
                )}
                <div className="asset-info-item">
                  <div className="asset-info-label">Status</div>
                  <span className={`status ${detailsModal.assignment.status}`}>
                    {detailsModal.assignment.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setDetailsModal({ open: false, assignment: null })
                }
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {returnConfirmDialog.open && returnConfirmDialog.assignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Confirm Asset Return</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setReturnConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div className="confirmation-icon return">
                  <PackageCheck size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <p className="confirmation-heading">
                    Are you sure you want to return this asset?
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "16px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "16px 20px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#6b7280",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      Asset
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#172033",
                      }}
                    >
                      {returnConfirmDialog.assignment.asset?.name ||
                        `Asset #${returnConfirmDialog.assignment.asset_id}`}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#6b7280",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      Property No.
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#172033",
                      }}
                    >
                      {returnConfirmDialog.assignment.asset?.property_number ||
                        "N/A"}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#6b7280",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      Employee
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#172033",
                      }}
                    >
                      {formatAssignmentUser(
                        returnConfirmDialog.assignment.assigned_to ||
                          returnConfirmDialog.assignment.assignedTo ||
                          {},
                      )}
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#6b7280",
                        textTransform: "uppercase",
                        marginBottom: "4px",
                      }}
                    >
                      Quantity
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#172033",
                      }}
                    >
                      {returnConfirmDialog.assignment.quantity || 1}
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-alert">
                <div className="info-alert-icon">ⓘ</div>
                <div className="info-alert-text">
                  This action will return the asset to available inventory.
                </div>
              </div>

              {returnConfirmDialog.error && (
                <div className="alert danger">{returnConfirmDialog.error}</div>
              )}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setReturnConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                disabled={returnConfirmDialog.loading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={handleConfirmReturn}
                disabled={returnConfirmDialog.loading}
              >
                {returnConfirmDialog.loading
                  ? "Processing..."
                  : "Confirm Return"}
              </button>
            </div>
          </div>
        </div>
      )}

      {cancelConfirmDialog.open && cancelConfirmDialog.assignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Cancel Asset Assignment</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setCancelConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <p>Are you sure you want to cancel this asset assignment?</p>
              {cancelConfirmDialog.assignment.status === "active" && (
                <p
                  style={{
                    marginTop: "12px",
                    fontSize: "13px",
                    color: "#d9534f",
                    fontWeight: "500",
                  }}
                >
                  ⚠ This asset is currently active. Cancelling may affect the
                  current assignment and inventory.
                </p>
              )}
              <p style={{ marginTop: "16px" }}>
                <strong>Asset:</strong>{" "}
                {cancelConfirmDialog.assignment.asset?.name ||
                  `Asset #${cancelConfirmDialog.assignment.asset_id}`}
              </p>
              <p>
                <strong>Employee:</strong>{" "}
                {formatAssignmentUser(
                  cancelConfirmDialog.assignment.assigned_to ||
                    cancelConfirmDialog.assignment.assignedTo ||
                    {},
                )}
              </p>
              <p>
                <strong>Quantity:</strong>{" "}
                {cancelConfirmDialog.assignment.quantity || 1}
              </p>
              <p>
                <strong>Current Status:</strong>{" "}
                {cancelConfirmDialog.assignment.status}
              </p>
              {cancelConfirmDialog.error && (
                <div className="alert danger" style={{ marginTop: "12px" }}>
                  {cancelConfirmDialog.error}
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setCancelConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                disabled={cancelConfirmDialog.loading}
              >
                Keep Assignment
              </button>
              <button
                type="button"
                className="danger-button"
                onClick={handleConfirmCancel}
                disabled={cancelConfirmDialog.loading}
                style={{ backgroundColor: "#d9534f" }}
              >
                {cancelConfirmDialog.loading
                  ? "Processing..."
                  : "Confirm Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {acceptConfirmDialog.open && acceptConfirmDialog.assignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Confirm Asset Acceptance</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setAcceptConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <p>Are you sure you want to accept this asset assignment?</p>
              <p style={{ marginTop: "16px" }}>
                <strong>Asset:</strong>{" "}
                {acceptConfirmDialog.assignment.asset?.name ||
                  `Asset #${acceptConfirmDialog.assignment.asset_id}`}
              </p>
              <p>
                <strong>Employee:</strong>{" "}
                {formatAssignmentUser(
                  acceptConfirmDialog.assignment.assigned_to ||
                    acceptConfirmDialog.assignment.assignedTo ||
                    {},
                )}
              </p>
              <p>
                <strong>Quantity:</strong>{" "}
                {acceptConfirmDialog.assignment.quantity || 1}
              </p>
              {acceptConfirmDialog.error && (
                <div className="alert danger" style={{ marginTop: "12px" }}>
                  {acceptConfirmDialog.error}
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setAcceptConfirmDialog({
                    open: false,
                    assignment: null,
                    loading: false,
                    error: null,
                  })
                }
                disabled={acceptConfirmDialog.loading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={handleConfirmAccept}
                disabled={acceptConfirmDialog.loading}
              >
                {acceptConfirmDialog.loading
                  ? "Processing..."
                  : "Confirm Accept"}
              </button>
            </div>
          </div>
        </div>
      )}

      {printConfirmDialog.open && printConfirmDialog.assignment && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Print Assignment</h3>
              <button
                className="icon-button"
                onClick={() =>
                  setPrintConfirmDialog({ open: false, assignment: null })
                }
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <p>Print the asset assignment document?</p>
              <p style={{ marginTop: "16px" }}>
                <strong>Asset:</strong>{" "}
                {printConfirmDialog.assignment.asset?.name ||
                  `Asset #${printConfirmDialog.assignment.asset_id}`}
              </p>
              <p>
                <strong>Employee:</strong>{" "}
                {formatAssignmentUser(
                  printConfirmDialog.assignment.assigned_to ||
                    printConfirmDialog.assignment.assignedTo ||
                    {},
                )}
              </p>
              <p>
                <strong>Status:</strong> {printConfirmDialog.assignment.status}
              </p>
              {printConfirmDialog.assignment._details?.accountability_form && (
                <>
                  <p>
                    <strong>PAR No.:</strong>{" "}
                    {
                      printConfirmDialog.assignment._details.accountability_form
                        .form_number
                    }
                  </p>
                  <p>
                    <strong>Property No.:</strong>{" "}
                    {printConfirmDialog.assignment._details.accountability_form
                      .payload?.asset?.property_number || "N/A"}
                  </p>
                  <p>
                    <strong>Serial No.:</strong>{" "}
                    {printConfirmDialog.assignment._details.accountability_form
                      .payload?.asset?.serial_number || "N/A"}
                  </p>
                </>
              )}
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  setPrintConfirmDialog({ open: false, assignment: null })
                }
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() =>
                  handleConfirmPrint(printConfirmDialog.assignment)
                }
              >
                Print Document
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function RequesterHistory({ records = [] }) {
  const [search, setSearch] = useState("");
  const filtered = records.filter((record) => {
    const query = search.toLowerCase();
    if (!query) return true;
    return [
      record.reference_no,
      record.document_type,
      record.department,
      record.status,
      record.remarks,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(query),
    );
  });

  return (
    <section className="panel role-panel">
      <PanelHeader
        title="Request History"
        subtitle="All requester documents, approvals, remarks, and current workflow state."
      />
      <div className="data-toolbar">
        <label>
          <Search size={16} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search history..."
          />
        </label>
      </div>
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Reference No</th>
              <th>Document Type</th>
              <th>Department</th>
              <th>Submitted</th>
              <th>Approved</th>
              <th>Status</th>
              <th>Current Approver</th>
              <th>Remarks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((record) => (
              <tr key={record.id}>
                <td>
                  <strong>{record.reference_no}</strong>
                </td>
                <td>{record.document_type}</td>
                <td>{record.department || "N/A"}</td>
                <td>
                  {record.submitted_date
                    ? new Date(record.submitted_date).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  {record.approved_date
                    ? new Date(record.approved_date).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  <span
                    className={`status ${record.status === "rejected" ? "danger" : ["approved", "returned", "completed", "released", "transfer_completed"].includes(record.status) ? "success" : "warning"}`}
                  >
                    {record.status}
                  </span>
                </td>
                <td>{record.current_approver || "N/A"}</td>
                <td>{record.remarks || "-"}</td>
                <td>
                  <div className="inline-actions small">
                    <button
                      className="small-button"
                      type="button"
                      onClick={() => window.print()}
                    >
                      <Printer size={14} /> Print
                    </button>
                    <button
                      className="small-button"
                      type="button"
                      onClick={() =>
                        window.open(
                          pcmsApi.requesterExportUrl("requests"),
                          "_blank",
                        )
                      }
                    >
                      <Download size={14} /> CSV
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="9">No request history found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function RequesterNotifications({ notifications = [] }) {
  return (
    <section className="panel role-panel">
      <PanelHeader
        title="Notification Center"
        subtitle={`${notifications.length} requester workflow notification(s).`}
      />
      <div className="activity-list expanded">
        {notifications.map((notice) => (
          <div key={`${notice.type}-${notice.id}`}>
            <span className="activity-dot" />
            <p>
              <strong>{notice.title}</strong> {notice.message}
            </p>
            <time>
              {notice.created_at
                ? new Date(notice.created_at).toLocaleString()
                : ""}
            </time>
          </div>
        ))}
        {notifications.length === 0 && (
          <p className="empty-state">No requester notifications yet.</p>
        )}
      </div>
    </section>
  );
}

function RequesterAssignedAssets({ assignments = [], onChanged }) {
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [transferTarget, setTransferTarget] = useState(null);
  const [transferUsers, setTransferUsers] = useState([]);
  const [transferDepartments, setTransferDepartments] = useState([]);
  const [transferRecipientsLoading, setTransferRecipientsLoading] =
    useState(false);
  const [transferLoading, setTransferLoading] = useState(false);
  const [transferForm, setTransferForm] = useState({
    to_department_id: "",
    to_custodian_id: "",
    quantity: "1",
    transfer_type: "permanent",
    expected_return_date: "",
    reason: "",
  });
  const [actionTarget, setActionTarget] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionForm, setActionForm] = useState({
    severity: "minor",
    priority: "medium",
    notes: "",
  });

  useEffect(() => {
    if (!transferTarget) return;
    setTransferForm({
      to_department_id: "",
      to_custodian_id: "",
      quantity: String(transferTarget.quantity || 1),
      transfer_type: "permanent",
      expected_return_date: "",
      reason: "",
    });
    setTransferRecipientsLoading(true);
    setError(null);
    Promise.all([pcmsApi.assignmentUsers(), pcmsApi.departments()])
      .then(([users, departments]) => {
        setTransferUsers(Array.isArray(users) ? users : users?.data || []);
        setTransferDepartments(
          Array.isArray(departments) ? departments : departments?.data || [],
        );
      })
      .catch((err) =>
        setError(err.message || "Unable to load transfer recipients."),
      )
      .finally(() => setTransferRecipientsLoading(false));
  }, [transferTarget]);

  const submitTransfer = async (event) => {
    event.preventDefault();
    if (!transferTarget) return;
    setTransferLoading(true);
    setError(null);
    setMessage(null);
    try {
      await pcmsApi.createTransfer({
        asset_id: transferTarget.asset_id,
        ...transferForm,
      });
      setMessage(
        "Transfer request submitted for staff and administrator verification.",
      );
      setTransferTarget(null);
      onChanged?.();
    } catch (err) {
      setError(err.message || "Unable to submit transfer request.");
    } finally {
      setTransferLoading(false);
    }
  };

  const openAssetAction = (assignment, type) => {
    setError(null);
    setActionTarget(assignment);
    setActionType(type);
    setActionForm({ severity: "minor", priority: "medium", notes: "" });
  };

  const submitAssetAction = async (event) => {
    event.preventDefault();
    if (!actionTarget || !actionType || !actionForm.notes.trim()) return;
    setActionLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (actionType === "damage") {
        await pcmsApi.createDamageReport({
          asset_id: actionTarget.asset_id,
          severity: actionForm.severity,
          description: actionForm.notes.trim(),
        });
        setMessage("Damage report submitted.");
      } else {
        await pcmsApi.createMaintenanceRecord({
          asset_id: actionTarget.asset_id,
          type: "requester_reported",
          priority: actionForm.priority,
          notes: actionForm.notes.trim(),
        });
        setMessage("Maintenance request submitted.");
      }
      setActionTarget(null);
      setActionType(null);
      onChanged?.();
    } catch (err) {
      setError(err.message || "Unable to submit asset report.");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <section className="panel role-panel">
      <PanelHeader
        title="My Assigned Assets"
        subtitle="Assigned assets with QR, condition, warranty, and integrated actions."
      />
      <SuccessModal message={message} />
      {error && <div className="form-message error">{error}</div>}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Asset</th>
              <th>QR</th>
              <th>Serial</th>
              <th>Assigned Date</th>
              <th>Department</th>
              <th>Condition</th>
              <th>Warranty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment) => (
              <tr key={assignment.id}>
                <td>
                  <strong>
                    {assignment.asset?.name || `Asset #${assignment.asset_id}`}
                  </strong>
                  <span>
                    {assignment.asset?.property_number || "No property number"}
                  </span>
                </td>
                <td>
                  {assignment.asset?.qr_code_path ? (
                    <img
                      src={assetQrCodeUrl(assignment.asset.qr_code_path)}
                      alt="QR"
                      style={{ width: 42, height: 42, objectFit: "contain" }}
                    />
                  ) : (
                    "N/A"
                  )}
                </td>
                <td>{assignment.asset?.serial_number || "N/A"}</td>
                <td>
                  {assignment.assigned_at
                    ? new Date(assignment.assigned_at).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  {formatDepartment(assignment.asset?.department) ||
                    assignment.assigned_to?.department ||
                    "N/A"}
                </td>
                <td>
                  {assignment.asset?.condition ||
                    assignment.condition_before ||
                    "N/A"}
                </td>
                <td>
                  {assignment.asset?.warranty_until
                    ? new Date(
                        assignment.asset.warranty_until,
                      ).toLocaleDateString()
                    : "N/A"}
                </td>
                <td>
                  <span className="status info">{assignment.status}</span>
                </td>
                <td>
                  <div className="inline-actions small">
                    <button
                      className="small-button"
                      type="button"
                      onClick={() => setTransferTarget(assignment)}
                    >
                      Request Transfer
                    </button>
                    <button
                      className="small-button"
                      type="button"
                      onClick={() => openAssetAction(assignment, "damage")}
                    >
                      Report Damage
                    </button>
                    <button
                      className="small-button"
                      type="button"
                      onClick={() => openAssetAction(assignment, "maintenance")}
                    >
                      Maintenance
                    </button>
                    <button
                      className="small-button"
                      type="button"
                      onClick={() =>
                        window.open(pcmsApi.assignmentExportUrl(), "_blank")
                      }
                    >
                      Download
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr>
                <td colSpan="9">No assigned assets found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {actionTarget && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => (actionLoading ? null : setActionTarget(null))}
        >
          <div
            className="modal-card requester-action-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>
                  {actionType === "damage"
                    ? "Report Asset Damage"
                    : "Request Asset Maintenance"}
                </h3>
                <p>
                  {actionTarget.asset?.name ||
                    actionTarget.item_name ||
                    `Asset #${actionTarget.asset_id}`}
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setActionTarget(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <form className="modal-body" onSubmit={submitAssetAction}>
              {actionType === "damage" ? (
                <label>
                  Severity
                  <select
                    value={actionForm.severity}
                    onChange={(event) =>
                      setActionForm((current) => ({
                        ...current,
                        severity: event.target.value,
                      }))
                    }
                  >
                    <option value="minor">Minor</option>
                    <option value="moderate">Moderate</option>
                    <option value="major">Major</option>
                    <option value="critical">Critical</option>
                  </select>
                </label>
              ) : (
                <label>
                  Priority
                  <select
                    value={actionForm.priority}
                    onChange={(event) =>
                      setActionForm((current) => ({
                        ...current,
                        priority: event.target.value,
                      }))
                    }
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </label>
              )}
              <label>
                {actionType === "damage"
                  ? "Damage Description"
                  : "Maintenance Details"}
                <textarea
                  rows="4"
                  value={actionForm.notes}
                  onChange={(event) =>
                    setActionForm((current) => ({
                      ...current,
                      notes: event.target.value,
                    }))
                  }
                  placeholder={
                    actionType === "damage"
                      ? "Describe the damage or issue."
                      : "Describe the maintenance needed."
                  }
                  required
                />
              </label>
              {error && <div className="form-message error">{error}</div>}
              <div className="modal-footer">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setActionTarget(null)}
                  disabled={actionLoading}
                >
                  Cancel
                </button>
                <button
                  className="primary-button"
                  type="submit"
                  disabled={actionLoading}
                >
                  {actionLoading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {transferTarget && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => (transferLoading ? null : setTransferTarget(null))}
        >
          <div
            className="modal-card requester-transfer-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>Request Asset Transfer</h3>
                <p>
                  Submit this transfer for staff and administrator verification.
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setTransferTarget(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <form className="modal-body" onSubmit={submitTransfer}>
              <div className="form-message info">
                Asset:{" "}
                {transferTarget.asset?.name ||
                  transferTarget.item_name ||
                  `Asset #${transferTarget.asset_id}`}
              </div>
              {transferRecipientsLoading && (
                <div className="form-message info">
                  Loading departments and recipients...
                </div>
              )}
              <label>
                To Department
                <select
                  value={transferForm.to_department_id}
                  onChange={(event) =>
                    setTransferForm((current) => ({
                      ...current,
                      to_department_id: event.target.value,
                    }))
                  }
                  required
                  disabled={transferRecipientsLoading}
                >
                  <option value="">Select department</option>
                  {transferDepartments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                To User
                <select
                  value={transferForm.to_custodian_id}
                  onChange={(event) =>
                    setTransferForm((current) => ({
                      ...current,
                      to_custodian_id: event.target.value,
                    }))
                  }
                  required
                  disabled={transferRecipientsLoading}
                >
                  <option value="">Select recipient</option>
                  {transferUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.full_name ||
                        `${user.first_name || ""} ${user.last_name || ""}`.trim() ||
                        user.email}
                      {user.role ? ` (${user.role})` : ""}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  max={transferTarget.quantity || 1}
                  value={transferForm.quantity}
                  onChange={(event) =>
                    setTransferForm((current) => ({
                      ...current,
                      quantity: event.target.value,
                    }))
                  }
                  required
                />
              </label>
              <label>
                Transfer Type
                <select
                  value={transferForm.transfer_type}
                  onChange={(event) =>
                    setTransferForm((current) => ({
                      ...current,
                      transfer_type: event.target.value,
                      expected_return_date:
                        event.target.value === "temporary"
                          ? current.expected_return_date
                          : "",
                    }))
                  }
                >
                  <option value="permanent">Permanent</option>
                  <option value="temporary">Temporary</option>
                </select>
              </label>
              {transferForm.transfer_type === "temporary" && (
                <label>
                  Expected Return Date
                  <input
                    type="date"
                    min={todayIso}
                    value={transferForm.expected_return_date}
                    onChange={(event) =>
                      setTransferForm((current) => ({
                        ...current,
                        expected_return_date: event.target.value,
                      }))
                    }
                    required
                  />
                </label>
              )}
              <label>
                Reason
                <textarea
                  rows="3"
                  value={transferForm.reason}
                  onChange={(event) =>
                    setTransferForm((current) => ({
                      ...current,
                      reason: event.target.value,
                    }))
                  }
                  required
                />
              </label>
              {error && <div className="form-message error">{error}</div>}
              <div className="modal-footer">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setTransferTarget(null)}
                  disabled={transferLoading}
                >
                  Cancel
                </button>
                <button
                  className="primary-button"
                  type="submit"
                  disabled={
                    transferLoading ||
                    transferRecipientsLoading ||
                    transferUsers.length === 0
                  }
                >
                  {transferLoading
                    ? "Submitting..."
                    : "Submit Transfer Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

function RequesterDownloads() {
  const downloads = [
    ["My Requests", "requests"],
    ["Purchase Orders", "purchase_orders"],
    ["Gate Passes", "gate_passes"],
    ["Assigned Assets", "assigned_assets"],
    ["Transfer Requests", "transfer_requests"],
  ];

  return (
    <section className="panel role-panel">
      <PanelHeader
        title="Download Documents"
        subtitle="Export requester records from integrated PCMS modules."
      />
      <div className="approval-list">
        {downloads.map(([label, type]) => (
          <article className="approval-card" key={type}>
            <div>
              <strong>{label}</strong>
              <p>CSV export from the live module data.</p>
            </div>
            <button
              className="primary-button"
              type="button"
              onClick={() =>
                window.open(pcmsApi.requesterExportUrl(type), "_blank")
              }
            >
              <Download size={16} /> Download
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function AssignmentsPage() {
  const [assignmentsData, setAssignmentsData] = useState([]);
  const [assetsList, setAssetsList] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [createSuccess, setCreateSuccess] = useState(null);
  const [formValues, setFormValues] = useState({
    asset_id: "",
    assigned_to: "",
    due_date: "",
    remarks: "",
  });
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const [assignments, assets, users] = await Promise.allSettled([
          pcmsApi.assignments(),
          pcmsApi.assets(),
          pcmsApi.assignmentUsers(),
        ]);

        if (assignments.status === "fulfilled")
          setAssignmentsData(assignments.value || []);
        if (assets.status === "fulfilled") setAssetsList(assets.value || []);
        if (users.status === "fulfilled") setUsersList(users.value || []);
      } catch (err) {
        // ignore - show empty
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const openCreateDialog = () => {
    setCreateError(null);
    setCreateSuccess(null);
    setFormValues({ asset_id: "", assigned_to: "", due_date: "", remarks: "" });
    setAssetQuery("");
    setShowAssetSuggestions(false);
    setShowCreateDialog(true);
  };

  const closeCreateDialog = () => {
    setShowCreateDialog(false);
    setCreateLoading(false);
    setShowAssetSuggestions(false);
  };

  const updateField = (field, value) =>
    setFormValues((c) => ({ ...c, [field]: value }));

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setCreateError(null);
    setCreateSuccess(null);
    setCreateLoading(true);
    try {
      let selectedAssetId = formValues.asset_id;
      if (!selectedAssetId) {
        const exact = assetsList.find(
          (a) =>
            `${a.name} · ${a.property_number || a.asset_id}` === assetQuery ||
            (a.property_number && a.property_number === assetQuery) ||
            String(a.id) === String(assetQuery),
        );
        if (exact) {
          selectedAssetId = exact.id;
        } else {
          throw new Error("Please select an asset from the suggestions.");
        }
      }

      const payload = {
        asset_id: Number(selectedAssetId) || selectedAssetId,
        asset_unit_ids: [],
        physical_unit_ids: [],
        assigned_to: formValues.assigned_to,
        due_date: formValues.due_date || null,
        remarks: formValues.remarks || null,
      };
      const created = await pcmsApi.createAssignment(payload);
      setAssignmentsData((c) => [created, ...c]);
      setCreateSuccess("Assignment request created.");
      setTimeout(() => closeCreateDialog(), 700);
    } catch (err) {
      setCreateError(err?.message || "Failed to create assignment.");
    } finally {
      setCreateLoading(false);
    }
  };

  return (
    <>
      <WorkflowPage
        title="Asset Assignment"
        icon={UserCheck}
        items={assignmentsData}
        statusLabel="Assigned"
        onPrimary={openCreateDialog}
      />

      {showCreateDialog && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Create Assignment Request</h3>
              <button
                className="icon-button"
                onClick={closeCreateDialog}
                aria-label="Close"
              >
                {" "}
                <X size={18} />{" "}
              </button>
            </div>
            <form className="register-form" onSubmit={handleCreateSubmit}>
              <div className="form-grid">
                <label style={{ position: "relative" }}>
                  Asset
                  <input
                    value={assetQuery}
                    onChange={(ev) => {
                      setAssetQuery(ev.target.value);
                      setShowAssetSuggestions(true);
                      updateField("asset_id", "");
                    }}
                    onFocus={() => setShowAssetSuggestions(true)}
                    onBlur={() =>
                      setTimeout(() => setShowAssetSuggestions(false), 150)
                    }
                    placeholder="Type to search assets..."
                    required
                  />
                  {showAssetSuggestions && (
                    <ul
                      className="suggestions-list"
                      style={{
                        position: "absolute",
                        zIndex: 9999,
                        left: 0,
                        top: "calc(100% + 8px)",
                        width: "100%",
                        maxWidth: 560,
                        maxHeight: "220px",
                        overflow: "auto",
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: 8,
                        padding: 0,
                        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                        listStyle: "none",
                        pointerEvents: "none",
                      }}
                    >
                      {assetsList
                        .filter((a) => {
                          const q = assetQuery.trim().toLowerCase();
                          if (!q) return true;
                          return (
                            (a.name || "").toLowerCase().includes(q) ||
                            (a.property_number || "")
                              .toLowerCase()
                              .includes(q) ||
                            (String(a.asset_id || a.id) || "")
                              .toLowerCase()
                              .includes(q)
                          );
                        })
                        .slice(0, 10)
                        .map((a) => (
                          <li
                            key={a.id}
                            style={{
                              padding: "10px 14px",
                              cursor: "pointer",
                              borderBottom: "1px solid rgba(0,0,0,0.04)",
                              pointerEvents: "auto",
                            }}
                            onMouseDown={(ev) => {
                              ev.preventDefault();
                              updateField("asset_id", a.id);
                              setAssetQuery(
                                `${a.name} · ${a.property_number || a.asset_id}`,
                              );
                              setShowAssetSuggestions(false);
                            }}
                          >
                            <strong style={{ display: "block" }}>
                              {a.name}
                            </strong>
                            <div style={{ fontSize: 12, color: "#666" }}>
                              {a.property_number || a.asset_id} ·{" "}
                              {formatDepartment(a.department) ||
                                a.location ||
                                "PPMO"}
                            </div>
                          </li>
                        ))}
                      {assetsList.filter((a) => {
                        const q = assetQuery.trim().toLowerCase();
                        if (!q) return false;
                        return (
                          (a.name || "").toLowerCase().includes(q) ||
                          (a.property_number || "").toLowerCase().includes(q) ||
                          (String(a.asset_id || a.id) || "")
                            .toLowerCase()
                            .includes(q)
                        );
                      }).length === 0 &&
                        assetQuery.trim() !== "" && (
                          <li
                            style={{
                              padding: "10px 14px",
                              color: "#666",
                              pointerEvents: "auto",
                            }}
                          >
                            No assets found.
                          </li>
                        )}
                    </ul>
                  )}
                </label>
                <label>
                  Assigned To
                  {usersList.length > 0 ? (
                    <select
                      value={formValues.assigned_to}
                      onChange={(ev) =>
                        updateField("assigned_to", ev.target.value)
                      }
                      required
                    >
                      <option value="">Select a user...</option>
                      {usersList.map((user) => (
                        <option key={user.id} value={user.id}>
                          {formatAssignmentUser(user)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      value={formValues.assigned_to}
                      onChange={(ev) =>
                        updateField("assigned_to", ev.target.value)
                      }
                      placeholder="Paste user UUID"
                      required
                    />
                  )}
                </label>
                <label>
                  Due Date
                  <input
                    type="date"
                    value={formValues.due_date}
                    onChange={(ev) => updateField("due_date", ev.target.value)}
                  />
                </label>
                <label className="full-width">
                  Remarks
                  <textarea
                    value={formValues.remarks}
                    onChange={(ev) => updateField("remarks", ev.target.value)}
                    rows={3}
                  />
                </label>
              </div>
              {createError && <div className="alert danger">{createError}</div>}
              <SuccessModal message={createSuccess} />
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeCreateDialog}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={createLoading}
                >
                  {createLoading ? "Creating…" : "Create Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function TransferPage() {
  const [transfers, setTransfers] = useState([]);
  const [dashboard, setDashboard] = useState(null);
  const [assetsList, setAssetsList] = useState([]);
  const [assetUnits, setAssetUnits] = useState([]);
  const [assetHasTrackedUnits, setAssetHasTrackedUnits] = useState(false);
  const [assetUnitsLoading, setAssetUnitsLoading] = useState(false);
  const [assetUnitsError, setAssetUnitsError] = useState("");
  const [departmentsList, setDepartmentsList] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [transferDecision, setTransferDecision] = useState(null);
  const [transferDecisionNotes, setTransferDecisionNotes] = useState("");
  const [transferDecisionReason, setTransferDecisionReason] = useState("");
  const [transferDecisionCustodianId, setTransferDecisionCustodianId] = useState("");
  const [transferDecisionError, setTransferDecisionError] = useState("");
  const [transferDecisionSubmitting, setTransferDecisionSubmitting] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    transfer_type: "",
  });
  const [formData, setFormData] = useState({
    asset_id: "",
    asset_unit_id: "",
    to_department_id: "",
    to_custodian_id: "",
    quantity: "1",
    transfer_type: "permanent",
    expected_return_date: "",
    reason: "",
  });
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [transferScannerOpen, setTransferScannerOpen] = useState(false);
  const [transferScannerError, setTransferScannerError] = useState(null);
  const transferScannerVideoRef = useRef(null);
  const transferScannerCanvasRef = useRef(null);
  const transferScannerFrameRef = useRef(null);
  const [executeDialog, setExecuteDialog] = useState({
    open: false,
    transfer: null,
  });
  const [executeSubmitting, setExecuteSubmitting] = useState(false);
  const [executeError, setExecuteError] = useState("");
  const executeSubmittingRef = useRef(false);
  const [executeValues, setExecuteValues] = useState({
    transfer_date: new Date().toISOString().slice(0, 10),
    actual_quantity: "1",
    condition_before: "good",
    condition_after: "good",
    photo_before: null,
    photo_after: null,
    remarks: "",
  });

  useEffect(() => {
    loadTransfers();
    pcmsApi
      .assets({ limit: 200 })
      .then(setAssetsList)
      .catch(() => {});
    pcmsApi
      .departments()
      .then(setDepartmentsList)
      .catch(() => {});
    pcmsApi
      .assignmentUsers()
      .then(setUsersList)
      .catch(() => {});
  }, []);

  const loadTransfers = async (nextFilters = filters) => {
    try {
      if (transfers.length === 0) setLoading(true);
      const [list, stats] = await Promise.allSettled([
        pcmsApi.fetchTransfers({ ...nextFilters, limit: 200 }),
        pcmsApi.transferDashboard(),
      ]);
      if (list.status === "fulfilled") setTransfers(list.value || []);
      if (stats.status === "fulfilled") setDashboard(stats.value || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useLiveSync(async () => {
    const [list, stats] = await Promise.allSettled([
      pcmsApi.fetchTransfers({ ...filters, limit: 200 }),
      pcmsApi.transferDashboard(),
    ]);
    if (list.status === "fulfilled") setTransfers(list.value || []);
    if (stats.status === "fulfilled") setDashboard(stats.value || null);
  }, { enabled: !showForm && !executeDialog.open && !selectedTransfer });

  const selectedAsset = assetsList.find(
    (asset) => String(asset.id) === String(formData.asset_id),
  );
  const selectedTransferUnit = assetUnits.find(
    (unit) => String(unit.id) === String(formData.asset_unit_id),
  );
  const currentAssetCustodianId =
    selectedTransferUnit?.custodian_id ||
    selectedAsset?.current_holder_id ||
    selectedAsset?.custodian_id;
  const currentAssetCustodian = usersList.find(
    (user) => String(user.id) === String(currentAssetCustodianId),
  );
  const requiresPhysicalUnit =
    assetHasTrackedUnits || Number(selectedAsset?.tracked_units_count || 0) > 0;
  const pendingTransferStatuses = [
    "transfer_requested",
    "pending",
    "department_approved",
    "ready_for_transfer",
    "on_hold",
    "revision_requested",
  ];
  const findPendingTransferForUnit = (unitId) =>
    transfers.find((transfer) => {
      if (
        String(transfer.asset_id) !== String(formData.asset_id) ||
        !pendingTransferStatuses.includes(transfer.status)
      ) {
        return false;
      }
      if (String(transfer.asset_unit_id || "") === String(unitId)) return true;
      return !transfer.asset_unit_id &&
        (!transfer.from_department_id ||
          !transfer.to_department_id ||
          String(transfer.from_department_id) !== String(transfer.to_department_id));
    });
  const isTransferAssetEligible = (asset) => {
    const trackedUnits = Number(asset?.tracked_units_count || 0);
    if (trackedUnits > 0) return Number(asset?.assigned_units_count || 0) > 0;
    return asset?.status === "assigned" || Number(asset?.active_assignments_count || 0) > 0;
  };

  useEffect(() => {
    if (!transferScannerOpen) return undefined;

    let cancelled = false;
    let stream;

    const scanFrame = () => {
      const video = transferScannerVideoRef.current;
      const canvas = transferScannerCanvasRef.current;
      if (!video || !canvas || video.readyState < video.HAVE_ENOUGH_DATA) {
        transferScannerFrameRef.current = requestAnimationFrame(scanFrame);
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const decoded = jsQR(
        context.getImageData(0, 0, canvas.width, canvas.height).data,
        canvas.width,
        canvas.height,
      );

      if (decoded?.data) {
        resolveTransferScan(decoded.data);
        return;
      }

      transferScannerFrameRef.current = requestAnimationFrame(scanFrame);
    };

    const startScanner = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        transferScannerVideoRef.current.srcObject = stream;
        await transferScannerVideoRef.current.play();
        transferScannerFrameRef.current = requestAnimationFrame(scanFrame);
      } catch (error) {
        setTransferScannerError(error?.message || "Camera access is unavailable.");
      }
    };

    startScanner();
    return () => {
      cancelled = true;
      if (transferScannerFrameRef.current) {
        cancelAnimationFrame(transferScannerFrameRef.current);
      }
      stream?.getTracks().forEach((track) => track.stop());
      if (transferScannerVideoRef.current) {
        transferScannerVideoRef.current.srcObject = null;
      }
    };
  }, [transferScannerOpen]);

  useEffect(() => {
    let ignore = false;
    if (!formData.asset_id) {
      setAssetUnits([]);
      setAssetHasTrackedUnits(false);
      setAssetUnitsError("");
      setAssetUnitsLoading(false);
      return;
    }
    setAssetUnitsLoading(true);
    setAssetUnitsError("");
    pcmsApi.assetUnits(formData.asset_id).then((units) => {
      if (!ignore) {
        const records = units || [];
        const assignedUnits = records.filter((unit) => unit.status === "assigned");
        setAssetHasTrackedUnits(records.length > 0);
        setAssetUnits(assignedUnits);
        setFormData((current) => ({
          ...current,
          asset_unit_id: assignedUnits.some((unit) => String(unit.id) === String(current.asset_unit_id))
            ? current.asset_unit_id
            : "",
          quantity: records.length ? "1" : current.quantity,
        }));
      }
    }).catch((err) => {
      if (!ignore) {
        setAssetUnits([]);
        setAssetHasTrackedUnits(false);
        setAssetUnitsError(err?.message || "Unable to load assigned physical units.");
      }
    }).finally(() => {
      if (!ignore) setAssetUnitsLoading(false);
    });
    return () => { ignore = true; };
  }, [formData.asset_id]);

  const selectTransferAsset = (asset) => {
    if (!isTransferAssetEligible(asset)) {
      setError("Select an asset with at least one assigned physical unit.");
      return;
    }
    setFormData((current) => ({ ...current, asset_id: asset.id, asset_unit_id: "" }));
    setAssetUnits([]);
    setAssetHasTrackedUnits(false);
    setAssetUnitsLoading(true);
    setAssetUnitsError("");
    setAssetQuery(`${asset.name} · ${asset.property_number || asset.asset_id}`);
    setShowAssetSuggestions(false);
    setError(null);
  };

  const resolveTransferScan = async (decodedValue) => {
    setTransferScannerError(null);
    try {
      const scannedValue = String(decodedValue || "").trim();
      const matches = assetsList.filter((asset) =>
        [asset.property_number, asset.asset_id, asset.serial_number, asset.name]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase() === scannedValue.toLowerCase()),
      );
      const searchResults = matches.length ? matches : await pcmsApi.assets({ search: scannedValue, limit: 5 });
      const asset = searchResults?.[0];
      if (!asset) {
        setTransferScannerError(`No asset matches the scanned tag: ${scannedValue}`);
        return;
      }
      if (!isTransferAssetEligible(asset)) {
        setTransferScannerError("The scanned asset has no assigned physical unit available for transfer.");
        return;
      }
      selectTransferAsset(asset);
      setTransferScannerOpen(false);
    } catch (error) {
      setTransferScannerError(error?.message || "Unable to resolve the scanned asset.");
    }
  };

  const selectedDestinationDepartment = departmentsList.find(
    (department) => String(department.id) === String(formData.to_department_id),
  );
  const destinationUsers = usersList.filter(
    (user) => user.status === "active" &&
      selectedDestinationDepartment &&
      String(user.department || "").toLowerCase() ===
        String(selectedDestinationDepartment.name || "").toLowerCase(),
  );

  useEffect(() => {
    let ignore = false;
    if (!formData.asset_id) {
      setRecommendations([]);
      return;
    }
    pcmsApi
      .transferRecommendations({
        asset_id: formData.asset_id,
        quantity: formData.quantity || 1,
      })
      .then((items) => {
        if (!ignore) setRecommendations(items || []);
      })
      .catch(() => {
        if (!ignore) setRecommendations([]);
      });
    return () => {
      ignore = true;
    };
  }, [formData.asset_id, formData.quantity]);

  const handleCreateTransfer = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      if (assetUnitsLoading) {
        throw new Error("Assigned physical units are still loading. Please wait and try again.");
      }
      if (assetUnitsError) {
        throw new Error(assetUnitsError);
      }
      if (requiresPhysicalUnit && !formData.asset_unit_id) {
        throw new Error("Select an assigned physical unit to transfer.");
      }
      const pendingTransfer = formData.asset_unit_id
        ? findPendingTransferForUnit(formData.asset_unit_id)
        : null;
      if (pendingTransfer) {
        throw new Error(
          `${assetUnits.find((unit) => String(unit.id) === String(formData.asset_unit_id))?.unit_code || "This physical unit"} already has active transfer ${pendingTransfer.transfer_number || `TR-${pendingTransfer.id}`} (${String(pendingTransfer.status).replaceAll("_", " ")}). Select a different unit or resolve that transfer first.`,
        );
      }
      await pcmsApi.createTransfer(formData);
      setSuccess("Transfer is ready for execution. No approval step is required.");
      setFormData({
        asset_id: "",
        asset_unit_id: "",
        to_department_id: "",
        to_custodian_id: "",
        quantity: "1",
        transfer_type: "permanent",
        expected_return_date: "",
        reason: "",
      });
      setAssetQuery("");
      setRecommendations([]);
      setShowForm(false);
      loadTransfers();
    } catch (err) {
      const errorMessage = err?.message || "Unable to submit this transfer request.";
      try {
        const details = JSON.parse(errorMessage);
        setError(details.userMessage || details.payload?.message || errorMessage);
      } catch {
        setError(errorMessage);
      }
    }
  };

  const openTransferDecision = (action, transfer) => {
    setTransferDecision({ action, transfer });
    setTransferDecisionNotes("");
    setTransferDecisionReason("");
    setTransferDecisionCustodianId(transfer.to_custodian_id || "");
    setTransferDecisionError("");
    setError(null);
    setSuccess(null);
  };

  const closeTransferDecision = () => {
    if (transferDecisionSubmitting) return;
    setTransferDecision(null);
    setTransferDecisionError("");
  };

  const handleTransferDecision = async (event) => {
    event.preventDefault();
    if (!transferDecision?.transfer || transferDecisionSubmitting) return;

    const reason = transferDecisionReason.trim();
    if (transferDecision.action === "reject" && !reason) {
      setTransferDecisionError("Enter a reason before rejecting this transfer.");
      return;
    }

    setTransferDecisionError("");
    setTransferDecisionSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      if (transferDecision.action === "approve") {
        const result = await pcmsApi.approveTransfer(
          transferDecision.transfer.id,
          transferDecisionNotes.trim(),
          transferDecisionCustodianId,
        );
        setSuccess(
          result.status === "ready_for_transfer"
            ? "Transfer is ready for execution."
            : "Department approval recorded.",
        );
      } else {
        await pcmsApi.rejectTransfer(transferDecision.transfer.id, reason);
        setSuccess("Transfer rejected and requester notified.");
      }
      setTransferDecision(null);
      loadTransfers();
    } catch (err) {
      const errorMessage = err.message || "Unable to update this transfer.";
      try {
        const details = JSON.parse(errorMessage);
        setTransferDecisionError(
          details.userMessage || details.payload?.message || errorMessage,
        );
      } catch {
        setTransferDecisionError(errorMessage);
      }
    } finally {
      setTransferDecisionSubmitting(false);
    }
  };

  const handleHoldTransfer = async (transfer) => {
    const reason = window.prompt("Reason for placing this transfer on hold:");
    if (!reason) return;
    setError(null);
    setSuccess(null);
    try {
      await pcmsApi.holdTransfer(transfer.id, reason);
      setSuccess("Transfer placed on hold.");
      loadTransfers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRevisionTransfer = async (transfer) => {
    const reason = window.prompt("Revision or information needed:");
    if (!reason) return;
    setError(null);
    setSuccess(null);
    try {
      await pcmsApi.requestTransferRevision(transfer.id, reason);
      setSuccess("Revision request sent to requester.");
      loadTransfers();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleViewTransfer = async (transfer) => {
    setSelectedTransfer({ ...transfer, _detailsLoading: true, _detailsError: null });
    try {
      const details = await pcmsApi.transfer(transfer.id);
      setSelectedTransfer({
        ...(details.transfer || transfer),
        _details: details,
        _detailsLoading: false,
        _detailsError: null,
      });
    } catch (err) {
      setSelectedTransfer({
        ...transfer,
        _detailsLoading: false,
        _detailsError: err?.message || "Unable to load transfer details.",
      });
    }
  };

  const openExecuteDialog = (transfer) => {
    executeSubmittingRef.current = false;
    setExecuteSubmitting(false);
    setExecuteError("");
    setError(null);
    setExecuteValues({
      transfer_date: new Date().toISOString().slice(0, 10),
      actual_quantity: String(transfer.asset_unit_id ? 1 : transfer.quantity || 1),
      condition_before: transfer.asset?.condition || "good",
      condition_after: transfer.asset?.condition || "good",
      to_custodian_id: transfer.to_custodian_id || "",
      photo_before: null,
      photo_after: null,
      remarks: "",
    });
    setExecuteDialog({ open: true, transfer });
  };

  const handleExecuteSubmit = async (event) => {
    event.preventDefault();
    if (!executeDialog.transfer || executeSubmittingRef.current) return;
    executeSubmittingRef.current = true;
    setExecuteError("");
    setError(null);
    setSuccess(null);
    setExecuteSubmitting(true);
    try {
      const hasPhysicalUnit = Boolean(executeDialog.transfer.asset_unit_id);
      await pcmsApi.executeTransfer(executeDialog.transfer.id, {
        ...executeValues,
        to_custodian_id: executeValues.to_custodian_id || null,
        actual_quantity: hasPhysicalUnit ? 1 : Number(executeValues.actual_quantity || 1),
      });
      setExecuteDialog({ open: false, transfer: null });
      setSuccess("Transfer completed and asset registry updated.");
      loadTransfers();
    } catch (err) {
      const errorMessage = err?.message || "Unable to complete this transfer.";
      let message = errorMessage;
      try {
        const details = JSON.parse(errorMessage);
        message = details.userMessage || details.payload?.message || errorMessage;
      } catch {
        message = errorMessage;
      }
      if (message.toLowerCase().includes("only ready transfers")) {
        message = "This transfer is no longer ready to execute. It may already be completed or its status changed. The transfer list has been refreshed.";
        setExecuteDialog({ open: false, transfer: null });
        setError(message);
        loadTransfers();
      } else {
        setExecuteError(message);
      }
    } finally {
      executeSubmittingRef.current = false;
      setExecuteSubmitting(false);
    }
  };

  const updateFilters = (field, value) => {
    const next = { ...filters, [field]: value };
    setFilters(next);
    loadTransfers(next);
  };

  const stats = dashboard || {
    pending_transfers: transfers.filter((item) =>
      ["transfer_requested", "revision_requested", "pending"].includes(
        item.status,
      ),
    ).length,
    approved: transfers.filter((item) =>
      ["department_approved", "ready_for_transfer", "approved"].includes(
        item.status,
      ),
    ).length,
    completed: transfers.filter((item) => item.status === "transfer_completed")
      .length,
    rejected: transfers.filter((item) => item.status === "rejected").length,
    on_hold: transfers.filter((item) => item.status === "on_hold").length,
    temporary_transfers: transfers.filter(
      (item) => item.transfer_type === "temporary",
    ).length,
  };

  const transferStatusTone = (status) => {
    if (
      ["transfer_completed", "approved", "ready_for_transfer"].includes(status)
    )
      return "success";
    if (["rejected", "cancelled"].includes(status)) return "danger";
    if (["on_hold", "revision_requested"].includes(status)) return "warning";
    return "info";
  };

  const formatTransferDate = (value) => {
    if (!value) return "N/A";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString();
  };

  const printTransfer = (transfer) => {
    const unit = transfer.assetUnit || {};
    const printWindow = window.open("", "_blank", "width=720,height=860");
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>Asset Transfer ${transfer.transfer_number || transfer.id}</title></head>
      <body style="font-family:Arial,sans-serif;padding:32px;color:#111827;">
        <h1 style="font-size:22px;margin:0 0 4px;">Asset Transfer Record</h1>
        <p style="color:#6b7280;">Transfer No.: ${transfer.transfer_number || transfer.id}</p>
        <h2 style="font-size:15px;">Asset Identity</h2>
        <p><strong>${transfer.asset?.name || "Asset"}</strong></p>
        <p>Property Number: ${transfer.asset?.property_number || "N/A"}</p>
        <p>Asset Unit ID: ${transfer.asset_unit_id || unit.id || "N/A"}</p>
        <p>Unit Code: ${unit.unit_code || "N/A"}</p>
        <p>Serial Number: ${unit.serial_number || transfer.asset?.serial_number || "N/A"}</p>
        <p>Quantity: ${transfer.actual_quantity || transfer.quantity || 1}</p>
        <p>From: ${formatDepartment(transfer.from_department) || "N/A"}</p>
        <p>To: ${formatDepartment(transfer.to_department) || "N/A"}</p>
        <p>Transfer Date: ${formatTransferDate(transfer.transfer_date)}</p>
        <p>Status: ${String(transfer.status || "").replaceAll("_", " ")}</p>
        <p>Reason: ${transfer.reason || "N/A"}</p>
        <script>window.print();<\/script>
      </body></html>
    `);
    printWindow.document.close();
  };

  return (
    <ModulePage
      title="Asset Transfer"
      subtitle="Request, review, approve, and execute department-to-department property movement."
      primary="New Transfer"
      icon={Truck}
      onPrimary={() => setShowForm(!showForm)}
      secondaryActions={
        <button
          type="button"
          className="secondary-button"
          onClick={() => window.open(pcmsApi.transferExportUrl(), "_blank")}
        >
          <Download size={16} /> Export CSV
        </button>
      }
      stats={[
        ["Pending", `${stats.pending_transfers || 0}`, ClipboardList],
        ["Approved", `${stats.approved || 0}`, CheckCircle2],
        ["Completed", `${stats.completed || 0}`, PackageCheck],
        ["Rejected", `${stats.rejected || 0}`, X],
        ["On Hold", `${stats.on_hold || 0}`, AlertTriangle],
        ["Temporary", `${stats.temporary_transfers || 0}`, History],
      ]}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-transfer-title"
          onClick={() => setShowForm(false)}
        >
          <div className="modal-card transfer-form-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 id="create-transfer-title">Create Transfer Request</h3>
                <p className="text-muted">Submit a transfer and proceed directly to execution; approval is not required.</p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close transfer request"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateTransfer}>
            <div className="field-row">
              <label>Asset</label>
              <div style={{ position: "relative" }}>
                <div className="maintenance-asset-input-row">
                  <input
                    value={assetQuery}
                    onChange={(e) => {
                      setAssetQuery(e.target.value);
                      setShowAssetSuggestions(true);
                      setFormData((current) => ({
                        ...current,
                        asset_id: "",
                        asset_unit_id: "",
                      }));
                    }}
                    onFocus={() => setShowAssetSuggestions(true)}
                    onBlur={() =>
                      setTimeout(() => setShowAssetSuggestions(false), 150)
                    }
                    placeholder="Type to search assets..."
                    required
                  />
                  <button
                    className="secondary-button maintenance-scan-button"
                    type="button"
                    onClick={() => {
                      setTransferScannerError(null);
                      setTransferScannerOpen(true);
                    }}
                  >
                    <QrCode size={16} /> Scan tag
                  </button>
                </div>
                {showAssetSuggestions && (
                  <ul
                    className="suggestions-list"
                    style={{
                      position: "absolute",
                      zIndex: 9999,
                      left: 0,
                      top: "calc(100% + 8px)",
                      width: "100%",
                      maxWidth: 560,
                      maxHeight: 220,
                      overflow: "auto",
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: 8,
                      padding: 0,
                      boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                      listStyle: "none",
                    }}
                  >
                    {assetsList
                      .filter((a) => isTransferAssetEligible(a))
                      .filter((a) => {
                        const q = assetQuery.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          (a.name || "").toLowerCase().includes(q) ||
                          (a.property_number || "").toLowerCase().includes(q)
                        );
                      })
                      .slice(0, 10)
                      .map((a) => (
                        <li
                          key={a.id}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid rgba(0,0,0,0.04)",
                          }}
                          onMouseDown={(ev) => {
                            ev.preventDefault();
                            selectTransferAsset(a);
                          }}
                        >
                          <strong style={{ display: "block" }}>{a.name}</strong>
                          <div style={{ fontSize: 12, color: "#666" }}>
                            {a.property_number || a.asset_id} · Currently:{" "}
                            {formatDepartment(a.department) || "Unassigned"}
                          </div>
                        </li>
                      ))}
                    {assetsList.filter((a) => isTransferAssetEligible(a)).filter((a) => {
                      const q = assetQuery.trim().toLowerCase();
                      if (!q) return false;
                      return (
                        (a.name || "").toLowerCase().includes(q) ||
                        (a.property_number || "").toLowerCase().includes(q)
                      );
                    }).length === 0 &&
                      assetQuery.trim() !== "" && (
                        <li style={{ padding: "10px 14px", color: "#666" }}>
                          No assigned physical assets found.
                        </li>
                      )}
                  </ul>
                )}
              </div>
            </div>
            <div className="field-row">
              <label>To Department</label>
              <select
                value={formData.to_department_id}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    to_department_id: e.target.value,
                    to_custodian_id: "",
                  })
                }
                required
              >
                <option value="">Select department</option>
                {departmentsList.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field-row">
              <label>Receiving Custodian / Accountable Employee</label>
              <select
                value={formData.to_custodian_id}
                onChange={(e) =>
                  setFormData({ ...formData, to_custodian_id: e.target.value })
                }
                required
              >
                <option value="">Select receiving accountable employee</option>
                {destinationUsers.map((user) => (
                  <option key={user.id} value={user.id}>
                    {formatAssignmentUser(user)}
                  </option>
                ))}
              </select>
              <small>Select the person who will be accountable for the asset in the destination department.</small>
            </div>
            <div className="field-row">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                max={selectedAsset?.quantity || undefined}
                value={formData.quantity}
                onChange={(e) =>
                  setFormData((current) => ({
                    ...current,
                    quantity: e.target.value,
                    asset_unit_id: e.target.value === "1" ? current.asset_unit_id : "",
                  }))
                }
                disabled={requiresPhysicalUnit}
                required
              />
              {requiresPhysicalUnit && <small>Tracked physical units are transferred one at a time.</small>}
            </div>
            {Number(formData.quantity || 1) === 1 && (
              <div className="field-row">
                <label>Physical Unit</label>
                <select
                  value={formData.asset_unit_id || ""}
                  onChange={(e) =>
                    setFormData((current) => ({
                      ...current,
                      asset_unit_id: e.target.value,
                    }))
                  }
                  disabled={!selectedAsset || assetUnitsLoading || assetUnits.length === 0}
                  required={requiresPhysicalUnit}
                >
                  <option value="">
                    {assetUnitsLoading
                      ? "Loading assigned units..."
                      : assetUnits.length
                        ? "Select assigned physical unit"
                        : requiresPhysicalUnit
                          ? "No assigned physical units available"
                          : "No unit records available"}
                  </option>
                  {assetUnits.map((unit) => (
                    <option
                      key={unit.id}
                      value={unit.id}
                      disabled={Boolean(findPendingTransferForUnit(unit.id))}
                    >
                      {unit.unit_code || `Unit ${unit.id}`}
                      {unit.serial_number ? ` - SN ${unit.serial_number}` : ""}
                      {findPendingTransferForUnit(unit.id)
                        ? ` - Pending: ${findPendingTransferForUnit(unit.id).transfer_number || "transfer"}`
                        : ""}
                    </option>
                  ))}
                </select>
                {assetUnitsError && <small className="audit-unit-error" role="alert">{assetUnitsError}</small>}
                {assetUnits.some((unit) => findPendingTransferForUnit(unit.id)) && (
                  <small>Units with a pending transfer are unavailable until that transfer is completed, rejected, or cancelled.</small>
                )}
              </div>
            )}
            <div className="field-row">
              <label>Transfer Type</label>
              <select
                value={formData.transfer_type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    transfer_type: e.target.value,
                    expected_return_date:
                      e.target.value === "temporary"
                        ? formData.expected_return_date
                        : "",
                  })
                }
              >
                <option value="permanent">Permanent</option>
                <option value="temporary">Temporary</option>
              </select>
            </div>
            {formData.transfer_type === "temporary" && (
              <div className="field-row">
                <label>Expected Return Date</label>
                <input
                  type="date"
                  value={formData.expected_return_date}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      expected_return_date: e.target.value,
                    })
                  }
                  required
                />
              </div>
            )}
            <div className="field-row">
              <label>Reason</label>
              <textarea
                value={formData.reason}
                onChange={(e) =>
                  setFormData({ ...formData, reason: e.target.value })
                }
                rows={3}
                required
              />
            </div>
            {selectedAsset && (
              <div className="alert info">
                <strong>{selectedAsset.name}</strong>
                <p style={{ margin: "6px 0 0" }}>
                  Property No.{" "}
                  {selectedAsset.property_number || selectedAsset.asset_id} -
                  Current Department{" "}
                  {formatDepartment(selectedAsset.department) || "Unassigned"} -
                  Quantity {selectedAsset.quantity || 1} - Condition{" "}
                  {selectedAsset.condition || "good"}
                </p>
                <p style={{ margin: "6px 0 0" }}>
                  Current accountable holder:{" "}
                  {formatAssignmentUser(currentAssetCustodian) ||
                    (currentAssetCustodianId ? `Employee record #${currentAssetCustodianId}` : "Not recorded")}
                </p>
                {Number(formData.quantity || 1) === 1 && (
                  <p style={{ margin: "6px 0 0" }}>
                    Physical Unit: {selectedTransferUnit?.unit_code || "Select a unit"} - Custodian:{" "}
                    {formatAssignmentUser(
                      usersList.find((user) => String(user.id) === String(selectedTransferUnit?.custodian_id)),
                    ) || (selectedTransferUnit?.custodian_id ? `Employee record #${selectedTransferUnit.custodian_id}` : "Uses asset holder")}
                  </p>
                )}
              </div>
            )}
            {recommendations.length > 0 && (
              <div className="panel" style={{ marginBottom: 12 }}>
                <PanelHeader
                  title="AI Recommendations"
                  subtitle="Risk signals before submitting this transfer."
                />
                <div className="activity-list expanded">
                  {recommendations.map((item, index) => (
                    <div key={`${item.type}-${index}`}>
                      <span className="activity-dot" />
                      <p>{item.message}</p>
                      <time>{item.severity}</time>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="inline-actions">
              <button className="primary-button" type="submit">
                Submit Request
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setAssetQuery("");
                }}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {transferScannerOpen && (
        <div className="modal-overlay maintenance-scanner-overlay" role="dialog" aria-modal="true" aria-labelledby="transfer-scanner-title">
          <div className="modal-card maintenance-scanner-modal">
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">Asset lookup</p>
                <h3 id="transfer-scanner-title">Scan asset tag</h3>
                <p className="modal-subtitle">Center the QR code inside the camera frame.</p>
              </div>
              <button className="icon-button" type="button" onClick={() => setTransferScannerOpen(false)} aria-label="Close asset scanner">
                <X size={18} />
              </button>
            </div>
            <div className="maintenance-scanner-body">
              <div className="damage-scanner-camera-frame">
                <video ref={transferScannerVideoRef} muted playsInline aria-label="Asset tag camera" />
                <canvas ref={transferScannerCanvasRef} hidden />
                <span className="damage-scanner-guide" aria-hidden="true" />
              </div>
              {transferScannerError && <div className="form-message error">{transferScannerError}</div>}
              <button className="secondary-button" type="button" onClick={() => setTransferScannerOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="data-toolbar">
        <label>
          <Search size={16} />
          <input
            value={filters.search}
            onChange={(event) => updateFilters("search", event.target.value)}
            placeholder="Search transfers..."
          />
        </label>
        <select
          value={filters.status}
          onChange={(event) => updateFilters("status", event.target.value)}
        >
          <option value="">All Status</option>
          <option value="transfer_requested">Requested</option>
          <option value="department_approved">Department Approved</option>
          <option value="ready_for_transfer">Ready for Transfer</option>
          <option value="transfer_completed">Completed</option>
          <option value="revision_requested">Revision Requested</option>
          <option value="on_hold">On Hold</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
          value={filters.transfer_type}
          onChange={(event) =>
            updateFilters("transfer_type", event.target.value)
          }
        >
          <option value="">All Types</option>
          <option value="permanent">Permanent</option>
          <option value="temporary">Temporary</option>
        </select>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Transfer No.</th>
              <th>Asset</th>
              <th>From</th>
              <th>To</th>
              <th>Type / Qty</th>
              <th>Physical Unit</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <TableSkeleton columns={7} rows={5} />
            ) : transfers.length === 0 ? (
              <tr>
                <td colSpan="8">No transfers yet</td>
              </tr>
            ) : (
              transfers.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.transfer_number || `TR-${item.id}`}</strong>
                  </td>
                  <td>
                    <strong>
                      {item.asset?.name || `Asset #${item.asset_id}`}
                    </strong>
                    <span>
                      {item.asset?.property_number || "No property number"}
                    </span>
                  </td>
                  <td>
                    <span>
                      {formatDepartment(item.from_department || item.fromDepartment) ||
                        (item.from_department_id ? `Dept ${item.from_department_id}` : "Not recorded")}
                    </span>
                    <span>Accountable: {formatAssignmentUser(
                      item.from_custodian ||
                      item.fromCustodian ||
                      item.asset_unit?.custodian ||
                      item.assetUnit?.custodian ||
                      item.asset?.current_holder ||
                      item.asset?.currentHolder ||
                      item.asset?.custodian ||
                      {},
                    ) || "Not recorded"}</span>
                  </td>
                  <td>
                    <span>
                      {formatDepartment(item.to_department || item.toDepartment) ||
                        (item.to_department_id ? `Dept ${item.to_department_id}` : "Not recorded")}
                    </span>
                    <span>Accountable: {formatAssignmentUser(item.to_custodian || item.toCustodian || {}) || "Not recorded"}</span>
                  </td>
                  <td>
                    <span>{item.transfer_type || "permanent"}</span>
                    <span>
                      Qty {item.actual_quantity || item.quantity || 1}
                    </span>
                  </td>
                  <td>
                    {item.asset_unit?.unit_code || item.assetUnit?.unit_code ||
                      (item.asset_unit_id ? `Unit record #${item.asset_unit_id}` : "Not linked")}
                    {(item.asset_unit?.serial_number || item.assetUnit?.serial_number) && (
                      <span>SN {item.asset_unit?.serial_number || item.assetUnit?.serial_number}</span>
                    )}
                  </td>
                  <td>
                    <span
                      className={`status ${transferStatusTone(item.status)}`}
                    >
                      {String(item.status || "").replaceAll("_", " ")}
                    </span>
                  </td>
                  <td>
                    <div className="inline-actions small">
                      <button
                        className="small-button transfer-action-button"
                        type="button"
                        onClick={() => handleViewTransfer(item)}
                        title="View transfer"
                        aria-label="View transfer"
                      >
                        <Eye size={14} />
                      </button>
                      {[
                        "pending",
                        "transfer_requested",
                        "department_approved",
                        "on_hold",
                      ].includes(item.status) && (
                        <button
                          className="small-button transfer-action-button"
                          type="button"
                          onClick={() => openTransferDecision("approve", item)}
                          title="Approve transfer"
                          aria-label="Approve transfer"
                        >
                          <CheckCircle2 size={14} />
                        </button>
                      )}
                      {item.status === "ready_for_transfer" && (
                        <button
                          className="small-button transfer-action-button"
                          type="button"
                          onClick={() => openExecuteDialog(item)}
                          title="Execute transfer"
                          aria-label="Execute transfer"
                        >
                          <Truck size={14} />
                        </button>
                      )}
                      {[
                        "transfer_requested",
                        "department_approved",
                        "ready_for_transfer",
                        "on_hold",
                      ].includes(item.status) && (
                        <button
                          className="small-button transfer-action-button"
                          type="button"
                          onClick={() => openTransferDecision("reject", item)}
                          title="Reject transfer"
                          aria-label="Reject transfer"
                        >
                          <X size={14} />
                        </button>
                      )}
                      {["department_approved", "ready_for_transfer"].includes(
                        item.status,
                      ) && (
                        <button
                          className="small-button transfer-action-button"
                          type="button"
                          onClick={() => handleHoldTransfer(item)}
                          title="Place transfer on hold"
                          aria-label="Place transfer on hold"
                        >
                          <AlertTriangle size={14} />
                        </button>
                      )}
                      {[
                        "transfer_requested",
                        "department_approved",
                        "on_hold",
                      ].includes(item.status) && (
                        <button
                          className="small-button transfer-action-button"
                          type="button"
                          onClick={() => handleRevisionTransfer(item)}
                          title="Request revision"
                          aria-label="Request revision"
                        >
                          <Pencil size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {dashboard?.temporary_due?.length > 0 && (
        <div className="panel" style={{ marginTop: 20 }}>
          <PanelHeader
            title="Temporary Transfer Returns"
            subtitle="Temporary transfers due within seven days or already due."
          />
          <div className="activity-list expanded">
            {dashboard.temporary_due.map((item) => (
              <div key={item.id}>
                <span className="activity-dot" />
                <p>
                  {item.transfer_number} -{" "}
                  {item.asset?.name || `Asset #${item.asset_id}`}
                </p>
                <time>Due {formatTransferDate(item.expected_return_date)}</time>
              </div>
            ))}
          </div>
        </div>
      )}

      {transferDecision && (
        <div
          className="modal-overlay transfer-decision-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="transfer-decision-title"
          onClick={closeTransferDecision}
        >
          <form
            className="modal-card transfer-decision-modal"
            onSubmit={handleTransferDecision}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">
                  {transferDecision.action === "approve" ? "Approval review" : "Rejection review"}
                </p>
                <h3 id="transfer-decision-title">
                  {transferDecision.action === "approve" ? "Approve Transfer?" : "Reject Transfer?"}
                </h3>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={closeTransferDecision}
                disabled={transferDecisionSubmitting}
                aria-label="Close transfer review"
              >
                <X size={18} />
              </button>
            </div>

            <div className="transfer-decision-body">
              <p className="transfer-decision-intro">
                {transferDecision.action === "approve"
                  ? "Verify the asset, physical unit, and destination before recording your approval."
                  : "Confirm that you want to reject this transfer. A reason is required and will be recorded."}
              </p>
              <dl className="transfer-decision-summary">
                <div>
                  <dt>Transfer</dt>
                  <dd>{transferDecision.transfer.transfer_number || `TR-${transferDecision.transfer.id}`}</dd>
                </div>
                <div>
                  <dt>Asset</dt>
                  <dd>{transferDecision.transfer.asset?.name || `Asset #${transferDecision.transfer.asset_id}`}</dd>
                </div>
                <div>
                  <dt>Physical Unit</dt>
                  <dd>
                    {transferDecision.transfer.asset_unit?.unit_code ||
                      transferDecision.transfer.assetUnit?.unit_code ||
                      (transferDecision.transfer.asset_unit_id
                        ? `Unit record #${transferDecision.transfer.asset_unit_id}`
                        : "Not linked")}
                  </dd>
                </div>
                <div>
                  <dt>Current Accountable Holder</dt>
                  <dd>
                    {formatAssignmentUser(
                      transferDecision.transfer.from_custodian ||
                        transferDecision.transfer.fromCustodian ||
                        transferDecision.transfer.asset_unit?.custodian ||
                        transferDecision.transfer.assetUnit?.custodian ||
                        transferDecision.transfer.asset?.current_holder ||
                        transferDecision.transfer.asset?.currentHolder ||
                        transferDecision.transfer.asset?.custodian,
                    ) ||
                      (transferDecision.transfer.from_custodian_id
                        ? `Employee record #${transferDecision.transfer.from_custodian_id}`
                        : "Not recorded")}
                  </dd>
                </div>
                <div>
                  <dt>Movement</dt>
                  <dd>
                    {(formatDepartment(transferDecision.transfer.from_department || transferDecision.transfer.fromDepartment) ||
                      `Department #${transferDecision.transfer.from_department_id || "?"}`)}
                    {" → "}
                    {(formatDepartment(transferDecision.transfer.to_department || transferDecision.transfer.toDepartment) ||
                      `Department #${transferDecision.transfer.to_department_id || "?"}`)}
                  </dd>
                </div>
                <div>
                  <dt>Quantity</dt>
                  <dd>{transferDecision.transfer.quantity ?? 1}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>{String(transferDecision.transfer.status || "unknown").replaceAll("_", " ")}</dd>
                </div>
              </dl>

              {transferDecision.action === "approve" && (
                <label className="transfer-decision-field">
                  Receiving Custodian / Accountable Employee <span className="required-field">*</span>
                  <select
                    value={transferDecisionCustodianId}
                    onChange={(event) => setTransferDecisionCustodianId(event.target.value)}
                    required
                    disabled={transferDecisionSubmitting}
                  >
                    <option value="">Select an active employee in the destination department</option>
                    {usersList
                      .filter((user) =>
                        user.status === "active" &&
                        String(user.department || "").trim().toLowerCase() ===
                          String(
                            departmentsList.find(
                              (department) =>
                                String(department.id) ===
                                String(transferDecision.transfer.to_department_id),
                            )?.name || "",
                          ).trim().toLowerCase(),
                      )
                      .map((user) => (
                        <option key={user.id} value={user.id}>
                          {formatAssignmentUser(user)}
                        </option>
                      ))}
                  </select>
                  <small>The selected employee will be recorded as responsible for the asset after the transfer.</small>
                </label>
              )}

              {transferDecision.action === "approve" ? (
                <label className="transfer-decision-field">
                  Approval notes <span>(optional)</span>
                  <textarea
                    value={transferDecisionNotes}
                    onChange={(event) => setTransferDecisionNotes(event.target.value)}
                    rows={3}
                    maxLength={1000}
                    disabled={transferDecisionSubmitting}
                    placeholder="Add notes for the approval record"
                  />
                </label>
              ) : (
                <label className="transfer-decision-field">
                  Rejection reason <span className="required-field">*</span>
                  <textarea
                    value={transferDecisionReason}
                    onChange={(event) => setTransferDecisionReason(event.target.value)}
                    rows={3}
                    maxLength={1000}
                    required
                    disabled={transferDecisionSubmitting}
                    placeholder="Explain why this transfer is being rejected"
                  />
                </label>
              )}

              {transferDecisionError && (
                <div className="alert danger" role="alert">{transferDecisionError}</div>
              )}
            </div>

            <div className="modal-actions transfer-decision-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={closeTransferDecision}
                disabled={transferDecisionSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={transferDecision.action === "approve" ? "primary-button" : "danger-button"}
                disabled={transferDecisionSubmitting}
              >
                {transferDecisionSubmitting
                  ? "Saving..."
                  : transferDecision.action === "approve"
                    ? "Confirm Approval"
                    : "Confirm Rejection"}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedTransfer && (
        <div className="modal-overlay transfer-details-overlay" role="dialog" aria-modal="true" aria-labelledby="transfer-details-title">
          <div className="modal-card transfer-details-modal">
            <div className="modal-header transfer-details-header">
              <div>
                <p className="modal-eyebrow">Asset Movement</p>
                <h3 id="transfer-details-title">Transfer Details</h3>
                <p className="transfer-details-number">{selectedTransfer.transfer_number || `TR-${selectedTransfer.id}`}</p>
              </div>
              <button
                className="icon-button"
                onClick={() => setSelectedTransfer(null)}
                aria-label="Close transfer details"
              >
                <X size={18} />
              </button>
            </div>
            <div className="transfer-details-body">
              {selectedTransfer._detailsLoading ? (
                <div className="transfer-details-state" role="status">Loading transfer details...</div>
              ) : selectedTransfer._detailsError ? (
                <div className="alert danger" role="alert">{selectedTransfer._detailsError}</div>
              ) : (() => {
                const fromDepartment = selectedTransfer.from_department || selectedTransfer.fromDepartment;
                const toDepartment = selectedTransfer.to_department || selectedTransfer.toDepartment;
                const fromCustodian =
                  selectedTransfer.from_custodian ||
                  selectedTransfer.fromCustodian ||
                  selectedTransfer.asset_unit?.custodian ||
                  selectedTransfer.assetUnit?.custodian ||
                  selectedTransfer.asset?.current_holder ||
                  selectedTransfer.asset?.currentHolder ||
                  selectedTransfer.asset?.custodian;
                const toCustodian = selectedTransfer.to_custodian || selectedTransfer.toCustodian;
                const assetUnit = selectedTransfer.asset_unit || selectedTransfer.assetUnit;
                const displayUser = (user) => {
                  const name = formatAssignmentUser(user);
                  return name || "Not recorded";
                };
                const legacyAuditReason = String(selectedTransfer.reason || "").match(
                  /^Physical audit found asset in department (\d+)\.$/,
                );
                const transferReason = legacyAuditReason &&
                  String(legacyAuditReason[1]) === String(toDepartment?.id)
                  ? `Physical audit found asset in ${formatDepartment(toDepartment) || `Department #${legacyAuditReason[1]}`}.`
                  : selectedTransfer.reason || "No reason was provided.";

                return (
                  <>
                    <section className="transfer-details-asset">
                      <div className="transfer-details-asset-icon"><Package size={20} /></div>
                      <div>
                        <span>Asset</span>
                        <h4>{selectedTransfer.asset?.name || `Asset #${selectedTransfer.asset_id}`}</h4>
                        <p>Property No. {selectedTransfer.asset?.property_number || "Not recorded"}</p>
                      </div>
                      <span className={`status ${transferStatusTone(selectedTransfer.status)}`}>
                        {String(selectedTransfer.status || "unknown").replaceAll("_", " ")}
                      </span>
                    </section>

                    <section className="transfer-details-section">
                      <h4>Transfer Information</h4>
                      <div className="transfer-details-grid">
                        <div><span>Transfer Type</span><strong>{String(selectedTransfer.transfer_type || "permanent").replaceAll("_", " ")}</strong></div>
                        <div><span>Requested Quantity</span><strong>{selectedTransfer.quantity ?? 1}</strong></div>
                        {selectedTransfer.actual_quantity !== null && selectedTransfer.actual_quantity !== undefined && (
                          <div><span>Actual Quantity</span><strong>{selectedTransfer.actual_quantity}</strong></div>
                        )}
                        <div><span>Physical Unit</span><strong>{assetUnit?.unit_code || (selectedTransfer.asset_unit_id ? `Unit record #${selectedTransfer.asset_unit_id}` : "Not linked")}</strong></div>
                        <div><span>Serial Number</span><strong>{assetUnit?.serial_number || "Not recorded"}</strong></div>
                        <div><span>Requested</span><strong>{formatTransferDate(selectedTransfer.created_at)}</strong></div>
                        <div><span>Transfer Date</span><strong>{formatTransferDate(selectedTransfer.transfer_date)}</strong></div>
                        {selectedTransfer.transfer_type === "temporary" && (
                          <div><span>Expected Return</span><strong>{formatTransferDate(selectedTransfer.expected_return_date)}</strong></div>
                        )}
                      </div>
                    </section>

                    <section className="transfer-details-section">
                      <h4>Movement</h4>
                      {selectedTransfer.from_department_id &&
                        String(selectedTransfer.from_department_id) === String(selectedTransfer.to_department_id) && (
                          <div className="alert warning transfer-details-no-movement" role="status">
                            Source and destination are the same department; no department change is recorded for this transfer.
                          </div>
                        )}
                      <div className="transfer-details-movement">
                        <div>
                          <span>From Department</span>
                          <strong>{formatDepartment(fromDepartment) || (selectedTransfer.from_department_id ? `Department #${selectedTransfer.from_department_id}` : "Not recorded")}</strong>
                          <small>Releasing custodian: {displayUser(fromCustodian)}</small>
                        </div>
                        <ArrowRight size={18} aria-hidden="true" />
                        <div>
                          <span>To Department</span>
                          <strong>{formatDepartment(toDepartment) || (selectedTransfer.to_department_id ? `Department #${selectedTransfer.to_department_id}` : "Not recorded")}</strong>
                          <small>Receiving custodian: {displayUser(toCustodian)}</small>
                        </div>
                      </div>
                    </section>

                    <section className="transfer-details-section transfer-details-reason">
                      <h4>Reason</h4>
                      <p>{transferReason}</p>
                    </section>

                    {(selectedTransfer._details?.history || []).length > 0 && (
                      <section className="transfer-details-section">
                        <h4>Transfer History</h4>
                        <div className="transfer-details-history">
                          {selectedTransfer._details.history.map((event) => (
                            <div key={event.id}>
                              <span className="transfer-history-dot" />
                              <strong>{String(event.event_type || "update").replaceAll("_", " ")}</strong>
                              <time>{formatTransferDate(event.created_at)}</time>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                  </>
                );
              })()}
            </div>
            <div className="modal-actions transfer-details-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => printTransfer(selectedTransfer)}
                disabled={selectedTransfer._detailsLoading || Boolean(selectedTransfer._detailsError)}
              >
                <Printer size={16} /> Print Transfer
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={() => setSelectedTransfer(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {executeDialog.open && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card wide-modal">
            <div className="modal-header">
              <h3>Execute Transfer</h3>
              <button
                className="icon-button"
                type="button"
                onClick={() =>
                  !executeSubmitting && setExecuteDialog({ open: false, transfer: null })
                }
                disabled={executeSubmitting}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleExecuteSubmit} aria-busy={executeSubmitting}>
              <fieldset className="execute-transfer-fields" disabled={executeSubmitting}>
              <div className="form-grid">
                <label>
                  Transfer Date
                  <input
                    type="date"
                    value={executeValues.transfer_date}
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        transfer_date: e.target.value,
                      }))
                    }
                  />
                </label>
                {executeDialog.transfer?.asset_unit_id ? (
                  <label>
                    Physical Unit
                    <input
                      value={
                        executeDialog.transfer.asset_unit?.unit_code ||
                        executeDialog.transfer.assetUnit?.unit_code ||
                        `Unit ${executeDialog.transfer.asset_unit_id}`
                      }
                      readOnly
                    />
                  </label>
                ) : (
                  <label>
                    Actual Quantity
                    <input
                      type="number"
                      min="1"
                      max={executeDialog.transfer?.quantity || 1}
                      value={executeValues.actual_quantity}
                      onChange={(e) =>
                        setExecuteValues((current) => ({
                          ...current,
                          actual_quantity: e.target.value,
                        }))
                      }
                      required
                    />
                  </label>
                )}
                <label className="full-width">
                  Receiving Custodian / Accountable Employee
                  <select
                    value={executeValues.to_custodian_id}
                    onChange={(event) =>
                      setExecuteValues((current) => ({
                        ...current,
                        to_custodian_id: event.target.value,
                      }))
                    }
                    required
                  >
                    <option value="">Select an active employee in the destination department</option>
                    {usersList
                      .filter((user) =>
                        user.status === "active" &&
                        String(user.department || "").trim().toLowerCase() ===
                          String(
                            departmentsList.find(
                              (department) =>
                                String(department.id) ===
                                String(executeDialog.transfer?.to_department_id),
                            )?.name || "",
                          ).trim().toLowerCase(),
                      )
                      .map((user) => (
                        <option key={user.id} value={user.id}>
                          {formatAssignmentUser(user)}
                        </option>
                      ))}
                  </select>
                  <small>Accountability for the moved asset or physical unit will be assigned to this employee.</small>
                </label>
                <label>
                  Condition Before
                  <select
                    value={executeValues.condition_before}
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        condition_before: e.target.value,
                      }))
                    }
                  >
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="needs_repair">Needs Repair</option>
                    <option value="damaged">Damaged</option>
                    <option value="lost_parts">Lost Parts</option>
                  </select>
                </label>
                <label>
                  Condition After
                  <select
                    value={executeValues.condition_after}
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        condition_after: e.target.value,
                      }))
                    }
                  >
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="needs_repair">Needs Repair</option>
                    <option value="damaged">Damaged</option>
                    <option value="lost_parts">Lost Parts</option>
                  </select>
                </label>
                <label>
                  Photo Before
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        photo_before: e.target.files?.[0] || null,
                      }))
                    }
                  />
                </label>
                <label>
                  Photo After
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        photo_after: e.target.files?.[0] || null,
                      }))
                    }
                  />
                </label>
                <label className="full-width">
                  Remarks
                  <textarea
                    rows={3}
                    value={executeValues.remarks}
                    onChange={(e) =>
                      setExecuteValues((current) => ({
                        ...current,
                        remarks: e.target.value,
                      }))
                    }
                  />
                </label>
              </div>
              </fieldset>
              {executeError && <div className="alert danger execute-transfer-error" role="alert">{executeError}</div>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setExecuteDialog({ open: false, transfer: null })}
                  disabled={executeSubmitting}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-button" disabled={executeSubmitting}>
                  {executeSubmitting ? "Completing Transfer..." : "Complete Transfer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function MaintenancePage({ currentUser }) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [records, setRecords] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [assetsList, setAssetsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingPredictions, setLoadingPredictions] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [assetUnits, setAssetUnits] = useState([]);
  const [assetUnitsLoading, setAssetUnitsLoading] = useState(false);
  const [assetUnitsError, setAssetUnitsError] = useState("");
  const assetUnitsRequestRef = useRef(0);
  const [formData, setFormData] = useState({
    asset_id: "",
    asset_unit_id: "",
    maintenance_type: "",
    description: "",
    scheduled_date: "",
    technician_name: "",
    status: "pending",
  });
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const [maintenanceScannerOpen, setMaintenanceScannerOpen] = useState(false);
  const [maintenanceScannerError, setMaintenanceScannerError] = useState(null);
  const maintenanceScannerVideoRef = useRef(null);
  const maintenanceScannerCanvasRef = useRef(null);
  const maintenanceScannerFrameRef = useRef(null);

  useEffect(() => {
    loadRecords();
    loadPredictions();
    pcmsApi
      .assets({ limit: 200 })
      .then(setAssetsList)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!maintenanceScannerOpen) return undefined;

    let cancelled = false;
    let stream;
    const scanFrame = () => {
      const video = maintenanceScannerVideoRef.current;
      const canvas = maintenanceScannerCanvasRef.current;
      if (!video || !canvas || video.readyState < video.HAVE_ENOUGH_DATA) {
        maintenanceScannerFrameRef.current = requestAnimationFrame(scanFrame);
        return;
      }
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const decoded = jsQR(
        context.getImageData(0, 0, canvas.width, canvas.height).data,
        canvas.width,
        canvas.height,
      );
      if (decoded?.data) {
        resolveMaintenanceScan(decoded.data);
        return;
      }
      maintenanceScannerFrameRef.current = requestAnimationFrame(scanFrame);
    };

    const startScanner = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        maintenanceScannerVideoRef.current.srcObject = stream;
        await maintenanceScannerVideoRef.current.play();
        maintenanceScannerFrameRef.current = requestAnimationFrame(scanFrame);
      } catch (error) {
        setMaintenanceScannerError(error?.message || "Camera access is unavailable.");
      }
    };

    startScanner();
    return () => {
      cancelled = true;
      if (maintenanceScannerFrameRef.current) {
        cancelAnimationFrame(maintenanceScannerFrameRef.current);
      }
      stream?.getTracks().forEach((track) => track.stop());
      if (maintenanceScannerVideoRef.current) {
        maintenanceScannerVideoRef.current.srcObject = null;
      }
    };
  }, [maintenanceScannerOpen]);

  const loadRecords = async () => {
    try {
      if (records.length === 0) setLoading(true);
      const response = await pcmsApi.fetchMaintenanceRecords();
      setRecords(response || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPredictions = async () => {
    try {
      if (predictions.length === 0) setLoadingPredictions(true);
      const response = await pcmsApi.fetchMaintenancePredictions();
      setPredictions(response || []);
    } catch (err) {
      // non-fatal - predictions are a bonus panel, don't block the page on it
    } finally {
      setLoadingPredictions(false);
    }
  };

  useLiveSync(async () => {
    const [recordsResponse, predictionsResponse, assetsResponse] = await Promise.allSettled([
      pcmsApi.fetchMaintenanceRecords(),
      pcmsApi.fetchMaintenancePredictions(),
      pcmsApi.assets({ limit: 200 }),
    ]);
    if (recordsResponse.status === "fulfilled") setRecords(recordsResponse.value || []);
    if (predictionsResponse.status === "fulfilled") setPredictions(predictionsResponse.value || []);
    if (assetsResponse.status === "fulfilled") setAssetsList(assetsResponse.value || []);
  }, { enabled: !showForm && !selectedRecord && !maintenanceScannerOpen });

  const scheduleFromPrediction = (prediction) => {
    setFormData({
      asset_id: String(prediction.asset_id),
      asset_unit_id: "",
      maintenance_type: "preventive",
      description: `Preventive maintenance (projected from ${prediction.avg_interval_days}-day repair pattern).`,
      scheduled_date: "",
      technician_name: "",
      status: "pending",
    });
    setAssetQuery(`${prediction.asset_name} · ${prediction.property_number}`);
    loadAssetUnits(prediction.asset_id);
    setShowForm(true);
  };

  const loadAssetUnits = async (assetId) => {
    const requestId = ++assetUnitsRequestRef.current;
    setAssetUnits([]);
    setAssetUnitsError("");
    if (!assetId) {
      setAssetUnitsLoading(false);
      return;
    }

    setAssetUnitsLoading(true);
    try {
      const response = await pcmsApi.assetUnits(assetId);
      if (requestId === assetUnitsRequestRef.current) {
        setAssetUnits(Array.isArray(response) ? response : response?.data || []);
      }
    } catch (error) {
      if (requestId === assetUnitsRequestRef.current) {
        setAssetUnitsError(error?.message || "Unable to load physical units for this asset.");
      }
    } finally {
      if (requestId === assetUnitsRequestRef.current) {
        setAssetUnitsLoading(false);
      }
    }
  };

  const availableMaintenanceUnits = assetUnits.filter(
    (unit) => String(unit.status || "").toLowerCase() === "available",
  );

  const selectMaintenanceAsset = (asset) => {
    setFormData((current) => ({ ...current, asset_id: asset.id, asset_unit_id: "" }));
    setAssetQuery(`${asset.name} · ${asset.property_number || asset.asset_id}`);
    setShowAssetSuggestions(false);
    loadAssetUnits(asset.id);
  };

  const resolveMaintenanceScan = async (decodedValue) => {
    setMaintenanceScannerError(null);
    try {
      const scannedValue = String(decodedValue || "").trim().toLowerCase();
      const exactMatches = assetsList.filter((asset) =>
        [asset.property_number, asset.asset_id, asset.serial_number, asset.name]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase() === scannedValue),
      );
      const searchResults = exactMatches.length
        ? exactMatches
        : await pcmsApi.assets({ search: decodedValue, limit: 5 });
      const asset = searchResults?.[0];
      if (!asset) {
        setMaintenanceScannerError(`No asset matches the scanned tag: ${decodedValue}`);
        return;
      }
      selectMaintenanceAsset(asset);
      setMaintenanceScannerOpen(false);
    } catch (error) {
      setMaintenanceScannerError(error?.message || "Unable to resolve the scanned asset.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (assetUnitsLoading) {
      setError("Wait for the physical units to finish loading before scheduling maintenance.");
      return;
    }
    if (assetUnitsError) {
      setError(assetUnitsError);
      return;
    }
    if (
      assetUnits.length > 0 &&
      !availableMaintenanceUnits.some((unit) => String(unit.id) === String(formData.asset_unit_id))
    ) {
      setError("Select an available physical unit to schedule maintenance.");
      return;
    }

    try {
      await pcmsApi.createMaintenanceRecord(formData);
      setSuccess("Maintenance record created successfully");
      setFormData({
        asset_id: "",
        asset_unit_id: "",
        maintenance_type: "",
        description: "",
        scheduled_date: "",
        technician_name: "",
        status: "pending",
      });
      setAssetQuery("");
      setAssetUnits([]);
      setShowForm(false);
      loadRecords();
    } catch (err) {
      setError(err.message);
    }
  };

  const formatMaintenanceDate = (value) => {
    if (!value) return "-";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
  };

  const handleMarkComplete = async (id) => {
    try {
      await pcmsApi.updateMaintenanceRecord(id, { status: "completed" });
      setSuccess("Maintenance marked as completed");
      loadRecords();
      loadPredictions();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm("Cancel this maintenance record?")) return;
    try {
      await pcmsApi.deleteMaintenanceRecord(item.id);
      setSuccess("Maintenance record deleted");
      setRecords((current) => current.filter((record) => record.id !== item.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const printRecord = (item) => {
    const printWindow = window.open("", "_blank", "width=800,height=700");
    if (!printWindow) return;
    printWindow.document.write(`
      <html><head><title>Maintenance Record #${item.id}</title></head>
      <body style="font-family:Arial,sans-serif;padding:32px;color:#111827">
        <h1>Maintenance Record #${item.id}</h1>
        <p><strong>Asset:</strong> ${item.asset?.name || `Asset #${item.asset_id}`}</p>
        <p><strong>Property Number:</strong> ${item.asset?.property_number || item.asset_id || "-"}</p>
        <p><strong>Type:</strong> ${item.type || "-"}</p>
        <p><strong>Technician:</strong> ${item.technician || "Unassigned"}</p>
        <p><strong>Scheduled:</strong> ${formatMaintenanceDate(item.scheduled_at)}</p>
        <p><strong>Completed:</strong> ${formatMaintenanceDate(item.completed_at)}</p>
        <p><strong>Status:</strong> ${item.status || "-"}</p>
        <p><strong>Notes:</strong> ${item.notes || "-"}</p>
        <script>window.print();</script>
      </body></html>`);
    printWindow.document.close();
  };

  const downloadRecord = (item) => {
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `maintenance-record-${item.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const canDelete = currentUser?.role === ROLES.SYSTEM_ADMIN;

  return (
    <ModulePage
      title="Maintenance"
      subtitle="Preventive and corrective maintenance scheduling with technician history."
      primary="Schedule Maintenance"
      icon={Wrench}
      onPrimary={() => setShowForm(!showForm)}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div className="modal-overlay maintenance-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="schedule-maintenance-title">
          <div className="modal-card maintenance-modal-card">
            <div className="modal-header maintenance-modal-header">
              <div className="maintenance-modal-heading">
                <span className="maintenance-modal-icon"><Wrench size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Preventive Maintenance</p>
                  <h3 id="schedule-maintenance-title">Schedule maintenance</h3>
                  <p className="modal-subtitle">Plan the next service visit and keep the asset history complete.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close maintenance form">
                <X size={18} />
              </button>
            </div>
            <form className="maintenance-form" onSubmit={handleSubmit}>
              <div className="maintenance-form-grid">
                <div className="field-row maintenance-field asset-field">
              <label>Asset</label>
              <div style={{ position: "relative" }}>
                <input
                  value={assetQuery}
                  onChange={(e) => {
                    setAssetQuery(e.target.value);
                    setShowAssetSuggestions(true);
                    setFormData({ ...formData, asset_id: "" });
                  }}
                  onFocus={() => setShowAssetSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowAssetSuggestions(false), 150)
                  }
                  placeholder="Type to search assets..."
                  required
                />
                {showAssetSuggestions && (
                  <ul
                    className="suggestions-list"
                    style={{
                      position: "absolute",
                      zIndex: 9999,
                      left: 0,
                      top: "calc(100% + 8px)",
                      width: "100%",
                      maxWidth: 560,
                      maxHeight: 220,
                      overflow: "auto",
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: 8,
                      padding: 0,
                      boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                      listStyle: "none",
                    }}
                  >
                    {assetsList
                      .filter((a) => {
                        const q = assetQuery.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          (a.name || "").toLowerCase().includes(q) ||
                          (a.property_number || "").toLowerCase().includes(q)
                        );
                      })
                      .slice(0, 10)
                      .map((a) => (
                        <li
                          key={a.id}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid rgba(0,0,0,0.04)",
                          }}
                          onMouseDown={(ev) => {
                            ev.preventDefault();
                            selectMaintenanceAsset(a);
                          }}
                        >
                          <strong style={{ display: "block" }}>{a.name}</strong>
                          <div style={{ fontSize: 12, color: "#666" }}>
                            {a.property_number || a.asset_id}
                          </div>
                        </li>
                      ))}
                    {assetsList.filter((a) => {
                      const q = assetQuery.trim().toLowerCase();
                      if (!q) return false;
                      return (
                        (a.name || "").toLowerCase().includes(q) ||
                        (a.property_number || "").toLowerCase().includes(q)
                      );
                    }).length === 0 &&
                      assetQuery.trim() !== "" && (
                        <li style={{ padding: "10px 14px", color: "#666" }}>
                          No assets found.
                        </li>
                      )}
                  </ul>
                )}
              </div>
            </div>
            {formData.asset_id && (
            <div className="field-row maintenance-field maintenance-field-wide">
              <label>Physical Unit</label>
              <select
                value={formData.asset_unit_id}
                onChange={(event) =>
                  setFormData((current) => ({ ...current, asset_unit_id: event.target.value }))
                }
                disabled={!formData.asset_id || assetUnitsLoading}
              >
                {assetUnits.length === 0 ? (
                  <option value="">Asset-level maintenance (no tracked units)</option>
                ) : (
                  <option value="">Select an available physical unit</option>
                )}
                {availableMaintenanceUnits.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.unit_code || `Unit ${unit.id}`}
                  </option>
                ))}
              </select>
              <small>
                {assetUnitsLoading
                  ? "Loading physical units..."
                  : assetUnitsError
                    ? assetUnitsError
                    : assetUnits.length === 0
                      ? "No individually tracked units; this schedule applies to the asset."
                      : availableMaintenanceUnits.length > 0
                        ? "Select one available unit. Other units will not be affected."
                        : "This asset has no available physical units to schedule."}
              </small>
            </div>
            )}
            <div className="field-row maintenance-field">
              <label>Maintenance Type</label>
              <select
                value={formData.maintenance_type}
                onChange={(e) =>
                  setFormData({ ...formData, maintenance_type: e.target.value })
                }
                required
              >
                <option value="">Select type</option>
                <option value="preventive">Preventive</option>
                <option value="corrective">Corrective</option>
              </select>
            </div>
            <div className="field-row maintenance-field maintenance-field-wide">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                required
              />
            </div>
            <div className="field-row maintenance-field">
              <label>Scheduled Date</label>
              <input
                type="date"
                min={todayIso}
                value={formData.scheduled_date}
                onChange={(e) =>
                  setFormData({ ...formData, scheduled_date: e.target.value })
                }
                required
              />
            </div>
            <div className="field-row maintenance-field">
              <label>Technician Name</label>
              <input
                value={formData.technician_name}
                onChange={(e) =>
                  setFormData({ ...formData, technician_name: e.target.value })
                }
                required
              />
            </div>
              </div>
            <div className="modal-actions maintenance-modal-actions">
              <button className="primary-button" type="submit">
                Create Record
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setAssetQuery("");
                }}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {maintenanceScannerOpen && (
        <div className="modal-overlay maintenance-scanner-overlay" role="dialog" aria-modal="true" aria-labelledby="maintenance-scanner-title">
          <div className="modal-card maintenance-scanner-modal">
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">Asset lookup</p>
                <h3 id="maintenance-scanner-title">Scan asset tag</h3>
                <p className="modal-subtitle">Center the QR code inside the camera frame.</p>
              </div>
              <button className="icon-button" type="button" onClick={() => setMaintenanceScannerOpen(false)} aria-label="Close asset scanner">
                <X size={18} />
              </button>
            </div>
            <div className="maintenance-scanner-body">
              <div className="damage-scanner-camera-frame">
                <video ref={maintenanceScannerVideoRef} muted playsInline aria-label="Asset tag camera" />
                <canvas ref={maintenanceScannerCanvasRef} hidden />
                <span className="damage-scanner-guide" aria-hidden="true" />
              </div>
              {maintenanceScannerError && <div className="form-message error">{maintenanceScannerError}</div>}
              <button className="secondary-button" type="button" onClick={() => setMaintenanceScannerOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="panel maintenance-prediction-panel">
        <PanelHeader
          title="Predicted Maintenance Due"
          subtitle="Projected from each asset's own repair-interval history"
        />
        {loadingPredictions ? (
          <div className="loading-card">Analyzing repair history…</div>
        ) : predictions.length === 0 ? (
          <p className="small-text">
            No predictions yet — assets need at least 2 completed maintenance
            records before a pattern can be projected.
          </p>
        ) : (
          <div className="alert-list">
            {predictions.map((prediction) => (
              <article className="anomaly-card" key={prediction.asset_id}>
                <div>
                  <strong>{prediction.asset_name}</strong>
                  <p>
                    {prediction.is_overdue
                      ? "Overdue since "
                      : "Projected around "}
                    {new Date(prediction.predicted_date).toLocaleDateString()}{" "}
                    (~{prediction.avg_interval_days}-day repair pattern,{" "}
                    {prediction.sample_size} past records)
                  </p>
                </div>
                <div className="card-actions">
                  <span
                    className={`status ${prediction.is_overdue ? "danger" : "warning"}`}
                  >
                    {prediction.is_overdue
                      ? "Overdue"
                      : `Due in ${prediction.days_until_due}d`}
                  </span>
                  <button
                    className="small-button"
                    onClick={() => scheduleFromPrediction(prediction)}
                  >
                    Schedule Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <div className="loading-card">Loading maintenance records...</div>
      ) : (
        <div className="table-card maintenance-records-table">
          {records.length === 0 ? (
            <div className="maintenance-table-empty">No maintenance records yet</div>
          ) : (
            <div className="maintenance-records-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Asset</th>
                    <th>Property Number</th>
                    <th>Physical Unit</th>
                    <th>Type</th>
                    <th>Priority</th>
                    <th>Technician</th>
                    <th>Scheduled</th>
                    <th>Completed</th>
                    <th>Cost</th>
                    <th>Notes</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((item) => (
                    <tr key={item.id}>
                      <td className="maintenance-asset-cell">
                        <strong>{item.asset?.name || `Asset #${item.asset_id}`}</strong>
                        <span>{item.asset?.brand || ""} {item.asset?.model || ""}</span>
                      </td>
                      <td>{item.asset?.property_number || item.asset_id || "-"}</td>
                      <td>{item.assetUnit?.unit_code || "All units"}</td>
                      <td className="maintenance-capitalize">{item.type || "-"}</td>
                      <td><span className={`status ${item.priority === "critical" ? "danger" : item.priority === "high" ? "warning" : "info"}`}>{item.priority || "-"}</span></td>
                      <td>{item.technician || "Unassigned"}</td>
                      <td>{formatMaintenanceDate(item.scheduled_at)}</td>
                      <td>{formatMaintenanceDate(item.completed_at)}</td>
                      <td>{item.cost === null || item.cost === undefined ? "-" : `PHP ${Number(item.cost).toLocaleString()}`}</td>
                      <td className="maintenance-notes-cell">{item.notes || "-"}</td>
                      <td><span className={`status ${item.status === "completed" ? "success" : item.status === "failed" ? "danger" : "warning"}`}>{String(item.status || "pending").replaceAll("_", " ")}</span></td>
                      <td>
                        <div className="inline-actions small maintenance-actions">
                          <button className="icon-button" type="button" title="View maintenance record" aria-label={`View maintenance record ${item.id}`} onClick={() => setSelectedRecord(item)}>
                            <Eye size={16} />
                          </button>
                          <button className="icon-button" type="button" title="Print maintenance record" aria-label={`Print maintenance record ${item.id}`} onClick={() => printRecord(item)}>
                            <Printer size={16} />
                          </button>
                          <button className="icon-button" type="button" title="Download maintenance record" aria-label={`Download maintenance record ${item.id}`} onClick={() => downloadRecord(item)}>
                            <Download size={16} />
                          </button>
                          {item.status !== "completed" && (
                            <button className="icon-button" type="button" title="Mark maintenance complete" aria-label={`Mark maintenance record ${item.id} complete`} onClick={() => handleMarkComplete(item.id)}>
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                          {canDelete && (
                            <button className="icon-button danger-action" type="button" title="Delete maintenance record" aria-label={`Delete maintenance record ${item.id}`} onClick={() => handleDelete(item)}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {selectedRecord && (
        <div className="modal-overlay maintenance-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="maintenance-record-title">
          <div className="modal-card">
            <div className="modal-header">
              <h3 id="maintenance-record-title">Maintenance Record #{selectedRecord.id}</h3>
              <button className="icon-button" type="button" aria-label="Close" onClick={() => setSelectedRecord(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <p><strong>Asset:</strong> {selectedRecord.asset?.name || `Asset #${selectedRecord.asset_id}`}</p>
              <p><strong>Type:</strong> {selectedRecord.type || "-"}</p>
              <p><strong>Technician:</strong> {selectedRecord.technician || "Unassigned"}</p>
              <p><strong>Scheduled:</strong> {formatMaintenanceDate(selectedRecord.scheduled_at)}</p>
              <p><strong>Status:</strong> {selectedRecord.status || "-"}</p>
              <p><strong>Notes:</strong> {selectedRecord.notes || "-"}</p>
            </div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function DamagePage() {
  const [reports, setReports] = useState([]);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [assetSearch, setAssetSearch] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const [assetUnits, setAssetUnits] = useState([]);
  const [assetUnitsLoading, setAssetUnitsLoading] = useState(false);
  const [assetUnitsError, setAssetUnitsError] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const [pendingStatusAction, setPendingStatusAction] = useState(null);
  const [damageScannerOpen, setDamageScannerOpen] = useState(false);
  const [damageScannerError, setDamageScannerError] = useState(null);
  const damageScannerVideoRef = useRef(null);
  const damageScannerCanvasRef = useRef(null);
  const damageScannerFrameRef = useRef(null);
  const [formData, setFormData] = useState({
    asset_id: "",
    asset_unit_id: "",
    incident_type: "damaged",
    incident_date: new Date().toISOString().slice(0, 10),
    severity: "moderate",
    description: "",
  });

  useEffect(() => {
    loadReports();
    loadAssets();
  }, []);

  useEffect(() => {
    if (!damageScannerOpen) return undefined;

    let cancelled = false;
    let stream;

    const scanFrame = () => {
      const video = damageScannerVideoRef.current;
      const canvas = damageScannerCanvasRef.current;
      if (!video || !canvas || video.readyState < video.HAVE_ENOUGH_DATA) {
        damageScannerFrameRef.current = requestAnimationFrame(scanFrame);
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const decoded = jsQR(
        context.getImageData(0, 0, canvas.width, canvas.height).data,
        canvas.width,
        canvas.height,
      );

      if (decoded?.data) {
        resolveDamageScan(decoded.data);
        return;
      }
      damageScannerFrameRef.current = requestAnimationFrame(scanFrame);
    };

    const startScanner = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        damageScannerVideoRef.current.srcObject = stream;
        await damageScannerVideoRef.current.play();
        damageScannerFrameRef.current = requestAnimationFrame(scanFrame);
      } catch (error) {
        setDamageScannerError(error?.message || "Camera access is unavailable.");
      }
    };

    startScanner();
    return () => {
      cancelled = true;
      if (damageScannerFrameRef.current) {
        cancelAnimationFrame(damageScannerFrameRef.current);
      }
      stream?.getTracks().forEach((track) => track.stop());
      if (damageScannerVideoRef.current) {
        damageScannerVideoRef.current.srcObject = null;
      }
    };
  }, [damageScannerOpen]);

  const loadReports = async () => {
    try {
      if (reports.length === 0) setLoading(true);
      const response = await pcmsApi.fetchDamageReports();
      setReports(response || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadAssets = async () => {
    try {
      const assetList = await pcmsApi.assets({ limit: 200 });
      setAssets(assetList || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useLiveSync(async () => {
    const [reportsResponse, assetsResponse] = await Promise.allSettled([
      pcmsApi.fetchDamageReports(),
      pcmsApi.assets({ limit: 200 }),
    ]);
    if (reportsResponse.status === "fulfilled") setReports(reportsResponse.value || []);
    if (assetsResponse.status === "fulfilled") setAssets(assetsResponse.value || []);
  }, { enabled: !showForm && !selectedReport && !damageScannerOpen });

  const handlePhotoSelect = (file) => {
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const selectDamageAsset = async (asset) => {
    setFormData((current) => ({ ...current, asset_id: asset.id, asset_unit_id: "" }));
    setAssetSearch(`${asset.name} · ${asset.property_number || asset.asset_id}`);
    setShowAssetSuggestions(false);
    setAssetUnits([]);
    setAssetUnitsError("");
    setAssetUnitsLoading(true);
    try {
      setAssetUnits(await pcmsApi.assetUnits(asset.id));
    } catch (error) {
      setAssetUnits([]);
      setAssetUnitsError(error?.message || "Unable to load physical units for this asset.");
    } finally {
      setAssetUnitsLoading(false);
    }
  };

  const resolveDamageScan = async (decodedValue) => {
    setDamageScannerError(null);
    try {
      const scannedValue = String(decodedValue || "").trim();
      const matches = assets.filter((asset) =>
        [asset.property_number, asset.asset_id, asset.serial_number, asset.name]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase() === scannedValue.toLowerCase()),
      );
      const searchResults = matches.length
        ? matches
        : await pcmsApi.assets({ search: scannedValue, limit: 5 });
      const asset = searchResults?.[0];
      if (!asset) {
        setDamageScannerError(`No asset matches the scanned tag: ${scannedValue}`);
        damageScannerFrameRef.current = requestAnimationFrame(() => {});
        return;
      }
      await selectDamageAsset(asset);
      setDamageScannerOpen(false);
    } catch (error) {
      setDamageScannerError(error?.message || "Unable to resolve the scanned asset.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.asset_id) {
      setError("Please select an asset from the search results.");
      return;
    }

    try {
      const submitData = {
        asset_id: parseInt(formData.asset_id),
        asset_unit_id: formData.asset_unit_id || null,
        incident_type: formData.incident_type,
        incident_date: formData.incident_date,
        severity: formData.severity,
        description: formData.description,
      };

      if (photoFile) {
        const formDataWithPhoto = new FormData();
        Object.keys(submitData).forEach((key) => {
          formDataWithPhoto.append(key, submitData[key]);
        });
        formDataWithPhoto.append("photo", photoFile);
        const createdReport = await pcmsApi.createDamageReport(formDataWithPhoto);
        setReports((current) => [createdReport, ...current]);
      } else {
        const createdReport = await pcmsApi.createDamageReport(submitData);
        setReports((current) => [createdReport, ...current]);
      }

      setSuccess("Damage report submitted successfully");
      setFormData({
        asset_id: "",
        asset_unit_id: "",
        incident_type: "damaged",
        incident_date: new Date().toISOString().slice(0, 10),
        severity: "moderate",
        description: "",
      });
      setAssetSearch("");
      setAssetUnits([]);
      setShowAssetSuggestions(false);
      setPhotoFile(null);
      setPhotoPreview(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await pcmsApi.updateDamageReport(id, { status: newStatus });
      setSuccess("Status updated successfully");
      loadReports();
    } catch (err) {
      setError(err.message);
    }
  };

  const requestStatusUpdate = (report, newStatus, actionLabel) => {
    setPendingStatusAction({ report, newStatus, actionLabel });
  };

  const confirmStatusUpdate = async () => {
    if (!pendingStatusAction) return;
    const { report, newStatus } = pendingStatusAction;
    setPendingStatusAction(null);
    await handleUpdateStatus(report.id, newStatus);
  };

  const reportAssetName = (report) =>
    report.asset?.name || `Asset ${report.asset_id}`;

  const reportUnitName = (report) =>
    report.assetUnit?.unit_code || "All physical units";

  const damageReportHtml = (report) => {
    const escapeHtml = (value) =>
      String(value ?? "-")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    return `<!doctype html>
      <html><head><meta charset="utf-8"><title>Damage Report #${escapeHtml(report.id)}</title>
      <style>body{font-family:Arial,sans-serif;color:#172033;margin:40px}h1{margin-bottom:4px}p{line-height:1.5}.meta{display:grid;grid-template-columns:160px 1fr;gap:10px;border-top:1px solid #ddd;padding-top:18px}.label{font-weight:700;color:#526175}.description{white-space:pre-wrap;border:1px solid #ddd;padding:14px;margin-top:20px}</style>
      </head><body><h1>Asset Damage Report</h1><p>Report #${escapeHtml(report.id)}</p>
      <div class="meta"><span class="label">Asset</span><span>${escapeHtml(reportAssetName(report))}</span>
      <span class="label">Property Number</span><span>${escapeHtml(report.asset?.property_number || report.asset_id)}</span>
      <span class="label">Physical Unit</span><span>${escapeHtml(reportUnitName(report))}</span>
      <span class="label">Incident</span><span>${escapeHtml(report.incident_type)}</span>
      <span class="label">Date</span><span>${escapeHtml(report.incident_date)}</span>
      <span class="label">Severity</span><span>${escapeHtml(report.severity)}</span>
      <span class="label">Status</span><span>${escapeHtml(report.status)}</span></div>
      <div class="description"><strong>Description</strong><br>${escapeHtml(report.description)}</div>
      </body></html>`;
  };

  const printDamageReport = (report) => {
    const printWindow = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
    if (!printWindow) return;
    printWindow.document.write(damageReportHtml(report).replace("</body>", "<script>window.print();<\/script></body>"));
    printWindow.document.close();
  };

  const downloadDamageReport = (report) => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([damageReportHtml(report)], { type: "text/html" }));
    link.download = `damage-report-${report.id}.html`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <ModulePage
      title="Damage Reports"
      subtitle="Employee photo reports, severity tracking, and PPMO resolution."
      primary="Report Damage"
      icon={AlertTriangle}
      onPrimary={() => setShowForm(!showForm)}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div className="modal-overlay damage-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="report-damage-title">
          <div className="modal-card damage-modal-card">
            <div className="modal-header damage-modal-header">
              <div className="damage-modal-heading">
                <span className="damage-modal-icon"><AlertTriangle size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Asset Incident</p>
                  <h3 id="report-damage-title">Report an issue</h3>
                  <p className="modal-subtitle">Capture the condition clearly so the asset can be assessed and protected.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close damage report form">
                <X size={18} />
              </button>
            </div>
            <form className="damage-form" onSubmit={handleSubmit}>
              <div className="damage-form-grid">
                <div
                  className="field-row damage-field damage-field-wide"
                  style={{ position: "relative" }}
                >
                  <label>Asset Name</label>
                  <div className="damage-asset-input-row">
                    <input
                      type="search"
                      value={assetSearch}
                      onChange={(e) => {
                        const value = e.target.value;
                        setAssetSearch(value);
                        setShowAssetSuggestions(true);
                        setFormData({ ...formData, asset_id: "" });
                      }}
                      onFocus={() => setShowAssetSuggestions(true)}
                      onBlur={() =>
                        setTimeout(() => setShowAssetSuggestions(false), 150)
                      }
                      placeholder="Search and select an asset"
                      required
                    />
                    <button
                      className="secondary-button damage-scan-button"
                      type="button"
                      onClick={() => {
                        setDamageScannerError(null);
                        setDamageScannerOpen(true);
                      }}
                    >
                      <QrCode size={16} /> Scan tag
                    </button>
                  </div>
                  {showAssetSuggestions && (
                    <ul
                      className="suggestions-list"
                      style={{
                        position: "absolute",
                        zIndex: 9999,
                        left: 0,
                        top: "calc(100% + 8px)",
                        width: "100%",
                        maxHeight: "220px",
                        overflow: "auto",
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: 8,
                        padding: 0,
                        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                        listStyle: "none",
                        pointerEvents: "none",
                      }}
                    >
                      {assets
                        .filter((asset) => {
                          const query = assetSearch.trim().toLowerCase();
                          if (!query) return true;
                          return (
                            (asset.name || "").toLowerCase().includes(query) ||
                            String(asset.property_number || "")
                              .toLowerCase()
                              .includes(query) ||
                            String(asset.asset_id || asset.id)
                              .toLowerCase()
                              .includes(query)
                          );
                        })
                        .slice(0, 10)
                        .map((asset) => (
                          <li
                            key={asset.id}
                            style={{
                              padding: "10px 14px",
                              cursor: "pointer",
                              borderBottom: "1px solid rgba(0,0,0,0.04)",
                              pointerEvents: "auto",
                            }}
                            onMouseDown={(event) => {
                              event.preventDefault();
                              selectDamageAsset(asset);
                            }}
                          >
                            <strong style={{ display: "block" }}>
                              {asset.name}
                            </strong>
                            <div style={{ fontSize: 12, color: "#666" }}>
                              {asset.property_number || asset.asset_id} · {formatDepartment(asset.department) || asset.location || "PPMO"}
                            </div>
                          </li>
                        ))}
                      {assets.filter((asset) => {
                        const query = assetSearch.trim().toLowerCase();
                        if (!query) return false;
                        return (
                          (asset.name || "").toLowerCase().includes(query) ||
                          String(asset.property_number || "")
                            .toLowerCase()
                            .includes(query) ||
                          String(asset.asset_id || asset.id)
                            .toLowerCase()
                            .includes(query)
                        );
                      }).length === 0 && assetSearch.trim() !== "" && (
                        <li
                          style={{
                            padding: "10px 14px",
                            color: "#666",
                            pointerEvents: "auto",
                          }}
                        >
                          No assets found.
                        </li>
                      )}
                    </ul>
                  )}
                </div>
                <div className="field-row damage-field damage-field-wide">
                  <label>Physical Unit</label>
                  <select
                    value={formData.asset_unit_id}
                    onChange={(event) =>
                      setFormData({ ...formData, asset_unit_id: event.target.value })
                    }
                    disabled={!formData.asset_id || assetUnitsLoading}
                  >
                    <option value="">All physical units</option>
                    {assetUnits.map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.unit_code || `Unit ${unit.id}`} · {unit.status || "available"}
                      </option>
                    ))}
                  </select>
                  <small>
                    {assetUnitsLoading
                      ? "Loading physical units..."
                      : assetUnitsError
                        ? assetUnitsError
                      : assetUnits.length > 0
                        ? "Choose a unit to report an issue for one physical item."
                          : "No individually tracked units; this report applies to the asset."}
                  </small>
                </div>
                <div className="field-row damage-field damage-field-wide">
                  <label>Evidence photo <span className="field-optional">Optional</span></label>
                  <div className="damage-upload-row">
                    <div className={`photo-upload ${photoPreview ? "has-preview" : ""}`}>
                      {photoPreview ? <img src={photoPreview} alt="Damage preview" /> : <><Camera size={24} /><span>Attach a clear photo</span></>}
                    </div>
                    <label className="secondary-button upload-button">
                      <Camera size={16} /> {photoPreview ? "Replace photo" : "Choose photo"}
                      <input type="file" accept="image/*" onChange={(e) => handlePhotoSelect(e.target.files?.[0])} hidden />
                    </label>
                  </div>
                </div>
            <div className="field-row damage-field">
              <label>Incident Type</label>
              <select
                value={formData.incident_type}
                onChange={(e) =>
                  setFormData({ ...formData, incident_type: e.target.value })
                }
                required
              >
                <option value="damaged">Damaged</option>
                <option value="lost">Lost</option>
                <option value="unserviceable">Unserviceable</option>
              </select>
            </div>
            <div className="field-row damage-field">
              <label>Incident Date</label>
              <input
                type="date"
                value={formData.incident_date}
                onChange={(e) =>
                  setFormData({ ...formData, incident_date: e.target.value })
                }
                required
              />
            </div>
            <div className="field-row damage-field">
              <label>Severity</label>
              <select
                value={formData.severity}
                onChange={(e) =>
                  setFormData({ ...formData, severity: e.target.value })
                }
                required
              >
                <option value="minor">Minor</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div className="field-row damage-field damage-field-wide">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                required
              />
            </div>
              </div>
            <div className="modal-actions damage-modal-actions">
              <button className="primary-button" type="submit">
                Submit Report
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {damageScannerOpen && (
        <div className="modal-overlay damage-scanner-overlay" role="dialog" aria-modal="true" aria-labelledby="damage-scanner-title">
          <div className="modal-card damage-scanner-modal">
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">Asset lookup</p>
                <h3 id="damage-scanner-title">Scan asset tag</h3>
                <p className="modal-subtitle">Center the QR code inside the camera frame.</p>
              </div>
              <button className="icon-button" type="button" onClick={() => setDamageScannerOpen(false)} aria-label="Close asset scanner">
                <X size={18} />
              </button>
            </div>
            <div className="damage-scanner-body">
              <div className="damage-scanner-camera-frame">
                <video ref={damageScannerVideoRef} muted playsInline aria-label="Asset tag camera" />
                <canvas ref={damageScannerCanvasRef} hidden />
                <span className="damage-scanner-guide" aria-hidden="true" />
              </div>
              {damageScannerError && <div className="form-message error">{damageScannerError}</div>}
              <button className="secondary-button" type="button" onClick={() => setDamageScannerOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-card">Loading damage reports...</div>
      ) : (
        <div className="table-card damage-reports-table" style={{ overflowX: "auto" }}>
          <table>
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Physical Unit</th>
                  <th>Incident</th>
                  <th>Date</th>
                  <th>Severity</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ padding: 16, textAlign: "center" }}>
                      No damage reports yet
                    </td>
                  </tr>
                ) : reports.map((report) => (
                  <tr key={report.id}>
                    <td>
                      <strong>{report.asset?.name || `Asset ${report.asset_id}`}</strong>
                      <span>{report.asset?.property_number || report.asset_id}</span>
                    </td>
                    <td>{report.assetUnit?.unit_code || "All units"}</td>
                    <td>{report.incident_type}</td>
                    <td>{report.incident_date || "-"}</td>
                    <td>{report.severity}</td>
                    <td>{report.description}</td>
                    <td>
                      <span
                        className={`status ${["repaired", "disposed"].includes(report.status) ? "success" : report.status === "under_repair" ? "warning" : "info"}`}
                      >
                        {report.status}
                      </span>
                    </td>
                    <td>
                      <div className="inline-actions small">
                        <button className="icon-button" type="button" title="View damage report" aria-label="View damage report" onClick={() => setSelectedReport(report)}>
                          <Eye size={15} />
                        </button>
                        <button className="icon-button" type="button" title="Print damage report" aria-label="Print damage report" onClick={() => printDamageReport(report)}>
                          <Printer size={15} />
                        </button>
                        <button className="icon-button" type="button" title="Download damage report" aria-label="Download damage report" onClick={() => downloadDamageReport(report)}>
                          <Download size={15} />
                        </button>
                        {report.status === "submitted" && (
                          <button className="icon-button damage-action-review" type="button" title="Review damage report" aria-label="Review damage report" onClick={() => requestStatusUpdate(report, "in_review", "Review")}> 
                            <ClipboardCheck size={15} />
                          </button>
                        )}
                        {report.status === "in_review" && (
                          <>
                            <button className="icon-button damage-action-repair" type="button" title="Start repair" aria-label="Start repair" onClick={() => requestStatusUpdate(report, "under_repair", "Start repair")}>
                              <Wrench size={15} />
                            </button>
                            <button className="icon-button damage-action-lost" type="button" title="Declare lost" aria-label="Declare lost" onClick={() => requestStatusUpdate(report, "declared_lost", "Declare lost")}>
                              <Archive size={15} />
                            </button>
                            <button className="icon-button damage-action-unserviceable" type="button" title="Declare unserviceable" aria-label="Declare unserviceable" onClick={() => requestStatusUpdate(report, "declared_unserviceable", "Declare unserviceable")}>
                              <Shield size={15} />
                            </button>
                          </>
                        )}
                        {report.status === "under_repair" && (
                          <button className="icon-button damage-action-success" type="button" title="Mark repaired" aria-label="Mark repaired" onClick={() => requestStatusUpdate(report, "repaired", "Mark repaired")}>
                            <CheckCircle2 size={15} />
                          </button>
                        )}
                        {report.status === "declared_unserviceable" && (
                          <button className="icon-button damage-action-danger" type="button" title="Record disposal" aria-label="Record disposal" onClick={() => requestStatusUpdate(report, "disposed", "Record disposal")}>
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
          </table>
        </div>
      )}

      {selectedReport && (
        <div className="modal-overlay damage-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="damage-report-details-title">
          <div className="modal-card">
            <div className="modal-header">
              <h3 id="damage-report-details-title">Damage Report Details</h3>
              <button className="icon-button" type="button" onClick={() => setSelectedReport(null)} aria-label="Close damage report details">
                <X size={18} />
              </button>
            </div>
            <div className="asset-description-card">
              <p><strong>Asset:</strong> {reportAssetName(selectedReport)}</p>
              <p><strong>Property Number:</strong> {selectedReport.asset?.property_number || selectedReport.asset_id}</p>
              <p><strong>Physical Unit:</strong> {reportUnitName(selectedReport)}</p>
              <p><strong>Incident:</strong> {selectedReport.incident_type}</p>
              <p><strong>Date:</strong> {selectedReport.incident_date || "-"}</p>
              <p><strong>Severity:</strong> {selectedReport.severity}</p>
              <p><strong>Status:</strong> {selectedReport.status}</p>
              <p><strong>Description:</strong> {selectedReport.description}</p>
            </div>
            <div className="modal-actions">
              <button className="secondary-button" type="button" onClick={() => printDamageReport(selectedReport)}><Printer size={16} /> Print</button>
              <button className="primary-button" type="button" onClick={() => downloadDamageReport(selectedReport)}><Download size={16} /> Download</button>
            </div>
          </div>
        </div>
      )}

      {pendingStatusAction && (
        <div className="modal-overlay damage-verification-overlay" role="dialog" aria-modal="true" aria-labelledby="damage-verification-title">
          <div className="modal-card damage-verification-modal">
            <div className="damage-verification-icon"><Shield size={22} /></div>
            <p className="modal-eyebrow">Verify status change</p>
            <h3 id="damage-verification-title">{pendingStatusAction.actionLabel}?</h3>
            <p className="damage-verification-copy">
              Confirm this action for <strong>{reportAssetName(pendingStatusAction.report)}</strong>.
            </p>
            <div className="modal-actions">
              <button className="secondary-button" type="button" onClick={() => setPendingStatusAction(null)}>Cancel</button>
              <button className="primary-button" type="button" onClick={confirmStatusUpdate}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function SuppliesPage({ currentUser }) {
  const canDeleteRecords = currentUser?.role === ROLES.SYSTEM_ADMIN;
  const [supplies, setSupplies] = useState([]);
  const [supplyRequests, setSupplyRequests] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestsLoading, setRequestsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showMovement, setShowMovement] = useState(false);
  const [showSupplyHistory, setShowSupplyHistory] = useState(false);
  const [supplyHistory, setSupplyHistory] = useState([]);
  const [supplyHistoryLoading, setSupplyHistoryLoading] = useState(false);
  const [supplyHistoryError, setSupplyHistoryError] = useState(null);
  const [addSaving, setAddSaving] = useState(false);
  const [movementSaving, setMovementSaving] = useState(false);
  const [requestDetails, setRequestDetails] = useState(null);
  const [releaseRequest, setReleaseRequest] = useState(null);
  const [releaseQuantity, setReleaseQuantity] = useState(0);
  const [releaseDepartmentId, setReleaseDepartmentId] = useState("");
  const [releaseSaving, setReleaseSaving] = useState(false);
  const [printingSupplyRequests, setPrintingSupplyRequests] = useState(false);
  const [requestFilters, setRequestFilters] = useState({
    search: "",
    status: "",
    department_id: "",
  });
  const [selectedDepartmentId, setSelectedDepartmentId] = useState("");
  const [addDepartmentId, setAddDepartmentId] = useState("");
  const [movementDepartmentId, setMovementDepartmentId] = useState("");
  const [generatedSupplySku, setGeneratedSupplySku] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    area: "",
    unit: "piece",
    customUnit: "",
    category: "",
    quantity: 0,
    minimum_quantity: 0,
    supplier_id: "",
    unit_price: 0,
    description: "",
  });
  const [movementData, setMovementData] = useState({
    supply_id: "",
    movement_type: "in",
    quantity: 0,
    write_off_category: "",
    notes: "",
    reference_no: "",
    supplier_source: "",
    date: new Date().toISOString().slice(0, 10),
  });
  const [supplyQuery, setSupplyQuery] = useState("");
  const [showSupplySuggestions, setShowSupplySuggestions] = useState(false);

  // NEW: edit/delete state
  const [editingSupply, setEditingSupply] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: "",
    sku: "",
    unit: "piece",
    customUnit: "",
    category: "",
    department_id: "",
    minimum_stock: 0,
    unit_price: 0,
  });
  const [editSaving, setEditSaving] = useState(false);
  const [deletingSupply, setDeletingSupply] = useState(null);
  const [deleteSaving, setDeleteSaving] = useState(false);

  useEffect(() => {
    // Inventory is deliberately empty until a department is selected.
    // This prevents a cross-department/general supplies table from appearing.
    setSupplies([]);
    setLoading(false);
    loadSupplyRequests({ ...requestFilters, department_id: "" });
    pcmsApi
      .departments()
      .then(setDepartments)
      .catch(() => {});
    loadAllocations("");
  }, []);

  useEffect(() => {
    if (!printingSupplyRequests) return undefined;
    const printFrame = window.requestAnimationFrame(() => window.print());
    const finishPrinting = () => setPrintingSupplyRequests(false);
    window.addEventListener("afterprint", finishPrinting);
    return () => {
      window.cancelAnimationFrame(printFrame);
      window.removeEventListener("afterprint", finishPrinting);
    };
  }, [printingSupplyRequests]);

  const loadSupplies = async (departmentId = selectedDepartmentId) => {
    if (!departmentId) {
      setSupplies([]);
      setLoading(false);
      return;
    }

    try {
      if (supplies.length === 0) setLoading(true);
      const response = await pcmsApi.fetchSupplies({
        department_id: departmentId,
      });
      setSupplies(response || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadSupplyRequests = async (filters = requestFilters) => {
    try {
      setRequestsLoading(true);
      const requests = await pcmsApi.fetchSupplyRequestQueue({
        limit: 200,
        ...filters,
      });
      setSupplyRequests(requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setRequestsLoading(false);
    }
  };

  const loadAllocations = async (
    departmentId = requestFilters.department_id,
  ) => {
    try {
      const movements = await pcmsApi.fetchStockMovements({
        limit: 200,
        department_id: departmentId,
        movement_type: "out",
      });
      setAllocations(movements || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const openSupplyHistory = async () => {
    if (!selectedDepartmentId) {
      setError("Select a department to view its supply history.");
      return;
    }

    setShowSupplyHistory(true);
    setSupplyHistoryLoading(true);
    setSupplyHistoryError(null);

    try {
      const history = await pcmsApi.fetchSupplyHistory({
        department_id: selectedDepartmentId,
        limit: 100,
      });
      setSupplyHistory(history);
    } catch (err) {
      setSupplyHistoryError(err.message || "Unable to load supply history.");
    } finally {
      setSupplyHistoryLoading(false);
    }
  };

  useLiveSync(async () => {
    const [suppliesResponse, requestsResponse, movementsResponse] = await Promise.allSettled([
      selectedDepartmentId
        ? pcmsApi.fetchSupplies({ department_id: selectedDepartmentId })
        : Promise.resolve([]),
      pcmsApi.fetchSupplyRequestQueue({ limit: 200, ...requestFilters }),
      pcmsApi.fetchStockMovements({
        limit: 200,
        department_id: requestFilters.department_id,
        movement_type: "out",
      }),
    ]);
    if (suppliesResponse.status === "fulfilled") setSupplies(suppliesResponse.value || []);
    if (requestsResponse.status === "fulfilled") setSupplyRequests(requestsResponse.value || []);
    if (movementsResponse.status === "fulfilled") setAllocations(movementsResponse.value || []);
  }, { enabled: !showForm && !showMovement && !editingSupply && !deletingSupply });

  const handleAddSupply = async (e) => {
    e.preventDefault();
    setAddSaving(true);
    setError(null);
    try {
      if (!addDepartmentId) throw new Error("Select a department first.");
      const response = await pcmsApi.createSupply({
        ...formData,
        unit: formData.unit === "other" ? formData.customUnit.trim() : formData.unit,
        department_id: addDepartmentId,
      });
      setGeneratedSupplySku(response?.sku || "");
      setSelectedDepartmentId(addDepartmentId);
      setRequestFilters((current) => ({
        ...current,
        department_id: addDepartmentId,
      }));
      setSuccess(
        response?.sku
          ? `Supply added successfully. SKU: ${response.sku}`
          : "Supply added successfully",
      );
      setFormData({
        area: "",
        unit: "piece",
        customUnit: "",
        category: "",
        quantity: 0,
        minimum_quantity: 0,
        supplier_id: "",
        unit_price: 0,
        description: "",
      });
      setShowForm(false);
      await Promise.all([
        loadSupplies(addDepartmentId),
        loadSupplyRequests({
          ...requestFilters,
          department_id: addDepartmentId,
        }),
        loadAllocations(addDepartmentId),
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setAddSaving(false);
    }
  };

  const openAddSupplyForm = () => {
    if (!selectedDepartmentId) {
      setError("Select a department first.");
      return;
    }
    setError(null);
    setAddDepartmentId(selectedDepartmentId);
    setGeneratedSupplySku("");
    setShowForm(true);
  };

  const openMovementForm = (type) => {
    if (!selectedDepartmentId) {
      setError("Select a department first.");
      return;
    }
    setMovementDepartmentId(selectedDepartmentId);
    setMovementData({
      supply_id: "",
      movement_type: type,
      quantity: 0,
      write_off_category: "",
      notes: "",
      reference_no: "",
      supplier_source: "",
      date: new Date().toISOString().slice(0, 10),
    });
    setSupplyQuery("");
    setShowMovement(true);
  };

  const handleRecordMovement = async (e) => {
    e.preventDefault();
    setMovementSaving(true);
    setError(null);
    try {
      if (!movementDepartmentId) throw new Error("Select a department first.");
      const selectedSupply = supplies.find(
        (item) => String(item.id) === String(movementData.supply_id),
      );
      if (!selectedSupply || Number(movementData.quantity) <= 0)
        throw new Error(
          "Select a supply and enter a quantity greater than zero.",
        );
      if (
        movementData.movement_type === "write_off" &&
        !movementData.write_off_category
      )
        throw new Error("Select a write-off category.");
      await pcmsApi.recordStockMovement({
        ...movementData,
        department_id: movementDepartmentId,
        notes: [
          movementData.reference_no,
          movementData.supplier_source,
          movementData.notes,
        ]
          .filter(Boolean)
          .join(" · "),
      });
      setSuccess("Stock movement recorded successfully");
      setMovementData({
        supply_id: "",
        movement_type: "in",
        quantity: 0,
        write_off_category: "",
        notes: "",
      });
      setSupplyQuery("");
      setShowMovement(false);
      await Promise.all([
        loadSupplies(movementDepartmentId),
        loadSupplyRequests({
          ...requestFilters,
          department_id: movementDepartmentId,
        }),
        loadAllocations(movementDepartmentId),
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setMovementSaving(false);
    }
  };

  const supplyLine = (request) =>
    (request?.line_items || []).find(
      (item) => (item.source_type || item.type) === "supply",
    );
  const requestSupply = (request) => {
    const line = supplyLine(request) || {};
    return (
      request?.supply ||
      supplies.find((item) => String(item.id) === String(line.source_id)) || {
        id: line.source_id,
        name: line.item || line.particular || "Supply",
        stock: 0,
        sku: line.source_ref || "N/A",
      }
    );
  };
  const requestQuantities = (request) => {
    const line = supplyLine(request) || {};
    const requested = Number(
      line.requested_qty ?? line.qty ?? line.quantity ?? 0,
    );
    const approved = Number(
      line.approved_qty ?? line.approved_quantity ?? requested,
    );
    const released = Number(line.released_qty ?? 0);
    return {
      requested,
      approved,
      released,
      remaining: Math.max(0, approved - released),
    };
  };
  const requestStatus = (request) => {
    const quantities = requestQuantities(request);
    if (request.queue_status === "cancelled" || request.status === "cancelled")
      return "Cancelled";
    if (request.queue_status === "rejected" || request.status === "rejected")
      return "Rejected";
    if (request.queue_status === "released") return "Released";
    if (request.queue_status === "partially_released")
      return "Partially Released";
    if (quantities.remaining === 0 && quantities.approved > 0)
      return "Released";
    if (quantities.released > 0) return "Partially Released";
    return request.queue_status === "approved" || request.status === "approved"
      ? "Approved"
      : "Pending";
  };
  const visibleSupplies = selectedDepartmentId
    ? supplies.filter(
        (supply) =>
          String(supply.department_id) === String(selectedDepartmentId),
      )
    : [];
  const handleReleaseRequest = async (event) => {
    event.preventDefault();
    const quantities = requestQuantities(releaseRequest);
    const supply = requestSupply(releaseRequest);
    const quantity = Number(releaseQuantity);
    if (
      !releaseDepartmentId ||
      String(releaseDepartmentId) !== String(releaseRequest.department_id)
    ) {
      setError("Select the request department before releasing supplies.");
      return;
    }
    if (
      quantity <= 0 ||
      quantity > quantities.remaining ||
      quantity > Number(supply.stock || 0)
    ) {
      setError(
        "Release quantity must be greater than zero and within both available stock and approved remaining quantity.",
      );
      return;
    }
    setReleaseSaving(true);
    setError(null);
    try {
      await pcmsApi.releaseSupplyRequest(
        releaseRequest.request_id || releaseRequest.id,
        { supply_id: supply.id, quantity },
      );
      setSuccess("Supply release recorded successfully.");
      setReleaseRequest(null);
      await Promise.all([
        loadSupplies(selectedDepartmentId),
        loadSupplyRequests({
          ...requestFilters,
          department_id: selectedDepartmentId,
        }),
        loadAllocations(selectedDepartmentId),
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setReleaseSaving(false);
    }
  };

  const handleExport = () => {
    if (!selectedDepartmentId) {
      setError("Select a department before exporting its inventory.");
      return;
    }

    exportRowsToCsv("supplies-inventory.csv", visibleSupplies, [
      { label: "Supply", value: (item) => item.name },
      { label: "Category", value: (item) => item.category },
      { label: "SKU", value: (item) => item.sku },
      {
        label: "Unit Price",
        value: (item) => (item.unit_price != null ? item.unit_price : 0),
      },
      { label: "Stock", value: (item) => item.stock },
      { label: "Minimum", value: (item) => item.minimum_stock },
      {
        label: "Status",
        value: (item) =>
          item.stock <= item.minimum_stock ? "Low Stock" : "Healthy",
      },
    ]);
  };

  const handlePrintSupplyRequests = () => {
    setPrintingSupplyRequests(true);
  };

  const handlePrintSupplyRequest = (request) => {
    const quantities = requestQuantities(request);
    const supply = requestSupply(request);
    const status = requestStatus(request);
    const requester =
      request.requester?.full_name ||
      request.requested_by_name ||
      request.requester?.email ||
      "Requester";
    const requestNumber = request.request_number || `Request #${request.id}`;
    const requestDate = request.created_at
      ? new Date(request.created_at).toLocaleDateString()
      : "N/A";
    const printWindow = window.open("", "_blank", "width=760,height=760");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Supply Request - ${requestNumber}</title>
          <style>
            * { box-sizing: border-box; }
            body { margin: 0; padding: 36px; color: #172033; font-family: Arial, sans-serif; }
            header { border-bottom: 3px solid #2563eb; padding-bottom: 16px; margin-bottom: 24px; }
            h1 { margin: 0 0 6px; font-size: 24px; }
            h2 { margin: 0; font-size: 16px; font-weight: 500; color: #64748b; }
            .meta { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
            .meta span { display: block; margin-bottom: 4px; color: #64748b; font-size: 11px; text-transform: uppercase; }
            .meta strong { font-size: 15px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 12px; border: 1px solid #cbd5e1; text-align: left; }
            th { width: 38%; background: #f1f5f9; font-size: 12px; text-transform: uppercase; color: #475569; }
            .status { font-weight: 700; color: #166534; }
            footer { margin-top: 32px; color: #64748b; font-size: 11px; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          <header>
            <h1>Supply Request</h1>
            <h2>Property Custodian Management System</h2>
          </header>
          <div class="meta">
            <div><span>Request Number</span><strong>${requestNumber}</strong></div>
            <div><span>Request Date</span><strong>${requestDate}</strong></div>
            <div><span>Requester / Employee</span><strong>${requester}</strong></div>
            <div><span>Department</span><strong>${request.department?.name || request.department_name || "N/A"}</strong></div>
          </div>
          <table>
            <tbody>
              <tr><th>Supply</th><td>${supply.name}</td></tr>
              <tr><th>Requested Quantity</th><td>${quantities.requested}</td></tr>
              <tr><th>Approved Quantity</th><td>${quantities.approved}</td></tr>
              <tr><th>Released Quantity</th><td>${quantities.released}</td></tr>
              <tr><th>Remaining Quantity</th><td>${quantities.remaining}</td></tr>
              <tr><th>Status</th><td class="status">${status}</td></tr>
            </tbody>
          </table>
          <footer>Printed: ${new Date().toLocaleString()}</footer>
          <script>window.print(); window.onafterprint = () => window.close();<\/script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleNotificationClick = async (item) => {
    if (item && !item.read && item.source && item.id) {
      try {
        await pcmsApi.markNotificationRead(item.source, item.id);
        setItems((current) =>
          current.map((notice) =>
            notice.id === item.id && notice.source === item.source
              ? { ...notice, read: true }
              : notice,
          ),
        );
      } catch {
        // keep navigation available even if read-state update fails
      }
    }

    if (item?.anomaly_id || item?.url?.includes("anomaly=")) {
      const anomalyId =
        item.anomaly_id ||
        new URL(item.url, window.location.origin).searchParams.get("anomaly");
      window.history.pushState({}, "", `/?anomaly=${anomalyId}`);
      onNavigate?.("monitoring");
    }
  };

  // NEW: edit/delete handlers
  const openEditDialog = (item) => {
    setError(null);
    setSuccess(null);
    setEditingSupply(item);
    setEditFormData({
      name: item.name || "",
      sku: item.sku || "",
      ...normalizeSupplyUnit(item.unit || "piece"),
      category: item.category || "",
      department_id: item.department_id || "",
      minimum_stock: item.minimum_stock || 0,
      unit_price: item.unit_price ?? 0,
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditSaving(true);
    setError(null);
    try {
      await pcmsApi.updateSupply(editingSupply.id, {
        ...editFormData,
        unit: editFormData.unit === "other"
          ? editFormData.customUnit.trim()
          : editFormData.unit,
      });
      setSuccess("Supply updated successfully");
      setEditingSupply(null);
      loadSupplies();
    } catch (err) {
      setError(err.message);
    } finally {
      setEditSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleteSaving(true);
    setError(null);
    try {
      await pcmsApi.deleteSupply(deletingSupply.id);
      setSuccess("Supply deleted successfully");
      setDeletingSupply(null);
      loadSupplies();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleteSaving(false);
    }
  };

  return (
    <ModulePage
      title="Supplies Inventory"
      subtitle="Consumables, stock-in, write-offs, minimum stock alerts, and issuance."
      icon={Archive}
      actions={
        <>
          <select
            aria-label="Inventory department"
            value={selectedDepartmentId}
            onChange={(event) => {
              const departmentId = event.target.value;
              const filters = {
                ...requestFilters,
                department_id: departmentId,
              };
              setSelectedDepartmentId(departmentId);
              setRequestFilters(filters);
              loadSupplies(departmentId);
              loadSupplyRequests(filters);
              loadAllocations(departmentId);
            }}
          >
            <option value="">Select department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <button
            className="secondary-button"
            type="button"
            onClick={() =>
              showForm ? setShowForm(false) : openAddSupplyForm()
            }
          >
            <Package size={16} /> Add Supply
          </button>
          <button
            className="primary-button"
            type="button"
            onClick={() => openMovementForm("in")}
          >
            <Archive size={16} /> Stock In
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => openMovementForm("write_off")}
          >
            <PackageOpen size={16} /> Write Off
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={openSupplyHistory}
            disabled={!selectedDepartmentId}
            title={!selectedDepartmentId ? "Select a department first" : undefined}
          >
            <History size={16} /> History
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={handleExport}
          >
            <Download size={16} /> Export
          </button>
        </>
      }
    >
      <DonationReviewQueue type="supply" />
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showSupplyHistory && (
        <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="supply-history-title">
          <div className="modal-card supply-modal-card supply-history-modal">
            <div className="modal-header">
              <div>
                <h3 id="supply-history-title">Supply History</h3>
                <p>Added supplies, stock-in transactions, and write-offs</p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setShowSupplyHistory(false)}
                aria-label="Close supply history"
              >
                <X size={18} />
              </button>
            </div>
            <div className="supply-history-body">
              <p className="supply-history-caption">Showing up to the latest 100 records for the selected department.</p>
              {supplyHistoryLoading && <div className="loading-card">Loading supply history...</div>}
              {supplyHistoryError && <div className="form-message error">{supplyHistoryError}</div>}
              {!supplyHistoryLoading && !supplyHistoryError && supplyHistory.length === 0 && (
                <div className="empty-state">No supply additions, stock-ins, or write-offs have been recorded for this department.</div>
              )}
              {!supplyHistoryLoading && !supplyHistoryError && supplyHistory.length > 0 && (
                <div className="supply-history-list">
                  {supplyHistory.map((entry) => (
                    <article className="supply-history-entry" key={entry.id}>
                      <div className="supply-history-entry-heading">
                        <div className="supply-history-item">
                          <strong>{entry.supply_name || "Supply"}</strong>
                          <span>{entry.sku || "SKU not recorded"}</span>
                        </div>
                        <span className={`supply-history-type ${entry.type}`}>
                          {entry.type === "added" ? "Supply Added" : entry.type === "stock_in" ? "Stock In" : "Write Off"}
                        </span>
                      </div>
                      <div className="supply-history-meta">
                        <span><strong>Quantity:</strong> {entry.quantity == null ? "Not recorded" : `${entry.quantity} ${entry.unit || ""}`.trim()}</span>
                        <span><strong>Department:</strong> {entry.department_name || "Unknown"}</span>
                        <span><strong>Recorded by:</strong> {entry.performed_by || "Unknown user"}</span>
                        {entry.category && <span><strong>Category:</strong> {entry.category}</span>}
                      </div>
                      {entry.notes && <p className="supply-history-notes">{entry.notes}</p>}
                      <time dateTime={entry.created_at || undefined}>
                        {entry.created_at ? new Date(entry.created_at).toLocaleString() : "Date not recorded"}
                      </time>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showMovement && (
        <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card supply-modal-card">
            <div className="modal-header">
              <h3>
                {movementData.movement_type === "in"
                  ? "Stock In Supplies"
                  : "Write Off Supplies"}
              </h3>
              <button
                className="icon-button"
                type="button"
                onClick={() => setShowMovement(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form className="supply-modal-form" onSubmit={handleRecordMovement}>
              <div className="field-row">
                <label>Department</label>
                <select
                  value={movementDepartmentId}
                  onChange={(e) => {
                    const departmentId = e.target.value;
                    setMovementDepartmentId(departmentId);
                    setSelectedDepartmentId(departmentId);
                    loadSupplies(departmentId);
                  }}
                  required
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-row">
                <label>Supply</label>
                <div style={{ position: "relative" }}>
                  <input
                    value={supplyQuery}
                    onChange={(e) => {
                      setSupplyQuery(e.target.value);
                      setShowSupplySuggestions(true);
                      setMovementData({ ...movementData, supply_id: "" });
                    }}
                    onFocus={() => setShowSupplySuggestions(true)}
                    onBlur={() =>
                      setTimeout(() => setShowSupplySuggestions(false), 150)
                    }
                    placeholder="Type to search supplies..."
                    required
                  />
                  {showSupplySuggestions && (
                    <ul
                      className="suggestions-list"
                      style={{
                        position: "absolute",
                        zIndex: 9999,
                        left: 0,
                        top: "calc(100% + 8px)",
                        width: "100%",
                        maxWidth: 560,
                        maxHeight: "220px",
                        overflow: "auto",
                        background: "#ffffff",
                        border: "1px solid rgba(0,0,0,0.08)",
                        borderRadius: 8,
                        padding: 0,
                        boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                        listStyle: "none",
                        pointerEvents: "none",
                      }}
                    >
                      {supplies
                        .filter((s) => {
                          const q = supplyQuery.trim().toLowerCase();
                          if (!q) return true;
                          return (
                            (s.name || "").toLowerCase().includes(q) ||
                            (s.sku || "").toLowerCase().includes(q)
                          );
                        })
                        .slice(0, 10)
                        .map((s) => (
                          <li
                            key={s.id}
                            style={{
                              padding: "10px 14px",
                              cursor: "pointer",
                              borderBottom: "1px solid rgba(0,0,0,0.04)",
                              pointerEvents: "auto",
                            }}
                            onMouseDown={(ev) => {
                              ev.preventDefault();
                              setMovementData({
                                ...movementData,
                                supply_id: s.id,
                              });
                              setSupplyQuery(`${s.name} · ${s.sku}`);
                              setShowSupplySuggestions(false);
                            }}
                          >
                            <strong style={{ display: "block" }}>
                              {s.name}
                            </strong>
                            <div style={{ fontSize: 12, color: "#666" }}>
                              {s.sku} · Stock: {s.stock}
                            </div>
                          </li>
                        ))}
                      {supplies.filter((s) => {
                        const q = supplyQuery.trim().toLowerCase();
                        if (!q) return false;
                        return (
                          (s.name || "").toLowerCase().includes(q) ||
                          (s.sku || "").toLowerCase().includes(q)
                        );
                      }).length === 0 &&
                        supplyQuery.trim() !== "" && (
                          <li
                            style={{
                              padding: "10px 14px",
                              color: "#666",
                              pointerEvents: "auto",
                            }}
                          >
                            No supplies found.
                          </li>
                        )}
                    </ul>
                  )}
                </div>
              </div>
              <div className="field-row">
                <label>Movement Type</label>
                <select
                  value={movementData.movement_type}
                  onChange={(e) =>
                    setMovementData({
                      ...movementData,
                      movement_type: e.target.value,
                    })
                  }
                  required
                >
                  <option value="in">Stock In</option>
                  <option value="write_off">Write Off</option>
                </select>
              </div>
              {movementData.movement_type === "write_off" ? (
                <div className="write-off-layout">
                  <div className="form-message error write-off-warning">
                    This permanently removes unusable, damaged, expired, lost,
                    or otherwise invalid stock from inventory.
                  </div>
                  <div className="quantity-group">
                    <label>
                      Quantity per {supplies.find(
                        (item) =>
                          String(item.id) === String(movementData.supply_id),
                      )?.unit || "piece"}
                    </label>
                    <input
                      type="number"
                      value={movementData.quantity}
                      onChange={(e) =>
                        setMovementData({
                          ...movementData,
                          quantity: parseInt(e.target.value) || 0,
                        })
                      }
                      required
                    />
                  </div>
                </div>
              ) : (
                <div className="field-row">
                  {movementData.supply_id && (
                    <p className="supply-modal-summary">
                      Current Stock:{" "}
                      <strong>
                        {supplies.find(
                          (item) =>
                            String(item.id) === String(movementData.supply_id),
                        )?.stock || 0}
                      </strong>{" "}
                      &nbsp; New Stock:{" "}
                      <strong>
                        {Number(
                          supplies.find(
                            (item) =>
                              String(item.id) ===
                              String(movementData.supply_id),
                          )?.stock || 0,
                        ) + Number(movementData.quantity || 0)}
                      </strong>
                    </p>
                  )}
                  <label>
                    Quantity per {supplies.find(
                      (item) =>
                        String(item.id) === String(movementData.supply_id),
                    )?.unit || "piece"}
                  </label>
                  <input
                    type="number"
                    value={movementData.quantity}
                    onChange={(e) =>
                      setMovementData({
                        ...movementData,
                        quantity: parseInt(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
              )}
              {movementData.movement_type === "write_off" && (
                <div className="field-row">
                  <label>Write-off Category</label>
                  <select
                    value={movementData.write_off_category}
                    onChange={(e) =>
                      setMovementData({
                        ...movementData,
                        write_off_category: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Select category</option>
                    <option value="damaged">Damaged</option>
                    <option value="expired">Expired</option>
                    <option value="lost">Lost</option>
                    <option value="unusable">Unusable</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              )}
              <div className="field-row">
                <label>Notes</label>
                <textarea
                  value={movementData.notes}
                  onChange={(e) =>
                    setMovementData({ ...movementData, notes: e.target.value })
                  }
                  rows={2}
                />
              </div>
              <div className="inline-actions">
                <button
                  className="primary-button"
                  type="submit"
                  disabled={movementSaving}
                >
                  {movementSaving
                    ? "Processing..."
                    : movementData.movement_type === "in"
                      ? "Confirm Stock In"
                      : "Confirm Write Off"}
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setShowMovement(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card supply-modal-card">
            <div className="modal-header">
              <h3>Add New Supply</h3>
              <button
                className="icon-button"
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
              <form onSubmit={handleAddSupply}>
                <div className="field-row">
                  <label>Department</label>
                  <select
                    value={addDepartmentId}
                    onChange={(e) => {
                      const departmentId = e.target.value;
                      setAddDepartmentId(departmentId);
                      setSelectedDepartmentId(departmentId);
                    }}
                    required
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field-row">
                  <label>Supply Name</label>
                  <input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="field-row">
                  <label>SKU</label>
                  <input
                    value={generatedSupplySku || "Generated automatically"}
                    readOnly
                    placeholder="Generated automatically"
                  />
                </div>
                <div className="field-row">
                  <label>Unit</label>
                  <select
                    value={SUPPLY_UNIT_OPTIONS.includes(formData.unit) || formData.unit === "other" ? formData.unit : formData.unit ? "other" : ""}
                    onChange={(e) => setFormData({
                      ...formData,
                      unit: e.target.value,
                      customUnit: "",
                    })}
                    required
                  >
                    <option value="">Select unit</option>
                    {SUPPLY_UNIT_OPTIONS.map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                    <option value="other">Other...</option>
                  </select>
                  {formData.unit === "other" && (
                    <input
                      value={formData.customUnit}
                      onChange={(event) => setFormData({
                        ...formData,
                        customUnit: event.target.value,
                      })}
                      maxLength={40}
                      placeholder="Enter unit"
                      required
                    />
                  )}
                </div>
                <div className="field-row">
                  <label>Category</label>
                  <input
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  />
                </div>
                <div className="field-row">
                  <label>Initial Quantity ({formData.unit === "other" ? formData.customUnit || "unit" : formData.unit || "piece"})</label>
                  <input
                    type="number"
                    value={formData.quantity}
                    min="0"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        quantity: parseInt(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
                <div className="field-row">
                  <label>Minimum Quantity ({formData.unit === "other" ? formData.customUnit || "unit" : formData.unit || "piece"})</label>
                  <input
                    type="number"
                    value={formData.minimum_quantity}
                    min="0"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        minimum_quantity: parseInt(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
                <div className="field-row">
                  <label>Unit Price (PHP)</label>
                  <input
                    type="number"
                    value={formData.unit_price}
                    min="0"
                    step="0.01"
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        unit_price: parseFloat(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </div>
                <div className="field-row">
                  <label>Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="inline-actions">
                  <button
                    className="primary-button"
                    type="submit"
                    disabled={addSaving}
                  >
                    {addSaving ? "Adding Supply..." : "Add Supply"}
                  </button>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setGeneratedSupplySku("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
          </div>
        </div>
      )}

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Supply</th>
              <th>SKU</th>
              <th>Unit Price</th>
              <th>Stock</th>
              <th>Minimum</th>
              <th>Status</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 4 }, (_, index) => (
                <tr
                  className="skeleton-row"
                  key={`supply-skeleton-${index}`}
                  aria-hidden="true"
                >
                  <td>
                    <span className="skeleton-line supply-name-skeleton" />
                    <span className="skeleton-line supply-category-skeleton" />
                  </td>
                  <td>
                    <span className="skeleton-line" />
                  </td>
                  <td>
                    <span className="skeleton-line supply-price-skeleton" />
                  </td>
                  <td>
                    <span className="skeleton-line supply-number-skeleton" />
                  </td>
                  <td>
                    <span className="skeleton-line supply-number-skeleton" />
                  </td>
                  <td>
                    <span className="skeleton-pill" />
                  </td>
                  <td className="actions-column">
                    <span className="skeleton-actions" />
                  </td>
                </tr>
              ))
            ) : !selectedDepartmentId ? (
              <tr>
                <td colSpan="7">Select a department to view its inventory.</td>
              </tr>
            ) : visibleSupplies.length === 0 ? (
              <tr>
                <td colSpan="7">No supplies added yet for this department.</td>
              </tr>
            ) : (
              visibleSupplies.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <span>{item.category}</span>
                  </td>
                  <td>{item.sku}</td>
                  <td>{formatCurrency(Number(item.unit_price || 0))}</td>
                  <td>{item.stock}</td>
                  <td>{item.minimum_stock}</td>
                  <td>
                    <span
                      className={`status ${item.stock <= item.minimum_stock ? "danger" : "success"}`}
                    >
                      {item.stock <= item.minimum_stock
                        ? "Low Stock"
                        : "Healthy"}
                    </span>
                  </td>
                  <td className="actions-column">
                    <div className="inline-actions small">
                      <button
                        className="icon-button"
                        type="button"
                        title="Edit supply"
                        onClick={() => openEditDialog(item)}
                      >
                        <Pencil size={16} />
                      </button>
                      {canDeleteRecords && <button
                        className="icon-button danger-action"
                        type="button"
                        title="Delete supply"
                        onClick={() => {
                          setError(null);
                          setSuccess(null);
                          setDeletingSupply(item);
                        }}
                      >
                        <Trash2 size={16} />
                      </button>}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <section className="supply-requests-section">
        <div className="supply-section-heading">
          <div>
            <h3>Supply Requests</h3>
            <p>Approved requester supplies ready for controlled issuance.</p>
          </div>
          <button
            className="secondary-button"
            type="button"
            onClick={handlePrintSupplyRequests}
            disabled={requestsLoading || supplyRequests.length === 0}
            title="Print all supply requests"
          >
            <Printer size={15} /> Print all
          </button>
          <div className="supply-request-summary">
            {["Pending", "Approved", "Partially Released", "Released"].map(
              (label) => (
                <span key={label}>
                  <strong>
                    {
                      supplyRequests.filter(
                        (request) => requestStatus(request) === label,
                      ).length
                    }
                  </strong>
                  {label}
                </span>
              ),
            )}
          </div>
        </div>
        <div className="supply-request-filters">
          <input
            placeholder="Search request or requester..."
            value={requestFilters.search}
            onChange={(event) => {
              const filters = { ...requestFilters, search: event.target.value };
              setRequestFilters(filters);
              loadSupplyRequests(filters);
            }}
          />
          <select
            value={requestFilters.status}
            onChange={(event) => {
              const filters = { ...requestFilters, status: event.target.value };
              setRequestFilters(filters);
              loadSupplyRequests(filters);
            }}
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="partially_released">Partially Released</option>
            <option value="released">Released</option>
          </select>
          <select
            value={requestFilters.department_id}
            onChange={(event) => {
              const filters = {
                ...requestFilters,
                department_id: event.target.value,
              };
              setSelectedDepartmentId(event.target.value);
              setRequestFilters(filters);
              loadSupplies(event.target.value);
              loadSupplyRequests(filters);
              loadAllocations(filters.department_id);
            }}
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </div>
        <div className="table-card supply-request-table-wrap supply-requests-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Request No.</th>
                <th>Requester / Employee</th>
                <th>Department</th>
                <th>Supply</th>
                <th>Requested</th>
                <th>Approved</th>
                <th>Released</th>
                <th>Remaining</th>
                <th>Request Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requestsLoading ? (
                Array.from({ length: 4 }, (_, index) => (
                  <tr
                    className="skeleton-row"
                    key={`request-skeleton-${index}`}
                    aria-hidden="true"
                  >
                    <td>
                      <span className="skeleton-line request-number-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-person-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-department-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-supply-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-number-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-number-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-number-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-number-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-line request-date-skeleton" />
                    </td>
                    <td>
                      <span className="skeleton-pill" />
                    </td>
                    <td>
                      <span className="skeleton-actions" />
                    </td>
                  </tr>
                ))
              ) : supplyRequests.length === 0 ? (
                <tr>
                  <td colSpan="11">No supply requests found.</td>
                </tr>
              ) : (
                supplyRequests.map((request) => {
                  const quantities = requestQuantities(request);
                  const supply = requestSupply(request);
                  const status = requestStatus(request);
                  const requester =
                    request.requester?.full_name ||
                    request.requested_by_name ||
                    request.requester?.email ||
                    "Requester";
                  return (
                    <tr key={request.id}>
                      <td>
                        <strong>
                          {request.request_number || `Request #${request.id}`}
                        </strong>
                      </td>
                      <td>{requester}</td>
                      <td>
                        {request.department?.name ||
                          request.department_name ||
                          "N/A"}
                      </td>
                      <td>{supply.name}</td>
                      <td>{quantities.requested}</td>
                      <td>{quantities.approved}</td>
                      <td>{quantities.released}</td>
                      <td>{quantities.remaining}</td>
                      <td>
                        {request.created_at
                          ? new Date(request.created_at).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td>
                        <span
                          className={`status ${status.toLowerCase().replaceAll(" ", "-")}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td>
                        <div className="inline-actions small">
                          <button
                            className="small-button"
                            type="button"
                            onClick={() => setRequestDetails(request)}
                          >
                            <Eye size={14} /> View
                          </button>
                          {["Approved", "Partially Released"].includes(
                            status,
                          ) &&
                            quantities.remaining > 0 && (
                              <button
                                className="small-button primary"
                                type="button"
                                onClick={() => {
                                  setReleaseQuantity(0);
                                  setReleaseRequest(request);
                                }}
                              >
                                <PackageOpen size={14} /> Process
                              </button>
                            )}
                          <button
                            className="icon-button"
                            type="button"
                            title="Print this supply request"
                            aria-label={`Print ${request.request_number || `request ${request.id}`}`}
                            onClick={() => handlePrintSupplyRequest(request)}
                          >
                            <Printer size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="supply-requests-section">
        <div className="supply-section-heading">
          <div>
            <h3>Department Allocation History</h3>
            <p>Supplies issued to departments through approved requests.</p>
          </div>
        </div>
        <div className="table-card supply-request-table-wrap department-allocation-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Department</th>
                <th>Supply</th>
                <th>Quantity Issued</th>
                <th>Reference</th>
              </tr>
            </thead>
            <tbody>
              {allocations.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    No allocations found for the selected department.
                  </td>
                </tr>
              ) : (
                allocations.map((movement) => (
                  <tr key={movement.id}>
                    <td>
                      {movement.created_at
                        ? new Date(movement.created_at).toLocaleDateString()
                        : "N/A"}
                    </td>
                    <td>{movement.department?.name || "N/A"}</td>
                    <td>{movement.supply?.name || "Supply"}</td>
                    <td>{movement.quantity}</td>
                    <td>{movement.notes || "Approved supply request"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="supply-request-print-report" aria-hidden="true">
        <header className="supply-print-header">
          <div>
            <p>Property Custodian Management System</p>
            <h1>Supply Requests Report</h1>
            <span>
              Approved requester supplies ready for controlled issuance.
            </span>
          </div>
          <time>Generated: {new Date().toLocaleString()}</time>
        </header>
        <div className="supply-print-meta">
          <span>
            Search: <strong>{requestFilters.search || "All requests"}</strong>
          </span>
          <span>
            Status: <strong>{requestFilters.status || "All statuses"}</strong>
          </span>
        </div>
        <div className="supply-print-summary">
          {["Pending", "Approved", "Partially Released", "Released"].map(
            (label) => (
              <span key={label}>
                <strong>
                  {
                    supplyRequests.filter(
                      (request) => requestStatus(request) === label,
                    ).length
                  }
                </strong>
                {label}
              </span>
            ),
          )}
        </div>
        <table>
          <thead>
            <tr>
              <th>Request No.</th>
              <th>Requester / Employee</th>
              <th>Department</th>
              <th>Supply</th>
              <th>Requested</th>
              <th>Approved</th>
              <th>Released</th>
              <th>Remaining</th>
              <th>Request Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {supplyRequests.map((request) => {
              const quantities = requestQuantities(request);
              const supply = requestSupply(request);
              const status = requestStatus(request);
              return (
                <tr key={`print-${request.id}`}>
                  <td>{request.request_number || `Request #${request.id}`}</td>
                  <td>
                    {request.requester?.full_name ||
                      request.requested_by_name ||
                      request.requester?.email ||
                      "Requester"}
                  </td>
                  <td>
                    {request.department?.name ||
                      request.department_name ||
                      "N/A"}
                  </td>
                  <td>{supply.name}</td>
                  <td>{quantities.requested}</td>
                  <td>{quantities.approved}</td>
                  <td>{quantities.released}</td>
                  <td>{quantities.remaining}</td>
                  <td>
                    {request.created_at
                      ? new Date(request.created_at).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {releaseRequest &&
        (() => {
          const quantities = requestQuantities(releaseRequest);
          const supply = requestSupply(releaseRequest);
          const after =
            Number(supply.stock || 0) - Number(releaseQuantity || 0);
          return (
            <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
              <div className="modal-card supply-modal-card">
                <div className="modal-header">
                  <h3>Issue Supplies</h3>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => setReleaseRequest(null)}
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
                <form
                  className="supply-release-form"
                  onSubmit={handleReleaseRequest}
                >
                  <label>
                    Department
                    <select
                      value={releaseDepartmentId}
                      onChange={(event) =>
                        setReleaseDepartmentId(event.target.value)
                      }
                      required
                    >
                      <option value="">Select department</option>
                      {departments.map((department) => (
                        <option key={department.id} value={department.id}>
                          {department.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="supply-release-grid">
                    <div>
                      <span>Request No.</span>
                      <strong>
                        {releaseRequest.request_number ||
                          `Request #${releaseRequest.id}`}
                      </strong>
                    </div>
                    <div>
                      <span>Requester</span>
                      <strong>
                        {releaseRequest.requester?.full_name ||
                          releaseRequest.requested_by_name ||
                          "Requester"}
                      </strong>
                    </div>
                    <div>
                      <span>Department</span>
                      <strong>
                        {releaseRequest.department?.name ||
                          releaseRequest.department_name ||
                          "N/A"}
                      </strong>
                    </div>
                    <div>
                      <span>Supply</span>
                      <strong>{supply.name}</strong>
                    </div>
                    <div>
                      <span>Available Stock</span>
                      <strong>{supply.stock || 0}</strong>
                    </div>
                    <div>
                      <span>Approved Quantity</span>
                      <strong>{quantities.approved}</strong>
                    </div>
                    <div>
                      <span>Already Released</span>
                      <strong>{quantities.released}</strong>
                    </div>
                    <div>
                      <span>Remaining Quantity</span>
                      <strong>{quantities.remaining}</strong>
                    </div>
                  </div>
                  <label>
                    Quantity to Release ({supply.unit || "pieces"})
                    <input
                      type="number"
                      min="1"
                      max={Math.min(
                        quantities.remaining,
                        Number(supply.stock || 0),
                      )}
                      value={releaseQuantity}
                      onChange={(event) =>
                        setReleaseQuantity(event.target.value)
                      }
                      required
                    />
                  </label>
                  <div className="supply-release-preview">
                    <span>
                      Available Stock: <strong>{supply.stock || 0}</strong>
                    </span>
                    <span>
                      Release Qty: <strong>{releaseQuantity || 0}</strong>
                    </span>
                    <span>
                      Stock After Release: <strong>{after}</strong>
                    </span>
                    <span>
                      Remaining Request Qty:{" "}
                      <strong>
                        {Math.max(
                          0,
                          quantities.remaining - Number(releaseQuantity || 0),
                        )}
                      </strong>
                    </span>
                  </div>
                  <div className="modal-actions">
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => setReleaseRequest(null)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="primary-button"
                      disabled={releaseSaving}
                    >
                      {releaseSaving ? "Processing..." : "Confirm Release"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          );
        })()}

      {requestDetails &&
        (() => {
          const quantities = requestQuantities(requestDetails);
          const supply = requestSupply(requestDetails);
          return (
            <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
              <div className="modal-card supply-modal-card">
                <div className="modal-header">
                  <h3>Supply Request Details</h3>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => setRequestDetails(null)}
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="supply-details-body">
                  <h4>Request Information</h4>
                  <div className="supply-details-grid">
                    <span>
                      Request No.
                      <strong>
                        {requestDetails.request_number ||
                          `Request #${requestDetails.id}`}
                      </strong>
                    </span>
                    <span>
                      Requester
                      <strong>
                        {requestDetails.requester?.full_name ||
                          requestDetails.requested_by_name ||
                          "Requester"}
                      </strong>
                    </span>
                    <span>
                      Department
                      <strong>
                        {requestDetails.department?.name ||
                          requestDetails.department_name ||
                          "N/A"}
                      </strong>
                    </span>
                    <span>
                      Request Date
                      <strong>
                        {requestDetails.created_at
                          ? new Date(
                              requestDetails.created_at,
                            ).toLocaleDateString()
                          : "N/A"}
                      </strong>
                    </span>
                    <span>
                      Purpose<strong>{requestDetails.purpose || "N/A"}</strong>
                    </span>
                    <span>
                      Current Status
                      <strong>{requestStatus(requestDetails)}</strong>
                    </span>
                  </div>
                  <h4>Supply Details</h4>
                  <div className="supply-details-grid">
                    <span>
                      Supply<strong>{supply.name}</strong>
                    </span>
                    <span>
                      SKU<strong>{supply.sku || "N/A"}</strong>
                    </span>
                    <span>
                      Requested Qty<strong>{quantities.requested}</strong>
                    </span>
                    <span>
                      Approved Qty<strong>{quantities.approved}</strong>
                    </span>
                    <span>
                      Released Qty<strong>{quantities.released}</strong>
                    </span>
                    <span>
                      Remaining Qty<strong>{quantities.remaining}</strong>
                    </span>
                  </div>
                  <h4>Workflow Timeline</h4>
                  <div className="supply-timeline">
                    {(requestDetails.timeline || [])
                      .filter((entry) =>
                        [
                          "Submitted",
                          "Approved",
                          "Partial Release",
                          "Released",
                          "Department Head Review",
                          "President Review",
                          "Property Custodian Review",
                        ].includes(entry.stage),
                      )
                      .map((entry, index) => (
                        <div key={`${entry.stage}-${index}`}>
                          <span>{entry.stage}</span>
                          <small>
                            {entry.timestamp
                              ? new Date(entry.timestamp).toLocaleString()
                              : "Pending"}
                            {entry.performed_by_name
                              ? ` · ${entry.performed_by_name}`
                              : ""}
                          </small>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setRequestDetails(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

      {editingSupply && (
        <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card">
            <div className="modal-header">
              <h3>Edit Supply</h3>
              <button
                className="icon-button"
                onClick={() => setEditingSupply(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleEditSubmit}>
              <div className="form-grid">
                <label>
                  Supply Name
                  <input
                    value={editFormData.name}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, name: e.target.value })
                    }
                    required
                  />
                </label>
                <label>
                  Department
                  <select
                    value={editFormData.department_id}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        department_id: e.target.value,
                      })
                    }
                    required
                  >
                    <option value="">Select department</option>
                    {departments.map((department) => (
                      <option key={department.id} value={department.id}>
                        {department.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Unit
                  <select
                    value={SUPPLY_UNIT_OPTIONS.includes(editFormData.unit) || editFormData.unit === "other" ? editFormData.unit : editFormData.unit ? "other" : ""}
                    onChange={(e) => setEditFormData({
                      ...editFormData,
                      unit: e.target.value,
                      customUnit: "",
                    })}
                    required
                  >
                    <option value="">Select unit</option>
                    {SUPPLY_UNIT_OPTIONS.map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                    <option value="other">Other...</option>
                  </select>
                  {editFormData.unit === "other" && (
                    <input
                      value={editFormData.customUnit}
                      onChange={(event) => setEditFormData({
                        ...editFormData,
                        customUnit: event.target.value,
                      })}
                      maxLength={40}
                      placeholder="Enter unit"
                      required
                    />
                  )}
                </label>
                <label>
                  SKU
                  <input
                    value={editFormData.sku}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, sku: e.target.value })
                    }
                    required
                  />
                </label>
                <label>
                  Category
                  <input
                    value={editFormData.category}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        category: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Minimum Stock
                  <input
                    type="number"
                    min="0"
                    value={editFormData.minimum_stock}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        minimum_stock: parseInt(e.target.value) || 0,
                      })
                    }
                    required
                  />
                </label>
                <label>
                  Unit Price
                  <input
                    type="number"
                    step="0.01"
                    value={editFormData.unit_price}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        unit_price: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                </label>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setEditingSupply(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={editSaving}
                >
                  {editSaving ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deletingSupply && (
        <div className="modal-overlay supply-inventory-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card confirm-dialog">
            <div className="modal-header">
              <h3>Delete Supply</h3>
              <button
                className="icon-button"
                onClick={() => setDeletingSupply(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="confirm-dialog-body">
              <p>Are you sure you want to delete this supply item?</p>
              <div className="delete-summary">
                <span>Supply Name</span>
                <strong>{deletingSupply.name}</strong>
                <span>SKU</span>
                <strong>{deletingSupply.sku}</strong>
              </div>
              <p>This action cannot be undone.</p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setDeletingSupply(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="primary-button danger"
                  onClick={handleDeleteConfirm}
                  disabled={deleteSaving}
                >
                  {deleteSaving ? "Deleting…" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function PurchasePage({ currentUser }) {
  return <PurchaseWorkflowMonitor currentUser={currentUser} />;

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    items: "",
    estimated_cost: 0,
    justification: "",
    current_stage: "employee",
  });

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      if (requests.length === 0) setLoading(true);
      const response = await pcmsApi.fetchPurchaseRequests();
      setRequests(response?.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useLiveSync(async () => {
    const response = await pcmsApi.fetchPurchaseRequests();
    setRequests(response?.data || []);
  }, { enabled: !showForm });

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    try {
      await pcmsApi.createPurchaseRequest(formData);
      setSuccess("Purchase request created successfully");
      setFormData({
        title: "",
        description: "",
        items: "",
        estimated_cost: 0,
        justification: "",
        current_stage: "employee",
      });
      setShowForm(false);
      loadRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAdvanceStage = async (id) => {
    try {
      await pcmsApi.advancePurchaseRequest(id);
      setSuccess("Request advanced to next stage");
      loadRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  const stages = [
    "employee",
    "department_head",
    "recommending_approver",
    "president",
    "property_custodian",
    "released",
  ];
  const stageLabels = [
    "Submitted",
    "Department Head",
    "Recommending Approver",
    "President / CEO",
    "Processing / Release",
    "Released",
  ];

  return (
    <ModulePage
      title="Purchase Workflow"
      subtitle="Complete request-to-receiving workflow for property and supplies."
      primary="New Purchase Request"
      icon={ShoppingCart}
      onPrimary={() => setShowForm(!showForm)}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div className="panel form-panel">
          <h3>Create Purchase Request</h3>
          <form onSubmit={handleCreateRequest}>
            <div className="field-row">
              <label>Title</label>
              <input
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>
            <div className="field-row">
              <label>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                required
              />
            </div>
            <div className="field-row">
              <label>Items</label>
              <textarea
                value={formData.items}
                onChange={(e) =>
                  setFormData({ ...formData, items: e.target.value })
                }
                rows={2}
                placeholder="List items, one per line"
                required
              />
            </div>
            <div className="field-row">
              <label>Estimated Cost</label>
              <input
                type="number"
                step="0.01"
                value={formData.estimated_cost}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    estimated_cost: parseFloat(e.target.value) || 0,
                  })
                }
                required
              />
            </div>
            <div className="field-row">
              <label>Justification</label>
              <textarea
                value={formData.justification}
                onChange={(e) =>
                  setFormData({ ...formData, justification: e.target.value })
                }
                rows={2}
                required
              />
            </div>
            <div className="inline-actions">
              <button className="primary-button" type="submit">
                Create Request
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="stage-strip">
        {stageLabels.map((stage, index) => (
          <div className="stage" key={stage}>
            <span>{index + 1}</span>
            {stage}
          </div>
        ))}
      </div>

      {loading ? (
        <div className="loading-card">Loading purchase requests...</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Request</th>
                <th>Title</th>
                <th>Amount</th>
                <th>Current Stage</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan="6">No purchase requests yet</td>
                </tr>
              ) : (
                requests.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>PR-{item.id}</strong>
                    </td>
                    <td>{item.title}</td>
                    <td>{formatCurrency(item.estimated_cost)}</td>
                    <td>{stageLabels[stages.indexOf(item.current_stage)]}</td>
                    <td>
                      <span
                        className={`status ${item.current_stage === "released" ? "success" : "warning"}`}
                      >
                        {item.current_stage}
                      </span>
                    </td>
                    <td>
                      {item.current_stage !== "released" && (
                        <button
                          className="small-button"
                          onClick={() => handleAdvanceStage(item.id)}
                        >
                          Advance
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </ModulePage>
  );
}

function getGatePassErrorMessage(error) {
  try {
    const details = JSON.parse(error?.message || "");
    return details.userMessage || details.payload?.message || error.message;
  } catch {
    return error?.message || "Unable to complete the gate pass request.";
  }
}

function GatePassPage() {
  const [passes, setPasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [error, setError] = useState(null);
  const todayIso = new Date().toISOString().slice(0, 10);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    asset_id: "",
    asset_unit_id: "",
    purpose: "",
    receiver_name: "",
    valid_until: "",
    status: "pending",
  });
  const [scanId, setScanId] = useState("");
  const [assetsList, setAssetsList] = useState([]);
  const [assetUnits, setAssetUnits] = useState([]);
  const [loadingAssetUnits, setLoadingAssetUnits] = useState(false);
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const selectedAsset = assetsList.find(
    (asset) => String(asset.id) === String(formData.asset_id),
  );
  const selectedUnit = assetUnits.find(
    (unit) => String(unit.id) === String(formData.asset_unit_id),
  );
  const assignedUser = selectedUnit?.custodian;
  const assignedUserName = assignedUser
    ? assignedUser.full_name ||
      [assignedUser.first_name, assignedUser.last_name].filter(Boolean).join(" ") ||
      assignedUser.email
    : selectedUnit?.custodian_id
      ? `Holder record unavailable (${selectedUnit.custodian_id})`
      : null;
  const selectedUnitCanMove = selectedUnit?.status === "assigned" && Boolean(selectedUnit?.custodian_id);

  const selectAsset = async (asset) => {
    setFormData((current) => ({
      ...current,
      asset_id: asset.id,
      asset_unit_id: "",
    }));
    setAssetQuery(`${asset.name} · ${asset.property_number || asset.asset_id || asset.id}`);
    setAssetUnits([]);
    setShowAssetSuggestions(false);
    setError(null);
    setLoadingAssetUnits(true);
    try {
      const units = await pcmsApi.assetUnits(asset.id);
      setAssetUnits(Array.isArray(units) ? units : []);
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    } finally {
      setLoadingAssetUnits(false);
    }
  };

  useEffect(() => {
    loadPasses();
    pcmsApi.assets({ limit: 200 })
      .then(setAssetsList)
      .catch((err) => setError(getGatePassErrorMessage(err)));
  }, []);

  const loadPasses = async () => {
    try {
      if (passes.length === 0) setLoading(true);
      const response = await pcmsApi.fetchGatePasses();
      setPasses(response?.data || []);
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useLiveSync(async () => {
    const [passesResponse, assetsResponse] = await Promise.all([
      pcmsApi.fetchGatePasses(),
      pcmsApi.assets({ limit: 200 }),
    ]);
    setPasses(passesResponse?.data || []);
    setAssetsList(assetsResponse || []);
  }, { enabled: !showForm && !showScanner });

  const handleCreatePass = async (e) => {
    e.preventDefault();
    setError(null);
    if (!formData.asset_id) {
      setError("Select an asset from the search results.");
      return;
    }
    if (!formData.asset_unit_id || !selectedUnitCanMove) {
      setError("Select an assigned physical unit with a current holder before requesting a gate pass.");
      return;
    }
    try {
      await pcmsApi.createGatePass(formData);
      setSuccess("Gate pass created successfully");
      setFormData({
        asset_id: "",
        asset_unit_id: "",
        purpose: "",
        receiver_name: "",
        valid_until: "",
        status: "pending",
      });
      setAssetQuery("");
      setAssetUnits([]);
      setShowAssetSuggestions(false);
      setShowForm(false);
      loadPasses();
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    }
  };

  const handleApprovPass = async (id) => {
    try {
      await pcmsApi.approveGatePass(id);
      setSuccess("Gate pass approved");
      loadPasses();
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    }
  };

  const handleReturn = async (id) => {
    try {
      const response = await pcmsApi.returnGatePass(id);
      setSuccess("Asset marked as returned");
      loadPasses();
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    }
  };

  const handleScan = async (e) => {
    e.preventDefault();
    try {
      await pcmsApi.scanGatePass(scanId);
      setSuccess("Gate pass scanned successfully");
      setScanId("");
      setShowScanner(false);
      loadPasses();
    } catch (err) {
      setError(getGatePassErrorMessage(err));
    }
  };

  return (
    <ModulePage
      title="Gate Pass"
      subtitle="Digital QR gate passes with approval, print, PDF download, and return tracking."
      primary="Generate Gate Pass"
      icon={QrCode}
      onPrimary={() => setShowForm(!showForm)}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div className="modal-overlay gate-pass-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="generate-gate-pass-title">
          <div className="modal-card gate-pass-modal-card">
            <div className="modal-header gate-pass-modal-header">
              <div className="gate-pass-modal-heading">
                <span className="gate-pass-modal-icon"><QrCode size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Controlled Asset Movement</p>
                  <h3 id="generate-gate-pass-title">Generate gate pass</h3>
                  <p className="modal-subtitle">Create a scannable pass for an approved asset movement.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close gate pass form">
                <X size={18} />
              </button>
            </div>
            <form className="gate-pass-form" onSubmit={handleCreatePass}>
              <div className="gate-pass-form-grid">
                <div className="field-row gate-pass-field gate-pass-asset-field">
                  <label>Asset</label>
                  <div className="gate-pass-asset-picker">
                    <input
                      value={assetQuery}
                      onChange={(e) => {
                        setAssetQuery(e.target.value);
                        setShowAssetSuggestions(true);
                        setFormData({ ...formData, asset_id: "", asset_unit_id: "" });
                        setAssetUnits([]);
                      }}
                      onFocus={() => setShowAssetSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowAssetSuggestions(false), 150)}
                      placeholder="Search asset name or property number..."
                      required
                    />
                    {showAssetSuggestions && (
                      <ul className="gate-pass-asset-suggestions">
                        {assetsList
                          .filter((asset) => {
                            const query = assetQuery.trim().toLowerCase();
                            if (!query) return true;
                            return [asset.name, asset.property_number, asset.asset_id]
                              .some((value) => String(value || "").toLowerCase().includes(query));
                          })
                          .slice(0, 10)
                          .map((asset) => (
                            <li
                              key={asset.id}
                              onMouseDown={(event) => {
                                event.preventDefault();
                                selectAsset(asset);
                              }}
                            >
                              <strong>{asset.name}</strong>
                              <span>
                                {asset.property_number || asset.asset_id || `Asset #${asset.id}`}
                              </span>
                            </li>
                          ))}
                        {assetsList.length === 0 && (
                          <li className="gate-pass-asset-empty">No assets available.</li>
                        )}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="field-row gate-pass-field">
                  <label htmlFor="gate-pass-physical-unit">Physical unit</label>
                  <select
                    id="gate-pass-physical-unit"
                    value={formData.asset_unit_id}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        asset_unit_id: event.target.value,
                      }))
                    }
                    required
                    disabled={!selectedAsset || loadingAssetUnits || assetUnits.length === 0}
                  >
                    <option value="">
                      {loadingAssetUnits
                        ? "Loading physical units..."
                        : !selectedAsset
                          ? "Select an asset first"
                          : assetUnits.length === 0
                            ? "No physical units registered"
                            : "Select a physical unit"}
                    </option>
                    {assetUnits.map((unit) => {
                      const holder = unit.custodian;
                      const holderName = holder
                        ? holder.full_name ||
                          [holder.first_name, holder.last_name].filter(Boolean).join(" ") ||
                          holder.email
                        : "No assigned holder";
                      const unitLabel = unit.unit_code || `Unit ${unit.id}`;
                      return (
                        <option
                          key={unit.id}
                          value={unit.id}
                          disabled={unit.status !== "assigned" || !unit.custodian_id}
                        >
                          {unitLabel}
                          {unit.serial_number ? ` · S/N ${unit.serial_number}` : ""}
                          {` · ${unit.status || "unknown"} · ${holderName}`}
                        </option>
                      );
                    })}
                  </select>
                  {selectedAsset && !loadingAssetUnits && assetUnits.length === 0 && (
                    <small className="gate-pass-holder-warning">
                      Register physical units for this asset before generating a pass.
                    </small>
                  )}
                </div>
                <div className="field-row gate-pass-field">
                  <label htmlFor="gate-pass-current-holder">Current holder / assigned person</label>
                  <input
                    id="gate-pass-current-holder"
                    value={assignedUserName || ""}
                    placeholder={
                      selectedUnit
                        ? "Holder unavailable"
                        : "Select a physical unit to view its holder"
                    }
                    readOnly
                    aria-describedby="gate-pass-holder-help"
                  />
                  <small
                    id="gate-pass-holder-help"
                    className={selectedAsset && !selectedAssetHasAssignment ? "gate-pass-holder-warning" : ""}
                  >
                    {selectedUnit && !selectedUnitCanMove
                      ? "Only assigned physical units with a current holder can have a gate pass."
                      : "A separate pass is required for each physical unit leaving the premises."}
                  </small>
                </div>
            <div className="field-row gate-pass-field">
              <label>Purpose</label>
              <select
                value={formData.purpose}
                onChange={(e) =>
                  setFormData({ ...formData, purpose: e.target.value })
                }
                required
              >
                <option value="">Select purpose</option>
                <option value="repair">Repair</option>
                <option value="maintenance">Maintenance</option>
                <option value="transfer">Transfer</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="field-row gate-pass-field">
              <label>Receiver Name</label>
              <input
                value={formData.receiver_name}
                onChange={(e) =>
                  setFormData({ ...formData, receiver_name: e.target.value })
                }
                required
              />
            </div>
            <div className="field-row gate-pass-field">
              <label>Valid Until</label>
              <input
                type="date"
                min={todayIso}
                value={formData.valid_until}
                onChange={(e) =>
                  setFormData({ ...formData, valid_until: e.target.value })
                }
                required
              />
            </div>
              </div>
            <div className="modal-actions gate-pass-modal-actions">
              <button
                className="primary-button"
                type="submit"
                disabled={!selectedUnitCanMove}
                title={!selectedUnitCanMove ? "Select an assigned physical unit before requesting a gate pass." : undefined}
              >
                Create Pass
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {showScanner && (
        <div className="modal-overlay gate-pass-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="scan-gate-pass-title">
          <div className="modal-card gate-pass-scan-card">
            <div className="modal-header gate-pass-modal-header">
              <div className="gate-pass-modal-heading">
                <span className="gate-pass-modal-icon"><QrCode size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Gate Pass Verification</p>
                  <h3 id="scan-gate-pass-title">Scan gate pass</h3>
                  <p className="modal-subtitle">Enter the pass number or scanned QR value to verify movement.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowScanner(false)} aria-label="Close gate pass scanner">
                <X size={18} />
              </button>
            </div>
            <form className="gate-pass-form" onSubmit={handleScan}>
              <div className="field-row gate-pass-field gate-pass-field-wide">
              <label>Gate Pass ID or QR Code</label>
              <input
                value={scanId}
                onChange={(e) => setScanId(e.target.value)}
                placeholder="GP-2026-XXXX"
                required
              />
            </div>
            <div className="modal-actions gate-pass-modal-actions">
              <button className="primary-button" type="submit">
                Scan
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowScanner(false)}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="loading-card">Loading gate passes...</div>
      ) : (
        <>
          <div className="inline-actions">
            <button
              className="secondary-button"
              onClick={() => setShowScanner(!showScanner)}
            >
              <QrCode size={16} /> Scan QR
            </button>
          </div>
          <div className="table-card">
            <table>
              <thead>
                <tr>
                  <th>Gate Pass ID</th>
                  <th>Asset ID</th>
                  <th>Physical Unit / Serial</th>
                  <th>Purpose</th>
                  <th>Receiver</th>
                  <th>Valid Until</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {passes.length === 0 ? (
                  <tr>
                    <td colSpan="8">No gate passes yet</td>
                  </tr>
                ) : (
                  passes.map((pass) => (
                    <tr key={pass.id}>
                      <td>
                        <strong>GP-{pass.id}</strong>
                      </td>
                      <td>{pass.asset?.name || pass.asset_id}</td>
                      <td>
                        {pass.asset_unit ? (
                          <>
                            <strong>{pass.asset_unit.unit_code || `Unit ${pass.asset_unit.id}`}</strong>
                            <span>{pass.asset_unit.serial_number || "Serial number not recorded"}</span>
                            <span>
                              Holder: {pass.holder?.full_name ||
                                [pass.holder?.first_name, pass.holder?.last_name].filter(Boolean).join(" ") ||
                                pass.holder?.email ||
                                "Not recorded"}
                            </span>
                          </>
                        ) : (
                          "Legacy pass — unit not recorded"
                        )}
                      </td>
                      <td>{pass.purpose}</td>
                      <td>{pass.receiver_name}</td>
                      <td>{new Date(pass.valid_until).toLocaleDateString()}</td>
                      <td>
                        <span
                          className={`status ${["approved", "completed"].includes(pass.status) ? "success" : pass.status === "returned" ? "info" : "warning"}`}
                        >
                          {pass.status}
                        </span>
                      </td>
                      <td>
                        <div className="inline-actions small">
                          {pass.status === "pending" && (
                            <button
                              className="small-button"
                              onClick={() => handleApprovPass(pass.id)}
                            >
                              Approve
                            </button>
                          )}
                          {["approved", "completed"].includes(pass.status) && (
                            <button
                              className="small-button success"
                              onClick={() => handleReturn(pass.id)}
                            >
                              Return
                            </button>
                          )}
                          <button
                            className="small-button"
                            onClick={() =>
                              window.open(
                                `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=GP-${pass.id}`,
                                "_blank",
                              )
                            }
                          >
                            QR
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </ModulePage>
  );
}

function AuditPage({ currentUser }) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const [audits, setAudits] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showScan, setShowScan] = useState(false);
  const [showMobileScan, setShowMobileScan] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [auditDetails, setAuditDetails] = useState(null);
  const [editAudit, setEditAudit] = useState(null);
  const [deleteAudit, setDeleteAudit] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [formData, setFormData] = useState({
    area: "",
    audit_type: "assets",
    department_id: "",
    scheduled_date: "",
  });
  const [scanData, setScanData] = useState({
    audit_id: "",
    asset_id: "",
    asset_unit_id: "",
    found_department_id: "",
  });
  const [assetsList, setAssetsList] = useState([]);
  const [scanAssetUnits, setScanAssetUnits] = useState([]);
  const [scanAssetUnitsLoading, setScanAssetUnitsLoading] = useState(false);
  const [scanAssetUnitsError, setScanAssetUnitsError] = useState("");
  const [manualScanRows, setManualScanRows] = useState([]);
  const [manualScanRowsLoading, setManualScanRowsLoading] = useState(false);
  const [manualScanRowsError, setManualScanRowsError] = useState("");
  const [assetQuery, setAssetQuery] = useState("");
  const [showAssetSuggestions, setShowAssetSuggestions] = useState(false);
  const scanUnitRequestId = useRef(0);
  const [historyFilters, setHistoryFilters] = useState({
    department_id: "",
    status: "",
    year: "",
    session: "",
  });

  useEffect(() => {
    loadAudits();
    pcmsApi
      .departments()
      .then(setDepartments)
      .catch(() => {});
    pcmsApi
      .assets({ limit: 200 })
      .then(setAssetsList)
      .catch(() => {});
  }, []);

  const loadAudits = async () => {
    try {
      if (audits.length === 0) setLoading(true);
      const response = await pcmsApi.fetchAudits();
      setAudits(response || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useLiveSync(async () => {
    const [auditsResponse, departmentsResponse, assetsResponse] = await Promise.allSettled([
      pcmsApi.fetchAudits(),
      pcmsApi.departments(),
      pcmsApi.assets({ limit: 200 }),
    ]);
    if (auditsResponse.status === "fulfilled") setAudits(auditsResponse.value || []);
    if (departmentsResponse.status === "fulfilled") setDepartments(departmentsResponse.value || []);
    if (assetsResponse.status === "fulfilled") setAssetsList(assetsResponse.value || []);
  }, { enabled: !showForm && !showScan && !showMobileScan && !selectedAudit && !editAudit && !deleteAudit });

  useEffect(() => {
    if (!showScan || !selectedAudit) return undefined;

    let cancelled = false;
    setManualScanRows([]);
    setManualScanRowsLoading(true);
    setManualScanRowsError("");
    pcmsApi.fetchAudit(selectedAudit.id)
      .then((details) => {
        if (!cancelled) {
          setManualScanRows(details?.audit?.audit_scans || details?.audit?.auditScans || []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setManualScanRowsError(err?.message || "Unable to load scans for this audit.");
        }
      })
      .finally(() => {
        if (!cancelled) setManualScanRowsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [showScan, selectedAudit?.id]);

  const refreshManualScanRows = async (auditId) => {
    const details = await pcmsApi.fetchAudit(auditId);
    setManualScanRows(details?.audit?.audit_scans || details?.audit?.auditScans || []);
    setManualScanRowsError("");
  };

  const handleCreateAudit = async (e) => {
    e.preventDefault();
    if (formData.scheduled_date < todayIso) {
      setError("Scheduled date cannot be in the past.");
      return;
    }
    try {
      await pcmsApi.createAudit(formData);
      setSuccess("Audit scheduled successfully");
      setFormData({
        area: "",
        audit_type: "assets",
        department_id: "",
        scheduled_date: "",
      });
      setShowForm(false);
      loadAudits();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleScanAsset = async (e) => {
    e.preventDefault();
    try {
      if (!scanData.asset_id) {
        throw new Error("Select an asset or scan its QR code first.");
      }
      if (scanAssetUnitsError) {
        throw new Error(scanAssetUnitsError);
      }
      if (scanAssetUnits.length > 0 && !scanData.asset_unit_id) {
        throw new Error("Select the physical unit that was found.");
      }
      const payload = {
        ...scanData,
        audit_id: scanData.audit_id,
        asset_id: scanData.asset_id,
        asset_unit_id: scanData.asset_unit_id || null,
        found_department_id: scanData.found_department_id || null,
      };
      const recordedScan = await pcmsApi.scanAuditAsset(scanData.audit_id, payload);
      setManualScanRows((current) => [
        recordedScan,
        ...current.filter((scan) => scan.id !== recordedScan.id),
      ]);
      setSuccess("Asset scan recorded. You can continue scanning assets for this audit.");
      try {
        await refreshManualScanRows(scanData.audit_id);
      } catch (refreshError) {
        setManualScanRowsError(
          `Scan recorded, but the history could not be refreshed: ${refreshError?.message || "Please reopen the scan form to reload it."}`,
        );
      }
      setScanData({
        audit_id: scanData.audit_id,
        asset_id: "",
        asset_unit_id: "",
        found_department_id: scanData.found_department_id,
      });
      setAssetQuery("");
      setScanAssetUnits([]);
      setScanAssetUnitsError("");
      setShowAssetSuggestions(false);
      loadAudits();
    } catch (err) {
      setError(err?.message || "Unable to record the audit scan.");
    }
  };

  const handleSelectScanAsset = async (asset) => {
    const requestId = ++scanUnitRequestId.current;
    setScanData((current) => ({
      ...current,
      asset_id: asset.id,
      asset_unit_id: "",
    }));
    setAssetQuery(`${asset.name} · ${asset.property_number || asset.asset_id}`);
    setShowAssetSuggestions(false);
    setScanAssetUnits([]);
    setScanAssetUnitsError("");
    setScanAssetUnitsLoading(true);
    setError(null);
    try {
      const units = await pcmsApi.assetUnits(asset.id);
      if (requestId === scanUnitRequestId.current) {
        setScanAssetUnits((units || []).filter((unit) => unit.status === "assigned"));
      }
    } catch (err) {
      if (requestId === scanUnitRequestId.current) {
        setScanAssetUnitsError(err?.message || "Unable to load physical units for this asset.");
      }
    } finally {
      if (requestId === scanUnitRequestId.current) {
        setScanAssetUnitsLoading(false);
      }
    }
  };

  const handleChangeScanAssetQuery = (value) => {
    scanUnitRequestId.current += 1;
    setScanAssetUnits([]);
    setScanAssetUnitsError("");
    setScanAssetUnitsLoading(false);
    setAssetQuery(value);
    setShowAssetSuggestions(true);
    setScanData((current) => ({
      ...current,
      asset_id: "",
      asset_unit_id: "",
    }));
  };

  const handleCompleteAudit = async (id) => {
    try {
      const details = await pcmsApi.fetchAudit(id);
      const auditType = details?.audit?.audit_type || "assets";
      const uncountedAssets = ["assets", "combined"].includes(auditType)
        ? details?.summary?.uncounted_assets || 0
        : 0;
      const uncountedSupplies = ["supplies", "combined"].includes(auditType)
        ? (details?.summary?.expected_supplies || 0) - (details?.summary?.counted_supplies || 0)
        : 0;
      const incompleteParts = [];
      if (uncountedAssets > 0) incompleteParts.push(`${uncountedAssets} asset(s) remain physically uncounted`);
      if (uncountedSupplies > 0) incompleteParts.push(`${uncountedSupplies} supply item(s) remain uncounted`);
      if (incompleteParts.length > 0 && !window.confirm(`${incompleteParts.join(" and ")}. Complete the audit anyway?`)) {
        return;
      }
      await pcmsApi.completeAudit(id);
      setSuccess("Audit completed and summary generated");
      loadAudits();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCountSupply = async (auditId, supply) => {
    const countedQuantity = window.prompt(
      `Physical count for ${supply.name} (${supply.unit || "units"})`,
      supply.counted_quantity ?? supply.expected_quantity ?? 0,
    );
    if (countedQuantity === null) return;

    const parsedQuantity = Number(countedQuantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
      setError("Supply count must be a whole number of zero or more.");
      return;
    }

    try {
      await pcmsApi.countAuditSupply(auditId, {
        supply_id: supply.id,
        counted_quantity: parsedQuantity,
      });
      setSuccess("Supply count recorded");
      setAuditDetails(await pcmsApi.fetchAudit(auditId));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCountAsset = async (auditId, asset) => {
    const countedQuantity = window.prompt(
      `Physical count for ${asset.name}`,
      asset.physical_quantity ?? asset.system_quantity ?? 0,
    );
    if (countedQuantity === null) return;

    const parsedQuantity = Number(countedQuantity);
    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
      setError("Asset count must be a whole number of zero or more.");
      return;
    }

    try {
      await pcmsApi.countAuditAsset(auditId, {
        asset_id: asset.id,
        counted_quantity: parsedQuantity,
      });
      setSuccess("Asset physical count recorded");
      setAuditDetails(await pcmsApi.fetchAudit(auditId));
    } catch (err) {
      setError(err.message);
    }
  };

  const canEditDelete = currentUser?.role === ROLES.SYSTEM_ADMIN;
  const firstAuditYear = 2024;
  const lastAuditYear = Math.max(firstAuditYear, new Date().getFullYear() + 5);
  const auditYears = Array.from(
    { length: lastAuditYear - firstAuditYear + 1 },
    (_, index) => String(lastAuditYear - index),
  );
  const auditSessionById = new Map();
  const orderedAudits = [...audits].sort((first, second) => {
    const firstDate = String(first.scheduled_at || "").slice(0, 10);
    const secondDate = String(second.scheduled_at || "").slice(0, 10);
    return firstDate.localeCompare(secondDate) || Number(first.id) - Number(second.id);
  });
  const auditSessionsByScope = new Map();
  orderedAudits.forEach((audit) => {
    const year = String(audit.scheduled_at || "").slice(0, 4);
    const scope = `${year}:${audit.department_id ?? "unassigned"}`;
    const session = (auditSessionsByScope.get(scope) || 0) + 1;
    auditSessionsByScope.set(scope, session);
    auditSessionById.set(audit.id, session);
  });
  const filteredAudits = audits
    .filter((audit) => {
      const scheduledYear = String(audit.scheduled_at || "").slice(0, 4);
      return (
        (!historyFilters.department_id ||
          String(audit.department_id || "") === historyFilters.department_id) &&
        (!historyFilters.status || audit.status === historyFilters.status) &&
        (!historyFilters.year || scheduledYear === historyFilters.year) &&
        (!historyFilters.session ||
          String(auditSessionById.get(audit.id) || "") === historyFilters.session)
      );
    })
    .sort((first, second) => {
      const firstCreatedAt = Date.parse(first.created_at || "");
      const secondCreatedAt = Date.parse(second.created_at || "");
      if (Number.isFinite(firstCreatedAt) && Number.isFinite(secondCreatedAt) && firstCreatedAt !== secondCreatedAt) {
        return secondCreatedAt - firstCreatedAt;
      }

      const firstId = Number(first.id);
      const secondId = Number(second.id);
      if (Number.isFinite(firstId) && Number.isFinite(secondId) && firstId !== secondId) {
        return secondId - firstId;
      }

      return String(second.scheduled_at || "").localeCompare(String(first.scheduled_at || ""));
    });

  const handleViewAudit = async (audit) => {
    setError(null);
    try {
      setAuditDetails(await pcmsApi.fetchAudit(audit.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdateAudit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    try {
      await pcmsApi.updateAudit(editAudit.id, editAudit);
      setSuccess("Audit updated successfully");
      setEditAudit(null);
      await loadAudits();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteAudit = async () => {
    if (!deleteAudit) return;
    setActionLoading(true);
    try {
      await pcmsApi.deleteAudit(deleteAudit.id);
      setSuccess("Audit deleted successfully");
      setDeleteAudit(null);
      await loadAudits();
    } catch (err) {
      setError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const printAudit = (
    audit,
    details = {},
    printWindow = window.open("", "_blank", "width=900,height=760"),
  ) => {
    if (!printWindow) return;
    const scans = details.audit?.audit_scans || audit.audit_scans || audit.auditScans || [];
    const summary = details.summary || {};
    const escapeHtml = (value) => String(value ?? "-").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
    const expectedRows = (details.expected_assets || []).map((asset) => `
      <tr>
        <td>${escapeHtml(asset.property_number)}</td>
        <td>${escapeHtml(asset.name)}</td>
        <td>${escapeHtml(asset.system_quantity)}</td>
        <td>${escapeHtml(asset.physical_quantity)}</td>
        <td>${escapeHtml(asset.variance)}</td>
        <td>${escapeHtml(asset.result)}</td>
      </tr>`).join("");
    const scanRows = scans.map((scan) => `
      <tr>
        <td>${escapeHtml(scan.asset?.property_number || scan.asset_id)}</td>
        <td>${escapeHtml(scan.asset?.name)}</td>
        <td>${escapeHtml(scan.asset_unit?.unit_code || scan.assetUnit?.unit_code)}</td>
        <td>${escapeHtml(scan.found_department?.name || scan.foundDepartment?.name || scan.found_department_id)}</td>
        <td>${escapeHtml(scan.result)}</td>
      </tr>`).join("");
    printWindow.document.write(`<!doctype html>
      <html><head><title>${escapeHtml(audit.audit_number || "Audit")}</title>
      <style>body{font:14px Arial,sans-serif;color:#172033;margin:36px}h1{margin:0}h2{margin:28px 0 10px}p{margin:6px 0 20px;color:#64748b}.meta{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:20px 0}.meta b{display:block;color:#64748b;font-size:11px;text-transform:uppercase}table{width:100%;border-collapse:collapse}th,td{border:1px solid #d8dee9;padding:8px;text-align:left}th{background:#f1f5f9;font-size:11px;text-transform:uppercase}</style>
      </head><body><h1>Physical Audit</h1><p>${escapeHtml(audit.audit_number)}</p>
      <div class="meta"><div><b>Area</b>${escapeHtml(audit.area)}</div>
      <div><b>Department</b>${escapeHtml(audit.department?.name || audit.department_name || audit.department_id)}</div>
      <div><b>Scheduled</b>${escapeHtml(audit.scheduled_at ? new Date(audit.scheduled_at).toLocaleDateString() : "-")}</div>
      <div><b>Status</b>${escapeHtml(audit.status)}</div>
      <div><b>Verified</b>${summary.verified ?? scans.filter((scan) => scan.result === "verified").length}</div>
      <div><b>Unexpected Assets</b>${summary.unexpected_assets ?? scans.filter((scan) => scan.result === "unexpected").length}</div>
      <div><b>Wrong Department</b>${summary.wrong_department ?? scans.filter((scan) => scan.result === "wrong_department").length}</div></div>
      <h2>Expected asset checklist</h2><table><thead><tr><th>Property No.</th><th>Asset</th><th>Expected Qty</th><th>Physical Qty</th><th>Variance</th><th>Verification</th></tr></thead>
      <tbody>${expectedRows || '<tr><td colspan="6">No expected assets recorded.</td></tr>'}</tbody></table>
      <h2>Scan results</h2><table><thead><tr><th>Property No.</th><th>Asset</th><th>Physical Unit</th><th>Found Department</th><th>Result</th></tr></thead>
      <tbody>${scanRows || '<tr><td colspan="5">No scans recorded.</td></tr>'}</tbody></table>
      <script>window.print();</script></body></html>`);
    printWindow.document.close();
  };

  const handlePrintAudit = async (audit) => {
    const printWindow = window.open("", "_blank", "width=900,height=760");
    if (!printWindow) return;

    try {
      const details = await pcmsApi.fetchAudit(audit.id);
      const departmentName = departments.find(
        (department) => String(department.id) === String(audit.department_id),
      )?.name;
      printAudit({ ...audit, department_name: departmentName }, details, printWindow);
    } catch (err) {
      printWindow.close();
      setError(err.message);
    }
  };

  return (
    <ModulePage
      title="Physical Audit"
      subtitle="Schedule audits, scan QR tags, verify OCR labels, and report missing assets."
      primary="Schedule Audit"
      icon={ClipboardCheck}
      onPrimary={() => setShowForm(!showForm)}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      {showForm && (
        <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="schedule-audit-title">
          <div className="modal-card audit-modal-card">
            <div className="modal-header audit-modal-header">
              <div className="audit-modal-heading">
                <span className="audit-modal-icon"><ClipboardCheck size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Physical Inventory</p>
                  <h3 id="schedule-audit-title">Schedule audit</h3>
                  <p className="modal-subtitle">Create an audit session and scan registered asset tags.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowForm(false)} aria-label="Close audit form"><X size={18} /></button>
            </div>
            <form className="audit-form" onSubmit={handleCreateAudit}>
              <div className="audit-form-grid">
            <div className="field-row">
              <label>Audit Area</label>
              <input
                value={formData.area}
                onChange={(e) =>
                  setFormData({ ...formData, area: e.target.value })
                }
                required
              />
            </div>
            <div className="field-row">
              <label>Audit Type</label>
              <select
                value={formData.audit_type}
                onChange={(e) =>
                  setFormData({ ...formData, audit_type: e.target.value })
                }
                required
              >
                <option value="assets">Asset Audit</option>
                <option value="supplies">Supplies Audit</option>
                <option value="combined">Combined Audit</option>
              </select>
            </div>
            <div className="field-row">
              <label>Department</label>
              <select
                value={formData.department_id}
                onChange={(e) =>
                  setFormData({ ...formData, department_id: e.target.value })
                }
                required
              >
                <option value="">Select department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field-row">
              <label>Scheduled Date</label>
              <input
                type="date"
                min={todayIso}
                value={formData.scheduled_date}
                onChange={(e) =>
                  setFormData({ ...formData, scheduled_date: e.target.value })
                }
                required
              />
            </div>
              </div>
            <div className="modal-actions audit-modal-actions">
              <button className="primary-button" type="submit">
                Schedule Audit
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
            </form>
          </div>
        </div>
      )}

      {showScan && selectedAudit && (
        <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="manual-audit-scan-title">
          <div className="modal-card audit-scan-modal-card audit-manual-scan-modal">
            <div className="modal-header audit-modal-header">
              <div className="audit-modal-heading">
                <span className="audit-modal-icon"><QrCode size={18} /></span>
                <div>
                  <p className="modal-eyebrow">Asset Verification</p>
                  <h3 id="manual-audit-scan-title">Scan audit asset</h3>
                  <p className="modal-subtitle">Select the department where the asset was physically found.</p>
                </div>
              </div>
              <button className="icon-button" type="button" onClick={() => setShowScan(false)} aria-label="Close scan form"><X size={18} /></button>
            </div>
            <form className="audit-form" onSubmit={handleScanAsset}>
              <div className="audit-form-grid">
            <div className="field-row">
              <label>Asset</label>
              <div style={{ position: "relative" }}>
                <input
                  value={assetQuery}
                  onChange={(e) => handleChangeScanAssetQuery(e.target.value)}
                  onFocus={() => setShowAssetSuggestions(true)}
                  onBlur={() =>
                    setTimeout(() => setShowAssetSuggestions(false), 150)
                  }
                  placeholder="Type to search assets..."
                  required
                />
                {showAssetSuggestions && (
                  <ul
                    className="suggestions-list"
                    style={{
                      position: "absolute",
                      zIndex: 9999,
                      left: 0,
                      top: "calc(100% + 8px)",
                      width: "100%",
                      maxWidth: 560,
                      maxHeight: 220,
                      overflow: "auto",
                      background: "#fff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: 8,
                      padding: 0,
                      boxShadow: "0 8px 24px rgba(15,23,42,0.08)",
                      listStyle: "none",
                    }}
                  >
                    {assetsList
                      .filter((a) => {
                        const q = assetQuery.trim().toLowerCase();
                        if (!q) return true;
                        return (
                          (a.name || "").toLowerCase().includes(q) ||
                          (a.property_number || "").toLowerCase().includes(q) ||
                          (a.asset_id || "").toLowerCase().includes(q)
                        );
                      })
                      .slice(0, 10)
                      .map((a) => (
                        <li
                          key={a.id}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid rgba(0,0,0,0.04)",
                          }}
                          onMouseDown={(ev) => {
                            ev.preventDefault();
                            handleSelectScanAsset(a);
                          }}
                        >
                          <strong style={{ display: "block" }}>{a.name}</strong>
                          <div style={{ fontSize: 12, color: "#666" }}>
                            {a.property_number || a.asset_id}
                          </div>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </div>
            <div className="field-row audit-physical-unit-field">
              <label htmlFor="audit-physical-unit">Physical Unit</label>
              <select
                id="audit-physical-unit"
                value={scanData.asset_unit_id}
                onChange={(event) =>
                  setScanData((current) => ({
                    ...current,
                    asset_unit_id: event.target.value,
                  }))
                }
                disabled={!scanData.asset_id || scanAssetUnitsLoading || scanAssetUnits.length === 0}
                required={scanAssetUnits.length > 0}
              >
                <option value="">
                  {scanAssetUnitsLoading
                    ? "Loading physical units..."
                    : !scanData.asset_id
                      ? "Select an asset first"
                      : scanAssetUnits.length === 0
                        ? "No physical units registered"
                        : "Select physical unit"}
                </option>
                {scanAssetUnits.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.unit_code || `Unit ${unit.id}`}
                    {unit.serial_number ? ` · SN ${unit.serial_number}` : ""}
                    {unit.status ? ` · ${unit.status}` : ""}
                  </option>
                ))}
              </select>
              {scanAssetUnitsError && (
                <small className="audit-unit-error" role="alert">{scanAssetUnitsError}</small>
              )}
              {scanData.asset_id && !scanAssetUnitsLoading && scanAssetUnits.length === 0 && (
                <small>No assigned physical units are available for selection. You can still record the asset scan.</small>
              )}
            </div>
            <div className="field-row">
              <label>Found Department</label>
              <select
                value={scanData.found_department_id}
                onChange={(e) =>
                  setScanData({
                    ...scanData,
                    found_department_id: e.target.value,
                  })
                }
                required
              >
                <option value="">Select department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
              </div>
            <div className="modal-actions audit-modal-actions">
              <button className="primary-button" type="submit">
                Record Scan
              </button>
              <button
                className="secondary-button"
                type="button"
                onClick={() => setShowScan(false)}
              >
                Done Scanning
              </button>
            </div>
            </form>
            <section className="audit-manual-scan-history" aria-labelledby="manual-audit-scan-history-title">
              <div className="audit-manual-scan-history-heading">
                <div>
                  <h4 id="manual-audit-scan-history-title">Scanned assets</h4>
                  <p>Scans recorded for {selectedAudit.audit_number || "this audit"}.</p>
                </div>
                <span>{manualScanRows.length}</span>
              </div>
              {manualScanRowsError && <div className="alert danger" role="alert">{manualScanRowsError}</div>}
              <div className="table-card audit-manual-scan-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Property No.</th>
                      <th>Asset</th>
                      <th>Physical Unit</th>
                      <th>Found Department</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {manualScanRowsLoading ? (
                      <tr><td colSpan="5">Loading audit scans...</td></tr>
                    ) : manualScanRows.length === 0 ? (
                      <tr><td colSpan="5">No assets scanned for this audit yet.</td></tr>
                    ) : manualScanRows.map((scan) => (
                      <tr key={scan.id}>
                        <td>{scan.asset?.property_number || scan.asset_id || "-"}</td>
                        <td>{scan.asset?.name || "-"}</td>
                        <td>{scan.asset_unit?.unit_code || scan.assetUnit?.unit_code || "-"}</td>
                        <td>{scan.found_department?.name || scan.foundDepartment?.name || scan.found_department_id || "-"}</td>
                        <td><span className={`status ${scan.result === "verified" ? "success" : scan.result === "wrong_department" || scan.result === "missing" ? "danger" : "warning"}`}>{String(scan.result || "-").replaceAll("_", " ")}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      )}

      {showMobileScan && selectedAudit && (
        <MobileAuditScanner
          audit={selectedAudit}
          departments={departments}
          onClose={() => {
            setShowMobileScan(false);
            loadAudits();
          }}
        />
      )}

      <div className="data-toolbar audit-history-filters" aria-label="Filter audit history">
        <label>
          Department
          <select
            value={historyFilters.department_id}
            onChange={(event) =>
              setHistoryFilters({ ...historyFilters, department_id: event.target.value })
            }
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select
            value={historyFilters.status}
            onChange={(event) =>
              setHistoryFilters({ ...historyFilters, status: event.target.value })
            }
          >
            <option value="">All statuses</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label>
          From
          <select
            value={historyFilters.year}
            onChange={(event) => setHistoryFilters({
              ...historyFilters,
              year: event.target.value,
              session: event.target.value ? historyFilters.session : "",
            })}
          >
            <option value="">All years</option>
            {auditYears.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </label>
        <label>
          Sessions
          <select
            value={historyFilters.session}
            disabled={!historyFilters.year}
            onChange={(event) =>
              setHistoryFilters({ ...historyFilters, session: event.target.value })
            }
          >
            <option value="">
              {historyFilters.year ? "All sessions" : "Select a year first"}
            </option>
            <option value="1">1st audit session</option>
            <option value="2">2nd audit session</option>
          </select>
        </label>
        {(historyFilters.department_id ||
          historyFilters.status ||
          historyFilters.year ||
          historyFilters.session) && (
          <button
            className="secondary-button"
            type="button"
            onClick={() =>
              setHistoryFilters({
                department_id: "",
                status: "",
                year: "",
                session: "",
              })
            }
          >
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading-card">Loading audits...</div>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Audit Area</th>
                <th>Type</th>
                <th>Audit No.</th>
                <th>Department</th>
                <th>Scheduled</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAudits.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    {audits.length === 0
                      ? "No audit sessions yet."
                      : "No audit sessions match these filters."}
                  </td>
                </tr>
              ) : (
                filteredAudits.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.area}</strong>
                    </td>
                    <td>{item.audit_type || "assets"}</td>
                    <td>{item.audit_number}</td>
                    <td>
                      {departments.find((d) => d.id === item.department_id)
                        ?.name ||
                        (item.department_id
                          ? `Dept ${item.department_id}`
                          : "—")}
                    </td>
                    <td>
                      {item.scheduled_at
                        ? new Date(item.scheduled_at).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <span
                        className={`status ${item.status === "completed" ? "success" : "info"}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="inline-actions small">
                        <button
                          className="icon-button"
                          type="button"
                          title="View audit verification"
                          aria-label={`View ${item.audit_number}`}
                          onClick={() => handleViewAudit(item)}
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          className="icon-button"
                          type="button"
                          title="Print audit"
                          aria-label={`Print ${item.audit_number}`}
                          onClick={() => handlePrintAudit(item)}
                        >
                          <Printer size={14} />
                        </button>
                        {canEditDelete && item.status !== "completed" && (
                          <button
                            className="icon-button"
                            type="button"
                            title="Edit audit"
                            aria-label={`Edit ${item.audit_number}`}
                            onClick={() =>
                              setEditAudit({
                                ...item,
                                area: item.area || "",
                                scheduled_date: item.scheduled_at
                                  ? item.scheduled_at.slice(0, 10)
                                  : "",
                              })
                            }
                          >
                            <Pencil size={14} />
                          </button>
                        )}
                        {canEditDelete && item.status !== "completed" && (
                          <button
                            className="icon-button danger-action"
                            type="button"
                            title="Delete audit"
                            aria-label={`Delete ${item.audit_number}`}
                            onClick={() => setDeleteAudit(item)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                        {item.status !== "completed" && ["assets", "combined"].includes(item.audit_type || "assets") && (
                          <>
                            <button
                              className="icon-button audit-action-button"
                              type="button"
                              title="Manual scan"
                              aria-label={`Manual scan ${item.audit_number}`}
                              onClick={() => {
                                setSelectedAudit(item);
                                setAssetQuery("");
                                setScanAssetUnits([]);
                                setScanAssetUnitsError("");
                                setShowAssetSuggestions(false);
                                setScanData({
                                  audit_id: item.id,
                                  asset_id: "",
                                  asset_unit_id: "",
                                  found_department_id: item.department_id || "",
                                });
                                setShowScan(true);
                              }}
                            >
                              <QrCode size={14} />
                            </button>
                            <button
                              className="icon-button audit-action-button audit-action-button-primary"
                              type="button"
                              title="Scan with camera"
                              aria-label={`Scan with camera ${item.audit_number}`}
                              onClick={() => {
                                setSelectedAudit(item);
                                setShowMobileScan(true);
                              }}
                            >
                              <Camera size={14} />
                            </button>
                          </>
                        )}
                        {item.status !== "completed" && (
                          <button
                            className="icon-button audit-action-button audit-action-button-success"
                            type="button"
                            title="Complete audit"
                            aria-label={`Complete audit ${item.audit_number}`}
                            onClick={() => handleCompleteAudit(item.id)}
                          >
                            <CheckCircle2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {auditDetails && (
        <AuditVerificationModal
          details={auditDetails}
          onClose={() => setAuditDetails(null)}
          onPrint={() => printAudit(auditDetails.audit, auditDetails)}
          onCountAsset={handleCountAsset}
          onCountSupply={handleCountSupply}
        />
      )}

      {editAudit && (
        <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card audit-edit-modal">
            <div className="modal-header">
              <h3>Edit Audit</h3>
              <button className="icon-button" type="button" onClick={() => setEditAudit(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleUpdateAudit}>
              <label>Audit Area<input value={editAudit.area || ""} onChange={(e) => setEditAudit({ ...editAudit, area: e.target.value })} required /></label>
              <label>Audit Type<select value={editAudit.audit_type || "assets"} onChange={(e) => setEditAudit({ ...editAudit, audit_type: e.target.value })} required><option value="assets">Asset Audit</option><option value="supplies">Supplies Audit</option><option value="combined">Combined Audit</option></select></label>
              <label>Department<select value={editAudit.department_id || ""} onChange={(e) => setEditAudit({ ...editAudit, department_id: e.target.value })} required><option value="">Select department</option>{departments.map((dept) => <option key={dept.id} value={dept.id}>{dept.name}</option>)}</select></label>
              <label>Scheduled Date<input type="date" min={todayIso} value={editAudit.scheduled_date || ""} onChange={(e) => setEditAudit({ ...editAudit, scheduled_date: e.target.value })} required /></label>
              <div className="modal-actions"><button className="secondary-button" type="button" onClick={() => setEditAudit(null)} disabled={actionLoading}>Cancel</button><button className="primary-button" type="submit" disabled={actionLoading}>{actionLoading ? "Saving..." : "Save Changes"}</button></div>
            </form>
          </div>
        </div>
      )}

      {deleteAudit && (
        <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card confirm-dialog">
            <div className="modal-header"><h3>Delete Audit?</h3><button className="icon-button" type="button" onClick={() => setDeleteAudit(null)} aria-label="Close"><X size={18} /></button></div>
            <p>Delete audit <strong>{deleteAudit.audit_number}</strong>? This action cannot be undone.</p>
            <div className="modal-actions"><button className="secondary-button" type="button" onClick={() => setDeleteAudit(null)} disabled={actionLoading}>Cancel</button><button className="danger-button" type="button" onClick={handleDeleteAudit} disabled={actionLoading}><Trash2 size={15} /> {actionLoading ? "Deleting..." : "Delete Audit"}</button></div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function AuditVerificationModal({ details, onClose, onPrint, onCountAsset, onCountSupply }) {
  const audit = details.audit || {};
  const scans = audit.audit_scans || audit.auditScans || [];
  const summary = details.summary || {};
  const expectedAssets = details.expected_assets || [];
  const expectedSupplies = details.expected_supplies || [];
  const includesAssets = ["assets", "combined"].includes(audit.audit_type || "assets");
  const includesSupplies = ["supplies", "combined"].includes(audit.audit_type || "assets");
  const expectedTotal = (includesAssets ? summary.expected || 0 : 0) + (includesSupplies ? summary.expected_supplies || 0 : 0);
  const completedTotal = (includesAssets ? (summary.verified || 0) + (summary.wrong_department || 0) : 0) + (includesSupplies ? summary.counted_supplies || 0 : 0);
  const progressPercent = expectedTotal > 0 ? Math.round((completedTotal / expectedTotal) * 100) : 0;
  return (
    <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="audit-verification-title">
      <div className="modal-card wide-modal audit-verification-modal">
        <div className="modal-header audit-verification-header">
          <div>
            <p className="modal-eyebrow">Physical Inventory</p>
            <h3 id="audit-verification-title">Audit Verification</h3>
            <p className="modal-subtitle">{audit.audit_number || "Audit"} · {audit.area || "Audit details"}</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close audit verification">
            <X size={18} />
          </button>
        </div>
        <div className="audit-verification-body">
          <div className="asset-detail-grid audit-verification-summary">
            <div><span className="asset-detail-label">Audit No.</span><strong>{audit.audit_number || "-"}</strong></div>
            <div><span className="asset-detail-label">Area</span><strong>{audit.area || "-"}</strong></div>
            <div><span className="asset-detail-label">Department</span><strong>{audit.department?.name || audit.department_name || audit.department_id || "-"}</strong></div>
            <div><span className="asset-detail-label">Type</span><strong>{audit.audit_type || "assets"}</strong></div>
            <div><span className="asset-detail-label">Status</span><strong>{audit.status || "-"}</strong></div>
            {includesAssets && <>
              <div><span className="asset-detail-label">Expected Assets</span><strong>{summary.expected ?? 0}</strong></div>
              <div><span className="asset-detail-label">Verified</span><strong>{summary.verified ?? 0}</strong></div>
              <div><span className="asset-detail-label">Unverified</span><strong>{summary.unverified ?? 0}</strong></div>
              <div><span className="asset-detail-label">Unexpected Assets</span><strong>{summary.unexpected_assets ?? 0}</strong></div>
              <div><span className="asset-detail-label">Wrong Department</span><strong>{summary.wrong_department ?? 0}</strong></div>
              <div><span className="asset-detail-label">Missing</span><strong>{summary.missing ?? 0}</strong></div>
            </>}
            {includesSupplies && <>
              <div><span className="asset-detail-label">Expected Supplies</span><strong>{summary.expected_supplies ?? 0}</strong></div>
              <div><span className="asset-detail-label">Counted Supplies</span><strong>{summary.counted_supplies ?? 0}</strong></div>
            </>}
          </div>
          {includesAssets && (
            <p className="modal-subtitle audit-snapshot-note">
              {audit.asset_snapshot_created_at
                ? `Expected assets were saved for this session on ${new Date(audit.asset_snapshot_created_at).toLocaleString()}.`
                : audit.status === "completed"
                  ? "Legacy audit: the original asset baseline was not saved; only recorded scans and counts are available."
                  : "Legacy audit: no fixed asset baseline was saved; the open checklist uses current allocations."}
            </p>
          )}
          {includesAssets && summary.unverified > 0 && (
            <div className="audit-unverified-note" role="note">
              <strong>Why is an asset unverified?</strong>
              <span>An expected asset is unverified until that same asset is scanned. Assets not included in this audit's saved expected list appear as unexpected scans and do not verify another asset.</span>
            </div>
          )}
          <div className="audit-verification-progress">
            <div><strong>Audit progress</strong><span>{Math.min(100, progressPercent)}%</span></div>
            <div className="audit-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.min(100, progressPercent)}>
              <span style={{ width: `${Math.min(100, progressPercent)}%` }} />
            </div>
          </div>
          {expectedSupplies.length > 0 && (
            <section className="audit-verification-section">
              <h4>Supply counts</h4>
              <div className="table-card audit-verification-table-wrap">
                <table>
                  <thead><tr><th>SKU</th><th>Supply</th><th>Expected</th><th>Counted</th><th>Variance</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>{expectedSupplies.map((supply) => (
                    <tr key={supply.id}>
                      <td>{supply.sku || "-"}</td><td>{supply.name || "-"}</td>
                      <td>{supply.expected_quantity ?? 0}</td><td>{supply.counted_quantity ?? "-"}</td>
                      <td>{supply.variance ?? "-"}</td>
                      <td><span className={`status ${supply.status === "matched" ? "success" : supply.status === "variance" ? "danger" : "warning"}`}>{supply.status}</span></td>
                      <td>{audit.status !== "completed" && <button className="small-button" type="button" onClick={() => onCountSupply?.(audit.id, supply)}>{supply.status === "uncounted" ? "Count" : "Recount"}</button>}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>
          )}
          {includesAssets && <>
            <section className="audit-verification-section">
              <h4>Expected assets</h4>
              <div className="table-card audit-verification-table-wrap">
                <table>
                  <thead><tr><th>Property No.</th><th>Asset</th><th>Expected Qty</th><th>Physical Qty</th><th>Variance</th><th>Verification</th><th>Count Status</th><th>Action</th></tr></thead>
                  <tbody>{expectedAssets.length === 0 ? <tr><td colSpan="8">No expected assets were recorded for this audit session.</td></tr> : expectedAssets.map((asset) => (
                    <tr key={asset.id}>
                      <td>{asset.property_number || "-"}</td><td>{asset.name || "-"}</td>
                      <td>{asset.system_quantity ?? 0}</td><td>{asset.physical_quantity ?? "-"}</td>
                      <td>{asset.variance ?? "-"}</td>
                      <td><span className={`status ${asset.result === "verified" ? "success" : asset.result === "missing" || asset.result === "wrong_department" ? "danger" : "warning"}`}>{String(asset.result || "unverified").replaceAll("_", " ")}</span></td>
                      <td><span className={`status ${asset.quantity_status === "matched" ? "success" : asset.quantity_status === "uncounted" ? "warning" : "danger"}`}>{asset.quantity_status}</span></td>
                      <td>{audit.status !== "completed" && <button className="small-button" type="button" onClick={() => onCountAsset?.(audit.id, asset)}>{asset.quantity_status === "uncounted" ? "Count" : "Recount"}</button>}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>
            <section className="audit-verification-section">
              <h4>Scanned assets <span>{scans.length}</span></h4>
              <div className="table-card audit-verification-table-wrap">
                <table>
                  <thead><tr><th>Property No.</th><th>Asset</th><th>Physical Unit</th><th>Found Department</th><th>Result</th></tr></thead>
                  <tbody>{scans.length === 0 ? <tr><td colSpan="5">No scans recorded yet. Scans from manual entry and camera will appear here.</td></tr> : scans.map((scan) => (
                    <tr key={scan.id}>
                      <td>{scan.asset?.property_number || scan.asset_id || "-"}</td>
                      <td>{scan.asset?.name || "-"}</td>
                      <td>{scan.asset_unit?.unit_code || scan.assetUnit?.unit_code || "-"}</td>
                      <td>{scan.found_department?.name || scan.foundDepartment?.name || scan.found_department_id || "-"}</td>
                      <td><span className={`status ${scan.result === "verified" ? "success" : scan.result === "wrong_department" || scan.result === "missing" ? "danger" : "warning"}`}>{String(scan.result || "-").replaceAll("_", " ")}</span></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>
          </>}
        </div>
        <div className="modal-actions audit-verification-actions">
          <button className="secondary-button" type="button" onClick={onClose}>Close</button>
          <button className="primary-button" type="button" onClick={onPrint}><Printer size={15} /> Print Verification</button>
        </div>
      </div>
    </div>
  );
}

const QR_SCAN_COOLDOWN_MS = 3000;

function normalizeAssetQrValue(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";

  try {
    const parsed = JSON.parse(raw);
    return String(parsed.property_number || parsed.asset_id || parsed.id || raw).trim();
  } catch {
    // Asset Registry QR codes currently contain the property number directly.
  }

  try {
    const url = new URL(raw);
    return url.searchParams.get("property_number") || url.searchParams.get("asset_id") || url.pathname.split("/").filter(Boolean).pop() || raw;
  } catch {
    return raw.replace(/^PCMS[-_ ]?ASSET[:#\- ]*/i, "").trim();
  }
}

function MobileAuditScanner({ audit, departments, onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const lastCodeRef = useRef({ text: null, at: 0 });
  const scannedAssetIdsRef = useRef(new Set());

  const [cameraError, setCameraError] = useState(null);
  const [foundDepartmentId, setFoundDepartmentId] = useState(
    audit.department_id || "",
  );
  const [feed, setFeed] = useState([]);
  const [feedLoading, setFeedLoading] = useState(true);
  const [manualCode, setManualCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setFeedLoading(true);
    pcmsApi.fetchAudit(audit.id)
      .then((details) => {
        if (cancelled) return;
        const scans = details?.audit?.audit_scans || details?.audit?.auditScans || [];
        const existingAssetIds = scans.map((scan) => scan.asset_id);
        scannedAssetIdsRef.current = new Set(existingAssetIds);
        setFeed(scans.map((scan) => ({
          id: scan.id,
          name: scan.asset?.name || `Asset #${scan.asset_id}`,
          property_number: scan.asset?.property_number || scan.asset_id,
          physical_unit: scan.asset_unit?.unit_code || scan.assetUnit?.unit_code || "-",
          found_department: scan.found_department?.name || scan.foundDepartment?.name || scan.found_department_id || "-",
          result: scan.result || "unverified",
          scanned_at: scan.scanned_at,
        })).reverse());
      })
      .catch((err) => {
        if (!cancelled) {
          setToast({ type: "error", text: err?.message || "Unable to load existing audit scans." });
        }
      })
      .finally(() => {
        if (!cancelled) setFeedLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [audit.id]);

  const processCode = async (code) => {
    const trimmed = (code || "").trim();
    if (!trimmed || !foundDepartmentId) return;
    const assetQrValue = normalizeAssetQrValue(trimmed);

    const now = Date.now();
    if (
      lastCodeRef.current.text === trimmed &&
      now - lastCodeRef.current.at < QR_SCAN_COOLDOWN_MS
    ) {
      return;
    }
    lastCodeRef.current = { text: trimmed, at: now };

    setBusy(true);
    setToast(null);
    try {
      const matches = await pcmsApi.assets({ search: assetQrValue, limit: 10 });
      const asset =
        matches.find(
          (a) =>
            [a.property_number, a.asset_id, a.id]
              .map((value) => String(value || "").toLowerCase())
              .includes(assetQrValue.toLowerCase()),
        ) || matches[0];

      if (!asset) {
        setToast({ type: "error", text: `No registered asset found for "${assetQrValue}".` });
        return;
      }

      if (scannedAssetIdsRef.current.has(asset.id)) {
        setToast({
          type: "info",
          text: `${asset.property_number} already scanned this session.`,
        });
        return;
      }

      const scan = await pcmsApi.scanAuditAsset(audit.id, {
        asset_id: asset.id,
        found_department_id: foundDepartmentId,
      });

      scannedAssetIdsRef.current.add(asset.id);
      const result = scan?.result || scan?.data?.result || "verified";
      setFeed((current) => [
        {
          id: `${asset.id}-${now}`,
          name: asset.name,
          property_number: asset.property_number,
          physical_unit: scan?.asset_unit?.unit_code || scan?.assetUnit?.unit_code || "-",
          found_department: scan?.found_department?.name || scan?.foundDepartment?.name || foundDepartmentId,
          result,
          scanned_at: scan?.scanned_at || new Date(now).toISOString(),
        },
        ...current,
      ]);
      setToast({
        type: result === "verified" ? "success" : "warning",
        text: `${asset.property_number} · ${result.replace("_", " ")}`,
      });
    } catch (err) {
      setToast({ type: "error", text: err?.message || "Scan failed." });
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        tick();
      } catch (err) {
        setCameraError(
          err?.message || "Camera unavailable. Use manual entry below.",
        );
      }
    }

    function tick() {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        if (code?.data) {
          processCode(code.data);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }

    startCamera();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (streamRef.current)
        streamRef.current.getTracks().forEach((track) => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [foundDepartmentId]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    processCode(manualCode);
    setManualCode("");
  };

  return (
    <div className="modal-overlay audit-modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-card mobile-audit-scanner-card">
        <div className="modal-header">
          <div className="mobile-audit-scanner-heading">
            <span className="audit-modal-icon"><Camera size={18} /></span>
            <div>
              <p className="modal-eyebrow">Physical Audit</p>
              <h3>Scan asset tag</h3>
              <p className="modal-subtitle">{audit.area} · Point the camera at a registered QR code.</p>
            </div>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="mobile-audit-scanner-body">
        <div className="field-row mobile-audit-department-field">
          <label>Found In Department</label>
          <select
            value={foundDepartmentId}
            onChange={(e) => setFoundDepartmentId(e.target.value)}
            required
          >
            <option value="">Select department</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        {!foundDepartmentId && (
          <div className="form-message error">
            Select the department before scanning.
          </div>
        )}

        {cameraError ? (
          <div className="form-message error">{cameraError}</div>
        ) : (
          <div className="mobile-audit-camera-frame">
            <video
              ref={videoRef}
              muted
              playsInline
            />
            <div className="mobile-audit-camera-guide" aria-hidden="true" />
            <canvas ref={canvasRef} style={{ display: "none" }} />
            <p>Align the QR code inside the frame</p>
          </div>
        )}

        {toast?.type === "error" && (
          <div className="form-message error">{toast.text}</div>
        )}
        <SuccessModal message={toast?.type === "error" ? null : toast?.text} />

        <form
          onSubmit={handleManualSubmit}
          className="mobile-audit-manual-form"
        >
          <input
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            placeholder="Or type property number..."
            disabled={busy}
          />
          <button
            className="secondary-button"
            type="submit"
            disabled={busy || !foundDepartmentId}
          >
            Look Up
          </button>
        </form>

        <div className="table-card mobile-audit-scan-feed">
          <table>
            <thead>
              <tr>
                <th>Property No.</th>
                <th>Asset</th>
                <th>Physical Unit</th>
                <th>Found Department</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {feedLoading ? (
                <tr>
                  <td colSpan="5">Loading previously scanned assets...</td>
                </tr>
              ) : feed.length === 0 ? (
                <tr>
                  <td colSpan="5">No assets have been scanned for this audit yet.</td>
                </tr>
              ) : (
                feed.map((row) => (
                  <tr key={row.id}>
                    <td>{row.property_number}</td>
                    <td>{row.name}</td>
                    <td>{row.physical_unit || "-"}</td>
                    <td>{row.found_department || "-"}</td>
                    <td>
                      <span
                        className={`status ${row.result === "verified" ? "success" : "warning"}`}
                      >
                        {row.result}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="modal-actions mobile-audit-scanner-actions">
          <button className="primary-button" type="button" onClick={onClose}>
            Done Scanning ({feed.length} scanned)
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}

function OcrPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [ocrResult, setOcrResult] = useState(null);
  const [ocrHistory, setOcrHistory] = useState([]);
  const [detectedItems, setDetectedItems] = useState([]);
  const [fieldConfidence, setFieldConfidence] = useState({});
  const [fieldDetails, setFieldDetails] = useState({});
  const [isScanning, setIsScanning] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [departmentsList, setDepartmentsList] = useState([]);
  const [ocrCompleted, setOcrCompleted] = useState(false);
  const lastOcrImageKeyRef = useRef("");
  const ocrProcessingRef = useRef(false);
  const [formValues, setFormValues] = useState({
    serial_number: "",
    brand: "",
    model: "",
    name: "",
    description: "",
    department_id: "",
    location: "",
    purchase_date: "",
    purchase_cost: "",
    quantity: "",
    warranty_until: "",
    condition: "",
    status: "available",
  });

  useEffect(
    () => () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    },
    [previewUrl],
  );

  useEffect(() => {
    pcmsApi
      .departments()
      .then(setDepartmentsList)
      .catch(() => {});
    pcmsApi
      .ocrHistory({ limit: 6 })
      .then(setOcrHistory)
      .catch(() => {});
  }, []);

  const imageKey = (file) =>
    file
      ? `${file.name || "capture"}-${file.size}-${file.lastModified || 0}`
      : "";

  const prepareImageForUpload = async (
    file,
    { maxWidth = 1600, maxHeight = 1600, maxBytes = 2 * 1024 * 1024 } = {},
  ) => {
    if (!file || !file.type.startsWith("image/")) return file;

    if (file.size <= maxBytes) {
      return file;
    }

    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Unable to read image file."));
      reader.readAsDataURL(file);
    });

    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Unable to decode image file."));
      img.src = dataUrl;
    });

    const scale = Math.min(
      1,
      maxWidth / image.width,
      maxHeight / image.height,
    );

    const width = Math.max(1, Math.round(image.width * scale));
    const height = Math.max(1, Math.round(image.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, width, height);

    const mimeType = file.type === "image/png" ? "image/jpeg" : "image/jpeg";
    let quality = 0.78;
    let blob = null;

    while (quality >= 0.3) {
      blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, mimeType, quality);
      });

      if (blob && blob.size <= maxBytes) {
        break;
      }

      quality -= 0.1;
    }

    if (!blob) {
      return file;
    }

    const compressedFile = new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
      type: "image/jpeg",
      lastModified: Date.now(),
    });

    return compressedFile.size <= maxBytes ? compressedFile : file;
  };

  const handleImageSelect = (file) => {
    if (!file) return;
    setError("");
    setSuccessMessage("");
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setOcrResult(null);
    setDetectedItems([]);
    setFieldConfidence({});
    setFieldDetails({});
    setOcrCompleted(false);
    runOcrForImage(file);
  };

  const resolveDepartmentId = (departmentName) => {
    if (!departmentName) {
      return "";
    }

    const normalizedName = String(departmentName).trim().toLowerCase();
    const matchedDepartment = departmentsList.find(
      (department) =>
        String(department.name).trim().toLowerCase() === normalizedName,
    );

    return matchedDepartment ? String(matchedDepartment.id) : "";
  };

  const runOcrForImage = async (imageFile, { force = false } = {}) => {
    if (!imageFile) {
      setError("Choose an image first.");
      return;
    }

    const key = imageKey(imageFile);
    if (
      ocrProcessingRef.current ||
      isScanning ||
      (!force && lastOcrImageKeyRef.current === key)
    ) {
      return;
    }

    lastOcrImageKeyRef.current = key;
    ocrProcessingRef.current = true;
    setIsScanning(true);
    setError("");
    setSuccessMessage("");

    try {
      const session = await getCurrentSession();
      if (!session) {
        setError("Please sign in to run OCR scan.");
        lastOcrImageKeyRef.current = "";
        setIsScanning(false);
        return;
      }

      const uploadFile = await prepareImageForUpload(imageFile);
      const formData = new FormData();
      formData.append("image", uploadFile, uploadFile.name || "ocr-image.jpg");
      const response = await pcmsApi.scanOcr(formData);
      const structuredData = response?.details || response?.data || {};
      const isSuccessful = response?.success !== false;

      if (!isSuccessful) {
        const message =
          response?.message || "OCR returned an unsuccessful response.";
        throw new Error(message);
      }

      const condition = (structuredData.condition || "").toLowerCase();
      const normalizedCondition = [
        "good",
        "needs_repair",
        "damaged",
        "under_inspection",
      ].includes(condition)
        ? condition
        : "";
      setOcrResult(response);
      setDetectedItems(Array.isArray(response?.items) ? response.items : []);
      setFieldConfidence(response?.field_confidence || {});
      setFieldDetails(response?.field_details || {});
      setOcrCompleted(true);
      setError("");
      setSuccessMessage(
        response?.message ||
          "OCR completed. Please review the extracted information.",
      );
      setFormValues((current) => {
        const departmentId = resolveDepartmentId(structuredData.department);

        return {
          ...current,
          serial_number: structuredData.serial_number || "",
          brand: structuredData.brand || "",
          model: structuredData.model || "",
          name: structuredData.asset_name || "",
          description: structuredData.description || "",
          department_id: structuredData.department ? departmentId : "",
          location: structuredData.location || "",
          purchase_date: structuredData.purchase_date || "",
          purchase_cost: structuredData.purchase_cost ? String(structuredData.purchase_cost) : "",
          quantity: structuredData.quantity ? String(structuredData.quantity) : "",
          warranty_until: structuredData.warranty_until || "",
          condition: normalizedCondition,
        };
      });
    } catch (scanError) {
      console.error("OCR scan error:", scanError);
      const message =
        scanError?.message ||
        "OCR could not process this image. Please try again or enter the information manually.";
      setError(message);
      setSuccessMessage("");
      setOcrResult(null);
      setDetectedItems([]);
      setFieldConfidence({});
      setFieldDetails({});
      setOcrCompleted(false);
      lastOcrImageKeyRef.current = "";
    } finally {
      ocrProcessingRef.current = false;
      setIsScanning(false);
    }
  };

  const handleScan = async () => {
    await runOcrForImage(selectedImage, { force: true });
  };

  const [fieldErrors, setFieldErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isScanning || isRegistering) return;
    setError("");
    setSuccessMessage("");
    setFieldErrors({});
    setIsRegistering(true);

    try {
      const quantity = Number(formValues.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a whole number of at least 1.");
      }

      const payload = {
        ...formValues,
        category_id: null,
        department_id: formValues.department_id
          ? Number(formValues.department_id)
          : null,
        purchase_cost: formValues.purchase_cost
          ? Number(formValues.purchase_cost)
          : null,
        quantity,
        purchase_date: formValues.purchase_date || null,
        warranty_until: formValues.warranty_until || null,
        ocr_scan_id: ocrResult?.scan_id || null,
      };

      const created = await pcmsApi.createAsset(payload);
      setSuccessMessage(`Asset registered successfully. Property Number: ${created.property_number}`);
      setSelectedImage(null);
      setPreviewUrl("");
      setOcrResult(null);
      setDetectedItems([]);
      setFieldConfidence({});
      setFieldDetails({});
      setOcrCompleted(false);
      lastOcrImageKeyRef.current = "";
      pcmsApi
        .ocrHistory({ limit: 6 })
        .then(setOcrHistory)
        .catch(() => {});
      setFormValues({
        serial_number: "",
        brand: "",
        model: "",
        name: "",
        description: "",
        department_id: "",
        location: "",
        purchase_date: "",
        purchase_cost: "",
        quantity: "1",
        warranty_until: "",
        condition: "good",
        status: "available",
      });
    } catch (submitError) {
      let parsedError = null;
      try {
        parsedError = JSON.parse(submitError?.message || "{}");
      } catch {
        parsedError = null;
      }

      const validationErrors = parsedError?.payload?.errors || {};
      const fieldMessages = Object.fromEntries(
        Object.entries(validationErrors).map(([key, value]) => [key, Array.isArray(value) ? value[0] : String(value)])
      );

      if (Object.keys(fieldMessages).length > 0) {
        setFieldErrors(fieldMessages);
      }

      setError(
        parsedError?.userMessage ||
        submitError?.message ||
        "Asset registration failed."
      );
    } finally {
      setIsRegistering(false);
    }
  };

  const updateField = (field, value) => {
    setFormValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: "" }));
  };

  const shouldShowOcrStatus = Boolean(ocrCompleted && ocrResult);

  const fieldStatus = (field, value) => {
    if (!shouldShowOcrStatus) {
      return "";
    }

    const status = fieldDetails[field]?.status || (value ? "review" : "missing");
    return status === "detected" ? "Detected" : status === "review" ? "Review" : "Missing";
  };

  const clearOcrSession = () => {
    setSelectedImage(null);
    setPreviewUrl("");
    setOcrResult(null);
    setDetectedItems([]);
    setFieldConfidence({});
    setFieldDetails({});
    setOcrCompleted(false);
    lastOcrImageKeyRef.current = "";
    setError("");
    setSuccessMessage("");
    setFieldErrors({});
    setFormValues({
      serial_number: "",
      brand: "",
      model: "",
      name: "",
      description: "",
      department_id: "",
      location: "",
      purchase_date: "",
      purchase_cost: "",
      quantity: "",
      warranty_until: "",
      condition: "",
      status: "available",
    });
  };

  return (
    <ModulePage
      title="OCR Asset Tagging"
      subtitle="Capture labels, extract fields, show confidence, and auto-fill registration."
      icon={Camera}
    >
      <div className="ocr-layout">
        <div className="capture-panel">
          <div className="camera-frame">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="OCR preview"
                className="ocr-preview-image"
              />
            ) : (
              <Camera size={52} />
            )}
            <strong>
              {isScanning
                ? "Processing Asset Label"
                : previewUrl
                  ? "Image Ready for Review"
                  : "Asset Label Capture"}
            </strong>
            <p>
              {isScanning
                ? "Extracting information using OCR..."
                : previewUrl
                  ? "OCR runs automatically after capture or upload. Review the extracted fields before registering."
                  : "Upload an image or open the camera to scan property tags."}
            </p>
            <div className="inline-actions">
              <label
                className={`primary-button upload-button ${isScanning ? "disabled" : ""}`}
              >
                <Camera size={16} /> Capture / Upload
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  disabled={isScanning}
                  onChange={(event) => {
                    handleImageSelect(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                  hidden
                />
              </label>
              {error && selectedImage && (
                <button
                  className="secondary-button"
                  onClick={handleScan}
                  disabled={isScanning}
                >
                  {isScanning ? "Processing..." : "Retry OCR"}
                </button>
              )}
            </div>
            {ocrResult && (
              <div
                className={`status-pill ${ocrResult.confidence >= 85 ? "success" : ocrResult.confidence >= 70 ? "warning" : "info"}`}
              >
                {ocrResult.processing_status === "completed"
                  ? "Completed"
                  : "Needs Review"}{" "}
                - Confidence {ocrResult.confidence}%
              </div>
            )}
          </div>
          <div className="panel" style={{ marginTop: 16 }}>
            <PanelHeader
              title="OCR History"
              subtitle="Recent scans and registration status."
            />
            <div className="activity-list expanded">
              {ocrHistory.length === 0 ? (
                <p className="small-text">No OCR history yet.</p>
              ) : (
                ocrHistory.map((scan) => (
                  <div key={scan.id}>
                    <span className="activity-dot" />
                    <p>
                      Scan #{scan.id} - {Math.round(scan.confidence)}%
                      confidence -{" "}
                      {(scan.status || "pending_review").replace("_", " ")}
                    </p>
                    <time>{formatRelativeTime(scan.created_at)}</time>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        <div className="panel ocr-result">
          <PanelHeader
            title="Review & Register Asset"
            subtitle={
              isScanning
                ? "OCR is processing. Please wait before registering."
                : ocrResult
                  ? `OCR confidence: ${ocrResult.confidence}%`
                  : "Upload an image and confirm the extracted values."
            }
          />
          {error && <div className="form-message error">{error}</div>}
          <SuccessModal message={successMessage} />
          <form onSubmit={handleSubmit} className="ocr-form">
            <div className="field-row">
              <label>Property Number</label>
              <input value="Auto-generated" readOnly disabled />
            </div>
            <div className="field-row">
              <label>Asset Name</label>
              <input
                value={formValues.name}
                onChange={(event) => updateField("name", event.target.value)}
              />
              <small>{fieldStatus("asset_name", formValues.name)}</small>
            </div>
            <div className="field-row">
              <label>Brand</label>
              <input
                value={formValues.brand}
                onChange={(event) => updateField("brand", event.target.value)}
              />
              <small>{fieldStatus("brand", formValues.brand)}</small>
            </div>
            <div className="field-row">
              <label>Model</label>
              <input
                value={formValues.model}
                onChange={(event) => updateField("model", event.target.value)}
              />
              <small>{fieldStatus("model", formValues.model)}</small>
            </div>
            <div className="field-row">
              <label>Serial Number</label>
              <input
                value={formValues.serial_number}
                onChange={(event) =>
                  updateField("serial_number", event.target.value)
                }
              />
              <small>{fieldStatus("serial_number", formValues.serial_number)}</small>
            </div>
            <div className="field-row">
              <label>Description</label>
              <textarea
                value={formValues.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                rows={3}
              />
              <small>{fieldStatus("description", formValues.description)}</small>
            </div>
            <div className="field-row">
              <label>Department</label>
              <select
                value={formValues.department_id}
                onChange={(event) =>
                  updateField("department_id", event.target.value)
                }
              >
                <option value="">Select department</option>
                {departmentsList.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
              <small>{fieldStatus("department", formValues.department_id)}</small>
            </div>
            <div className="field-row">
              <label>Location</label>
              <input
                value={formValues.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
              />
              <small>{fieldStatus("location", formValues.location)}</small>
            </div>
            <div className="field-row">
              <label>Purchase Date</label>
              <input
                type="date"
                value={formValues.purchase_date}
                onChange={(event) =>
                  updateField("purchase_date", event.target.value)
                }
              />
              <small>{fieldStatus("purchase_date", formValues.purchase_date)}</small>
            </div>
            <div className="field-row">
              <label>Purchase Cost</label>
              <input
                type="number"
                value={formValues.purchase_cost}
                onChange={(event) =>
                  updateField("purchase_cost", event.target.value)
                }
              />
              <small>{fieldStatus("purchase_cost", formValues.purchase_cost)}</small>
            </div>
            <div className="field-row">
              <label>Quantity</label>
              <input
                type="number"
                value={formValues.quantity}
                onChange={(event) =>
                  updateField("quantity", event.target.value)
                }
                required
                min="1"
                step="1"
                placeholder="Enter quantity"
              />
              <small>{fieldStatus("quantity", formValues.quantity)}</small>
            </div>
            <div className="field-row">
              <label>Warranty Until (Optional)</label>
              <input
                type="date"
                value={formValues.warranty_until}
                onChange={(event) =>
                  updateField("warranty_until", event.target.value)
                }
              />
              <small>{fieldStatus("warranty_until", formValues.warranty_until)}</small>
            </div>
            <div className="field-row">
              <label>Condition</label>
              <select
                value={formValues.condition}
                onChange={(event) =>
                  updateField("condition", event.target.value)
                }
              >
                <option value="">Select condition</option>
                <option value="good">Good</option>
                <option value="needs_repair">Needs Repair</option>
                <option value="damaged">Damaged</option>
                <option value="under_inspection">Under Inspection</option>
              </select>
              <small>{fieldStatus("condition", formValues.condition)}</small>
            </div>
            <div className="inline-actions">
              <button
                className="primary-button"
                type="submit"
                disabled={isScanning || isRegistering}
              >
                {isRegistering ? (
                  <>
                    <RefreshCw size={16} className="spin" /> Registering…
                  </>
                ) : (
                  "Register Asset"
                )}
              </button>
              <button
                className="secondary-button"
                type="button"
                disabled={isScanning || isRegistering}
                onClick={clearOcrSession}
              >
                Clear OCR Fields / New Scan
              </button>
            </div>
          </form>
        </div>
      </div>
    </ModulePage>
  );
}

function MonitoringPage({ currentUser }) {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    department: "all",
    risk: "all",
    status: "open",
    date: "",
  });
  const [summaryData, setSummaryData] = useState(null);
  const [analysisRunning, setAnalysisRunning] = useState(false);
  const [explaining, setExplaining] = useState({});
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [resolutionResult, setResolutionResult] = useState(null);

  useEffect(() => {
    loadAnomalies();
  }, []);

  const loadAnomalies = async () => {
    try {
      if (anomalies.length === 0) setLoading(true);
      const [response, summaryResponse] = await Promise.all([
        pcmsApi.fetchAnomalies(),
        pcmsApi.fetchAnomalySummary(),
      ]);
      const nextAnomalies = response || [];
      setAnomalies(nextAnomalies);
      setSummaryData(summaryResponse || null);

      const anomalyId = new URLSearchParams(window.location.search).get(
        "anomaly",
      );
      if (anomalyId) {
        const selected = nextAnomalies.find(
          (item) => String(item.id) === String(anomalyId),
        );
        if (selected) {
          setSelectedAnomaly(selected);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useLiveSync(async () => {
    const [response, summaryResponse] = await Promise.all([
      pcmsApi.fetchAnomalies(),
      pcmsApi.fetchAnomalySummary(),
    ]);
    setAnomalies(response || []);
    setSummaryData(summaryResponse || null);
  }, { enabled: !selectedAnomaly && !analysisRunning });

  const handleResolveAnomaly = async (id) => {
    try {
      const anomaly = anomalies.find((item) => String(item.id) === String(id));
      const response = await pcmsApi.resolveAnomaly(id);
      setResolutionResult({
        anomaly: { ...anomaly, status: "resolved" },
        nextAction: response?.next_action || getNextProcess(anomaly),
      });
      setSuccess(response?.message || "Anomaly marked as resolved.");
      await loadAnomalies();
      window.dispatchEvent(new Event("pcms:anomaly-data-changed"));
      setSelectedAnomaly((current) =>
        current?.id === id ? { ...current, status: "resolved" } : current,
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRunAnalysis = async () => {
    setError(null);
    setSuccess(null);
    setAnalysisRunning(true);
    try {
      const result = await pcmsApi.analyzeAnomalies();
      setSuccess(result?.message || "Analysis complete.");
      await loadAnomalies();
      window.dispatchEvent(new Event("pcms:anomaly-data-changed"));
    } catch (err) {
      setError(err?.message || "Analysis service is unavailable.");
    } finally {
      setAnalysisRunning(false);
    }
  };

  const handleExplainAnomaly = async (id) => {
    setError(null);
    setSuccess(null);
    setExplaining((current) => ({ ...current, [id]: true }));

    try {
      const response = await pcmsApi.explainAnomaly(id);
      const updated = response?.anomaly;

      if (updated) {
        setAnomalies((current) =>
          current.map((item) =>
            item.id === id ? { ...item, ...updated } : item,
          ),
        );
        setSelectedAnomaly((current) =>
          current?.id === id ? { ...current, ...updated } : current,
        );
      }

      setSuccess(response?.message || "AI explanation generated.");
    } catch (err) {
      setError(
        err?.message || "AI explanation could not be generated right now.",
      );
      loadAnomalies();
    } finally {
      setExplaining((current) => ({ ...current, [id]: false }));
    }
  };

  const isQuantityAnomaly = (flag) => flag.source_type === "quantity_anomaly";
  const isLowStockAlert = (flag) => flag.source_type === "low_stock";
  const isTransferAnomaly = (flag) =>
    ["untracked_transfer", "asset_location_mismatch", "custodian_mismatch", "audit_mismatch"].includes(flag.source_type);
  const supplyName = (flag) =>
    flag.asset_name ||
    (flag?.source_type === "untracked_transfer"
      ? `Asset #${flag.source_id || "Unknown"}`
      : null) ||
    flag.supply ||
    parseLowStockSupplyName(flag.reason) ||
    `Supply #${flag.source_id || "Unknown"}`;
  const anomalyLabel = (flag) => {
    if (flag?.source_type === "untracked_transfer") {
      return `${flag.asset_name} found in ${flag.found_department || "another department"} but recorded in ${flag.recorded_department || "a different department"}.`;
    }
    return flag?.reason || "No description provided.";
  };
  const riskTone = (priority) =>
    priority === "high" ? "danger" : priority === "medium" ? "warning" : "info";
  const formatValue = (value) =>
    value === null || value === undefined || value === ""
      ? "Not provided"
      : value;
  const formatDate = (value) => {
    if (!value) return "Not provided";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString();
  };

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  const departmentOptions = [
    ...new Set(anomalies.map((item) => item.department).filter(Boolean)),
  ].sort();
  const summary = {
    total: summaryData?.total_alerts ?? anomalies.length,
    high:
      summaryData?.high_risk ??
      anomalies.filter((item) => item.priority === "high").length,
    medium:
      summaryData?.medium_risk ??
      anomalies.filter((item) => item.priority === "medium").length,
    lowStock:
      summaryData?.low_stock ?? anomalies.filter(isLowStockAlert).length,
    open:
      summaryData?.open_unresolved ??
      anomalies.filter((item) => item.status !== "resolved").length,
  };

  const filteredAnomalies = anomalies.filter((flag) => {
    const query = filters.search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      [
        supplyName(flag),
        flag.department,
        flag.reason,
        flag.recommended_action,
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(query),
      );
    const matchesType =
      filters.type === "all" ||
      (filters.type === "low_stock" && isLowStockAlert(flag)) ||
      (filters.type === "quantity_anomaly" && isQuantityAnomaly(flag)) ||
      (filters.type === "transfer" && isTransferAnomaly(flag));
    const matchesDepartment =
      filters.department === "all" || flag.department === filters.department;
    const matchesRisk =
      filters.risk === "all" ||
      (flag.priority || "").toLowerCase() === filters.risk;
    const matchesStatus =
      filters.status === "all" ||
      (flag.status || "").toLowerCase() === filters.status;
    const matchesDate =
      !filters.date ||
      String(flag.created_at || "").slice(0, 10) === filters.date;

    return (
      matchesSearch &&
      matchesType &&
      matchesDepartment &&
      matchesRisk &&
      matchesStatus &&
      matchesDate
    );
  });

  const formatAnomalyType = (sourceType) =>
    (sourceType || "anomaly")
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const getNextProcess = (flag) => {
    if (!flag) return "Review the monitoring center for remaining alerts.";
    if (isLowStockAlert(flag)) {
      return "Check the supply balance and create a stock-in or purchase request if restocking is needed.";
    }
    if (isQuantityAnomaly(flag)) {
      return "Review the related stock movement and confirm the request was authorized.";
    }
    if (flag.source_type === "untracked_transfer") {
      return "Verify the asset department and update the transfer record if the movement was authorized.";
    }
    if (flag.source_type === "repeat_repair") {
      return "Inspect the asset and schedule maintenance or replacement if the condition remains unsafe.";
    }
    return "Review the recommended action and monitor the related record for recurrence.";
  };

  const downloadMonitoringExcel = () => {
    const columns = [
      ["Alert ID", (flag) => flag.id],
      ["Type", (flag) => formatAnomalyType(flag.source_type)],
      ["Asset / Supply", (flag) => flag.asset_name || supplyName(flag)],
      ["Source ID", (flag) => flag.source_id],
      ["Department", (flag) => flag.department || flag.found_department || ""],
      ["Recorded Department", (flag) => flag.recorded_department || ""],
      ["Current Stock", (flag) => flag.current_stock],
      ["Minimum Stock", (flag) => flag.minimum_stock],
      ["Current Quantity", (flag) => flag.quantity],
      ["Historical Average", (flag) => flag.historical_average],
      ["Risk Level", (flag) => flag.priority],
      ["Risk Score", (flag) => flag.risk_score],
      ["Status", (flag) => flag.status],
      ["Reason", anomalyLabel],
      ["Recommended Action", (flag) => flag.recommended_action],
      ["Created At", (flag) => flag.created_at],
      ["Updated At", (flag) => flag.updated_at],
    ];
    const escapeCell = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const rows = anomalies.map((flag) =>
      `<tr>${columns.map(([, value]) => `<td>${escapeCell(value(flag))}</td>`).join("")}</tr>`,
    ).join("");
    const html = `<table><thead><tr>${columns.map(([label]) => `<th>${escapeCell(label)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`;
    const blob = new Blob([`<html><head><meta charset="utf-8"></head><body>${html}</body></html>`], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `inventory-monitoring-${new Date().toISOString().slice(0, 10)}.xls`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const canUseAiExplanation = [
    "System Administrator",
    "Property Custodian",
    "PPMO Staff",
    "OIC",
  ].includes(currentUser?.role);

  const chartDataFor = (flag) => {
    const historical = Array.isArray(flag?.historical_quantities)
      ? flag.historical_quantities
      : [];
    const average = Number(flag?.historical_average || 0);
    const rows = historical.map((quantity, index) => ({
      label: `H${index + 1}`,
      quantity: Number(quantity || 0),
      average,
    }));

    if (flag?.quantity !== undefined && flag?.quantity !== null) {
      rows.push({
        label: "Current",
        quantity: Number(flag.quantity || 0),
        average,
      });
    }

    return rows;
  };

  const zScoreExplanation = (flag) => {
    if (flag?.z_score === null || flag?.z_score === undefined) {
      return "Z-score was not provided by the backend.";
    }

    return `${flag.z_score} standard deviations from the historical average.`;
  };

  const selectedChartData = chartDataFor(selectedAnomaly);

  return (
    <ModulePage
      title="Inventory Risk & Anomaly Monitoring Center"
      subtitle="Operational alerts, low-stock conditions, and statistical supply anomalies."
      primary={analysisRunning ? "Running..." : "Run Analysis"}
      icon={Sparkles}
      actions={
        <div className="inline-actions">
          <button className="secondary-button" type="button" onClick={downloadMonitoringExcel}>
            <Download size={16} /> Download Excel
          </button>
          <button className="primary-button" type="button" onClick={handleRunAnalysis} disabled={analysisRunning}>
            <Sparkles size={16} /> {analysisRunning ? "Running..." : "Run Analysis"}
          </button>
        </div>
      }
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />
      {resolutionResult && (
        <div className="asset-description-card" style={{ marginBottom: 16 }}>
          <div className="inline-actions" style={{ justifyContent: "space-between" }}>
            <strong>Resolution recorded</strong>
            <span className="status success">Resolved</span>
          </div>
          <p>
            {resolutionResult.anomaly
              ? `${formatAnomalyType(resolutionResult.anomaly.source_type)}: ${supplyName(resolutionResult.anomaly)}`
              : "The monitoring alert was resolved."}
          </p>
          <p><strong>Next process:</strong> {resolutionResult.nextAction}</p>
          <div className="inline-actions">
            <button
              className="small-button anomaly-secondary-action"
              type="button"
              onClick={() => setFilters((current) => ({ ...current, status: "resolved" }))}
            >
              <Eye size={14} /> Show Resolved Alerts
            </button>
            <button
              className="small-button anomaly-secondary-action"
              type="button"
              onClick={handleRunAnalysis}
              disabled={analysisRunning}
            >
              <RotateCcw size={14} /> Run Follow-up Analysis
            </button>
          </div>
        </div>
      )}

      <section className="inventory-risk-summary">
        <StatCard
          label="Total Alerts"
          value={summary.total}
          change="All monitoring records"
          icon={AlertTriangle}
          tone="blue"
        />
        <StatCard
          label="High Risk"
          value={summary.high}
          change="Needs immediate review"
          icon={Shield}
          tone="red"
        />
        <StatCard
          label="Medium Risk"
          value={summary.medium}
          change="Watch list"
          icon={Gauge}
          tone="orange"
        />
        <StatCard
          label="Low Stock"
          value={summary.lowStock}
          change="Below minimum"
          icon={PackageOpen}
          tone="green"
        />
        <StatCard
          label="Open/Unresolved"
          value={summary.open}
          change="Active workload"
          icon={Timer}
          tone="purple"
        />
      </section>

      <section className="inventory-filter-bar">
        <label className="search-field">
          <Search size={16} />
          <input
            value={filters.search}
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Search supply..."
          />
        </label>
        <select
          value={filters.type}
          onChange={(event) => updateFilter("type", event.target.value)}
        >
          <option value="all">All Types</option>
          <option value="low_stock">Low Stock</option>
          <option value="quantity_anomaly">Supply Stock Anomaly</option>
          <option value="transfer">Asset / Audit Mismatch</option>
        </select>
        <select
          value={filters.department}
          onChange={(event) => updateFilter("department", event.target.value)}
        >
          <option value="all">All Departments</option>
          {departmentOptions.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
        <select
          value={filters.risk}
          onChange={(event) => updateFilter("risk", event.target.value)}
        >
          <option value="all">All Risks</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select
          value={filters.status}
          onChange={(event) => updateFilter("status", event.target.value)}
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="resolved">Resolved</option>
        </select>
        <input
          type="date"
          value={filters.date}
          onChange={(event) => updateFilter("date", event.target.value)}
        />
      </section>

      {loading ? (
        <div className="loading-card">Loading anomalies...</div>
      ) : (
        <div className="alert-list expanded">
          {filteredAnomalies.length === 0 ? (
            <p className="empty-state">
              No monitoring alerts match the selected filters.
            </p>
          ) : (
            filteredAnomalies.map((flag) => (
              <article
                className={`anomaly-card monitoring-alert-card ${isQuantityAnomaly(flag) ? "statistical" : "low-stock"}`}
                key={flag.id}
              >
                <div className="monitoring-card-main">
                  <div className="monitoring-card-title">
                    <strong>
                      {isQuantityAnomaly(flag)
                        ? "Supply Stock Anomaly"
                        : formatAnomalyType(flag.source_type)}
                    </strong>
                    <span className={`status ${riskTone(flag.priority)}`}>
                      {flag.priority || "risk"}
                    </span>
                    {flag.status === "resolved" && (
                      <span className="status success">resolved</span>
                    )}
                  </div>
                  <p>
                    {isQuantityAnomaly(flag)
                      ? "Unusual supply consumption detected"
                      : anomalyLabel(flag)}
                  </p>
                  <h3>{supplyName(flag)}</h3>
                  {isQuantityAnomaly(flag) && (
                    <small>Department: {formatValue(flag.department)}</small>
                  )}
                  {isLowStockAlert(flag) && (
                    <div className="monitoring-card-metrics compact">
                      <span>
                        Current Stock{" "}
                        <strong>{formatValue(flag.current_stock)}</strong>
                      </span>
                      <span>
                        Minimum Stock{" "}
                        <strong>{formatValue(flag.minimum_stock)}</strong>
                      </span>
                    </div>
                  )}
                  {isQuantityAnomaly(flag) && (
                    <div className="monitoring-card-metrics">
                      <span>
                        Current Quantity{" "}
                        <strong>{formatValue(flag.quantity)}</strong>
                      </span>
                      <span>
                        Historical Average{" "}
                        <strong>{formatValue(flag.historical_average)}</strong>
                      </span>
                      <span>
                        Z-Score <strong>{formatValue(flag.z_score)}</strong>
                      </span>
                      <span>
                        Recent Similar Spikes{" "}
                        <strong>
                          {formatValue(flag.similar_recent_spikes)}
                        </strong>
                      </span>
                    </div>
                  )}
                  {isQuantityAnomaly(flag) && canUseAiExplanation && (
                    <span
                      className={`ai-state ${flag.ai_explanation ? "ready" : flag.ai_explanation_status === "failed" ? "failed" : "pending"}`}
                    >
                      {flag.ai_explanation
                        ? "AI Risk Explanation Available"
                        : flag.ai_explanation_status === "failed"
                          ? "AI explanation failed, retry available"
                          : "AI explanation pending"}
                    </span>
                  )}
                  {flag.recommended_action && (
                    <small>Recommended: {flag.recommended_action}</small>
                  )}
                  {flag.status === "resolved" && (
                    <small>Next process: {getNextProcess(flag)}</small>
                  )}
                </div>
                <div className="card-actions monitoring-actions">
                  <button
                    className="small-button anomaly-secondary-action"
                    type="button"
                    onClick={() => setSelectedAnomaly(flag)}
                  >
                    <Eye size={14} />{" "}
                    {isQuantityAnomaly(flag) ? "View Analysis" : "View Details"}
                  </button>
                  {flag.status !== "resolved" && (
                    <button
                      className="small-button anomaly-resolve-action"
                      type="button"
                      onClick={() => handleResolveAnomaly(flag.id)}
                    >
                      <CheckCircle2 size={14} /> Resolve
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {selectedAnomaly && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedAnomaly(null)}
        >
          <div
            className="modal-card inventory-analysis-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>
                  {isQuantityAnomaly(selectedAnomaly)
                    ? "Supply Stock Anomaly"
                    : isLowStockAlert(selectedAnomaly)
                      ? "Low Stock Alert"
                      : formatAnomalyType(selectedAnomaly.source_type)}
                </h3>
                <p>{supplyName(selectedAnomaly)}</p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setSelectedAnomaly(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="inventory-analysis-body">
              {isQuantityAnomaly(selectedAnomaly) ? (
                <>
                  <div className="summary-grid">
                    <div>
                      <span>Supply</span>
                      <strong>{supplyName(selectedAnomaly)}</strong>
                    </div>
                    <div>
                      <span>Department</span>
                      <strong>{formatValue(selectedAnomaly.department)}</strong>
                    </div>
                    <div>
                      <span>Current Quantity</span>
                      <strong>{formatValue(selectedAnomaly.quantity)}</strong>
                    </div>
                    <div>
                      <span>Historical Average</span>
                      <strong>
                        {formatValue(selectedAnomaly.historical_average)}
                      </strong>
                    </div>
                    <div>
                      <span>Standard Deviation</span>
                      <strong>
                        {formatValue(selectedAnomaly.historical_stddev)}
                      </strong>
                    </div>
                    <div>
                      <span>Z-Score</span>
                      <strong>{formatValue(selectedAnomaly.z_score)}</strong>
                    </div>
                    <div>
                      <span>Risk Level</span>
                      <strong>{formatValue(selectedAnomaly.priority)}</strong>
                    </div>
                    <div>
                      <span>Detection Date</span>
                      <strong>{formatDate(selectedAnomaly.created_at)}</strong>
                    </div>
                    <div>
                      <span>Status</span>
                      <strong>{formatValue(selectedAnomaly.status)}</strong>
                    </div>
                    <div>
                      <span>Recent Similar Spikes</span>
                      <strong>
                        {formatValue(selectedAnomaly.similar_recent_spikes)}
                      </strong>
                    </div>
                  </div>
                  <div className="zscore-note">
                    <strong>Z-Score Explanation</strong>
                    <p>{zScoreExplanation(selectedAnomaly)}</p>
                  </div>
                  <section className="inventory-chart-panel">
                    <h4>Historical Usage</h4>
                    {selectedChartData.length > 1 ? (
                      <ResponsiveContainer width="100%" height={220}>
                        <AreaChart
                          data={selectedChartData}
                          margin={{ top: 12, right: 12, left: -18, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                          />
                          <XAxis dataKey="label" />
                          <YAxis allowDecimals={false} />
                          <Tooltip />
                          <Area
                            type="monotone"
                            dataKey="average"
                            stroke="#64748B"
                            fill="#E2E8F0"
                            strokeWidth={2}
                            name="Historical Average"
                          />
                          <Area
                            type="monotone"
                            dataKey="quantity"
                            stroke="#DC2626"
                            fill="#FEE2E2"
                            strokeWidth={2}
                            name="Quantity"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <p className="small-text">
                        Historical movement quantities are not available for
                        this anomaly.
                      </p>
                    )}
                  </section>
                  {canUseAiExplanation && (
                    <section className="ai-explanation analysis">
                      <strong>AI Risk Explanation</strong>
                      {selectedAnomaly.ai_explanation ? (
                        <p>{selectedAnomaly.ai_explanation}</p>
                      ) : selectedAnomaly.ai_explanation_status === "failed" ? (
                        <p className="error-text">
                          AI explanation cannot be generated right now. Please
                          try again later.
                        </p>
                      ) : (
                        <p>No AI explanation generated yet.</p>
                      )}
                      <button
                        className="small-button"
                        type="button"
                        onClick={() => handleExplainAnomaly(selectedAnomaly.id)}
                        disabled={!!explaining[selectedAnomaly.id]}
                      >
                        <RotateCcw size={14} />
                        {explaining[selectedAnomaly.id]
                          ? "Generating..."
                          : selectedAnomaly.ai_explanation
                            ? "Regenerate Explanation"
                            : "Generate AI Explanation"}
                      </button>
                    </section>
                  )}
                </>
              ) : (
                <>
                  <div className="summary-grid">
                    <div>
                      <span>Supply</span>
                      <strong>{supplyName(selectedAnomaly)}</strong>
                    </div>
                    <div>
                      <span>Current Stock</span>
                      <strong>
                        {formatValue(selectedAnomaly.current_stock)}
                      </strong>
                    </div>
                    <div>
                      <span>Minimum Stock</span>
                      <strong>
                        {formatValue(selectedAnomaly.minimum_stock)}
                      </strong>
                    </div>
                    <div>
                      <span>Risk Level</span>
                      <strong>{formatValue(selectedAnomaly.priority)}</strong>
                    </div>
                    <div>
                      <span>Status</span>
                      <strong>{formatValue(selectedAnomaly.status)}</strong>
                    </div>
                    <div>
                      <span>Detection Date</span>
                      <strong>{formatDate(selectedAnomaly.created_at)}</strong>
                    </div>
                  </div>
                  <p>{anomalyLabel(selectedAnomaly)}</p>
                  {selectedAnomaly.recommended_action && (
                    <p>
                      <strong>Recommended:</strong>{" "}
                      {selectedAnomaly.recommended_action}
                    </p>
                  )}
                </>
              )}
              <div className="modal-actions">
                {selectedAnomaly.status !== "resolved" && (
                  <button
                    className="primary-button"
                    type="button"
                    onClick={() => handleResolveAnomaly(selectedAnomaly.id)}
                  >
                    <CheckCircle2 size={16} /> Resolve
                  </button>
                )}
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setSelectedAnomaly(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function parseLowStockSupplyName(reason = "") {
  const marker = " is below minimum stock";
  const index = String(reason || "").indexOf(marker);
  return index > 0 ? reason.slice(0, index) : null;
}

function ReportsPage() {
  const [generatingReportIds, setGeneratingReportIds] = useState(() => new Set());
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [reportData, setReportData] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [activeView, setActiveView] = useState("reports");
  const [analyticsData, setAnalyticsData] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsError, setAnalyticsError] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [departmentLoadError, setDepartmentLoadError] = useState(null);
  const [draftFilters, setDraftFilters] = useState({
    department_id: "",
    date_from: "",
    date_to: "",
  });
  const [appliedFilters, setAppliedFilters] = useState({
    department_id: "",
    date_from: "",
    date_to: "",
  });
  const reportRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    pcmsApi.departments()
      .then((response) => {
        if (mounted) setDepartments(Array.isArray(response) ? response : response?.data || []);
      })
      .catch((loadError) => {
        if (mounted) setDepartmentLoadError(loadError?.message || "Unable to load departments.");
      });

    return () => {
      mounted = false;
    };
  }, []);

  useLiveSync(async () => {
    if (!selectedReport) return;
    const response = await pcmsApi.generateReport(selectedReport, appliedFilters);
    setReportData(response?.data || response || {});
  }, { enabled: !!selectedReport, intervalMs: 60000 });

  const reports = [
    {
      id: "audit-summary",
      name: "Audit Summary",
      icon: ClipboardCheck,
      description: "Audit session statistics and findings",
    },
    {
      id: "damage-summary",
      name: "Damage Summary",
      icon: AlertTriangle,
      description: "Damage reports by severity and status",
    },
    {
      id: "anomaly-summary",
      name: "Anomaly Summary",
      icon: Sparkles,
      description: "Detected anomalies and resolutions",
    },
    { id: "asset-inventory-summary", name: "Asset Inventory", icon: Package, description: "Asset ledger by department, condition, and status" },
    { id: "supplies-inventory-summary", name: "Supplies Inventory", icon: Archive, description: "Department supplies, stock levels, and low-stock items" },
    { id: "maintenance-summary", name: "Maintenance Summary", icon: Wrench, description: "Scheduled, completed, and overdue maintenance records" },
    { id: "assignment-summary", name: "Assignment Summary", icon: UserCheck, description: "Asset accountability and return status" },
    { id: "transfer-summary", name: "Transfer Summary", icon: Truck, description: "Department transfers and approval status" },
  ];

  const flattenReportRows = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (typeof data !== "object") return [{ value: String(data) }];

    const candidates = Object.values(data).filter((value) => value && typeof value === "object");
    const rows = candidates.find((value) => Array.isArray(value)) || [];
    if (rows.length > 0) return rows;

    const firstTable = candidates.find((value) => !Array.isArray(value) && typeof value === "object");
    if (firstTable && Object.keys(firstTable).length) {
      return [firstTable];
    }

    return [{ ...data }];
  };

  const reportRows = () => flattenReportRows(reportData);
  const selectedReportName = reports.find((report) => report.id === selectedReport)?.name
    || String(selectedReport || reportData?.report_type || "Report")
      .replaceAll("-", " ")
      .replace(/\b\w/g, (character) => character.toUpperCase());

  const reportHeaders = () => {
    if (selectedReport === "damage-summary") {
      return [
        "id",
        "asset_name",
        "property_number",
        "unit_code",
        "department_name",
        "incident_type",
        "incident_date",
        "severity",
        "description",
        "status",
        "assessment_notes",
        "disposal_reference",
        "assessed_at",
        "resolved_at",
        "created_at",
      ];
    }
    const rows = reportRows();
    if (!rows.length) return ["value"];
    const keys = [...new Set(rows.flatMap((row) => Object.keys(row || {})))];
    return keys.length > 0 ? keys : ["value"];
  };

  const reportHeaderLabel = (header) => {
    const labels = {
      asset_name: "Asset",
      property_number: "Property Number",
      unit_code: "Physical Unit",
      department_name: "Department",
      incident_type: "Incident",
      incident_date: "Incident Date",
      assessment_notes: "Assessment Notes",
      disposal_reference: "Disposal Reference",
      assessed_at: "Assessed At",
      resolved_at: "Resolved At",
      created_at: "Reported At",
    };
    return labels[header] || header.replaceAll("_", " ");
  };

  const formatReportValue = (header, value) => {
    if (value === null || value === undefined || value === "") return "-";
    if (["incident_date", "assessed_at", "resolved_at", "created_at"].includes(header)) {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
    }
    return String(value);
  };

  const handleGenerateReport = async (reportType) => {
    setGeneratingReportIds((current) => new Set(current).add(reportType));
    try {
      setError(null);
      const response = await pcmsApi.generateReport(reportType, appliedFilters);
      const payload = response?.data || response || {};
      setReportData(payload);
      setSelectedReport(reportType);
      setSuccess("Report generated successfully.");
    } catch (err) {
      setError(err?.message || "Unable to generate the report.");
    } finally {
      setGeneratingReportIds((current) => {
        const next = new Set(current);
        next.delete(reportType);
        return next;
      });
    }
  };

  const loadAnalytics = async (filters = appliedFilters) => {
    setAnalyticsLoading(true);
    setAnalyticsError(null);
    try {
      const response = await pcmsApi.reportsAnalytics(filters);
      setAnalyticsData(response?.data || response || {});
    } catch (loadError) {
      setAnalyticsError(loadError?.message || "Unable to load analytics.");
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const openAnalytics = () => {
    setActiveView("analytics");
    loadAnalytics(appliedFilters);
  };

  const applyFilters = () => {
    if (draftFilters.date_from && draftFilters.date_to && draftFilters.date_to < draftFilters.date_from) {
      setError("The end date must be on or after the start date.");
      return;
    }

    setError(null);
    setAppliedFilters({ ...draftFilters });
    setReportData(null);
    setSelectedReport(null);
    if (activeView === "analytics") {
      loadAnalytics(draftFilters);
    }
  };

  const clearFilters = () => {
    const emptyFilters = { department_id: "", date_from: "", date_to: "" };
    setDraftFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
    setError(null);
    setReportData(null);
    setSelectedReport(null);
    if (activeView === "analytics") {
      loadAnalytics(emptyFilters);
    }
  };

  const handleDownload = async (format) => {
    if (!reportData) return;

    const rows = reportRows();
    const headers = reportHeaders();
    const escapeCsv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;

    if (format === "csv") {
      const csv = [headers.map(escapeCsv).join(","), ...rows.map((row) => headers.map((key) => escapeCsv(row?.[key])).join(","))].join("\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `${selectedReport || "report"}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      return;
    }

    if (format === "print") {
      window.print();
      return;
    }

    if (format === "pdf") {
      if (reportRef.current) {
        await exportElementToPdf(reportRef.current, `${selectedReport || "report"}.pdf`);
      } else {
        window.print();
      }
    }
  };

  return (
    <ModulePage
      title="Reports"
      subtitle="Generate and export reports for property workflows."
      icon={FileBarChart2}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />

      <section className="panel reports-filter-panel" aria-label="Report filters">
        <div className="reports-filter-heading">
          <div>
            <h3>Filter results</h3>
            <p>Choose a department and date range for reports and analytics.</p>
          </div>
        </div>
        {departmentLoadError && <div className="form-message error" role="alert">{departmentLoadError}</div>}
        <div className="reports-filter-controls">
          <label>
            <span>Department</span>
            <select
              value={draftFilters.department_id}
              onChange={(event) => setDraftFilters((current) => ({ ...current, department_id: event.target.value }))}
            >
              <option value="">All departments</option>
              {departments.map((department) => (
                <option key={department.id} value={department.id}>{department.name}</option>
              ))}
            </select>
          </label>
          <label>
            <span>From</span>
            <input
              type="date"
              value={draftFilters.date_from}
              max={draftFilters.date_to || undefined}
              onChange={(event) => setDraftFilters((current) => ({ ...current, date_from: event.target.value }))}
            />
          </label>
          <label>
            <span>To</span>
            <input
              type="date"
              value={draftFilters.date_to}
              min={draftFilters.date_from || undefined}
              onChange={(event) => setDraftFilters((current) => ({ ...current, date_to: event.target.value }))}
            />
          </label>
          <div className="reports-filter-actions">
            <button type="button" className="primary-button" onClick={applyFilters}>Apply filters</button>
            <button type="button" className="secondary-button" onClick={clearFilters}>Clear</button>
          </div>
        </div>
      </section>

      <div className="reports-view-switch" role="tablist" aria-label="Reports and analytics">
        <button
          type="button"
          role="tab"
          aria-selected={activeView === "reports"}
          className={activeView === "reports" ? "active" : ""}
          onClick={() => setActiveView("reports")}
        >
          <FileBarChart2 size={16} /> Reports
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeView === "analytics"}
          className={activeView === "analytics" ? "active" : ""}
          onClick={openAnalytics}
        >
          <Activity size={16} /> Analytics
        </button>
      </div>

      {activeView === "analytics" ? (
        <section className="reports-analytics-view" role="tabpanel">
          <div className="reports-analytics-heading">
            <div>
              <h3>Inventory &amp; Operations Analytics</h3>
              <p>Live overview of asset distribution and recent operational trends.</p>
            </div>
            <button
              type="button"
              className="secondary-button"
              onClick={() => loadAnalytics(appliedFilters)}
              disabled={analyticsLoading}
            >
              <RefreshCw size={15} className={analyticsLoading ? "spin" : ""} />
              {analyticsLoading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
          {analyticsError && <div className="form-message error" role="alert">{analyticsError}</div>}
          {analyticsLoading && !analyticsData ? (
            <div className="loading-card" role="status">Loading analytics...</div>
          ) : analyticsData ? (
            <>
              <div className="reports-analytics-metrics">
                {[
                  ["Total assets", analyticsData.metrics?.total_assets ?? 0, Package],
                  ["Available", analyticsData.metrics?.available_assets ?? 0, CheckCircle2],
                  ["Assigned", analyticsData.metrics?.assigned_assets ?? 0, UserCheck],
                  ["Pending requests", analyticsData.metrics?.pending_requests ?? 0, ClipboardList],
                  ["Inventory alerts", analyticsData.metrics?.inventory_alerts ?? 0, AlertTriangle],
                ].map(([label, value, MetricIcon]) => (
                  <article className="reports-analytics-metric" key={label}>
                    <span className="reports-analytics-metric-icon"><MetricIcon size={17} /></span>
                    <span className="reports-analytics-metric-label">{label}</span>
                    <strong>{Number(value).toLocaleString()}</strong>
                  </article>
                ))}
              </div>
              <div className="reports-analytics-charts">
                <article className="panel reports-analytics-chart-card">
                  <div className="reports-analytics-chart-heading">
                    <h4>Monthly operations</h4>
                    <p>Asset registrations, maintenance records, and anomaly alerts</p>
                  </div>
                  {analyticsData.monthly_analytics?.length ? (
                    <ResponsiveContainer width="100%" height={290}>
                      <AreaChart data={analyticsData.monthly_analytics} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                        <defs>
                          <linearGradient id="reportsAssetsGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid stroke="#e5eaf1" strokeDasharray="4 4" vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                        <Tooltip />
                        <Legend />
                        <Area type="monotone" dataKey="assets" name="Assets" stroke="#2563eb" fill="url(#reportsAssetsGradient)" strokeWidth={2.5} />
                        <Area type="monotone" dataKey="repairs" name="Maintenance" stroke="#f59e0b" fill="#fef3c7" strokeWidth={2} />
                        <Area type="monotone" dataKey="anomalies" name="Anomalies" stroke="#ef4444" fill="#fee2e2" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : <div className="reports-analytics-empty">No monthly activity is available yet.</div>}
                </article>
                <article className="panel reports-analytics-chart-card">
                  <div className="reports-analytics-chart-heading">
                    <h4>Asset status</h4>
                    <p>Current distribution across the inventory</p>
                  </div>
                  {analyticsData.status_breakdown?.length ? (
                    <>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={analyticsData.status_breakdown}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={58}
                            outerRadius={88}
                            paddingAngle={3}
                          >
                            {analyticsData.status_breakdown.map((entry) => (
                              <Cell key={entry.name} fill={entry.color || "#94a3b8"} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="reports-analytics-legend">
                        {analyticsData.status_breakdown.map((entry) => (
                          <span key={entry.name}>
                            <i style={{ background: entry.color || "#94a3b8" }} />
                            {entry.name}<strong>{Number(entry.value).toLocaleString()}</strong>
                          </span>
                        ))}
                      </div>
                    </>
                  ) : <div className="reports-analytics-empty">No assets are available for distribution.</div>}
                </article>
              </div>
            </>
          ) : null}
        </section>
      ) : !reportData ? (
        <div className="card-grid">
          {reports.map((report) => (
            <div className="mini-card" key={report.id}>
              <div className="mini-icon tone-blue">
                <report.icon size={20} />
              </div>
              <strong>{report.name}</strong>
              <p>{report.description}</p>
              <div className="inline-actions small">
                <button
                  onClick={() => handleGenerateReport(report.id)}
                  disabled={generatingReportIds.has(report.id)}
                >
                  {generatingReportIds.has(report.id) ? "Generating..." : "Generate"}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="panel report-detail-panel" ref={reportRef}>
          <div className="report-header">
            <h3>{selectedReportName}</h3>
            <button
              className="secondary-button report-back-button"
              type="button"
              onClick={() => setReportData(null)}
              data-html2canvas-ignore="true"
            >
              ← Back to Reports
            </button>
          </div>

          <div className="inline-actions report-export-actions" data-html2canvas-ignore="true">
            <button
              className="primary-button"
              onClick={() => handleDownload("csv")}
            >
              <Download size={16} /> Download CSV
            </button>
            <button className="secondary-button" onClick={() => handleDownload("pdf")}>
              <Printer size={16} /> Download PDF
            </button>
            <button className="secondary-button" onClick={() => handleDownload("print")}>
              <Printer size={16} /> Print Report
            </button>
          </div>

          <div className="report-content">
            <p className="report-generated-at">
              Generated {reportData.generated_at ? new Date(reportData.generated_at).toLocaleString() : new Date().toLocaleString()}
            </p>
            {reportRows().length > 0 ? (
              <div className={`table-card report-detail-table ${selectedReport === "damage-summary" ? "damage-summary-table" : ""}`} style={{ marginTop: 16 }}>
                <table>
                  <thead>
                    <tr>
                      {reportHeaders().map((header) => (
                        <th key={header}>{reportHeaderLabel(header)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {reportRows().map((row, index) => (
                      <tr key={`report-row-${index}`}>
                        {reportHeaders().map((header) => (
                          <td key={`${header}-${index}`} className={`report-cell-${header}`}>
                            {formatReportValue(header, row?.[header])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <pre
                style={{
                  maxHeight: "500px",
                  overflowY: "auto",
                  background: "#f5f5f5",
                  padding: "15px",
                  borderRadius: "5px",
                }}
              >
                {JSON.stringify(reportData, null, 2)}
              </pre>
            )}
          </div>
        </div>
      )}
    </ModulePage>
  );
}

function NotificationsPage({ onNavigate }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    pcmsApi
      .notifications()
      .then((response) => {
        if (mounted) setItems(response?.data || []);
      })
      .catch((err) => {
        if (mounted) setError(err?.message || "Unable to load notifications.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useLiveSync(async () => {
    const response = await pcmsApi.notifications();
    setItems(response?.data || []);
  });

  const handleNotificationClick = async (item) => {
    if (item && !item.read && item.source && item.id) {
      try {
        await pcmsApi.markNotificationRead(item.source, item.id);
        setItems((current) =>
          current.map((notice) =>
            notice.id === item.id && notice.source === item.source
              ? { ...notice, read: true }
              : notice,
          ),
        );
      } catch {
        // keep navigation responsive even if the read-state update fails
      }
    }

    if (item?.anomaly_id || item?.url?.includes("anomaly=")) {
      const anomalyId =
        item.anomaly_id ||
        new URL(item.url, window.location.origin).searchParams.get("anomaly");

      if (anomalyId) {
        window.history.pushState({}, "", `/?anomaly=${anomalyId}`);
        onNavigate?.("monitoring");
        return;
      }
    }

    if (item?.url) {
      const destination = new URL(item.url, window.location.origin);
      const page = destination.searchParams.get("page");
      const pageByPath = {
        "/ppmo/supplies": "supplies",
        "/ppmo/maintenance": "maintenance",
        "/ppmo/audit": "audit",
        "/ppmo/ocr": "ocr",
        "/ppmo/approved-release-queue": "purchases",
        "/ppmo/purchases": "purchases",
        "/?page=supplies": "supplies",
        "/?page=maintenance": "maintenance",
        "/?page=audit": "audit",
        "/?page=ocr": "ocr",
        "/?page=purchases": "purchases",
      };
      const targetPage = page || pageByPath[destination.pathname];

      if (targetPage) {
        onNavigate?.(targetPage);
        return;
      }
    }

    onNavigate?.("notifications");
  };

  const handleExport = () => {
    exportRowsToCsv("notifications.csv", items, [
      { label: "Type", value: (item) => item.type },
      { label: "Title", value: (item) => item.title },
      { label: "Message", value: (item) => item.message },
      { label: "Time", value: (item) => item.time },
      { label: "Urgent", value: (item) => (item.urgent ? "Yes" : "No") },
    ]);
  };

  return (
    <ModulePage
      title="Notifications"
      subtitle="System, email, approval, low-stock, anomaly, and maintenance reminders."
      primary="Notification Rules"
      icon={Bell}
      onPrimary={() => onNavigate?.("settings")}
      onExport={handleExport}
    >
      {error && <div className="form-message error">{error}</div>}
      {loading ? (
        <div className="loading-card">Loading notifications…</div>
      ) : (
        <div className="notification-list">
          {items.length === 0 ? (
            <p className="small-text">No notifications right now.</p>
          ) : (
            items.map((item, index) => {
              const meta = notificationMeta(item.type);
              return (
                <button
                  className="notification-card"
                  type="button"
                  key={index}
                  onClick={() => handleNotificationClick(item)}
                >
                  <div className={`mini-icon tone-${meta.tone}`}>
                    <meta.icon size={18} />
                  </div>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.message}</p>
                  </div>
                  <span>{formatRelativeTime(item.time)}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </ModulePage>
  );
}

const USER_ROLES = [
  "System Administrator",
  "Property Custodian",
  "PPMO Staff",
  "OIC",
  "Department Head",
  "Recommending Approver",
  "Requester",
  "President / CEO",
];

const normalizeManagedUserRole = (role) =>
  role === "President" || role === "CEO" ? "President / CEO" : role || "";

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [deletedUserHistory, setDeletedUserHistory] = useState([]);
  const [selectedUserRole, setSelectedUserRole] = useState("");
  const [departmentsList, setDepartmentsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [userActionToVerify, setUserActionToVerify] = useState(null);
  const [userPendingDeletion, setUserPendingDeletion] = useState(null);
  const [deletingUser, setDeletingUser] = useState(false);
  const [deletionError, setDeletionError] = useState(null);
  const [actionVerificationPassword, setActionVerificationPassword] = useState("");
  const [actionVerificationError, setActionVerificationError] = useState(null);
  const [isVerifyingUserAction, setIsVerifyingUserAction] = useState(false);
  const [saving, setSaving] = useState(false);
  const [temporaryPassword, setTemporaryPassword] = useState(null);
  const [showInvitePassword, setShowInvitePassword] = useState(false);
  const [showInvitePasswordConfirm, setShowInvitePasswordConfirm] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role: "",
    department: "",
  });
  const invitePasswordRules = getPasswordRequirements(formData.password, formData.password_confirmation || "");
  const [editingUser, setEditingUser] = useState(null);
  const [editFormData, setEditFormData] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    email: "",
    password: "",
    role: "",
    department: "",
  });
  const [editSaving, setEditSaving] = useState(false);
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [showEditPasswordConfirm, setShowEditPasswordConfirm] = useState(false);

  useEffect(() => {
    loadUsers();
    loadDeletedUserHistory();
    pcmsApi
      .departments()
      .then(setDepartmentsList)
      .catch(() => {});
  }, []);

  const loadUsers = async () => {
    try {
      if (users.length === 0) setLoading(true);
      const response = await pcmsApi.users();
      setUsers(response || []);
    } catch (err) {
      setError(err?.message || "Unable to load users.");
    } finally {
      setLoading(false);
    }
  };

  const loadDeletedUserHistory = async () => {
    try {
      const history = await pcmsApi.deletedUserHistory();
      setDeletedUserHistory(history || []);
    } catch (err) {
      setError(err?.message || "Unable to load deleted account history.");
    }
  };

  const visibleUsers = selectedUserRole
    ? users.filter((user) => normalizeManagedUserRole(user.role) === selectedUserRole)
    : users;

  useLiveSync(async () => {
    const [usersResponse, departmentsResponse, deletedHistoryResponse] = await Promise.all([
      pcmsApi.users(),
      pcmsApi.departments(),
      pcmsApi.deletedUserHistory(),
    ]);
    setUsers(usersResponse || []);
    setDepartmentsList(departmentsResponse || []);
    setDeletedUserHistory(deletedHistoryResponse || []);
  }, { enabled: !showInviteForm && !editingUser });

  const handleInvite = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setTemporaryPassword(null);

    const passwordResult = validateStrongPassword(formData.password, formData.password_confirmation);
    if (!passwordResult.valid) {
      setError(passwordResult.message);
      return;
    }

    setSaving(true);
    try {
      const response = await pcmsApi.createUser(formData);
      setSuccess(`${response.user.full_name} was added.`);
      if (response.temporary_password) {
        setTemporaryPassword(response.temporary_password);
      }
      setFormData({
        first_name: "",
        middle_name: "",
        last_name: "",
        email: "",
        password: "",
        password_confirmation: "",
        role: "",
        department: "",
      });
      setShowInvitePassword(false);
      setShowInviteForm(false);
      loadUsers();
    } catch (err) {
      setError(err?.message || "Failed to add user.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = async (user) => {
    try {
      await pcmsApi.deactivateUser(user.id);
      setSuccess(`${user.full_name} was deactivated.`);
      loadUsers();
    } catch (err) {
      setError(err?.message || "Failed to deactivate user.");
    }
  };

  const handleReactivate = async (user) => {
    try {
      await pcmsApi.updateUser(user.id, { status: "active" });
      setSuccess(`${user.full_name} was reactivated.`);
      loadUsers();
    } catch (err) {
      setError(err?.message || "Failed to reactivate user.");
    }
  };

  const editPasswordRules = getPasswordRequirements(editFormData.password, editFormData.password_confirmation || "");

  const openEditDialog = (user) => {
    setError(null);
    setSuccess(null);
    setEditingUser(user);
    setShowEditPassword(false);
    setEditFormData({
      first_name: user.first_name || "",
      middle_name: user.middle_name || "",
      last_name: user.last_name || "",
      email: user.email || "",
      password: "",
      password_confirmation: "",
      role: normalizeManagedUserRole(user.role),
      department: user.department || "",
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (editFormData.password && !validateStrongPassword(editFormData.password, editFormData.password_confirmation).valid) {
      setError(validateStrongPassword(editFormData.password, editFormData.password_confirmation).message);
      return;
    }

    setEditSaving(true);
    try {
      const payload = { ...editFormData };
      if (!payload.password || !payload.password.trim()) {
        delete payload.password;
        delete payload.password_confirmation;
      }

      await pcmsApi.updateUser(editingUser.id, payload);
      setSuccess(`${editingUser.full_name} was updated.`);
      setEditingUser(null);
      setShowEditPassword(false);
      loadUsers();
    } catch (err) {
      setError(err?.message || "Failed to update user.");
    } finally {
      setEditSaving(false);
    }
  };

  const requestVerifiedUserAction = (action, user = null) => {
    setError(null);
    setDeletionError(null);
    setActionVerificationError(null);
    setActionVerificationPassword("");
    setUserActionToVerify({ action, user });
  };

  const closeUserActionVerification = () => {
    if (isVerifyingUserAction) return;
    setUserActionToVerify(null);
    setActionVerificationPassword("");
    setActionVerificationError(null);
  };

  const handleVerifyUserAction = async (event) => {
    event.preventDefault();
    if (!userActionToVerify || isVerifyingUserAction) return;
    setActionVerificationError(null);
    setIsVerifyingUserAction(true);

    try {
      await pcmsApi.verifyUserActionPassword(actionVerificationPassword);
      const { action, user } = userActionToVerify;
      setUserActionToVerify(null);
      setActionVerificationPassword("");

      if (action === "invite") {
        setShowInviteForm(true);
      } else if (action === "edit" && user) {
        openEditDialog(user);
      } else if (action === "deactivate" && user) {
        await handleDeactivate(user);
      } else if (action === "reactivate" && user) {
        await handleReactivate(user);
      } else if (action === "delete" && user) {
        setUserPendingDeletion(user);
      }
    } catch (verificationError) {
      let message = verificationError?.message || "Password verification failed.";
      try {
        const details = JSON.parse(message);
        const validationMessage = details?.payload?.errors?.password?.[0]
          || details?.payload?.message
          || details?.userMessage;
        if (details?.status === 422 || /password you entered is incorrect/i.test(validationMessage || "")) {
          message = "Incorrect password. Please try again.";
        } else if (validationMessage) {
          message = validationMessage;
        }
      } catch {
        if (/password you entered is incorrect/i.test(message)) {
          message = "Incorrect password. Please try again.";
        }
      }
      setActionVerificationError(message);
    } finally {
      setIsVerifyingUserAction(false);
    }
  };

  const handlePermanentDelete = async () => {
    if (!userPendingDeletion || deletingUser) return;

    setDeletionError(null);
    setDeletingUser(true);
    try {
      await pcmsApi.permanentlyDeleteUser(userPendingDeletion.id);
      setSuccess(`${userPendingDeletion.full_name} was permanently deleted. The deletion was added to account history.`);
      setUserPendingDeletion(null);
      await Promise.all([loadUsers(), loadDeletedUserHistory()]);
    } catch (err) {
      setDeletionError(err?.message || "Failed to permanently delete user.");
    } finally {
      setDeletingUser(false);
    }
  };

  return (
    <ModulePage
      title="User Management"
      subtitle="PCMS accounts, roles, and protected route permissions."
      primary="Invite User"
      icon={Users}
      onPrimary={() => requestVerifiedUserAction("invite")}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={success} />
      <SuccessModal
        message={temporaryPassword ? `Temporary password: ${temporaryPassword}. Share this with the user; they should change it after first login.` : null}
      />

      {userActionToVerify && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="verify-user-action-title"
          onClick={closeUserActionVerification}
        >
          <div
            className="modal-card user-form-modal user-action-verification-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 id="verify-user-action-title">Verify Your Password</h3>
                <p className="modal-subtitle">
                  Confirm your identity before managing user accounts.
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={closeUserActionVerification}
                aria-label="Close password verification"
                disabled={isVerifyingUserAction}
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleVerifyUserAction}>
              <p className="user-action-verification-copy">
                Enter your account password to continue with this user
                management action.
              </p>
              <div className="form-grid">
                <label className="full-width">
                  Password
                  <input
                    type="password"
                    value={actionVerificationPassword}
                    onChange={(event) =>
                      setActionVerificationPassword(event.target.value)
                    }
                    autoComplete="current-password"
                    required
                    autoFocus
                  />
                </label>
              </div>
              {actionVerificationError && (
                <div className="alert danger">{actionVerificationError}</div>
              )}
              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeUserActionVerification}
                  disabled={isVerifyingUserAction}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={isVerifyingUserAction}
                >
                  {isVerifyingUserAction ? "Verifying…" : "Verify & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {userPendingDeletion && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-user-title"
          onClick={() => !deletingUser && setUserPendingDeletion(null)}
        >
          <div
            className="modal-card user-form-modal user-action-verification-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 id="delete-user-title">Permanently Delete Account?</h3>
                <p className="modal-subtitle">
                  This permanently removes <strong>{userPendingDeletion.full_name}</strong>’s login account. A record will be kept in deleted account history; this action cannot be undone.
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setUserPendingDeletion(null)}
                aria-label="Cancel permanent account deletion"
                disabled={deletingUser}
              >
                <X size={18} />
              </button>
            </div>
            {deletionError && (
              <div className="alert danger">{deletionError}</div>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setUserPendingDeletion(null)}
                disabled={deletingUser}
              >
                Cancel
              </button>
              <button
                type="button"
                className="danger-button"
                onClick={handlePermanentDelete}
                disabled={deletingUser}
              >
                <Trash2 size={15} /> {deletingUser ? "Deleting…" : "Permanently Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showInviteForm && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-user-title"
          onClick={() => setShowInviteForm(false)}
        >
          <div
            className="modal-card user-form-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3 id="invite-user-title">Invite User</h3>
                <p className="modal-subtitle">
                  Create an account and assign its access level.
                </p>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={() => setShowInviteForm(false)}
                aria-label="Close invite user form"
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleInvite}>
              <div className="form-grid">
                <label>
                  First Name
                  <input
                    value={formData.first_name}
                    onChange={(e) =>
                      setFormData({ ...formData, first_name: e.target.value })
                    }
                    required
                  />
                </label>
                <label>
                  Middle Name
                  <input
                    value={formData.middle_name}
                    onChange={(e) =>
                      setFormData({ ...formData, middle_name: e.target.value })
                    }
                  />
                </label>
                <label>
                  Last Name
                  <input
                    value={formData.last_name}
                    onChange={(e) =>
                      setFormData({ ...formData, last_name: e.target.value })
                    }
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </label>
                <label>
                  Role
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    required
                  >
                    <option value="">Select role</option>
                    {USER_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Department
                  <select
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                  >
                    <option value="">No department</option>
                    {departmentsList.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="full-width">
                  Password{" "}
                  <span className="field-hint">
                    Required. Share this password with the user so they can sign in.
                  </span>
                  <span className="password-input-wrapper">
                    <input
                      type={showInvitePassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      minLength={8}
                      required
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      onClick={() => setShowInvitePassword((value) => !value)}
                      aria-label={
                        showInvitePassword ? "Hide password" : "Show password"
                      }
                    >
                      {showInvitePassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </span>
                  <div className="password-checklist" style={{ marginTop: 8 }}>
                    {invitePasswordRules.map((rule) => (
                      <div key={rule.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: rule.valid ? '#166534' : '#475569' }}>
                        <span aria-hidden="true" style={{ fontWeight: 700 }}>{rule.valid ? '✓' : '•'}</span>
                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>
                </label>
                <label className="full-width">
                  Confirm Password
                  <span className="password-input-wrapper">
                    <input
                      type={showInvitePasswordConfirm ? "text" : "password"}
                      value={formData.password_confirmation}
                      onChange={(e) =>
                        setFormData({ ...formData, password_confirmation: e.target.value })
                      }
                      minLength={8}
                      required
                      autoComplete="new-password"
                      placeholder="Re-enter password"
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      onClick={() => setShowInvitePasswordConfirm((value) => !value)}
                      aria-label={showInvitePasswordConfirm ? "Hide confirmation password" : "Show confirmation password"}
                    >
                      {showInvitePasswordConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </span>
                </label>
              </div>
              <div className="modal-actions">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setShowInviteForm(false)}
                >
                  <X size={16} /> Cancel
                </button>
                <button
                  className="primary-button"
                  type="submit"
                  disabled={saving}
                >
                  <Users size={16} /> {saving ? "Adding…" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingUser && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card user-form-modal user-form-modal--compact">
            <div className="modal-header">
              <div>
                <h3>Edit User</h3>
                <p className="modal-subtitle">
                  Update account details and permissions.
                </p>
              </div>
              <button
                className="icon-button"
                onClick={() => setEditingUser(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <form className="register-form" onSubmit={handleEditSubmit}>
              <div className="form-grid">
                <label>
                  First Name
                  <input
                    value={editFormData.first_name}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        first_name: e.target.value,
                      })
                    }
                    required
                  />
                </label>
                <label>
                  Middle Name
                  <input
                    value={editFormData.middle_name}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        middle_name: e.target.value,
                      })
                    }
                  />
                </label>
                <label>
                  Last Name
                  <input
                    value={editFormData.last_name}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        last_name: e.target.value,
                      })
                    }
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={editFormData.email}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        email: e.target.value,
                      })
                    }
                    required
                  />
                </label>
                <label>
                  Role
                  <select
                    value={editFormData.role}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, role: e.target.value })
                    }
                    required
                  >
                    {USER_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Department
                  <select
                    value={editFormData.department}
                    onChange={(e) =>
                      setEditFormData({
                        ...editFormData,
                        department: e.target.value,
                      })
                    }
                  >
                    <option value="">No department</option>
                    {departmentsList.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="full-width">
                  New Password
                  <span className="field-hint">
                    Leave blank to keep the current password.
                  </span>
                  <span className="password-input-wrapper">
                    <input
                      type={showEditPassword ? "text" : "password"}
                      value={editFormData.password}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          password: e.target.value,
                        })
                      }
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      onClick={() => setShowEditPassword((value) => !value)}
                      aria-label={
                        showEditPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showEditPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </span>
                  <div className="password-checklist" style={{ marginTop: 8 }}>
                    {editPasswordRules.map((rule) => (
                      <div key={rule.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: rule.valid ? '#166534' : '#475569' }}>
                        <span aria-hidden="true" style={{ fontWeight: 700 }}>{rule.valid ? '✓' : '•'}</span>
                        <span>{rule.label}</span>
                      </div>
                    ))}
                  </div>
                </label>
                <label className="full-width">
                  Confirm New Password
                  <span className="password-input-wrapper">
                    <input
                      type={showEditPasswordConfirm ? "text" : "password"}
                      value={editFormData.password_confirmation}
                      onChange={(e) =>
                        setEditFormData({
                          ...editFormData,
                          password_confirmation: e.target.value,
                        })
                      }
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Re-enter new password"
                    />
                    <button
                      className="password-toggle"
                      type="button"
                      onClick={() => setShowEditPasswordConfirm((value) => !value)}
                      aria-label={showEditPasswordConfirm ? "Hide password confirmation" : "Show password confirmation"}
                    >
                      {showEditPasswordConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </span>
                </label>
              </div>
              <div className="modal-actions">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setEditingUser(null)}
                >
                  <X size={16} /> Cancel
                </button>
                <button
                  className="primary-button"
                  type="submit"
                  disabled={editSaving}
                >
                  <Pencil size={16} /> {editSaving ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-card">
        <div className="data-toolbar user-management-toolbar">
          <label htmlFor="user-role-filter">
            Filter by role
            <select
              id="user-role-filter"
              className="filter-select"
              value={selectedUserRole}
              onChange={(event) => setSelectedUserRole(event.target.value)}
            >
              <option value="">All roles</option>
              {USER_ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </label>
        </div>
        {loading ? (
          <div className="loading-card">Loading users…</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.length === 0 ? (
                <tr>
                  <td colSpan="6">{users.length === 0 ? "No users yet" : "No users match this role."}</td>
                </tr>
              ) : (
                visibleUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <strong>{user.full_name}</strong>
                      {user.employee_id && <span> · {user.employee_id}</span>}
                    </td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td>{user.department || "—"}</td>
                    <td>
                      <span
                        className={`status ${user.status === "active" ? "success" : "danger"}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="inline-actions small">
                        <button
                          className="small-button"
                          onClick={() => requestVerifiedUserAction("edit", user)}
                        >
                          <Pencil size={14} /> Edit
                        </button>
                        {user.status === "active" ? (
                          <button
                            className="small-button"
                            onClick={() =>
                              requestVerifiedUserAction("deactivate", user)
                            }
                          >
                            <UserX size={14} /> Deactivate
                          </button>
                        ) : (
                          <button
                            className="small-button"
                            onClick={() =>
                              requestVerifiedUserAction("reactivate", user)
                            }
                          >
                            <UserCheck size={14} /> Reactivate
                          </button>
                        )}
                        <button
                          className="small-button danger-button"
                          type="button"
                          onClick={() => requestVerifiedUserAction("delete", user)}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-header">
          <h3>Deleted Account History</h3>
        </div>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Department</th>
                <th>Deleted At</th>
                <th>Deleted By</th>
              </tr>
            </thead>
            <tbody>
              {deletedUserHistory.length === 0 ? (
                <tr>
                  <td colSpan="6">No deleted accounts recorded.</td>
                </tr>
              ) : (
                deletedUserHistory.map((record) => (
                  <tr key={record.id}>
                    <td>
                      <strong>{record.full_name || "—"}</strong>
                      {record.employee_id && <span> · {record.employee_id}</span>}
                    </td>
                    <td>{record.email}</td>
                    <td>{record.role}</td>
                    <td>{record.department || "—"}</td>
                    <td>{record.deleted_at ? new Date(record.deleted_at).toLocaleString() : "—"}</td>
                    <td>{record.deleted_by_name || record.deleted_by_email || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 20 }}>
        <div className="panel-header">
          <h3>Role Permissions Reference</h3>
        </div>
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Role</th>
                <th>Dashboard</th>
                <th>Assets</th>
                <th>Approvals</th>
                <th>Reports</th>
                <th>Settings</th>
              </tr>
            </thead>
            <tbody>
              {roleMatrix.map((role) => (
                <tr key={role.role}>
                  <td>
                    <strong>{role.role}</strong>
                  </td>
                  {role.permissions.map((permission, index) => (
                    <td key={`${role.role}-${index}`}>
                      {permission ? (
                        <CheckCircle2 className="check" size={18} />
                      ) : (
                        <X className="xmark" size={18} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ModulePage>
  );
}

function ActivityPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadLogs = async () => {
    try {
      const response = await pcmsApi.activityLogs({ limit: 100 });
      setLogs(response || []);
      setError(null);
    } catch (err) {
      setError(err?.message || "Unable to load activity logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  useLiveSync(loadLogs);

  const handleExport = () => {
    exportRowsToCsv("activity-logs.csv", logs, [
      { label: "Date and Time", value: (log) => log.time },
      { label: "Activity", value: (log) => log.text || log.action },
      { label: "User Name", value: (log) => log.user_name || log.user },
      { label: "User Role", value: (log) => log.role },
      { label: "Email/Username", value: (log) => log.email || log.username },
      { label: "IP Address", value: (log) => log.ip },
      { label: "Status", value: (log) => log.status },
    ]);
  };

  return (
    <ModulePage
      title="Activity Logs"
      subtitle="Immutable audit trail for every asset, request, approval, OCR scan, and anomaly."
      primary="Export Logs"
      icon={History}
      onPrimary={handleExport}
    >
      {error && <div className="form-message error">{error}</div>}
      {loading ? (
        <div className="loading-card">Loading activity…</div>
      ) : (
        <div className="table-card activity-log-table-wrap">
          {logs.length === 0 ? (
            <p className="small-text">No activity recorded yet.</p>
          ) : (
            <table className="activity-log-table">
              <thead>
                <tr><th>Date and Time</th><th>Activity</th><th>User Name</th><th>User Role</th><th>Email/Username</th><th>IP Address</th><th>Status</th></tr>
              </thead>
              <tbody>
                {logs.map((log) => {
                  const dateTime = log.time ? new Date(log.time) : null;
                  const formattedTime = dateTime && !Number.isNaN(dateTime.getTime())
                    ? dateTime.toLocaleString()
                    : log.time || "-";

                  return (
                    <tr key={log.id}>
                      <td title={log.time}>{formattedTime}</td>
                      <td><span className="status info">{log.text || log.action || "activity"}</span></td>
                      <td>{log.user_name || log.user || "Not recorded"}</td>
                      <td>{log.role || "Not recorded"}</td>
                      <td>{log.email || log.username || "Not recorded"}</td>
                      <td>{log.ip || "Not recorded"}</td>
                      <td>{log.status || "Not recorded"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </ModulePage>
  );
}

function SettingsPage() {
  const [values, setValues] = useState(null);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const savedValuesRef = useRef(null);
  useEffect(() => {
    pcmsApi.systemSettings()
      .then((response) => {
        savedValuesRef.current = JSON.stringify(response.data);
        setValues(response.data);
      })
      .catch((err) => setError(err.message));
  }, []);
  useLiveSync(async () => {
    const response = await pcmsApi.systemSettings();
    const nextValues = response.data;
    if (JSON.stringify(values) === savedValuesRef.current) {
      savedValuesRef.current = JSON.stringify(nextValues);
      setValues(nextValues);
    }
  }, { enabled: !!values && JSON.stringify(values) === savedValuesRef.current });
  const save = async () => {
    try { setError(null); const response = await pcmsApi.updateSystemSettings(values); savedValuesRef.current = JSON.stringify(response.data); setValues(response.data); setMessage("System settings saved."); }
    catch (err) { setError(err.message); }
  };
  if (!values) return <ModulePage title="Settings" subtitle="Loading system configuration…" icon={Settings}><div className="loading-card">Loading settings…</div></ModulePage>;
  return (
    <ModulePage
      title="Settings"
      subtitle="Subsystem configuration, numbering rules, integrations, and approval policies."
      primary="Save Changes"
      icon={Settings}
      onPrimary={save}
    >
      {error && <div className="form-message error">{error}</div>}
      <SuccessModal message={message} />
      <div className="settings-grid">
        {[
          ["Maintenance reminders", "maintenance_reminders_enabled", "Sends due and overdue maintenance alerts to inventory operations staff."],
          ["Critical anomaly notifications", "critical_anomaly_notifications_enabled", "Sends AI-detected inventory risk alerts to the responsible operations roles."],
        ].map(([label, key, description]) => (
          <div className="setting-row" key={key}>
            <div>
              <strong>{label}</strong><p>{description}</p>
            </div>
            <label className="switch">
              <input type="checkbox" checked={Boolean(values[key])} onChange={(event) => setValues({ ...values, [key]: event.target.checked })} />
              <span />
            </label>
          </div>
        ))}
        <label className="field-row"><strong>Maintenance reminder window (days)</strong><select value={values.maintenance_reminder_days} onChange={(event) => setValues({ ...values, maintenance_reminder_days: Number(event.target.value) })}><option value={1}>1 day</option><option value={3}>3 days</option><option value={7}>7 days</option><option value={14}>14 days</option></select></label>
        <label className="field-row"><strong>OCR confidence threshold (%)</strong><input type="number" min="0" max="100" value={values.ocr_confidence_threshold} onChange={(event) => setValues({ ...values, ocr_confidence_threshold: Number(event.target.value) })} /></label>
        <label className="field-row"><strong>Anomaly risk threshold</strong><input type="number" min="1" max="10" value={values.anomaly_risk_threshold} onChange={(event) => setValues({ ...values, anomaly_risk_threshold: Number(event.target.value) })} /></label>
      </div>
    </ModulePage>
  );
}

function ModulePage({
  className,
  title,
  subtitle,
  primary,
  icon: Icon,
  stats = [],
  children,
  onPrimary,
  secondaryActions,
  onExport,
  actions,
}) {
  const HeaderIcon = Icon || Camera;

  return (
    <div className={className || undefined}>
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            <HeaderIcon size={15} /> Property Custodian Management System
          </span>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="heading-actions">
          {actions || (
            <>
              {primary && (
                <button
                  className="primary-button"
                  type="button"
                  onClick={onPrimary}
                >
                  <HeaderIcon size={16} /> {primary}
                </button>
              )}
              {secondaryActions}
            </>
          )}
        </div>
      </div>
      {stats.length > 0 && (
        <section className="metric-grid compact">
          {stats.map(([label, value, IconComponent]) => (
            <StatCard
              key={label}
              label={label}
              value={value}
              change="Live data"
              icon={IconComponent}
              tone="blue"
            />
          ))}
        </section>
      )}
      {children}
    </div>
  );
}

function StatCard({ label, value, change, icon: Icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon tone-${tone}`}>
        <Icon size={22} />
      </div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{change}</p>
    </article>
  );
}

function PanelHeader({ title, subtitle, action, onAction }) {
  return (
    <div className="panel-header">
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      {action && (
        <button type="button" onClick={onAction}>
          {action} <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}

function DataToolbar({ searchText, onSearchChange }) {
  return (
    <div className="data-toolbar">
      <label>
        <Search size={16} />
        <input
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search table..."
        />
      </label>
      <button>
        <Filter size={16} /> Filter
      </button>
      <button>
        <Download size={16} /> Export
      </button>
      <button>
        <ClipboardCheck size={16} /> Bulk Actions
      </button>
    </div>
  );
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function printPhysicalUnitQrLabels(asset, units, printWindow = null) {
  const printableUnits = units;
  if (!printableUnits.length) return;

  printWindow ||= window.open("", "_blank", "width=900,height=760");
  if (!printWindow) return;

  const labels = printableUnits.map((unit) => `
    <article class="unit-label">
      <div class="unit-label-heading">PCMS</div>
      <strong>${escapeHtml(asset.name || "Asset")}</strong>
      <span>${escapeHtml(asset.property_number || asset.asset_id || "")}</span>
      ${unit.qr_code_path
    ? `<img src="${escapeHtml(assetQrCodeUrl(unit.qr_code_path))}" alt="QR code for ${escapeHtml(unit.unit_code || "physical unit")}" />`
    : '<div class="qr-unavailable">QR code unavailable</div>'}
      <strong>Unit ${escapeHtml(unit.unit_code || unit.id)}</strong>
      <span>${escapeHtml(unit.serial_number || "Physical unit")}</span>
    </article>
  `).join("");

  printWindow.document.write(`
    <html>
      <head>
        <title>Physical Unit QR Labels - ${escapeHtml(asset.property_number || asset.name || "Asset")}</title>
        <style>
          @page { margin: 12mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #172033; font-family: Arial, sans-serif; }
          .label-sheet { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10mm; }
          .unit-label { min-height: 86mm; padding: 7mm; border: 1px solid #cbd5e1; border-radius: 3mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 2mm; break-inside: avoid; }
          .unit-label-heading { color: #2563eb; font-size: 10pt; font-weight: 700; letter-spacing: .08em; }
          .unit-label strong { max-width: 100%; font-size: 11pt; }
          .unit-label span { max-width: 100%; color: #475569; font-size: 8.5pt; overflow-wrap: anywhere; }
          .unit-label img { width: 42mm; height: 42mm; object-fit: contain; margin: 2mm 0; }
          .qr-unavailable { width: 42mm; height: 42mm; display: grid; place-items: center; margin: 2mm 0; border: 1px dashed #94a3b8; color: #b91c1c; font-size: 9pt; }
          @media print { .unit-label { border-color: #94a3b8; } }
        </style>
      </head>
      <body><main class="label-sheet">${labels}</main>
        <script>
          const images = Array.from(document.images);
          Promise.all(images.map((image) => image.complete ? Promise.resolve() : new Promise((resolve) => { image.onload = image.onerror = resolve; }))).then(() => { window.print(); window.onafterprint = () => window.close(); });
        <\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function loadQrImageData(url) {
  return fetch(url, { credentials: "omit" }).then((response) => {
    if (!response.ok) {
      throw new Error(`Could not download a QR image (HTTP ${response.status}).`);
    }
    return response.blob();
  }).then((blob) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not prepare a physical unit QR image."));
    reader.readAsDataURL(blob);
  }));
}

async function downloadPhysicalUnitQrLabels(asset, units) {
  if (!units.length) throw new Error("No physical units are registered for this asset.");
  if (units.some((unit) => !unit.qr_code_path)) {
    throw new Error("One or more physical units are missing QR codes. Refresh the unit labels and try again.");
  }

  const [{ jsPDF }, qrImages] = await Promise.all([
    import("jspdf"),
    Promise.all(units.map((unit) => loadQrImageData(assetQrCodeUrl(unit.qr_code_path)))),
  ]);
  const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 28;
  const gap = 16;
  const columns = 2;
  const rows = 3;
  const labelWidth = (pageWidth - margin * 2 - gap) / columns;
  const labelHeight = (pageHeight - margin * 2 - gap * (rows - 1)) / rows;
  const qrSize = 112;
  const assetTitle = String(asset.name || "Asset");
  const assetReference = String(asset.property_number || asset.asset_id || "");

  units.forEach((unit, index) => {
    const withinPage = index % (columns * rows);
    if (index > 0 && withinPage === 0) pdf.addPage();

    const column = withinPage % columns;
    const row = Math.floor(withinPage / columns);
    const x = margin + column * (labelWidth + gap);
    const y = margin + row * (labelHeight + gap);
    const centerX = x + labelWidth / 2;
    const labelCode = String(unit.unit_code || `Unit ${unit.id}`);
    const serial = String(unit.serial_number || "Serial number not recorded");

    pdf.setDrawColor(203, 213, 225);
    pdf.roundedRect(x, y, labelWidth, labelHeight, 8, 8);
    pdf.setTextColor(37, 99, 235);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.text("PCMS", centerX, y + 24, { align: "center" });
    pdf.setTextColor(23, 32, 51);
    pdf.setFontSize(11);
    pdf.text(pdf.splitTextToSize(assetTitle, labelWidth - 24), centerX, y + 43, { align: "center" });
    pdf.setTextColor(71, 85, 105);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text(pdf.splitTextToSize(assetReference, labelWidth - 24), centerX, y + 62, { align: "center" });
    pdf.addImage(qrImages[index], "PNG", centerX - qrSize / 2, y + 72, qrSize, qrSize);
    pdf.setTextColor(23, 32, 51);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.text(pdf.splitTextToSize(labelCode, labelWidth - 24), centerX, y + 72 + qrSize + 18, { align: "center" });
    pdf.setTextColor(71, 85, 105);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text(pdf.splitTextToSize(serial, labelWidth - 24), centerX, y + 72 + qrSize + 34, { align: "center" });
  });

  pdf.save(`physical-unit-qr-labels-${asset.property_number || asset.id}.pdf`);
}

function PhysicalUnitQrModal({ asset, units, loading, error, action, onDownloadSelected, onClose }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [downloadError, setDownloadError] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setSelectedIds(units.map((unit) => unit.id));
    setDownloadError(null);
  }, [units]);

  const toggleUnit = (id) => {
    setSelectedIds((current) => current.includes(id)
      ? current.filter((unitId) => unitId !== id)
      : [...current, id]);
  };

  const selectedUnits = units.filter((unit) => selectedIds.includes(unit.id));
  const selectedUnitsHaveQrCodes = selectedUnits.length > 0 && selectedUnits.every((unit) => unit.qr_code_path);

  const downloadSelectedLabels = async () => {
    setDownloadError(null);
    setIsDownloading(true);
    try {
      await onDownloadSelected(selectedUnits);
    } catch (downloadFailure) {
      setDownloadError(downloadFailure?.message || "Unable to download the selected physical unit labels.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="modal-overlay physical-unit-qr-overlay" role="dialog" aria-modal="true" aria-labelledby="physical-unit-qr-title">
      <div className="modal-card physical-unit-qr-modal">
        <div className="modal-header">
          <div>
            <h3 id="physical-unit-qr-title">
              {action === "download" ? "Download Physical Unit QR Labels" : "Print Physical Unit QR Labels"}
            </h3>
            <p>{asset.name} · {asset.property_number || asset.asset_id || "Asset"}</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close physical unit QR labels">
            <X size={18} />
          </button>
        </div>
        <div className="physical-unit-qr-body">
          {loading && <div className="loading-card">Loading physical units...</div>}
          {error && <div className="alert danger">{error}</div>}
          {downloadError && <div className="alert danger" role="alert">{downloadError}</div>}
          {!loading && !error && units.length === 0 && <div className="empty-state">No physical units found for this asset.</div>}
          {!loading && !error && units.length > 0 && (
            <>
              <div className="physical-unit-qr-toolbar">
                <span>{selectedUnits.length} of {units.length} selected</span>
                <button type="button" className="secondary-button" onClick={() => setSelectedIds(selectedIds.length === units.length ? [] : units.map((unit) => unit.id))}>
                  {selectedIds.length === units.length ? "Clear all" : "Select all"}
                </button>
              </div>
              {action === "download" && units.some((unit) => !unit.qr_code_path) && (
                <div className="alert warning" role="status">
                  Some physical units do not have QR codes. Select only units with QR codes to download labels.
                </div>
              )}
              <div className="physical-unit-qr-list">
                {units.map((unit) => (
                  <label className="physical-unit-qr-row" key={unit.id}>
                    <input type="checkbox" checked={selectedIds.includes(unit.id)} onChange={() => toggleUnit(unit.id)} />
                    <span>
                      <strong>{unit.unit_code || `Unit ${unit.id}`}</strong>
                      <small>{unit.status || "available"} · {unit.condition || "good"}</small>
                    </span>
                    {unit.qr_code_path ? <img src={assetQrCodeUrl(unit.qr_code_path)} alt="" /> : <em>QR unavailable</em>}
                  </label>
                ))}
              </div>
              <div className="modal-actions">
                <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
                {action === "download" ? (
                  <button
                    type="button"
                    className="primary-button"
                    disabled={!selectedUnitsHaveQrCodes || isDownloading}
                    onClick={downloadSelectedLabels}
                  >
                    {isDownloading ? <RefreshCw size={16} className="spin" /> : <Download size={16} />}
                    {isDownloading ? "Preparing PDF..." : "Download selected labels"}
                  </button>
                ) : (
                  <button type="button" className="primary-button" disabled={!selectedUnits.some((unit) => unit.qr_code_path)} onClick={() => printPhysicalUnitQrLabels(asset, selectedUnits)}>
                    <Printer size={16} /> Print selected labels
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AssetDetailGrid({ asset }) {
  const displayText = (value) => {
    if (value === null || value === undefined || value === "") return "-";
    return value;
  };
  const prettifyToken = (value) =>
    String(value || "")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  const formatDetailCurrency = (value) => {
    if (value === null || value === undefined || value === "") return null;
    const amount = Number(value || 0);
    if (Number.isNaN(amount)) return value;
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(amount);
  };
  const formatDetailDate = (value) => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? String(value)
      : date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        });
  };
  const getStatusTone = (value) => {
    const key = String(value || "")
      .toLowerCase()
      .replace(/\s+/g, "_");
    if (key === "available") return "success";
    if (["in_use", "assigned", "transferred"].includes(key)) return "info";
    if (["maintenance", "under_maintenance", "unserviceable"].includes(key))
      return "warning";
    if (["damaged", "lost", "disposed"].includes(key)) return "danger";
    return "neutral";
  };
  const getConditionTone = (value) => {
    const key = String(value || "")
      .toLowerCase()
      .replace(/\s+/g, "_");
    if (key === "good") return "success";
    if (key === "fair") return "caution";
    if (["poor", "needs_repair", "under_inspection"].includes(key))
      return "warning";
    if (["damaged", "lost", "unserviceable"].includes(key)) return "danger";
    return "neutral";
  };
  const renderBadge = (value, kind) => {
    if (!value) return "-";
    const tone =
      kind === "condition" ? getConditionTone(value) : getStatusTone(value);
    return (
      <span className={`asset-detail-badge ${tone}`}>
        {prettifyToken(value)}
      </span>
    );
  };
  const fields = [
    ["Property Number", asset?.property_number],
    ["Asset Name", asset?.name],
    ["Brand", asset?.brand],
    ["Model", asset?.model],
    ["Serial Number", asset?.serial_number],
    [
      "Category",
      asset?.category?.name ||
        (asset?.category_id ? `Category ${asset.category_id}` : null),
    ],
    [
      "Department",
      asset?.department?.name ||
        (asset?.department_id ? `Dept ${asset.department_id}` : null),
    ],
    ["Location", asset?.location],
    ["Quantity", asset?.quantity ?? 1],
    ["Purchase Cost", formatDetailCurrency(asset?.purchase_cost)],
    ["Purchase Date", formatDetailDate(asset?.purchase_date)],
    ["Warranty Until", formatDetailDate(asset?.warranty_until)],
    ["Condition", renderBadge(asset?.condition, "condition")],
    ["Status", renderBadge(asset?.status, "status")],
  ];
  const timestamps = [
    ["Created At", formatDetailDate(asset?.created_at)],
    ["Last Updated", formatDetailDate(asset?.updated_at)],
  ];

  return (
    <div className="asset-detail-content">
      <div className="asset-detail-grid">
        {fields.map(([label, value]) => (
          <div className="asset-detail-item" key={label}>
            <span className="asset-detail-label">{label}</span>
            <strong className="asset-detail-value">{displayText(value)}</strong>
          </div>
        ))}
      </div>
      <section
        className="asset-description-card"
        aria-labelledby="asset-description-title"
      >
        <span className="asset-detail-label" id="asset-description-title">
          Description
        </span>
        <p>{displayText(asset?.description)}</p>
      </section>
      <section className="asset-activity-section" aria-labelledby="asset-activity-title">
        <span className="asset-detail-label" id="asset-activity-title">
          Asset Activity
        </span>
        <div className="asset-activity-body">
          <strong className="asset-activity-heading">Physical Units</strong>
          {asset?.units?.length ? (
            <div className="asset-unit-table-wrap">
              <table className="asset-unit-table">
                <thead>
                  <tr><th>Unit</th><th>Status</th><th>Condition</th><th>Custodian</th></tr>
                </thead>
                <tbody>
                  {asset.units.map((unit) => (
                    <tr key={unit.id}>
                      <td>{unit.unit_code || `Unit ${unit.id}`}</td>
                      <td>{renderBadge(unit.status, "status")}</td>
                      <td>{renderBadge(unit.condition, "condition")}</td>
                      <td>{unit.custodian?.full_name || unit.custodian?.email || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="small-text">No physical units recorded.</p>
          )}

          <strong className="asset-activity-heading">Reported Incidents</strong>
          {asset?.damage_reports?.length ? (
            <div className="activity-list expanded">
              {asset.damage_reports.map((report) => (
                <div key={report.id}>
                  <span className="activity-dot" />
                  <p>
                    {report.incident_type} · {report.asset_unit?.unit_code || "All units"} · {report.description}
                  </p>
                  <time>{report.status}</time>
                </div>
              ))}
            </div>
          ) : (
            <p className="small-text">No reported incidents.</p>
          )}

          <strong className="asset-activity-heading">Maintenance Records</strong>
          {asset?.maintenance_records?.length ? (
            <div className="activity-list expanded">
              {asset.maintenance_records.map((record) => (
                <div key={record.id}>
                  <span className="activity-dot" />
                  <p>
                    {record.type} · {record.asset_unit?.unit_code || "All units"} · {record.technician || "Unassigned"}
                  </p>
                  <time>{record.status}</time>
                </div>
              ))}
            </div>
          ) : (
            <p className="small-text">No maintenance records.</p>
          )}
        </div>
      </section>
      <div className="asset-detail-footer-grid">
        {timestamps.map(([label, value]) => (
          <div className="asset-detail-item" key={label}>
            <span className="asset-detail-label">{label}</span>
            <strong className="asset-detail-value">{displayText(value)}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function AssetEditFields({ values, departments, onChange }) {
  return (
    <>
      <div className="form-grid">
        <label>
          Asset Name
          <input
            value={values.name}
            onChange={(event) => onChange("name", event.target.value)}
            required
          />
        </label>
        <label>
          Property Number
          <input
            value={values.property_number}
            onChange={(event) =>
              onChange("property_number", event.target.value)
            }
            required
          />
        </label>
        <label>
          Serial Number
          <input
            value={values.serial_number}
            onChange={(event) => onChange("serial_number", event.target.value)}
          />
        </label>
        <label>
          Brand
          <input
            value={values.brand}
            onChange={(event) => onChange("brand", event.target.value)}
          />
        </label>
        <label>
          Model
          <input
            value={values.model}
            onChange={(event) => onChange("model", event.target.value)}
          />
        </label>
        <label>
          Category ID
          <input
            value={values.category_id}
            onChange={(event) => onChange("category_id", event.target.value)}
            type="number"
            min="1"
            step="1"
          />
        </label>
        <label>
          Department
          <select
            value={values.department_id}
            onChange={(event) => onChange("department_id", event.target.value)}
          >
            <option value="">Select department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Location
          <input
            value={values.location}
            onChange={(event) => onChange("location", event.target.value)}
          />
        </label>
        <label>
          Purchase Cost
          <input
            value={values.purchase_cost}
            onChange={(event) => onChange("purchase_cost", event.target.value)}
            type="number"
            min="0"
            step="0.01"
          />
        </label>
        <label>
          Quantity
          <input
            value={values.quantity}
            onChange={(event) => onChange("quantity", event.target.value)}
            type="number"
            required
            min="1"
            step="1"
            placeholder="Enter quantity"
          />
        </label>
        <label>
          Purchase Date
          <input
            value={values.purchase_date}
            onChange={(event) => onChange("purchase_date", event.target.value)}
            type="date"
          />
        </label>
        <label>
          Warranty Until
          <input
            value={values.warranty_until}
            onChange={(event) => onChange("warranty_until", event.target.value)}
            type="date"
          />
        </label>
        <label>
          Condition
          <select
            value={values.condition}
            onChange={(event) => onChange("condition", event.target.value)}
          >
            <option value="good">Good</option>
            <option value="needs_repair">Needs Repair</option>
            <option value="damaged">Damaged</option>
            <option value="under_inspection">Under Inspection</option>
          </select>
        </label>
        <label>
          Status
          <select
            value={values.status}
            onChange={(event) => onChange("status", event.target.value)}
          >
            <option value="available">Available</option>
            <option value="assigned">Assigned</option>
            <option value="transferred">Transferred</option>
            <option value="maintenance">Maintenance</option>
            <option value="damaged">Damaged</option>
            <option value="disposed">Disposed</option>
          </select>
        </label>
      </div>
      <label className="full-width">
        Description
        <textarea
          value={values.description}
          onChange={(event) => onChange("description", event.target.value)}
          rows={3}
        />
      </label>
    </>
  );
}

function AssetTable({
  assets = [],
  loading = false,
  error = null,
  canManageAssets = false,
  canDeleteRecords = false,
  onView,
  onEdit,
  onDelete,
  onPrintUnits,
  onPrintAllUnits,
  onDownloadAllUnits,
  qrActionLoading = null,
  disabled = false,
}) {
  return (
    <div className="table-card asset-registry-table-wrap">
      <div
        className={`asset-registry-table-scroll${assets.length > 5 ? " has-overflow" : ""}`}
        role="region"
        aria-label="Asset registry table"
        tabIndex={0}
      >
      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Property No.</th>
            <th>Department</th>
            <th>Custodian</th>
            <th>Value</th>
            <th>Quantity</th>
            <th>Available</th>
            <th>Condition</th>
            <th>Status</th>
            <th>Damage Reports</th>
            <th>Activity</th>
            <th>QR Code</th>
            <th className="actions-column">Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }, (_, index) => (
              <tr
                className="asset-skeleton-row"
                key={`asset-skeleton-${index}`}
                aria-hidden="true"
              >
                <td>
                  <span className="asset-skeleton-line asset-name-skeleton" />
                  <span className="asset-skeleton-line asset-subtext-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-code-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-department-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-custodian-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-value-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-number-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-number-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-line asset-condition-skeleton" />
                </td>
                <td>
                  <span className="asset-skeleton-pill" />
                </td>
                <td>
                  <span className="asset-skeleton-pill" />
                </td>
                <td>
                  <span className="asset-skeleton-pill" />
                </td>
                <td>
                  <span className="asset-skeleton-square" />
                </td>
                <td className="actions-column">
                  <span className="asset-skeleton-actions" />
                </td>
              </tr>
            ))
          ) : error ? (
            <tr>
              <td className="asset-table-state" colSpan="13">
                <div className="alert danger">{error}</div>
              </td>
            </tr>
          ) : assets.length === 0 ? (
            <tr>
              <td className="asset-table-state" colSpan="13">
                No assets found.
              </td>
            </tr>
          ) : (
            assets.map((asset) => (
              <tr key={asset.id}>
                <td>
                  <strong>{asset.name}</strong>
                  <span>
                    {asset.asset_id || asset.serial_number || "No ID"}
                  </span>
                </td>
                <td>{asset.property_number || "—"}</td>
                <td>
                  {formatDepartment(asset.department) ||
                    (asset.department_id
                      ? `Dept ${asset.department_id}`
                      : "Unassigned")}
                </td>
                <td>{asset.custodian_id || "Pending"}</td>
                <td>{formatCurrency(Number(asset.purchase_cost || 0))}</td>
                <td>{asset.quantity ?? 1}</td>
                <td>{asset.available_quantity ?? asset.quantity ?? 1}</td>
                <td>{asset.condition}</td>
                <td>
                  <span
                    className={`status ${asset.status === "maintenance" || asset.status === "unserviceable" ? "warning" : ["damaged", "lost", "disposed"].includes(asset.status) ? "danger" : (asset.available_quantity ?? asset.quantity ?? 1) > 0 ? "success" : "info"}`}
                  >
                    {["maintenance", "damaged", "lost", "unserviceable", "disposed"].includes(
                      asset.status,
                    )
                      ? asset.status
                      : (asset.available_quantity ?? asset.quantity ?? 1) > 0
                        ? "available"
                        : "assigned"}
                  </span>
                </td>
                <td>
                  {Number(asset.active_damage_reports_count || 0) > 0 ? (
                    <span className="status danger">
                      {asset.active_damage_reports_count} open
                    </span>
                  ) : (
                    <span className="status success">None</span>
                  )}
                </td>
                <td>
                  <div className="inline-actions small">
                    {Number(asset.active_assignments_count || 0) > 0 && (
                      <span className="status info">Assigned</span>
                    )}
                    {Number(asset.active_damage_reports_count || 0) > 0 && (
                      <span className="status danger">Reported</span>
                    )}
                    {Number(asset.active_maintenance_records_count || 0) > 0 && (
                      <span className="status warning">Maintenance</span>
                    )}
                    {Number(asset.active_assignments_count || 0) === 0 &&
                      Number(asset.active_damage_reports_count || 0) === 0 &&
                      Number(asset.active_maintenance_records_count || 0) === 0 && (
                        <span className="status success">Clear</span>
                      )}
                  </div>
                </td>
                <td>
                  <div className="inline-actions">
                    <button
                      className="icon-button"
                      type="button"
                      title="Print physical unit QR labels"
                      aria-label={`Print physical unit QR labels for ${asset.name}`}
                      onClick={() => onPrintUnits?.(asset)}
                    >
                      <QrCode size={16} />
                    </button>
                    <button
                      className="icon-button"
                      type="button"
                      title="Print all physical unit QR labels"
                      aria-label={`Print all physical unit QR labels for ${asset.name}`}
                      onClick={() => onPrintAllUnits?.(asset)}
                      disabled={disabled || Boolean(qrActionLoading)}
                    >
                      {qrActionLoading?.assetId === asset.id && qrActionLoading.action === "print"
                        ? <RefreshCw size={16} className="spin" />
                        : <Printer size={16} />}
                    </button>
                    <button
                      className="icon-button"
                      type="button"
                      title="Download all physical unit QR labels as PDF"
                      aria-label={`Download all physical unit QR labels for ${asset.name}`}
                      onClick={() => onDownloadAllUnits?.(asset)}
                      disabled={disabled || Boolean(qrActionLoading)}
                    >
                      {qrActionLoading?.assetId === asset.id && qrActionLoading.action === "download"
                        ? <RefreshCw size={16} className="spin" />
                        : <Download size={16} />}
                    </button>
                  </div>
                </td>
                <td className="actions-column">
                  <div className="inline-actions asset-actions">
                    <button
                      className="icon-button"
                      type="button"
                      title="View asset"
                      aria-label={`View ${asset.name}`}
                      onClick={() => onView?.(asset)}
                      disabled={disabled}
                    >
                      <Eye size={16} />
                    </button>
                    {canManageAssets && (
                      <>
                        <button
                          className="icon-button"
                          type="button"
                          title="Edit asset"
                          aria-label={`Edit ${asset.name}`}
                          onClick={() => onEdit?.(asset)}
                          disabled={disabled}
                        >
                          <Pencil size={16} />
                        </button>
                        {canDeleteRecords && <button
                          className="icon-button danger-action"
                          type="button"
                          title="Delete asset"
                          aria-label={`Delete ${asset.name}`}
                          onClick={() => onDelete?.(asset)}
                          disabled={disabled}
                        >
                          <Trash2 size={16} />
                        </button>}
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}

function AnomalyCard({ flag, compact = false }) {
  return (
    <article className={`anomaly-card ${compact ? "compact" : ""}`}>
      <div>
        <strong>{flag.title}</strong>
        <p>{flag.reason}</p>
        {!compact && <small>Recommended action: {flag.action}</small>}
      </div>
      <RiskBadge score={flag.riskScore} />
      <span
        className={`status ${flag.priority === "High" ? "danger" : flag.priority === "Medium" ? "warning" : "info"}`}
      >
        {flag.priority}
      </span>
    </article>
  );
}

function RiskBadge({ score }) {
  const tone = score >= 80 ? "danger" : score >= 60 ? "warning" : "success";
  return <span className={`risk ${tone}`}>{score}%</span>;
}

function HeadsetIcon() {
  return <Activity size={18} />;
}

const rootElement = document.getElementById("root");
const existingRoot = globalThis.__PCMS_REACT_ROOT__;
const root = existingRoot || createRoot(rootElement);
globalThis.__PCMS_REACT_ROOT__ = root;
root.render(<App />);
