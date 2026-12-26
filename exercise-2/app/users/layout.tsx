export default function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav>
        <h2>Users Dashboard</h2>
        <p>Users Navigation</p>
      </nav>

      <main>{children}</main>
    </div>
  );
}