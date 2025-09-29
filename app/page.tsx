"use client"
import { useSession } from "@/lib/auth-client";
import { UserButton } from "@daveyplate/better-auth-ui";
import { useEffect } from "react";

export default function Home() {

  const { data: session, isPending } = useSession()

  useEffect(() => {
    if (isPending) return
    createPost()
  }, [isPending])


  const createPost = async () => {
    console.log(session?.user.id)
    const r = await fetch(`/api/model/blog/findMany`);

    console.log(await r.json());
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <UserButton />
    </div>
  );
}
