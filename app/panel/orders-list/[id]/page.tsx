"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const { id } = useParams() as { id?: string | string[] };
  const orderId = Array.isArray(id) ? id[0] : id;

  useEffect(() => {
    if (orderId) {
      router.replace(`/panel/orders/${orderId}`);
    } else {
      router.replace("/panel/orders");
    }
  }, [orderId, router]);

  return null;
};

export default Page;
