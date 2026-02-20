
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Button, Card, CardBody, CardHeader, CardFooter, Tooltip } from "@heroui/react";
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  BellIcon,
  UserIcon,
  UserCircleIcon,
  PlusIcon,
  Cog6ToothIcon,
  AdjustmentsHorizontalIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [isDark, setIsDark] = useState(() => {
  if (typeof window === 'undefined') return true;
  return (window.localStorage.getItem('theme') || 'dark') === 'dark';
  });
  const [search, setSearch] = useState("");
  const [badgeCount, setBadgeCount] = useState(3);

  useEffect(() => {
  const root = document.documentElement;
  if (isDark) {
  root.removeAttribute('data-theme');
  window.localStorage.setItem('theme', 'dark');
  } else {
  root.setAttribute('data-theme', 'light');
  window.localStorage.setItem('theme', 'light');
  }
  }, [isDark]);

  const toggleTheme = () => setIsDark((v) => !v);
        return (
            <div className="flex h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden lg:flex lg:w-64 p-4">
    <Card className="w-full h-full rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary">
    <CardHeader className="px-5 py-4 border-b border-[var(--color-border)]">
    <div className="flex items-center gap-3">
    <Avatar name="SWA" className="w-9 h-9 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] font-bold text-lg">Social Web App</span>
    </div>
    </CardHeader>
    <CardBody className="px-3 py-4">
    <nav className="flex flex-col gap-1">
    <NavLink to="/" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Home</span>
    </NavLink>
    <NavLink to="/explore" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Explore</span>
    </NavLink>
    <NavLink to="/create-post" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <PlusIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Create Post</span>
    </NavLink>
    <NavLink to="/notifications" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <div className="relative">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    <Badge content={badgeCount} color="danger" className="absolute -top-2 -right-2" />
    </div>
    <span className="text-sm text-[var(--color-text)]">Notifications</span>
    </NavLink>
    <NavLink to="/profile" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <UserIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Profile</span>
    </NavLink>
    <NavLink to="/admin" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Admin</span>
    </NavLink>
    <NavLink to="/auth" className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-2 transition-colors ${isActive ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]' : 'hover:bg-[var(--color-primary)]/10 text-[var(--color-text)]'}`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary-light)]">
    <UserCircleIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Auth</span>
    </NavLink>
    </nav>
    <div className="mt-6 p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-xs text-[var(--color-text)] opacity-80">Tip: Use the search bar above to find posts and people quickly.</p>
    </div>
    </CardBody>
    <CardFooter className="px-5 py-4 border-t border-[var(--color-border)]">
    <div className="flex items-center justify-between w-full">
    <span className="text-sm text-[var(--color-text)]">Theme</span>
    <Switch
    isSelected={isDark}
    onValueChange={toggleTheme}
    color="secondary"
    aria-label="Toggle theme"
    className="text-[var(--color-text)]"
    />
    </div>
    </CardFooter>
    </Card>
    </aside>

    {/* Main area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Bar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-40 bg-[var(--color-surface)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <NavbarContent justify="start">
    <NavbarMenuToggle className="text-[var(--color-text)] lg:hidden" />
    <NavbarBrand className="lg:hidden">
    <span className="text-[var(--color-text)] font-semibold">Social Web App</span>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent className="gap-4" justify="center">
    <NavbarItem className="max-w-lg w-full">
    <Input
    aria-label="Global search"
    placeholder="Search posts, people..."
    value={search}
    onValueChange={setSearch}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
    }}
    />
    </NavbarItem>
    </NavbarContent>

    <NavbarContent justify="end" className="pr-2">
    <NavbarItem>
    <Tooltip content={<span className='text-[var(--color-text)] text-xs'>Toggle theme</span>}>
    <Switch isSelected={isDark} onValueChange={toggleTheme} aria-label="Toggle theme" className="text-[var(--color-text)]" />
    </Tooltip>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly variant="light" className="rounded-full text-[var(--color-text)]">
    <div className="relative">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    <Badge content={badgeCount} color="danger" className="absolute -top-2 -right-2" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]"}}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New follower</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Post liked</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Comment mentioned you</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-full bg-transparent border border-[var(--color-border)] px-2 text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <Avatar name="You" className="w-6 h-6" />
    <AdjustmentsHorizontalIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]"}}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>
    </Navbar>

    {/* Page content */}
    <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
