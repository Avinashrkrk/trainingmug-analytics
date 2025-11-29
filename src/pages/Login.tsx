import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { type Location, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ROUTES } from '@/config/routes';
import { loginEmployee } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ROUTES.dashboard, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (values: LoginFormValues) => {
    try {
      setIsSubmitting(true);
      const response = await loginEmployee({
        email: values.email,
        password: values.password,
      });
      login(response.user, response.jwt.accessToken, response.jwt.refreshToken);
      toast.success(`Welcome back, ${response.user.name.split(' ')[0]}!`);

      const redirectTo =
        (location.state as { from?: Location } | null)?.from?.pathname ?? ROUTES.dashboard;
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to login right now. Please double-check your credentials.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faviconUrl = '/favicon.ico';

  return (
    <div className="flex min-h-screen flex-col bg-[#050b16] text-white lg:flex-row">
      <div className="flex w-full items-center justify-center p-6 md:p-10 lg:w-1/2">
        <div className="w-full max-w-lg space-y-8 rounded-3xl border border-white/5 bg-[#0c1424] p-8 shadow-2xl shadow-black/60 md:p-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-widest text-white/60">
              TrainingMug Learning Platform
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-blue-400 via-blue-200 to-lime-300 bg-clip-text text-transparent">
                TrainingMug
              </span>{' '}
              Learning Platform
            </h1>
            <p className="text-white/70">Enter your email below to login to your account</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/80">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  className="h-12 rounded-2xl border-white/10 bg-[#050b16] pl-12 text-white placeholder:text-white/40"
                  {...register('email')}
                />
              </div>
              {errors.email && <p className="text-sm text-red-400">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-white/80">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className="h-12 rounded-2xl border-white/10 bg-[#050b16] pl-12 pr-12 text-white placeholder:text-white/40"
                  {...register('password')}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="text-sm text-red-400">{errors.password.message}</p>}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-2xl bg-[#90b026] text-lg font-semibold text-black hover:bg-[#a9c835]"
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>

      <div className="relative flex min-h-[40vh] w-full items-center justify-center overflow-hidden bg-black/80 lg:min-h-screen lg:w-1/2">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#071024] to-[#050b16]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_60%)] opacity-20" />
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <img src={faviconUrl} alt="TrainingMug Logo" className="mb-8 h-24 w-24 drop-shadow-lg" />
          <p className="max-w-md text-lg text-white/80">
            Transforming skill development with immersive learning experiences. Join thousands of
            learners boosting their careers with TrainingMug.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
