import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AccessGate } from '@/components/AccessGate'
import { RequireAuth } from '@/components/RequireAuth'
import { AuthProvider } from '@/context/auth'
import { Admin } from '@/pages/Admin'
import { Ajuda } from '@/pages/Ajuda'
import { AvisoSaude } from '@/pages/AvisoSaude'
import { Cadastro } from '@/pages/Cadastro'
import { Dashboard } from '@/pages/Dashboard'
import { Evolucao } from '@/pages/Evolucao'
import { Login } from '@/pages/Login'
import { MedidasNova } from '@/pages/MedidasNova'
import { Perfil } from '@/pages/Perfil'
import { Planos } from '@/pages/Planos'
import { Privacidade } from '@/pages/Privacidade'
import { RedefinirSenha } from '@/pages/RedefinirSenha'
import { SugerirExercicio } from '@/pages/SugerirExercicio'
import { Termos } from '@/pages/Termos'
import { TreinoDetalhe } from '@/pages/TreinoDetalhe'
import { Treinos } from '@/pages/Treinos'

export default function App() {
  return (
    <AccessGate>
      <BrowserRouter>
        <AuthProvider>
          <Toaster richColors position="top-right" />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/redefinir-senha" element={<RedefinirSenha />} />
            <Route path="/termos" element={<Termos />} />
            <Route path="/privacidade" element={<Privacidade />} />
            <Route path="/aviso-saude" element={<AvisoSaude />} />
            <Route element={<RequireAuth />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/treinos" element={<Treinos />} />
              <Route path="/treino/:sessaoId" element={<TreinoDetalhe />} />
              <Route path="/evolucao" element={<Evolucao />} />
              <Route path="/medidas/nova" element={<MedidasNova />} />
              <Route path="/perfil" element={<Perfil />} />
              <Route path="/planos" element={<Planos />} />
              <Route path="/ajuda" element={<Ajuda />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/sugerir-exercicio" element={<SugerirExercicio />} />
            </Route>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </AccessGate>
  )
}
