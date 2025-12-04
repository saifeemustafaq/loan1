"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Phone,
  Lock,
  Shield,
  Bell,
  Link2,
  Download,
  Trash2,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  ChevronRight,
  CreditCard,
  Building2,
  FileText,
  Globe,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";
import AppShell from "@/components/AppShell";
import { Button } from "@/components/Button";
import { Badge } from "@/components/UI";

type SettingsSection = "profile" | "security" | "connected" | "notifications" | "privacy" | "data";

const CONNECTED_SERVICES = [
  {
    id: "turbotax",
    name: "TurboTax",
    logo: "https://logo.clearbit.com/turbotax.intuit.com",
    description: "Income and tax data",
    connected: true,
    lastSync: "2024-12-01T10:30:00Z",
    dataTypes: ["Tax Returns", "W-2 Forms", "Income Verification"],
  },
  {
    id: "credit_karma",
    name: "Credit Karma",
    logo: "https://logo.clearbit.com/creditkarma.com",
    description: "Credit score and history",
    connected: true,
    lastSync: "2024-11-28T14:20:00Z",
    dataTypes: ["Credit Score", "Credit Accounts", "Payment History"],
  },
  {
    id: "mint",
    name: "Mint",
    logo: "https://logo.clearbit.com/mint.intuit.com",
    description: "Banking and assets",
    connected: true,
    lastSync: "2024-12-02T09:15:00Z",
    dataTypes: ["Bank Accounts", "Transactions", "Net Worth"],
  },
  {
    id: "plaid",
    name: "Plaid",
    logo: "https://logo.clearbit.com/plaid.com",
    description: "Bank account verification",
    connected: false,
    dataTypes: ["Bank Balance", "Account Ownership"],
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    logo: "https://logo.clearbit.com/quickbooks.intuit.com",
    description: "Business finances",
    connected: false,
    dataTypes: ["Business Income", "Expenses", "Profit & Loss"],
  },
];

