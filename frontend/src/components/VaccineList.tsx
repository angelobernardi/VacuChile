import React from 'react';

interface Vaccine {
  id: string;
  nombre: string;
  edadMeses: number;
  descripcion: string;
}

interface VaccineListProps {
  person: any;
  masterVaccines: Vaccine[];
  onRegisterApplication: (vaccineId: string) => void;
}

const VaccineList: React.FC<VaccineListProps> = ({ person, masterVaccines, onRegisterApplication }) => {
  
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

  // Filtrar vacunas correspondientes a la edad actual o menor
  const relevantVaccines = masterVaccines.filter(v => v.edadMeses <= ageInMonths);

  const isApplied = (vaccineId: string) => {
    return person.registros.find((r: any) => r.vacunaId === vaccineId);
  };

  return (
    <div className="box">
      <h3 className="title is-4">Vacunas para {person.nombre}</h3>
      <p className="subtitle is-6">Edad: {formatAge(ageInMonths)}</p>

      <div className="table-container">
        <table className="table is-fullwidth is-striped is-hoverable">
          <thead>
            <tr>
              <th>Vacuna</th>
              <th>Edad Sugerida</th>
              <th>Estado / Fecha</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {relevantVaccines.map(v => {
              const registro = isApplied(v.id);
              return (
                <tr key={v.id}>
                  <td>
                    <strong>{v.nombre}</strong>
                    <br />
                    <small className="has-text-grey">{v.descripcion}</small>
                  </td>
                  <td>{formatAge(v.edadMeses)}</td>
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
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VaccineList;
