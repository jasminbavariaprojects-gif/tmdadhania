import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { firm } from "@/lib/site";
import { useAuthUser } from "@/hooks/useAuthUser";
import { supabase } from "@/integrations/supabase/client";
import caLogo from "@/assets/ca-logo.png.asset.json";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const user = useAuthUser();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={caLogo.url} alt="CA logo" width={60} height={40} fetchPriority="high" className="h-10 w-[60px] shrink-0 object-contain" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-primary">{firm.name}</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{firm.tagline}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-sm font-medium text-foreground/80 hover:text-primary" activeProps={{ className: "text-primary font-semibold" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href={firm.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-primary"><Phone className="h-4 w-4 text-gold" />{firm.phone}</a>
          {user ? (
            <>
              <Link to="/admin" className="btn-navy">Leads</Link>
              <button type="button" onClick={handleSignOut} className="text-sm font-medium text-primary underline underline-offset-4">Sign out</button>
            </>
          ) : (
            <Link to="/contact" className="btn-navy">Book Consultation</Link>
          )}
        </div>
        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background lg:hidden">
          <div className="container-site flex flex-col py-3">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 font-medium">{n.label}</Link>
            ))}
            <a href={firm.phoneHref} className="btn-navy mt-2 justify-center"><Phone className="h-4 w-4" />Call {firm.phone}</a>
            {user ? (
              <>
                <Link to="/admin" onClick={() => setOpen(false)} className="btn-gold mt-2 justify-center">Leads</Link>
                <button type="button" onClick={handleSignOut} className="py-2.5 text-left text-sm font-medium text-primary underline underline-offset-4">Sign out</button>
              </>
            ) : (
              <Link to="/auth" onClick={() => setOpen(false)} className="py-2.5 text-sm font-medium text-primary underline underline-offset-4">Team sign in</Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
