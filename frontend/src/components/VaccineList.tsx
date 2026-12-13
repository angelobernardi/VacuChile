import React, { useState } from 'react';

interface Vaccine {
  id: string;
  nombre: string;
  edadMeses: number;
  descripcion: string;
  obligatoria: boolean;
}

interface VaccineListProps {
  person: any;
  masterVaccines: Vaccine[];
  onRegisterApplication: (vaccineId: string) => void;
}

const VaccineList: React.FC<VaccineListProps> = ({ person, masterVaccines, onRegisterApplication }) => {
  const [activeTab, setActiveTab] = useState<'obligatory' | 'optional'>('obligatory');

  const calculateAgeInMonths = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    return (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
  };

  const formatAge = (totalMonths: number) => {
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    if (years === 0) {
      return `${months} ${months === 1 ? 'mes' : 'meses'}`;
    }

    let result = `${years} ${years === 1 ? 'año' : 'años'}`;
    if (months > 0) {
      result += ` y ${months} ${months === 1 ? 'mes' : 'meses'}`;
    }
    return result;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    const localDate = new Date(date.getTime() + userTimezoneOffset);
    return localDate.toLocaleDateString('es-CL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const ageInMonths = calculateAgeInMonths(person.fechaNacimiento);

  const isApplied = (vaccineId: string) => {
    return person.registros.find((r: any) => r.vacunaId === vaccineId);
  };

  // Filtrar vacunas según el tipo y la relevancia de edad para obligatorias
  const relevantObligatory = masterVaccines.filter(v => v.obligatoria && v.edadMeses <= ageInMonths);
  const optionalVaccines = masterVaccines.filter(v => !v.obligatoria);

  const displayedVaccines = activeTab === 'obligatory' ? relevantObligatory : optionalVaccines;

  return (
    <div className="box">
      <div className="is-flex is-justify-content-space-between is-align-items-center mb-4">
        <div>
          <h3 className="title is-4 mb-1">Vacunas para {person.nombre}</h3>
          <p className="subtitle is-6">Edad: {formatAge(ageInMonths)}</p>
        </div>
      </div>

      <div className="tabs is-boxed">
        <ul>
          <li className={activeTab === 'obligatory' ? 'is-active' : ''}>
            <a onClick={() => setActiveTab('obligatory')}>
              <span>Obligatorias (PNI)</span>
            </a>
          </li>
          <li className={activeTab === 'optional' ? 'is-active' : ''}>
            <a onClick={() => setActiveTab('optional')}>
              <span>Opcionales / Otros</span>
            </a>
          </li>
        </ul>
      </div>
      
      <div className="table-container">
        <table className="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr>
              <th>Vacuna</th>
              <th>{activeTab === 'obligatory' ? 'Edad Sugerida' : 'Descripción'}</th>
              <th>Estado / Fecha</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {displayedVaccines.length === 0 ? (
              <tr>
                <td colSpan={4} className="has-text-centered has-text-grey py-5">
                  No hay vacunas disponibles en esta sección.
                </td>
              </tr>
            ) : (
              displayedVaccines.map(v => {
                const registro = isApplied(v.id);
                return (
                  <tr key={v.id}>
                    <td>
                      <strong>{v.nombre}</strong>
                      <br />
                      <small className="has-text-grey">{v.descripcion}</small>
                    </td>
                    <td>{activeTab === 'obligatory' ? formatAge(v.edadMeses) : (v.descripcion || 'Sin descripción')}</td>
                    <td>
                      {registro ? (
                        <div>
                          <span className="tag is-success mb-1">Aplicada</span>
                          <br />
                          <small className="is-size-7">El {formatDate(registro.fechaAplicacion)}</small>
                        </div>
                      ) : (
                        <span className="tag is-warning">Pendiente</span>
                      )}
                    </td>
                    <td>
                      {!registro && (
                        <button 
                          className="button is-small is-info"
                          onClick={() => onRegisterApplication(v.id)}
                        >
                          Registrar
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VaccineList;
