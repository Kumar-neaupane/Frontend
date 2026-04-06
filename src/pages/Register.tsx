import { useState } from "react";
import { useForm } from "react-hook-form";
import type { AuthPayload } from "@/types/auth";
import { registerUser } from "@/api/auth";
import { useNavigate, Link } from "react-router-dom";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Register() {
      const form = useForm<AuthPayload>({
            defaultValues: {
                  email: "",
                  password: ""
            }
      });
      const { control, handleSubmit, formState: { errors }, reset } = form;
      const navigate = useNavigate();
      const [isLoading, setIsLoading] = useState(false);
      const [errorMsg, setErrorMsg] = useState("");

      const onSubmit = async (data: AuthPayload) => {
            setIsLoading(true);
            setErrorMsg("");

            try {
                  await registerUser(data);
                  reset();
                  navigate("/login");
            } catch (err: any) {
                  const message = err.response?.data?.msg || err.response?.data?.message || "Registration failed. Please try again.";
                  setErrorMsg(message);
            } finally {
                  setIsLoading(false);
            }
      };

      return (
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-stone-100 via-white to-emerald-100 px-4">
                  <div className="pointer-events-none absolute -top-12 -right-16 h-52 w-52 rounded-full bg-emerald-200/45 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-sky-200/45 blur-3xl" />

                  <Card className="w-full max-w-md border-white/50 bg-white/95 shadow-xl backdrop-blur">
                        <CardHeader className="space-y-1">
                              <CardTitle className="text-2xl text-slate-900">Create Account</CardTitle>
                              <CardDescription>Register first, then login to access the dashboard.</CardDescription>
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
                                                            <FormDescription>This will be your login email.</FormDescription>
                                                            <FormMessage />
                                                      </FormItem>
                                                )}
                                          />

                                          <FormField
                                                control={control}
                                                name="password"
                                                rules={{
                                                      required: "Password is required",
                                                      minLength: {
                                                            value: 6,
                                                            message: "Password must be at least 6 characters"
                                                      }
                                                }}
                                                render={({ field }) => (
                                                      <FormItem>
                                                            <FormLabel>Password</FormLabel>
                                                            <FormControl>
                                                                  <Input
                                                                        type="password"
                                                                        placeholder="Create a password"
                                                                        {...field}
                                                                        className={errors.password ? "border-red-500" : ""}
                                                                  />
                                                            </FormControl>
                                                            <FormDescription>Use at least 6 characters.</FormDescription>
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
                                                {isLoading ? "Creating account..." : "Register"}
                                          </Button>
                                    </form>
                              </Form>

                              <div className="mt-6 text-center">
                                    <p className="text-sm text-gray-600">
                                          Already have an account?{" "}
                                          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
                                                Login here
                                          </Link>
                                    </p>
                              </div>
                        </CardContent>
                  </Card>
            </div>
      );
}