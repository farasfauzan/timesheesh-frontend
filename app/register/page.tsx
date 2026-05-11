"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, Loader2, UserPlus, ArrowLeft, ShieldCheck, Briefcase } from "lucide-react";
import { isAuthenticated } from "@/lib/utils/auth";
import type { RegisterRequest, UserRole, EmployeeType } from "@/lib/api/types";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterRequest>({
    full_name: "",
    email: "",
    password: "",
    role: "admin" as UserRole, // Default ke admin untuk setup awal
    employee_type: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard");
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      role: value as UserRole,
      // Reset employee_type jika pilih admin
      employee_type: value === "admin" ? null : prev.employee_type || "fulltime",
    }));
  };

  const handleEmployeeTypeChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      employee_type: value as EmployeeType,
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.full_name.trim()) {
      setError("Nama lengkap harus diisi");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email harus diisi");
      return false;
    }
    if (!formData.email.includes("@")) {
      setError("Format email tidak valid");
      return false;
    }
    if (!formData.password.trim()) {
      setError("Password harus diisi");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password minimal 6 karakter");
      return false;
    }
    if (formData.role !== "admin" && !formData.employee_type) {
      setError("Tipe kepegawaian harus dipilih");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.register(formData);

      if (response.token) {
        toast.success("Registrasi berhasil!");
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      console.error("Register error:", err);
      const errorMessage = err.message || "Registrasi gagal. Silakan coba lagi.";
      setError(errorMessage);

      if (err.status === 403) {
        toast.error("Registrasi publik ditutup.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Navigation Back */}
        <button
          onClick={() => router.push("/login")}
          className="flex items-center text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Login
        </button>

        <Card className="border-none shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 text-center pb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-blue-50 rounded-2xl">
                <UserPlus className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight text-gray-900">
              Buat Akun Baru
            </CardTitle>
            <CardDescription className="text-gray-500 text-base">
              Daftar untuk mulai mengelola timesheet Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Error Alert */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm animate-in fade-in slide-in-from-top-2">
                  <p className="font-medium">Gagal mendaftar</p>
                  <p className="opacity-90">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="full_name">Nama Lengkap</Label>
                  <Input
                    id="full_name"
                    name="full_name"
                    placeholder="Contoh: John Doe"
                    value={formData.full_name}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="h-11 rounded-xl"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Alamat Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="nama@perusahaan.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    className="h-11 rounded-xl"
                    required
                  />
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Minimal 6 karakter"
                      value={formData.password}
                      onChange={handleChange}
                      disabled={isLoading}
                      className="h-11 rounded-xl pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Role Selection */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-gray-400" />
                      Role
                    </Label>
                    <Select
                      disabled={isLoading}
                      onValueChange={handleRoleChange}
                      defaultValue={formData.role}
                    >
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue placeholder="Pilih Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="projectmanager">Project Manager</SelectItem>
                        <SelectItem value="employee">Employee</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Employee Type Selection (Visible if role is not admin) */}
                  <div className={`space-y-2 transition-all duration-300 ${formData.role === "admin" ? "opacity-50 pointer-events-none" : "opacity-100"}`}>
                    <Label className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      Tipe Pegawai
                    </Label>
                    <Select
                      disabled={isLoading || formData.role === "admin"}
                      onValueChange={handleEmployeeTypeChange}
                      value={formData.employee_type || ""}
                    >
                      <SelectTrigger className="h-11 rounded-xl">
                        <SelectValue placeholder="Pilih Tipe" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fulltime">Full-Time</SelectItem>
                        <SelectItem value="parttime">Part-Time</SelectItem>
                        <SelectItem value="freelance">Freelance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Daftar Sekarang"
                )}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 pt-2">
            <div className="text-center text-sm text-gray-500">
              Sudah punya akun?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="text-blue-600 hover:text-blue-700 font-semibold underline-offset-4 hover:underline"
              >
                Masuk di sini
              </button>
            </div>
            <div className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-medium">
              Timesheesh Management System v1.0
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
