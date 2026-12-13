import React, { useState } from 'react';

interface VaccineRecordFormProps {
  vaccine: any;
  person: any;
  onSubmit: (record: any) => void;
  onCancel: () => void;
}

const VaccineRecordForm: React.FC<VaccineRecordFormProps> = ({ vaccine, person, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    fechaAplicacion: new Date().toISOString().split('T')[0],
    recinto: '',
    direccion: '',
    comentarios: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      personaId: person.id,
      vacunaId: vaccine.id,
    });
  };

  return (
    <div className="modal is-active">
      <div className="modal-background" onClick={onCancel}></div>
      <div className="modal-card">
        <header className="modal-card-head">
          <p className="modal-card-title">Registrar Aplicación: {vaccine.nombre}</p>
          <button className="delete" aria-label="close" onClick={onCancel}></button>
        </header>
        <form onSubmit={handleSubmit}>
          <section className="modal-card-body">
            <div className="field">
              <label className="label">Fecha de Aplicación</label>
              <div className="control">
                <input 
                  className="input" 
                  type="date" 
                  value={formData.fechaAplicacion}
                  onChange={(e) => setFormData({...formData, fechaAplicacion: e.target.value})}
                  required 
                />
              </div>
            </div>

            <div className="field">
              <label className="label">Recinto de Salud (CESFAM, Hospital, etc.)</label>
              <div className="control">
                <input 
                  className="input" 
                  type="text" 
                  placeholder="Nombre del recinto"
                  value={formData.recinto}
                  onChange={(e) => setFormData({...formData, recinto: e.target.value})}
                  required 
                />
              </div>
            </div>

            <div className="field">
              <label className="label">Dirección</label>
              <div className="control">
                <input 
                  className="input" 
                  type="text" 
                  placeholder="Dirección del recinto"
                  value={formData.direccion}
                  onChange={(e) => setFormData({...formData, direccion: e.target.value})}
                />
              </div>
            </div>

            <div className="field">
              <label className="label">Comentarios</label>
              <div className="control">
                <textarea 
                  className="textarea" 
                  placeholder="Información adicional"
                  value={formData.comentarios}
                  onChange={(e) => setFormData({...formData, comentarios: e.target.value})}
                ></textarea>
              </div>
            </div>
          </section>
          <footer className="modal-card-foot">
            <button type="submit" className="button is-success">Guardar Registro</button>
            <button type="button" className="button" onClick={onCancel}>Cancelar</button>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default VaccineRecordForm;
