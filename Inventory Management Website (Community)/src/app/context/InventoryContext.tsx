import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  minQuantity: number;
  price: number;
  supplier: string;
  location: string;
  lastUpdated: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

interface InventoryContextType {
  items: InventoryItem[];
  addItem: (item: Omit<InventoryItem, 'id' | 'lastUpdated' | 'status'>) => void;
  updateItem: (id: string, item: Partial<InventoryItem>) => void;
  deleteItem: (id: string) => void;
  getItemById: (id: string) => InventoryItem | undefined;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

const initialItems: InventoryItem[] = [
  {
    id: '1',
    name: 'Laptop Dell XPS 15',
    sku: 'LAP-001',
    category: 'Electronics',
    quantity: 45,
    minQuantity: 10,
    price: 1299.99,
    supplier: 'Dell Inc.',
    location: 'Warehouse A',
    lastUpdated: '2026-02-28',
    status: 'in_stock',
  },
  {
    id: '2',
    name: 'Office Chair Ergonomic',
    sku: 'FUR-001',
    category: 'Furniture',
    quantity: 8,
    minQuantity: 15,
    price: 249.99,
    supplier: 'Herman Miller',
    location: 'Warehouse B',
    lastUpdated: '2026-02-27',
    status: 'low_stock',
  },
  {
    id: '3',
    name: 'Wireless Mouse',
    sku: 'ACC-001',
    category: 'Accessories',
    quantity: 0,
    minQuantity: 20,
    price: 29.99,
    supplier: 'Logitech',
    location: 'Warehouse A',
    lastUpdated: '2026-02-26',
    status: 'out_of_stock',
  },
  {
    id: '4',
    name: 'Monitor 27" 4K',
    sku: 'MON-001',
    category: 'Electronics',
    quantity: 32,
    minQuantity: 10,
    price: 499.99,
    supplier: 'LG Electronics',
    location: 'Warehouse A',
    lastUpdated: '2026-02-28',
    status: 'in_stock',
  },
  {
    id: '5',
    name: 'Standing Desk',
    sku: 'FUR-002',
    category: 'Furniture',
    quantity: 12,
    minQuantity: 5,
    price: 599.99,
    supplier: 'IKEA',
    location: 'Warehouse B',
    lastUpdated: '2026-02-27',
    status: 'in_stock',
  },
];

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('inventoryItems');
    return saved ? JSON.parse(saved) : initialItems;
  });

  useEffect(() => {
    localStorage.setItem('inventoryItems', JSON.stringify(items));
  }, [items]);

  const getStatus = (quantity: number, minQuantity: number): InventoryItem['status'] => {
    if (quantity === 0) return 'out_of_stock';
    if (quantity <= minQuantity) return 'low_stock';
    return 'in_stock';
  };

  const addItem = (item: Omit<InventoryItem, 'id' | 'lastUpdated' | 'status'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: Date.now().toString(),
      lastUpdated: new Date().toISOString().split('T')[0],
      status: getStatus(item.quantity, item.minQuantity),
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, updatedFields: Partial<InventoryItem>) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updated = { ...item, ...updatedFields, lastUpdated: new Date().toISOString().split('T')[0] };
        updated.status = getStatus(updated.quantity, updated.minQuantity);
        return updated;
      }
      return item;
    }));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const getItemById = (id: string) => {
    return items.find(item => item.id === id);
  };

  return (
    <InventoryContext.Provider value={{ items, addItem, updateItem, deleteItem, getItemById }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (context === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}
