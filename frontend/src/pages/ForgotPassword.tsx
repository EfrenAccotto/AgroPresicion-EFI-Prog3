import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/sonner';
import * as authService from '@/services/auth';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error('Introduce tu email');
    try {
      setLoading(true);
      await authService.forgotPassword(email);
      toast.success('Si el email existe, se ha enviado un enlace para restablecer la contraseña');
      navigate('/auth');
    } catch (err: any) {
      console.error('forgotPassword error', err);
      toast.error(err.message || 'Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex align-items-center justify-content-center p-4 bg-cover bg-center relative overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-agro-primary" style={{ opacity: 0.9, background: 'linear-gradient(135deg, var(--agro-primary) 0%, #1b5e20 100%)' }}></div>

      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute border-circle bg-white-alpha-10" style={{ width: '600px', height: '600px', top: '-200px', left: '-200px' }}></div>
        <div className="absolute border-circle bg-white-alpha-05" style={{ width: '400px', height: '400px', bottom: '-100px', right: '-100px' }}></div>
      </div>

      <div className="w-full max-w-30rem relative z-2">
        <Card className="shadow-8 border-round-2xl overflow-hidden">
          <CardHeader>
            <CardTitle>Recuperar contraseña</CardTitle>
            <CardDescription>Introduce el email asociado y te enviaremos un enlace para restablecer la contraseña.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-column gap-4">
              <div className="flex flex-column gap-2">
                <Label htmlFor="forgot-email">Email</Label>
                <Input id="forgot-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="flex justify-content-end">
                <Button type="submit" disabled={loading} className="w-full border-round-3xl font-bold bg-agro-primary hover:bg-green-700 text-white">
                  {loading ? 'Enviando...' : 'Enviar enlace'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
