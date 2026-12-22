import Link from "next/link";
import { LoginForm } from "./login-form";
export default function LoginPage(){return <main className="container section" style={{maxWidth:520}}><Link href="/">← Home</Link><h1>Sign in to GlobalCart</h1><p className="muted">Email authentication powered by Supabase.</p><LoginForm/></main>}
