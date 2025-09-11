'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, Users, Package, Warehouse, Eye, Building, BarChart3, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { supabaseBrowser } from '@/app/lib/supabase-browser';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = supabaseBrowser();

  useEffect(() => {
    const checkAuth = async () => {
      // Check if user is authenticated
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        router.push('/login');
        return;
      }
      
      setUser(user);
      setLoading(false);
    };

    checkAuth();
  }, [router, supabase]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 text-purple-600 mx-auto mb-4 animate-spin" />
          <p className="text-purple-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  const dashboardItems = [
    {
      title: 'Generar Menús',
      description: 'Crea menús personalizados para tus clientes',
      icon: ChefHat,
      href: '/dashboard/menus',
      color: 'bg-blue-500',
    },
    {
      title: 'Clientes',
      description: 'Gestiona tu base de clientes',
      icon: Users,
      href: '/dashboard/clientes',
      color: 'bg-green-500',
    },
    {
      title: 'Consolidaciones',
      description: 'Administra los envíos y consolidaciones',
      icon: Package,
      href: '/dashboard/shipments',
      color: 'bg-orange-500',
    },
    {
      title: 'Inventario',
      description: 'Controla tu inventario de productos',
      icon: Warehouse,
      href: '/dashboard/inventario',
      color: 'bg-purple-500',
    },
    {
      title: 'Data',
      description: 'Visualiza y analiza tus datos',
      icon: Eye,
      href: '/dashboard/data',
      color: 'bg-indigo-500',
    },
    {
      title: 'Configuración',
      description: 'Configura los ajustes de tu empresa',
      icon: Building,
      href: '/dashboard/config/company',
      color: 'bg-gray-500',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-purple-800">
          ¡Bienvenido a tu Panel de Control!
        </h1>
        <p className="text-purple-600 text-lg">
          Gestiona tu negocio de manera eficiente desde aquí
        </p>
      </div>

      {/* Dashboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="group hover:shadow-lg transition-all duration-200 cursor-pointer border-purple-200 hover:border-purple-300">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${item.color} text-white group-hover:scale-110 transition-transform duration-200`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg text-purple-800 group-hover:text-purple-900">
                    {item.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-purple-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Stats Section */}
      <div className="mt-12">
        <Card className="border-purple-200">
          <CardHeader>
            <CardTitle className="text-xl text-purple-800 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Resumen Rápido
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-800 mb-1">
                  Bienvenido
                </div>
                <div className="text-sm text-purple-600">
                  {user?.user_metadata?.full_name || user?.email || 'Usuario'}
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-800 mb-1">
                  Dashboard
                </div>
                <div className="text-sm text-blue-600">
                  Panel de Control Activo
                </div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-800 mb-1">
                  ¡Listo!
                </div>
                <div className="text-sm text-green-600">
                  Sistema Operativo
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
