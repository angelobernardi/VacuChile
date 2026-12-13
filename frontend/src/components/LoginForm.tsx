import React, { useState } from 'react';
import { userService } from '../services/api';

interface LoginFormProps {
  onLoginSuccess: (user: any) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [isNewUser, setIsNewUser] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await userService.auth({ email, nombre: isNewUser ? nombre : undefined });
      onLoginSuccess(response.data);
    } catch (error) {
      alert("Error al autenticar. Por favor revisa los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="columns is-centered">
      <div className="column is-4">
        <div className="box mt-6">
          <div className="has-text-centered mb-5">
            <h1 className="title is-3 has-text-primary">VacuChile</h1>
            <p className="subtitle is-6">Tu registro de vacunación online</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label className="label">Correo Electrónico</label>
              <div className="control">
                <input 
                  className="input" 
                  type="email" 
                  placeholder="ejemplo@correo.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            {isNewUser && (
              <div className="field">
                <label className="label">Nombre Completo</label>
                <div className="control">
                  <input 
                    className="input" 
                    type="text" 
                    placeholder="Tu nombre" 
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required={isNewUser}
                  />
                </div>
              </div>
            )}

            <div className="field mt-5">
              <button 
                type="submit" 
                className={`button is-primary is-fullwidth ${loading ? 'is-loading' : ''}`}
              >
                {isNewUser ? 'Registrarse' : 'Ingresar'}
              </button>
            </div>

            <div className="has-text-centered mt-4">
              <button 
                type="button" 
                className="button is-ghost is-small" 
                onClick={() => setIsNewUser(!isNewUser)}
              >
                {isNewUser ? '¿Ya tienes cuenta? Ingresa aquí' : '¿No tienes cuenta? Regístrate gratis'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
