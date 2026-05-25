import { useInventory } from '../context/InventoryContext';
import { useAuth } from '../context/AuthContext';
import {
  Package,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { Link } from 'react-router';

export function Dashboard() {
  const { items } = useInventory();
  const { user } = useAuth();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const lowStockItems = items.filter(item => item.status === 'low_stock').length;
  const outOfStockItems = items.filter(item => item.status === 'out_of_stock').length;

  const stats = [
    {
      label: 'Total Items',
      value: totalItems.toLocaleString(),
      change: '+12%',
      trend: 'up',
      icon: Package,
      color: 'blue',
    },
    {
      label: 'Total Value',
      value: `$${totalValue.toLocaleString()}`,
      change: '+8%',
      trend: 'up',
      icon: DollarSign,
      color: 'green',
    },
    {
      label: 'Low Stock',
      value: lowStockItems,
      change: '-2%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'yellow',
    },
    {
      label: 'Out of Stock',
      value: outOfStockItems,
      change: '+1',
      trend: 'up',
      icon: TrendingUp,
      color: 'red',
    },
  ];

  const recentActivity = items
    .sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
    .slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}
        </h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your inventory</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            yellow: 'bg-yellow-100 text-yellow-600',
            red: 'bg-red-100 text-red-600',
          };

          return (
            <div key={stat.label} className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {stat.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-600" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    <p className="text-xs text-gray-500">{item.lastUpdated}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/dashboard/inventory"
              className="block text-center mt-4 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
            >
              View All Items
            </Link>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Alerts & Notifications</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {outOfStockItems > 0 && (
                <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-900">Out of Stock Items</p>
                    <p className="text-sm text-red-700">
                      {outOfStockItems} {outOfStockItems === 1 ? 'item is' : 'items are'} out of stock
                    </p>
                  </div>
                </div>
              )}
              {lowStockItems > 0 && (
                <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-900">Low Stock Warning</p>
                    <p className="text-sm text-yellow-700">
                      {lowStockItems} {lowStockItems === 1 ? 'item needs' : 'items need'} restocking
                    </p>
                  </div>
                </div>
              )}
              {outOfStockItems === 0 && lowStockItems === 0 && (
                <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <Package className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">All Good!</p>
                    <p className="text-sm text-green-700">
                      No critical inventory issues at this time
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
