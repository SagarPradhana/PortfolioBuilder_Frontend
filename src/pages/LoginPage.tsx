import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { GlowButton } from "../components/ui/GlowButton";
import { Input } from "../components/ui/Input";
import { useAuthStore } from "../store/authStore";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type FormValues = z.infer<typeof schema>;

export const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await login(values);
    navigate("/app/dashboard");
  };

  return (
    <div className="theme-app grid min-h-screen place-items-center px-4 text-white">
      <motion.form
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit(onSubmit)}
        className="theme-panel w-full max-w-md rounded-[32px] border p-8 shadow-float backdrop-blur-2xl"
      >
        <p className="theme-muted text-sm uppercase tracking-[0.35em]">Welcome back</p>
        <h1 className="mt-4 font-display text-4xl">Log in</h1>
        <div className="mt-8 space-y-4">
          <div>
            <Input placeholder="Email" {...register("email")} />
            {errors.email && <p className="mt-2 text-sm text-rose-300">Valid email required</p>}
          </div>
          <div>
            <Input type="password" placeholder="Password" {...register("password")} />
            {errors.password && <p className="mt-2 text-sm text-rose-300">Minimum 6 characters</p>}
          </div>
        </div>
        <GlowButton className="mt-6 w-full" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </GlowButton>
        <p className="theme-muted mt-4 text-sm">
          No account yet?{" "}
          <Link to="/signup" className="text-neon">
            Create one
          </Link>
        </p>
      </motion.form>
    </div>
  );
};
