"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, LogOut, Package } from "lucide-react";
import { StringArt } from "@/components/StringArt";
import { btnPrimary, inputCls } from "@/components/ui";
import { useToast } from "@/components/Toast";
import { shop, useHydrated, useShop } from "@/lib/store";

export default function LoginPage() {
  const hydrated = useHydrated();
  const { user, wishlist, cart } = useShop();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const toast = useToast();

  return (
    <div className="bg-paper">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2">
        <div className="hidden md:block">
          <StringArt design="heart-love" className="w-full rotate-[-4deg] drop-shadow-[0_25px_25px_rgba(60,30,10,0.4)]" />
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
          {!hydrated ? (
            <div className="h-72 animate-pulse rounded-xl bg-peach/50" />
          ) : user ? (
            <div>
              <h1 className="font-serif text-3xl font-bold">Hi, {user.name.split(" ")[0]} 👋</h1>
              <p className="mt-1 text-sm text-muted">{user.email}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Link href="/wishlist" className="rounded-xl bg-peach p-4 text-center hover:bg-peach-dark">
                  <Heart className="mx-auto size-6 text-heart" />
                  <p className="mt-1 text-sm font-semibold">{wishlist.length} saved</p>
                </Link>
                <Link href="/cart" className="rounded-xl bg-peach p-4 text-center hover:bg-peach-dark">
                  <Package className="mx-auto size-6 text-brand" />
                  <p className="mt-1 text-sm font-semibold">{cart.reduce((n, i) => n + i.qty, 0)} in cart</p>
                </Link>
              </div>
              <Link href="/track-order" className={`${btnPrimary} mt-6 w-full`}>Track an order</Link>
              <button
                onClick={() => {
                  shop.logout();
                  toast("Signed out");
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 text-sm text-muted hover:text-heart"
              >
                <LogOut className="size-4" /> Sign out
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 rounded-full bg-peach p-1 text-sm font-semibold">
                {(["login", "signup"] as const).map((m) => (
                  <button key={m} onClick={() => setMode(m)} className={`rounded-full py-2 transition ${mode === m ? "bg-brand text-white shadow-soft" : ""}`}>
                    {m === "login" ? "Login" : "Sign Up"}
                  </button>
                ))}
              </div>
              <h1 className="mt-6 font-serif text-2xl font-bold">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
              <p className="text-sm text-muted">{mode === "login" ? "Sign in to see your orders and wishlist." : "Save favourites and check out faster."}</p>
              <form
                className="mt-5 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const email = String(f.get("email"));
                  const name = String(f.get("name") || email.split("@")[0]);
                  shop.login(name, email);
                  toast(mode === "login" ? "Signed in" : "Account created");
                }}
              >
                {mode === "signup" && <input required name="name" placeholder="Full name" autoComplete="name" className={inputCls} />}
                <input required name="email" type="email" placeholder="Email address" autoComplete="email" className={inputCls} />
                <input required name="password" type="password" minLength={6} placeholder="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} className={inputCls} />
                {mode === "login" && (
                  <div className="flex justify-between text-xs">
                    <label className="flex items-center gap-1.5">
                      <input type="checkbox" className="accent-brand" /> Remember me
                    </label>
                    <button type="button" onClick={() => toast("Reset link sent (demo)")} className="text-brand hover:underline">Forgot password?</button>
                  </div>
                )}
                <button className={`${btnPrimary} w-full`}>{mode === "login" ? "Login" : "Create Account"}</button>
              </form>
              <p className="mt-4 text-center text-xs text-muted">Demo only — accounts are saved in this browser.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
