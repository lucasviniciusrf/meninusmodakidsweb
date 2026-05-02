import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, Tag, ShoppingCart, Settings, Sparkles, LogOut,
  Menu, X, ExternalLink,
} from 'lucide-react';
import { base44 } from '@/api/base44Client';

const MENU = [
  { label: 'Visão Geral', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Produtos', icon: Package, href: '/dashboard/produtos' },
  { label: 'Categorias', icon: Tag, href: '/dashboard/categorias' },
  { label: 'Pedidos', icon: ShoppingCart, href: '/dashboard/pedidos' },
  { label: 'Configurações', icon: Settings, href: '/dashboard/configuracoes' },
  { label: 'IA da Loja', icon: Sparkles, href: '/dashboard/ia' },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    base44.auth.me()
      .then((u) => {
        if (u.role !== 'admin') navigate('/');
        else setUser(u);
      })
      .catch(() => navigate('/login'));
  }, []);

  const handleLogout = () => base44.auth.logout('/');
  const isActive = (href) => href === '/dashboard' ? location.pathname === href : location.pathname.startsWith(href);
  const currentPage = MENU.find((m) => isActive(m.href))?.label || 'Dashboard';

  if (!user) return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-white font-heading font-bold text-xs">M</span>
          </div>
          <div>
            <span className="font-body font-semibold text-sm text-foreground leading-none block">Meninus</span>
            <span className="text-[10px] text-muted-foreground font-body tracking-wider uppercase leading-none block mt-0.5">Admin</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {MENU.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-all ${
              isActive(item.href)
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 border-t border-border pt-4 space-y-1">
        <Link to="/" target="_blank">
          <button className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
            <ExternalLink className="w-4 h-4" />
            Ver site
          </button>
        </Link>
        <button
          className="w-full flex items-center gap-2 px-3 py-2.5 text-sm font-body text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-lg transition-all"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4" />
          Sair
        </button>
        <div className="px-3 pt-3 mt-1 border-t border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
              {user.full_name?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-body font-medium text-foreground truncate">{user.full_name || 'Admin'}</p>
              <p className="text-[11px] text-muted-foreground font-body truncate">{user.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/20 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-56 flex-col bg-background border-r border-border fixed top-0 bottom-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-56 bg-background flex flex-col shadow-2xl border-r border-border">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 md:ml-56 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border h-14 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-1.5 rounded-lg hover:bg-muted transition-colors">
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h1 className="font-body font-medium text-sm text-foreground">{currentPage}</h1>
          </div>
          <span className="text-[11px] font-body text-muted-foreground px-2.5 py-1 bg-muted rounded-full">
            Admin
          </span>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}