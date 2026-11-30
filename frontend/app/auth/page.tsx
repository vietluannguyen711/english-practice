import { Suspense } from "react";
import AuthClient from "./AuthClient";

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <AuthClient />
    </Suspense>
  );
}
