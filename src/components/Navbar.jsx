import { useRouter } from "next/router";

export default function Navbar({ user }) {
  const router = useRouter();
  const logout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };
  return (
    <div className="bg-white shadow">
      <div className="container flex justify-between items-center">
        <div className="py-3 font-bold">Mini Dashboard</div>
        <div className="flex items-center gap-4">
          <span className="text-sm">Hi, {user?.name}</span>
          <button onClick={logout} className="btn">Logout</button>
        </div>
      </div>
    </div>
  );
}
