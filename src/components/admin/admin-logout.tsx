"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function AdminLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function logout() {
    setPending(true);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.replace("/admin/login");
          router.refresh();
        },
      },
    });
    setPending(false);
  }

  return (
    <button
      className="admin-link admin-link--logout"
      disabled={pending}
      onClick={logout}
      type="button"
    >
      {pending ? "Keluar..." : "Keluar"}
    </button>
  );
}
