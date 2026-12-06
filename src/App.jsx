import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'react-hot-toast'

import GlobalStyles from './styles/GlobalStyles'
import Information from './pages/Information'
import PageNotFound from './pages/PageNotFound'
import AppLayout from './ui/AppLayout'
import Works from './pages/Works'
import Examples from './pages/Examples'
import ChildrenParkProduct from './pages/ChildrenParkProduct'
import { DarkModeProvider } from './context/DarkModeContext'
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 100000
    }
  }
})

function App () {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              {/* Ana sayfa doğrudan "/" adresinde; eski /information adresi
                  Cloudflare'de 301 ile buraya yönlenir (public/_redirects). */}
              <Route index element={<Information />} />
              <Route path='information' element={<Navigate replace to='/' />} />
              <Route path='works' element={<Works />} />
              <Route path='examples' element={<Examples />} />
              <Route path="/childrenParkProduct/:categoryName/:itemName" element={<ChildrenParkProduct />} />
            </Route>
            <Route path='*' element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          position='top-center'
          gutter={12}
          containerStyle={{ margin: '8px' }}
          toastOptions={{
            success: {
              duration: 3000
            },
            error: {
              duration: 5000
            },
            style: {
              fontSize: '16px',
              maxWidth: '500px',
              padding: '16px 24px',
              backgroundColor: 'var(--color-grey-0)',
              color: 'var(--color-grey-700)'
            }
          }}
        />
      </QueryClientProvider>
    </DarkModeProvider>
  )
}

export default App
