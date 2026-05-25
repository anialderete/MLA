import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './context/AuthContext';
import { InventoryProvider } from './context/InventoryContext';

export default function App() {
  return (
    <AuthProvider>
      <InventoryProvider>
        <RouterProvider router={router} />
      </InventoryProvider>
    </AuthProvider>
  );
}
