import { useEffect, useState } from "react";
import { getProfiles } from "@/api/profile";
import type { Profile } from "@/types/profile";

import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
      const [profiles, setProfiles] = useState<Profile[]>([]);
      const [isLoading, setIsLoading] = useState(true);
      const [error, setError] = useState<string>("");

      useEffect(() => {
            fetchProfiles();
      }, []);

      const fetchProfiles = async () => {
            setIsLoading(true);
            setError("");

            try {
                  const res = await getProfiles({ page: 1, limit: 12 });
                  setProfiles(res.data.data || []);
            } catch (err: any) {
                  const message = err.response?.data?.msg || "Failed to load profiles. Please try again.";
                  setError(message);
                  setProfiles([]);
            } finally {
                  setIsLoading(false);
            }
      };

      return (
            <div className="flex min-h-screen flex-col bg-linear-to-br from-slate-50 via-stone-50 to-sky-50">
                  <Navbar />

                  <div className="flex-1 p-4 md:p-6">
                        <div className="mx-auto max-w-7xl space-y-6">
                              <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/50 bg-white/80 p-5 shadow-sm backdrop-blur md:flex-row md:items-end">
                                    <div>
                                          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">User Profiles</h1>
                                    </div>
                                    {!isLoading && !error && (
                                          <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                                                Total Profiles: {profiles.length}
                                          </div>
                                    )}
                              </div>

                              {isLoading && (
                                    <div className="flex justify-center items-center py-12">
                                          <Card className="w-full max-w-sm">
                                                <CardContent className="flex flex-col items-center justify-center gap-3 py-10">
                                                      <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-slate-700" />
                                                      <CardDescription>Loading profiles...</CardDescription>
                                                </CardContent>
                                          </Card>
                                    </div>
                              )}

                              {error && !isLoading && (
                                    <Card className="border-red-200 bg-red-50">
                                          <CardHeader>
                                                <CardTitle className="text-lg text-red-700">Unable to load profiles</CardTitle>
                                                <CardDescription className="text-red-700/80">{error}</CardDescription>
                                          </CardHeader>
                                          <CardContent>
                                                <Button type="button" onClick={fetchProfiles} variant="outline">
                                                      Try Again
                                                </Button>
                                          </CardContent>
                                    </Card>
                              )}

                              {!isLoading && profiles.length === 0 && !error && (
                                    <Card>
                                          <CardHeader>
                                                <CardTitle className="text-lg">No profiles found</CardTitle>
                                                <CardDescription>There are no user profiles to display right now.</CardDescription>
                                          </CardHeader>
                                    </Card>
                              )}

                              {!isLoading && profiles.length > 0 && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                          {profiles.map((user) => (
                                                <Card key={user.id} className="border-slate-200/80 bg-white/95 transition-all hover:-translate-y-0.5 hover:shadow-md">
                                                      <CardHeader className="pb-2">
                                                            <CardTitle className="text-base text-slate-900">{user.name}</CardTitle>
                                                            <CardDescription className="truncate">{user.email}</CardDescription>
                                                      </CardHeader>
                                                      <CardContent className="p-4">
                                                            <div className="space-y-2 text-sm text-slate-600">
                                                                  <p>
                                                                        <span className="font-medium text-slate-700">Email:</span> {user.email}
                                                                  </p>
                                                                  <p>
                                                                        <span className="font-medium text-slate-700">Phone:</span> {user.phone}
                                                                  </p>
                                                            </div>
                                                      </CardContent>
                                                </Card>
                                          ))}
                                    </div>
                              )}
                        </div>
                  </div>
            </div>
      );
}