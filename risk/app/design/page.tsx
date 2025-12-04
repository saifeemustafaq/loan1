'use client';

import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Settings,
  Search,
  Bell,
  Check,
  X,
  AlertTriangle,
  Info,
  ChevronDown,
  ArrowRight,
  Upload,
  Download,
  User,
  Calendar,
  Home,
  Mail,
  Phone,
  MapPin,
  Heart,
  Star,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  Filter,
  MoreHorizontal,
  RefreshCw,
  Shield,
  Zap,
  TrendingUp,
  FileText,
  Folder,
  Image,
  Link,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

export default function DesignPage() {
  const [selectedTab, setSelectedTab] = useState('colors');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [radioSelected, setRadioSelected] = useState('option1');

  const tabs = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'buttons', label: 'Buttons' },
    { id: 'forms', label: 'Forms' },
    { id: 'notices', label: 'Notices' },
    { id: 'icons', label: 'Icons' },
    { id: 'components', label: 'Components' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Design System</h1>
              <p className="text-sm text-gray-500 mt-1">Clean, modern, minimalistic</p>
            </div>
            <a 
              href="/design.md" 
              target="_blank"
              className="text-sm font-medium text-primary hover:text-primary-dark transition-colors inline-flex items-center gap-1"
            >
              View Raw Markdown
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors relative ${
                  selectedTab === tab.id
                    ? 'text-primary'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {selectedTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Colors Section */}
        {selectedTab === 'colors' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Primary Colors</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ColorCard name="Primary Blue" hex="#236CFF" className="bg-primary" />
                <ColorCard name="Primary Light" hex="#4A8AFF" className="bg-primary-light" />
                <ColorCard name="Primary Dark" hex="#1A52CC" className="bg-primary-dark" />
                <ColorCard name="Primary Muted" hex="#E8F0FF" className="bg-primary-muted" textDark />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Accent Colors</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <ColorCard name="Red" hex="#D52B1E" className="bg-red" />
                <ColorCard name="Red Light" hex="#E85A4F" className="bg-red-light" />
                <ColorCard name="Red Muted" hex="#FDECEA" className="bg-red-muted" textDark />
                <div></div>
                <ColorCard name="Green" hex="#2CA01C" className="bg-green" />
                <ColorCard name="Green Light" hex="#4CB83D" className="bg-green-light" />
                <ColorCard name="Green Muted" hex="#E9F7E7" className="bg-green-muted" textDark />
                <div></div>
                <ColorCard name="Yellow" hex="#FFD200" className="bg-yellow" textDark />
                <ColorCard name="Yellow Light" hex="#FFE04D" className="bg-yellow-light" textDark />
                <ColorCard name="Yellow Muted" hex="#FFF9E0" className="bg-yellow-muted" textDark />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Neutral Colors</h2>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <ColorCard name="Gray 900" hex="#111111" className="bg-gray-900" />
                <ColorCard name="Gray 700" hex="#3D3D3D" className="bg-gray-700" />
                <ColorCard name="Gray 500" hex="#6B6B6B" className="bg-gray-500" />
                <ColorCard name="Gray 300" hex="#D1D1D1" className="bg-gray-300" textDark />
                <ColorCard name="Gray 100" hex="#F5F5F5" className="bg-gray-100" textDark />
                <ColorCard name="White" hex="#FFFFFF" className="bg-white border border-gray-200" textDark />
              </div>
            </div>
          </section>
        )}

        {/* Typography Section */}
        {selectedTab === 'typography' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Font Sizes</h2>
              <div className="space-y-4 bg-gray-50 rounded-xl p-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">4xl / 36px</span>
                  <span className="text-4xl font-semibold text-gray-900">Hero Heading</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">3xl / 30px</span>
                  <span className="text-3xl font-semibold text-gray-900">Page Heading</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">2xl / 24px</span>
                  <span className="text-2xl font-semibold text-gray-900">Section Heading</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">xl / 20px</span>
                  <span className="text-xl font-medium text-gray-900">Subheading</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">lg / 18px</span>
                  <span className="text-lg text-gray-900">Lead paragraph text</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">base / 16px</span>
                  <span className="text-base text-gray-900">Body text for reading</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">sm / 14px</span>
                  <span className="text-sm text-gray-900">Secondary text and buttons</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-xs text-gray-500 w-16">xs / 12px</span>
                  <span className="text-xs text-gray-900">Captions and labels</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Font Weights</h2>
              <div className="space-y-3 bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 w-20">Regular 400</span>
                  <span className="text-lg font-normal text-gray-900">The quick brown fox jumps over the lazy dog</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 w-20">Medium 500</span>
                  <span className="text-lg font-medium text-gray-900">The quick brown fox jumps over the lazy dog</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 w-20">Semibold 600</span>
                  <span className="text-lg font-semibold text-gray-900">The quick brown fox jumps over the lazy dog</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-500 w-20">Bold 700</span>
                  <span className="text-lg font-bold text-gray-900">The quick brown fox jumps over the lazy dog</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Buttons Section */}
        {selectedTab === 'buttons' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Button Variants</h2>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="btn-primary">Primary Button</button>
                <button className="btn-secondary">Secondary Button</button>
                <button className="btn-ghost">Ghost Button</button>
                <button className="btn-danger">Danger Button</button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Button Sizes</h2>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="btn-primary btn-sm">Small</button>
                <button className="btn-primary">Medium</button>
                <button className="btn-primary btn-lg">Large</button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Button States</h2>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="btn-primary">Default</button>
                <button className="btn-primary opacity-80">Hover</button>
                <button className="btn-primary opacity-70">Active</button>
                <button className="btn-primary opacity-50 cursor-not-allowed">Disabled</button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Button with Icons</h2>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="btn-primary inline-flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
                <button className="btn-secondary inline-flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload
                </button>
                <button className="btn-danger inline-flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
                <button className="btn-ghost inline-flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Forms Section */}
        {selectedTab === 'forms' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Text Inputs</h2>
              <div className="max-w-md space-y-4">
                <div>
                  <label className="form-label">Default Input</label>
                  <input type="text" className="form-input" placeholder="Enter text..." />
                </div>
                <div>
                  <label className="form-label">With Helper Text</label>
                  <input type="text" className="form-input" placeholder="Enter email..." />
                  <p className="form-helper">We&apos;ll never share your email.</p>
                </div>
                <div>
                  <label className="form-label">Error State</label>
                  <input type="text" className="form-input form-input-error" placeholder="Enter text..." />
                  <p className="form-error">This field is required.</p>
                </div>
                <div>
                  <label className="form-label">Disabled Input</label>
                  <input type="text" className="form-input opacity-50 cursor-not-allowed" placeholder="Disabled..." disabled />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Dropdown / Select</h2>
              <div className="max-w-md space-y-4">
                <div>
                  <label className="form-label">Native Select</label>
                  <select className="form-select">
                    <option>Select an option...</option>
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                </div>
                <div className="relative">
                  <label className="form-label">Custom Dropdown</label>
                  <button 
                    className="form-select w-full text-left flex items-center justify-between"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <span className="text-gray-500">Select an option...</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {dropdownOpen && (
                    <div className="dropdown-menu">
                      <button className="dropdown-item">Option 1</button>
                      <button className="dropdown-item dropdown-item-selected">Option 2 (Selected)</button>
                      <button className="dropdown-item">Option 3</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Checkboxes & Radio Buttons</h2>
              <div className="max-w-md space-y-6">
                <div className="space-y-3">
                  <label className="form-label">Checkbox</label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      className="checkbox" 
                      checked={checkboxChecked}
                      onChange={(e) => setCheckboxChecked(e.target.checked)}
                    />
                    <span>I agree to the terms and conditions</span>
                  </label>
                </div>
                <div className="space-y-3">
                  <label className="form-label">Radio Buttons</label>
                  <div className="space-y-2">
                    <label className="radio-label">
                      <input 
                        type="radio" 
                        name="radio-example" 
                        className="radio"
                        checked={radioSelected === 'option1'}
                        onChange={() => setRadioSelected('option1')}
                      />
                      <span>Option 1</span>
                    </label>
                    <label className="radio-label">
                      <input 
                        type="radio" 
                        name="radio-example" 
                        className="radio"
                        checked={radioSelected === 'option2'}
                        onChange={() => setRadioSelected('option2')}
                      />
                      <span>Option 2</span>
                    </label>
                    <label className="radio-label">
                      <input 
                        type="radio" 
                        name="radio-example" 
                        className="radio"
                        checked={radioSelected === 'option3'}
                        onChange={() => setRadioSelected('option3')}
                      />
                      <span>Option 3</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Textarea</h2>
              <div className="max-w-md">
                <label className="form-label">Message</label>
                <textarea className="form-input min-h-[120px] resize-y" placeholder="Enter your message..."></textarea>
              </div>
            </div>
          </section>
        )}

        {/* Notices Section */}
        {selectedTab === 'notices' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Alert Notices</h2>
              <div className="space-y-4 max-w-2xl">
                <div className="notice notice-info">
                  <div className="flex gap-3">
                    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Information</p>
                      <p className="text-sm mt-1 opacity-90">This is an informational notice. Use it to provide helpful context.</p>
                    </div>
                  </div>
                </div>

                <div className="notice notice-success">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-green shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Success</p>
                      <p className="text-sm mt-1 opacity-90">Operation completed successfully. Your changes have been saved.</p>
                    </div>
                  </div>
                </div>

                <div className="notice notice-warning">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-dark shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Warning</p>
                      <p className="text-sm mt-1 opacity-90">Please review before proceeding. This action may have consequences.</p>
                    </div>
                  </div>
                </div>

                <div className="notice notice-error">
                  <div className="flex gap-3">
                    <XCircle className="w-5 h-5 text-red shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Error</p>
                      <p className="text-sm mt-1 opacity-90">Something went wrong. Please try again or contact support.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Badges / Tags</h2>
              <div className="flex flex-wrap gap-3">
                <span className="badge">Default</span>
                <span className="badge badge-info">Info</span>
                <span className="badge badge-success">Success</span>
                <span className="badge badge-warning">Warning</span>
                <span className="badge badge-error">Error</span>
              </div>
            </div>
          </section>
        )}

        {/* Icons Section */}
        {selectedTab === 'icons' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Lucide React Icons</h2>
              <p className="text-gray-600 mb-6">We use Lucide React for all UI icons. Never use emojis as icons.</p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <code className="text-sm text-gray-700">npm install lucide-react</code>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
                <IconCard icon={Plus} name="Plus" />
                <IconCard icon={Pencil} name="Pencil" />
                <IconCard icon={Trash2} name="Trash2" />
                <IconCard icon={Settings} name="Settings" />
                <IconCard icon={Search} name="Search" />
                <IconCard icon={Bell} name="Bell" />
                <IconCard icon={Check} name="Check" />
                <IconCard icon={X} name="X" />
                <IconCard icon={AlertTriangle} name="AlertTriangle" />
                <IconCard icon={Info} name="Info" />
                <IconCard icon={ChevronDown} name="ChevronDown" />
                <IconCard icon={ArrowRight} name="ArrowRight" />
                <IconCard icon={Upload} name="Upload" />
                <IconCard icon={Download} name="Download" />
                <IconCard icon={User} name="User" />
                <IconCard icon={Calendar} name="Calendar" />
                <IconCard icon={Home} name="Home" />
                <IconCard icon={Mail} name="Mail" />
                <IconCard icon={Phone} name="Phone" />
                <IconCard icon={MapPin} name="MapPin" />
                <IconCard icon={Heart} name="Heart" />
                <IconCard icon={Star} name="Star" />
                <IconCard icon={Eye} name="Eye" />
                <IconCard icon={EyeOff} name="EyeOff" />
                <IconCard icon={Copy} name="Copy" />
                <IconCard icon={ExternalLink} name="ExternalLink" />
                <IconCard icon={Filter} name="Filter" />
                <IconCard icon={MoreHorizontal} name="MoreHorizontal" />
                <IconCard icon={RefreshCw} name="RefreshCw" />
                <IconCard icon={Shield} name="Shield" />
                <IconCard icon={Zap} name="Zap" />
                <IconCard icon={TrendingUp} name="TrendingUp" />
                <IconCard icon={FileText} name="FileText" />
                <IconCard icon={Folder} name="Folder" />
                <IconCard icon={Image} name="Image" />
                <IconCard icon={Link} name="Link" />
                <IconCard icon={Lock} name="Lock" />
                <IconCard icon={Unlock} name="Unlock" />
                <IconCard icon={CheckCircle} name="CheckCircle" />
                <IconCard icon={XCircle} name="XCircle" />
                <IconCard icon={AlertCircle} name="AlertCircle" />
                <IconCard icon={HelpCircle} name="HelpCircle" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Icon Sizes</h2>
              <div className="flex items-end gap-8 bg-gray-50 rounded-xl p-6">
                <div className="text-center">
                  <Settings className="w-4 h-4 text-gray-700 mx-auto mb-2" />
                  <span className="text-xs text-gray-500">16px (sm)</span>
                </div>
                <div className="text-center">
                  <Settings className="w-5 h-5 text-gray-700 mx-auto mb-2" />
                  <span className="text-xs text-gray-500">20px (default)</span>
                </div>
                <div className="text-center">
                  <Settings className="w-6 h-6 text-gray-700 mx-auto mb-2" />
                  <span className="text-xs text-gray-500">24px (lg)</span>
                </div>
                <div className="text-center">
                  <Settings className="w-8 h-8 text-gray-700 mx-auto mb-2" />
                  <span className="text-xs text-gray-500">32px (xl)</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Icon Colors</h2>
              <div className="flex items-center gap-6 bg-gray-50 rounded-xl p-6">
                <div className="text-center">
                  <Bell className="w-6 h-6 text-gray-700 mx-auto mb-2" />
                  <span className="text-xs text-gray-500">Default</span>
                </div>
                <div className="text-center">
                  <Bell className="w-6 h-6 text-primary mx-auto mb-2" />
                  <span className="text-xs text-gray-500">Primary</span>
                </div>
                <div className="text-center">
                  <Bell className="w-6 h-6 text-green mx-auto mb-2" />
                  <span className="text-xs text-gray-500">Success</span>
                </div>
                <div className="text-center">
                  <Bell className="w-6 h-6 text-yellow mx-auto mb-2" />
                  <span className="text-xs text-gray-500">Warning</span>
                </div>
                <div className="text-center">
                  <Bell className="w-6 h-6 text-red mx-auto mb-2" />
                  <span className="text-xs text-gray-500">Error</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Company Logos — Clearbit</h2>
              <p className="text-gray-600 mb-6">Use Clearbit Logo API for company logos. Just provide the domain name.</p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <code className="text-sm text-gray-700">https://logo.clearbit.com/&#123;domain&#125;</code>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <CompanyLogoCard domain="google.com" name="Google" />
                <CompanyLogoCard domain="apple.com" name="Apple" />
                <CompanyLogoCard domain="microsoft.com" name="Microsoft" />
                <CompanyLogoCard domain="amazon.com" name="Amazon" />
                <CompanyLogoCard domain="meta.com" name="Meta" />
                <CompanyLogoCard domain="netflix.com" name="Netflix" />
                <CompanyLogoCard domain="stripe.com" name="Stripe" />
                <CompanyLogoCard domain="shopify.com" name="Shopify" />
                <CompanyLogoCard domain="slack.com" name="Slack" />
                <CompanyLogoCard domain="notion.so" name="Notion" />
                <CompanyLogoCard domain="figma.com" name="Figma" />
                <CompanyLogoCard domain="github.com" name="GitHub" />
                <CompanyLogoCard domain="vercel.com" name="Vercel" />
                <CompanyLogoCard domain="linear.app" name="Linear" />
                <CompanyLogoCard domain="openai.com" name="OpenAI" />
                <CompanyLogoCard domain="anthropic.com" name="Anthropic" />
                <CompanyLogoCard domain="tesla.com" name="Tesla" />
                <CompanyLogoCard domain="airbnb.com" name="Airbnb" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Logo Sizes</h2>
              <div className="flex items-end gap-8 bg-gray-50 rounded-xl p-6">
                <div className="text-center">
                  <img 
                    src="https://logo.clearbit.com/stripe.com" 
                    alt="Stripe" 
                    className="w-5 h-5 object-contain mx-auto mb-2 rounded"
                  />
                  <span className="text-xs text-gray-500">20px (sm)</span>
                </div>
                <div className="text-center">
                  <img 
                    src="https://logo.clearbit.com/stripe.com" 
                    alt="Stripe" 
                    className="w-8 h-8 object-contain mx-auto mb-2 rounded"
                  />
                  <span className="text-xs text-gray-500">32px (default)</span>
                </div>
                <div className="text-center">
                  <img 
                    src="https://logo.clearbit.com/stripe.com" 
                    alt="Stripe" 
                    className="w-12 h-12 object-contain mx-auto mb-2 rounded-lg"
                  />
                  <span className="text-xs text-gray-500">48px (lg)</span>
                </div>
                <div className="text-center">
                  <img 
                    src="https://logo.clearbit.com/stripe.com" 
                    alt="Stripe" 
                    className="w-16 h-16 object-contain mx-auto mb-2 rounded-lg"
                  />
                  <span className="text-xs text-gray-500">64px (xl)</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Usage Example</h2>
              <div className="card max-w-md">
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src="https://logo.clearbit.com/stripe.com" 
                    alt="Stripe" 
                    className="w-10 h-10 object-contain rounded-lg bg-gray-100 p-1"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">Stripe</h4>
                    <p className="text-sm text-gray-500">Payment processing</p>
                  </div>
                  <span className="badge badge-success ml-auto">Connected</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src="https://logo.clearbit.com/slack.com" 
                    alt="Slack" 
                    className="w-10 h-10 object-contain rounded-lg bg-gray-100 p-1"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">Slack</h4>
                    <p className="text-sm text-gray-500">Team communication</p>
                  </div>
                  <span className="badge badge-warning ml-auto">Pending</span>
                </div>
                <div className="flex items-center gap-3">
                  <img 
                    src="https://logo.clearbit.com/notion.so" 
                    alt="Notion" 
                    className="w-10 h-10 object-contain rounded-lg bg-gray-100 p-1"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">Notion</h4>
                    <p className="text-sm text-gray-500">Documentation</p>
                  </div>
                  <span className="badge ml-auto">Not connected</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Components Section */}
        {selectedTab === 'components' && (
          <section className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Cards</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="card">
                  <h3 className="font-semibold text-gray-900 mb-2">Basic Card</h3>
                  <p className="text-sm text-gray-600">A simple card component with default styling.</p>
                </div>
                <div className="card card-hover cursor-pointer">
                  <h3 className="font-semibold text-gray-900 mb-2">Interactive Card</h3>
                  <p className="text-sm text-gray-600">Hover over me to see the elevation effect.</p>
                </div>
                <div className="card border-l-4 border-l-primary">
                  <h3 className="font-semibold text-gray-900 mb-2">Accented Card</h3>
                  <p className="text-sm text-gray-600">A card with a colored left border accent.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Table</h2>
              <div className="overflow-hidden border border-gray-200 rounded-lg">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="table-header">Name</th>
                      <th className="table-header">Status</th>
                      <th className="table-header">Role</th>
                      <th className="table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="table-cell font-medium">John Doe</td>
                      <td className="table-cell"><span className="badge badge-success">Active</span></td>
                      <td className="table-cell text-gray-600">Admin</td>
                      <td className="table-cell">
                        <button className="text-primary text-sm font-medium hover:underline">Edit</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="table-cell font-medium">Jane Smith</td>
                      <td className="table-cell"><span className="badge badge-warning">Pending</span></td>
                      <td className="table-cell text-gray-600">User</td>
                      <td className="table-cell">
                        <button className="text-primary text-sm font-medium hover:underline">Edit</button>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="table-cell font-medium">Bob Johnson</td>
                      <td className="table-cell"><span className="badge badge-error">Inactive</span></td>
                      <td className="table-cell text-gray-600">User</td>
                      <td className="table-cell">
                        <button className="text-primary text-sm font-medium hover:underline">Edit</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Tooltip Preview</h2>
              <div className="inline-block relative group">
                <button className="btn-secondary">Hover me</button>
                <div className="tooltip">
                  This is a tooltip
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Modal Preview</h2>
              <div className="bg-black/50 rounded-xl p-10">
                <div className="modal max-w-md mx-auto">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Modal Title</h3>
                  <p className="text-gray-600 text-sm mb-6">This is a modal dialog. It appears above the page content with a backdrop overlay.</p>
                  <div className="flex justify-end gap-3">
                    <button className="btn-secondary btn-sm">Cancel</button>
                    <button className="btn-primary btn-sm">Confirm</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function ColorCard({ name, hex, className, textDark = false }: { name: string; hex: string; className: string; textDark?: boolean }) {
  return (
    <div className={`rounded-lg p-4 ${className} ${textDark ? 'text-gray-900' : 'text-white'}`}>
      <div className="font-medium text-sm">{name}</div>
      <div className={`text-xs mt-1 ${textDark ? 'opacity-70' : 'opacity-80'}`}>{hex}</div>
    </div>
  );
}

function IconCard({ icon: Icon, name }: { icon: React.ComponentType<{ className?: string }>; name: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group">
      <Icon className="w-5 h-5 text-gray-700 group-hover:text-primary transition-colors" />
      <span className="text-xs text-gray-500 truncate w-full text-center">{name}</span>
    </div>
  );
}

function CompanyLogoCard({ domain, name }: { domain: string; name: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
      <img 
        src={`https://logo.clearbit.com/${domain}`}
        alt={name}
        className="w-10 h-10 object-contain rounded"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span className="text-xs text-gray-600 font-medium">{name}</span>
      <span className="text-xs text-gray-400">{domain}</span>
    </div>
  );
}