export default function SettingsPage() {
  const router = useRouter();
  const { state, reset } = useApp();
  const [activeSection, setActiveSection] = useState<SettingsSection>("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  // Form states
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const [notificationPrefs, setNotificationPrefs] = useState({
    emailOffers: true,
    emailDocuments: true,
    emailRateChanges: true,
    smsImportant: true,
    smsReminders: false,
    pushNotifications: true,
  });

  const [privacyPrefs, setPrivacyPrefs] = useState({
    shareWithLenders: true,
    shareForPreApproval: true,
    shareForMarketing: false,
    allowDataAnalytics: true,
    twoFactorAuth: false,
  });

  useEffect(() => {
    if (!state.user) {
      router.push("/onboarding");
      return;
    }

    // Initialize profile data from user
    setProfileData({
      name: state.user.name,
      email: state.user.email,
      phone: state.user.phone || "",
      address: "",
      city: "",
      state: "",
      zip: "",
    });
  }, [state.user, router]);

  if (!state.user) {
    return null;
  }

  const handleProfileUpdate = () => {
    // Mock update
    setUnsavedChanges(false);
    alert("Profile updated successfully!");
  };

  const handlePasswordChange = () => {
    alert("Password change email sent to your inbox!");
  };

  const handleDisconnectService = (serviceId: string) => {
    if (confirm("Are you sure you want to disconnect this service?")) {
      alert(`${serviceId} disconnected. Your data remains secure.`);
    }
  };

  const handleConnectService = (serviceId: string) => {
    alert(`Connecting to ${serviceId}... (Mock connection)`);
  };

  const handleExportData = () => {
    alert("Your data export is being prepared. You'll receive an email when it's ready.");
  };

  const handleDeleteAccount = () => {
    if (confirm("Are you sure? This action cannot be undone.")) {
      if (confirm("This will permanently delete all your data. Continue?")) {
        alert("Account deletion initiated. You'll receive a confirmation email.");
        reset();
        router.push("/");
      }
    }
  };

  const sections = [
    { id: "profile" as SettingsSection, label: "Profile", icon: User },
    { id: "security" as SettingsSection, label: "Security", icon: Shield },
    { id: "connected" as SettingsSection, label: "Connected Accounts", icon: Link2 },
    { id: "notifications" as SettingsSection, label: "Notifications", icon: Bell },
    { id: "privacy" as SettingsSection, label: "Privacy & Data", icon: Lock },
    { id: "data" as SettingsSection, label: "Data Management", icon: FileText },
  ];

  return (
    <AppShell>
      <div className="flex h-full">
        {/* Sidebar Navigation */}
        <div className="w-64 border-r border-gray-200 bg-white p-4">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? "bg-primary-muted text-primary"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                  {section.label}
                  <ChevronRight className="ml-auto h-4 w-4" strokeWidth={2} />
                </button>
              );
            })}
          </nav>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => {
                reset();
                router.push("/");
              }}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red hover:bg-red-muted transition-colors"
            >
              <LogOut className="h-5 w-5" strokeWidth={2} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Profile Settings</h2>
              <p className="mb-6 text-gray-600">
                Manage your personal information and contact details.
              </p>

              <div className="card max-w-2xl">
                {/* Avatar */}
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-muted">
                    <span className="text-2xl font-bold text-primary">
                      {state.user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{state.user.name}</h3>
                    <p className="text-sm text-gray-500">Member since {new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => {
                          setProfileData({ ...profileData, name: e.target.value });
                          setUnsavedChanges(true);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => {
                          setProfileData({ ...profileData, email: e.target.value });
                          setUnsavedChanges(true);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => {
                        setProfileData({ ...profileData, phone: e.target.value });
                        setUnsavedChanges(true);
                      }}
                      placeholder="+1 (555) 123-4567"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => {
                        setProfileData({ ...profileData, address: e.target.value });
                        setUnsavedChanges(true);
                      }}
                      placeholder="123 Main Street"
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        City
                      </label>
                      <input
                        type="text"
                        value={profileData.city}
                        onChange={(e) => {
                          setProfileData({ ...profileData, city: e.target.value });
                          setUnsavedChanges(true);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        State
                      </label>
                      <input
                        type="text"
                        value={profileData.state}
                        onChange={(e) => {
                          setProfileData({ ...profileData, state: e.target.value });
                          setUnsavedChanges(true);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        value={profileData.zip}
                        onChange={(e) => {
                          setProfileData({ ...profileData, zip: e.target.value });
                          setUnsavedChanges(true);
                        }}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-muted"
                      />
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                {unsavedChanges && (
                  <div className="mt-6 flex items-center justify-between rounded-lg bg-yellow-50 border border-yellow-200 p-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-yellow-dark" strokeWidth={2} />
                      <span className="text-sm font-medium text-yellow-dark">
                        You have unsaved changes
                      </span>
                    </div>
                    <Button variant="primary" onClick={handleProfileUpdate}>
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Security Section */}
          {activeSection === "security" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Security Settings</h2>
              <p className="mb-6 text-gray-600">
                Manage your password and security preferences.
              </p>

              <div className="space-y-4 max-w-2xl">
                {/* Password */}
                <div className="card">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Password</h3>
                      <p className="text-sm text-gray-600">
                        Last changed 3 months ago
                      </p>
                    </div>
                    <Button variant="secondary" onClick={handlePasswordChange}>
                      Change Password
                    </Button>
                  </div>
                </div>

                {/* Two-Factor Authentication */}
                <div className="card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-5 w-5 text-primary" strokeWidth={2} />
                        <h3 className="text-lg font-semibold text-gray-900">
                          Two-Factor Authentication
                        </h3>
                        {privacyPrefs.twoFactorAuth ? (
                          <Badge variant="success">Enabled</Badge>
                        ) : (
                          <Badge variant="default">Disabled</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Add an extra layer of security to your account by requiring a verification code in addition to your password.
                      </p>
                      <Button
                        variant={privacyPrefs.twoFactorAuth ? "secondary" : "primary"}
                        onClick={() => {
                          setPrivacyPrefs({ ...privacyPrefs, twoFactorAuth: !privacyPrefs.twoFactorAuth });
                          alert(privacyPrefs.twoFactorAuth ? "2FA disabled" : "2FA enabled! Check your email for setup instructions.");
                        }}
                      >
                        {privacyPrefs.twoFactorAuth ? "Disable 2FA" : "Enable 2FA"}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Active Sessions */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Sessions</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg border border-gray-200 p-3">
                      <div className="flex items-center gap-3">
                        <Globe className="h-5 w-5 text-gray-400" strokeWidth={2} />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            Chrome on macOS
                          </div>
                          <div className="text-xs text-gray-500">
                            San Francisco, CA • Current session
                          </div>
                        </div>
                      </div>
                      <Badge variant="success">Active</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Connected Accounts */}
          {activeSection === "connected" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Connected Accounts</h2>
              <p className="mb-6 text-gray-600">
                Manage your connected financial services and data sources.
              </p>

              <div className="space-y-4 max-w-3xl">
                {CONNECTED_SERVICES.map((service) => (
                  <div key={service.id} className="card">
                    <div className="flex items-start gap-4">
                      <img
                        src={service.logo}
                        alt={service.name}
                        className="h-12 w-12 rounded-lg object-contain"
                        onError={(e) => {
                          e.currentTarget.src = "https://via.placeholder.com/48";
                        }}
                      />
                      <div className="flex-1">
                        <div className="mb-2 flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {service.name}
                              </h3>
                              {service.connected ? (
                                <Badge variant="success">
                                  <CheckCircle className="h-3 w-3 mr-1" strokeWidth={2} />
                                  Connected
                                </Badge>
                              ) : (
                                <Badge variant="default">Not Connected</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">
                              {service.description}
                            </p>
                            {service.connected && service.lastSync && (
                              <p className="text-xs text-gray-500">
                                Last synced: {new Date(service.lastSync).toLocaleString()}
                              </p>
                            )}
                          </div>
                          {service.connected ? (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => handleDisconnectService(service.id)}
                            >
                              Disconnect
                            </Button>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleConnectService(service.id)}
                            >
                              Connect
                            </Button>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {service.dataTypes.map((type) => (
                            <span
                              key={type}
                              className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSection === "notifications" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Notification Preferences</h2>
              <p className="mb-6 text-gray-600">
                Choose how and when you want to receive notifications.
              </p>

              <div className="space-y-4 max-w-2xl">
                {/* Email Notifications */}
                <div className="card">
                  <div className="mb-4 flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" strokeWidth={2} />
                    <h3 className="text-lg font-semibold text-gray-900">Email Notifications</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      { key: "emailOffers", label: "New loan offers available", description: "Get notified when lenders send you new offers" },
                      { key: "emailDocuments", label: "Document requests", description: "When lenders request additional documents" },
                      { key: "emailRateChanges", label: "Interest rate changes", description: "Alerts when rates drop significantly" },
                    ].map((pref) => (
                      <label key={pref.key} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notificationPrefs[pref.key as keyof typeof notificationPrefs] as boolean}
                          onChange={(e) =>
                            setNotificationPrefs({
                              ...notificationPrefs,
                              [pref.key]: e.target.checked,
                            })
                          }
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{pref.label}</div>
                          <div className="text-xs text-gray-500">{pref.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* SMS Notifications */}
                <div className="card">
                  <div className="mb-4 flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" strokeWidth={2} />
                    <h3 className="text-lg font-semibold text-gray-900">SMS Notifications</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      { key: "smsImportant", label: "Important updates only", description: "Critical updates about your application" },
                      { key: "smsReminders", label: "Reminders and deadlines", description: "Document deadlines and appointments" },
                    ].map((pref) => (
                      <label key={pref.key} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notificationPrefs[pref.key as keyof typeof notificationPrefs] as boolean}
                          onChange={(e) =>
                            setNotificationPrefs({
                              ...notificationPrefs,
                              [pref.key]: e.target.checked,
                            })
                          }
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{pref.label}</div>
                          <div className="text-xs text-gray-500">{pref.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Push Notifications */}
                <div className="card">
                  <div className="mb-4 flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" strokeWidth={2} />
                    <h3 className="text-lg font-semibold text-gray-900">Push Notifications</h3>
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationPrefs.pushNotifications}
                      onChange={(e) =>
                        setNotificationPrefs({
                          ...notificationPrefs,
                          pushNotifications: e.target.checked,
                        })
                      }
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">Enable push notifications</div>
                      <div className="text-xs text-gray-500">Receive real-time updates in your browser</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Privacy & Data */}
          {activeSection === "privacy" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Privacy & Data Sharing</h2>
              <p className="mb-6 text-gray-600">
                Control how your data is used and shared.
              </p>

              <div className="space-y-4 max-w-2xl">
                <div className="card">
                  <div className="mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" strokeWidth={2} />
                    <h3 className="text-lg font-semibold text-gray-900">Data Sharing Preferences</h3>
                  </div>
                  <div className="space-y-4">
                    {[
                      {
                        key: "shareWithLenders",
                        label: "Share data with selected lenders",
                        description: "Allow selected lenders to access your financial profile",
                        required: true,
                      },
                      {
                        key: "shareForPreApproval",
                        label: "Enable instant pre-approvals",
                        description: "Share profile data for faster pre-approval decisions",
                        required: false,
                      },
                      {
                        key: "shareForMarketing",
                        label: "Share for personalized offers",
                        description: "Receive targeted loan offers based on your profile",
                        required: false,
                      },
                      {
                        key: "allowDataAnalytics",
                        label: "Anonymous analytics",
                        description: "Help us improve our service with anonymized usage data",
                        required: false,
                      },
                    ].map((pref) => (
                      <label key={pref.key} className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={privacyPrefs[pref.key as keyof typeof privacyPrefs] as boolean}
                          onChange={(e) =>
                            !pref.required &&
                            setPrivacyPrefs({
                              ...privacyPrefs,
                              [pref.key]: e.target.checked,
                            })
                          }
                          disabled={pref.required}
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary disabled:opacity-50"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">{pref.label}</span>
                            {pref.required && <Badge variant="default">Required</Badge>}
                          </div>
                          <div className="text-xs text-gray-500">{pref.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Data Encryption Info */}
                <div className="card bg-blue-50 border-blue-200">
                  <div className="flex items-start gap-3">
                    <Lock className="h-5 w-5 flex-shrink-0 text-blue-700 mt-0.5" strokeWidth={2} />
                    <div>
                      <h3 className="text-sm font-semibold text-blue-900 mb-1">
                        Your Data is Encrypted
                      </h3>
                      <p className="text-xs text-blue-800">
                        All your personal and financial data is encrypted with bank-level 256-bit AES encryption. 
                        We never sell your data to third parties, and you control exactly who can access it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Data Management */}
          {activeSection === "data" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold text-gray-900">Data Management</h2>
              <p className="mb-6 text-gray-600">
                Export or delete your data.
              </p>

              <div className="space-y-4 max-w-2xl">
                {/* Export Data */}
                <div className="card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-muted">
                      <Download className="h-6 w-6 text-primary" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Export Your Data
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Download a copy of all your data including documents, financial information, 
                        and application history in a portable format.
                      </p>
                      <Button variant="primary" icon={Download} onClick={handleExportData}>
                        Request Data Export
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Delete Account */}
                <div className="card border-red">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-muted">
                      <Trash2 className="h-6 w-6 text-red" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Delete Account
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Permanently delete your account and all associated data. This action cannot 
                        be undone. Active loan applications will be cancelled.
                      </p>
                      <Button variant="secondary" icon={Trash2} onClick={handleDeleteAccount}>
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Help & Support */}
                <div className="card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                      <HelpCircle className="h-6 w-6 text-gray-600" strokeWidth={2} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Need Help?
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Have questions about your data or privacy? Our support team is here to help.
                      </p>
                      <Button variant="secondary">Contact Support</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

