import { useState } from "react";
import { useForm } from "react-hook-form";
import type { AuthPayload } from "@/types/auth";
import { loginUser } from "@/api/auth";
import { useNavigate, Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";

export default function Login() {
      const form = useForm<AuthPayload>({
            defaultValues: {
                  email: "",
                  password: ""
            }
      });
      const { control, handleSubmit, formState: { errors } } = form;
      const navigate = useNavigate();
      const [isLoading, setIsLoading] = useState(false);
      const [errorMsg, setErrorMsg] = useState("");

      const onSubmit = async (data: AuthPayload) => {
            setIsLoading(true);
            setErrorMsg("");

            try {
                  const res = await loginUser(data);
                  localStorage.setItem("accessToken", res.data.accessToken);
                  navigate("/");
            } catch (err: any) {
                  const message = err.response?.data?.msg || err.response?.data?.message || "Invalid email or password";
                  setErrorMsg(message);
            } finally {
                  setIsLoading(false);
            }
      };

      return (
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-stone-100 via-white to-sky-100 px-4">
                  <div className="pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-sky-200/50 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-20 -right-10 h-60 w-60 rounded-full bg-amber-200/40 blur-3xl" />

                  <Card className="w-full max-w-md border-white/50 bg-white/95 shadow-xl backdrop-blur">
                        <CardHeader className="space-y-1">
                              <CardTitle className="text-2xl text-slate-900">Welcome Back</CardTitle>
                              <CardDescription>Login to continue to your dashboard.</CardDescription>
                        </CardHeader>
                        <CardContent>

                              {errorMsg && (
                                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                                          <p className="text-sm text-red-700">{errorMsg}</p>
                                    </div>
                              )}

                              <Form {...form}>
                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                          <FormField
                                                control={control}
                                                name="email"
                                                rules={{
                                                      required: "Email is required",
                                                      pattern: {
                                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                            message: "Please enter a valid email address"
                                                      }
                                                }}
                                                render={({ field }) => (
                                                      <FormItem>
                                                            <FormLabel>Email Address</FormLabel>
                                                            <FormControl>
                                                                  <Input
                                                                        type="email"
                                                                        placeholder="Enter your email"
                                                                        {...field}
                                                                        className={errors.email ? "border-red-500" : ""}
                                                                  />
                                                            </FormControl>
                                                            <FormDescription>Use the email you registered with.</FormDescription>
                                                            <FormMessage />
                                                      </FormItem>
                                                )}
                                          />

                                          <FormField
                                                control={control}
                                                name="password"
                                                rules={{
                                                      required: "Password is required"
                                                }}
                                                render={({ field }) => (
                                                      <FormItem>
                                                            <FormLabel>Password</FormLabel>
                                                            <FormControl>
                                                                  <Input
                                                                        type="password"
                                                                        placeholder="Enter your password"
                                                                        {...field}
                                                                        className={errors.password ? "border-red-500" : ""}
                                                                  />
                                                            </FormControl>
                                                            <FormMessage />
                                                      </FormItem>
                                                )}
                                          />

                                          <Button
                                                type="submit"
                                                className="mt-6 w-full"
                                                disabled={isLoading}
                                          >
                                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                {isLoading ? "Logging in..." : "Login"}
                                          </Button>
                                    </form>
                              </Form>

                              <div className="mt-6 text-center">
                                    <p className="text-sm text-gray-600">
                                          Don't have an account?{" "}
                                          <Link to="/register" className="font-medium text-blue-600 hover:text-blue-700">
                                                Register here
                                          </Link>
                                    </p>
                              </div>
                        </CardContent>
                  </Card>
            </div>
      );
}