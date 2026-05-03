import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, ExternalLink } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";

export default function AdminDashboard() {
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) navigate("/admin/login");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data } = await api.get("/units");
        setUnits(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const onToggle = async (slug, next) => {
    setBusy(slug);
    try {
      const { data } = await api.patch(`/admin/units/${slug}/toggle`, { is_booked: next });
      setUnits((prev) => prev.map((u) => (u.slug === slug ? data : u)));
    } catch (e) {
      alert("Gagal update status");
    } finally {
      setBusy(null);
    }
  };

  if (authLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center text-foreground/50 small-caps">Memuat…</div>;
  }

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
          <Link to="/" className="font-serif text-xl">PIK<span className="text-gold">2</span> · Admin</Link>
          <div className="flex items-center gap-3">
            <span className="small-caps text-foreground/60 hidden md:inline">{user.email}</span>
            <ThemeToggle />
            <button
              data-testid="admin-logout-btn"
              onClick={async () => { await logout(); navigate("/admin/login"); }}
              className="small-caps inline-flex items-center gap-2 border border-foreground/20 px-4 py-2 hover:border-gold hover:text-gold"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 md:px-10 py-12">
        <div className="mb-10">
          <p className="small-caps text-gold mb-2">Booking Manager</p>
          <h1 className="font-serif text-4xl md:text-5xl">Kelola <span className="italic">Status Unit</span></h1>
        </div>

        {loading ? (
          <p className="text-foreground/50 small-caps">Memuat unit…</p>
        ) : (
          <div className="border border-foreground/10">
            <div className="grid grid-cols-12 small-caps text-foreground/50 px-5 py-4 border-b border-foreground/10 bg-muted/30">
              <div className="col-span-5 md:col-span-5">Unit</div>
              <div className="col-span-3 md:col-span-2">Tipe</div>
              <div className="hidden md:block md:col-span-2">Harga</div>
              <div className="col-span-2 md:col-span-1">Status</div>
              <div className="col-span-2 md:col-span-2 text-right">Aksi</div>
            </div>
            {units.map((u) => (
              <div
                key={u.slug}
                data-testid={`admin-unit-row-${u.slug}`}
                className="grid grid-cols-12 items-center px-5 py-4 border-b border-foreground/10 last:border-0 hover:bg-muted/20 transition-colors"
              >
                <div className="col-span-5 md:col-span-5 flex items-center gap-3">
                  <img src={u.image} alt={u.name} className="h-12 w-12 object-cover" style={{ filter: "grayscale(1)" }} />
                  <div className="min-w-0">
                    <p className="font-medium truncate">{u.name}</p>
                    <p className="text-xs text-foreground/50 truncate">{u.tower}</p>
                  </div>
                </div>
                <div className="col-span-3 md:col-span-2 small-caps">{u.type}</div>
                <div className="hidden md:block md:col-span-2 text-gold">{u.price_label}</div>
                <div className="col-span-2 md:col-span-1">
                  <span className={`small-caps px-2 py-1 ${u.is_booked ? "bg-ink text-white" : "bg-gold text-ink"}`}>
                    {u.is_booked ? "Booked" : "Tersedia"}
                  </span>
                </div>
                <div className="col-span-2 md:col-span-2 flex items-center justify-end gap-2">
                  <Link
                    to={`/unit/${u.slug}`}
                    target="_blank"
                    className="hidden md:inline-flex items-center gap-1 small-caps text-foreground/60 hover:text-gold"
                  >
                    Lihat <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    data-testid={`admin-toggle-${u.slug}`}
                    disabled={busy === u.slug}
                    onClick={() => onToggle(u.slug, !u.is_booked)}
                    className={`small-caps px-3 py-2 transition-colors ${
                      u.is_booked
                        ? "bg-gold text-ink hover:bg-gold/85"
                        : "bg-foreground text-background hover:bg-ink"
                    } disabled:opacity-50`}
                  >
                    {busy === u.slug ? "..." : u.is_booked ? "Set Tersedia" : "Set Booked"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
