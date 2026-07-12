// Admin uses its own full-screen chrome, so it renders without the site nav/footer.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="admin-root">{children}</div>;
}
