import React, { useState } from 'react';
import { formatRut, validateRut } from '../utils/rutUtils';

interface PersonFormProps {
  onAddPerson: (person: any) => void;
  initialData?: any;
  onCancel?: () => void;
}

const PersonForm: React.FC<PersonFormProps> = ({ onAddPerson, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    nombre: initialData?.nombre || '',
    apellidos: initialData?.apellidos || '',
    rut: initialData?.rut ? formatRut(initialData.rut) : '',
    fechaNacimiento: initialData?.fechaNacimiento ? new Date(initialData.fechaNacimiento).toISOString().split('T')[0] : '',
    sexo: initialData?.sexo || 'MASCULINO',
    embarazada: initialData?.embarazada || false,
  });
  const [rutError, setRutError] = useState('');

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const formatted = formatRut(rawValue);
    setFormData({ ...formData, rut: formatted });

    if (rawValue && rawValue.length > 1 && !validateRut(rawValue)) {
      setRutError('El RUT ingresado no es válido');
    } else {
      setRutError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.rut && !validateRut(formData.rut)) {
      setRutError('Por favor, ingresa un RUT válido antes de guardar');
      return;
    }
    onAddPerson(formData);
    if (!initialData) {
      setFormData({
        nombre: '',
        apellidos: '',
        rut: '',
        fechaNacimiento: '',
        sexo: 'MASCULINO',
        embarazada: false,
      });
    }
  };

  return (
    <div className="box">
      <h3 className="title is-4">{initialData ? 'Editar Integrante' : 'Añadir Integrante Familiar'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label className="label">Nombre</label>
          <div className="control">
            <input 
              className="input" 
              type="text" 
              value={formData.nombre}
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
              required 
            />
          </div>
        </div>

        <div className="field">
          <label className="label">Apellidos</label>
          <div className="control">
            <input 
              className="input" 
              type="text" 
              value={formData.apellidos}
              onChange={(e) => setFormData({...formData, apellidos: e.target.value})}
              required 
            />
          </div>
        </div>

        <div className="field">
          <label className="label">RUT</label>
          <div className="control">
            <input 
              className={`input ${rutError ? 'is-danger' : ''}`}
              type="text" 
              placeholder="12.345.678-9"
              value={formData.rut}
              onChange={handleRutChange}
            />
          </div>
          {rutError && <p className="help is-danger">{rutError}</p>}
        </div>

        <div className="field">
          <label className="label">Fecha de Nacimiento</label>
          <div className="control">
            <input 
              className="input" 
              type="date" 
              value={formData.fechaNacimiento}
              onChange={(e) => setFormData({...formData, fechaNacimiento: e.target.value})}
              required 
            />
          </div>
        </div>

        <div className="field">
          <label className="label">Sexo</label>
          <div className="control">
            <div className="select is-fullwidth">
              <select 
                value={formData.sexo}
                onChange={(e) => setFormData({...formData, sexo: e.target.value})}
              >
                <option value="MASCULINO">Masculino</option>
                <option value="FEMENINO">Femenino</option>
              </select>
            </div>
          </div>
        </div>

        {formData.sexo === 'FEMENINO' && (
          <div className="field">
            <div className="control">
              <label className="checkbox">
                <input 
                  type="checkbox" 
                  checked={formData.embarazada}
                  onChange={(e) => setFormData({...formData, embarazada: e.target.checked})}
                />
                ¿Está embarazada?
              </label>
            </div>
          </div>
        )}

        <div className="field is-grouped mt-5">
          <div className="control is-expanded">
            <button 
              type="submit" 
              className="button is-primary is-fullwidth"
              disabled={!!rutError}
            >
              {initialData ? 'Guardar Cambios' : 'Añadir Perfil'}
            </button>
          </div>
          {onCancel && (
            <div className="control">
              <button type="button" className="button is-light" onClick={onCancel}>
                Cancelar
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default PersonForm;
